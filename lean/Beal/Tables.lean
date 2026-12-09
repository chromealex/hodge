import Beal.Cyclic

/-!
# Finite power tables over `ZMod m`

For a finite ring `(ZMod m)[T]/(T^d - 2)` we build a bitmap of a set of the form
`{ c · β^p : β }` indexed by the base-`m` encoding of coordinate vectors.

*How the bitmap is built is irrelevant for soundness.*  What the proofs use is only the
**completeness certificate** `TableComplete`: for every `β` the bit at `c · β^p` is set.
That certificate is checked by `native_decide` by running over all `m^d` vectors `β`.
Hence a bit equal to `false` proves that the element is *not* of the form `c · β^p`.
-/

namespace Beal

/-! ### Fast integer representation (for evaluation only)

Arithmetic in `(ZMod m)[T]/(T^d - 2)` is evaluated on integer arrays with explicit
reduction `% m`; `castV_mulZ`, `castV_powZ`, `enc_castV` prove that this computes the
same thing as `mulC`, `powC`, `enc` over `ZMod m`. -/

/-- Reduction of an integer vector modulo `m`. -/
def castV {d : ℕ} (m : ℕ) (v : Fin d → ℤ) : Fin d → ZMod m :=
  fun k => Int.castRingHom (ZMod m) (v k)

/-- Read an array as a coordinate vector. -/
def toFn (d : ℕ) (a : Array ℤ) : Fin d → ℤ := fun i => a.getD i.val 0

@[simp] theorem toFn_ofFn {d : ℕ} (f : Fin d → ℤ) : toFn d (Array.ofFn f) = f := by
  funext i; simp [toFn, Array.getD]

def mulZ (d m : ℕ) (a b : Array ℤ) : Array ℤ :=
  Array.ofFn (fun k : Fin d => mulRaw (toFn d a) (toFn d b) k % (m : ℤ))

def powZ (d m : ℕ) (a : Array ℤ) : ℕ → Array ℤ
  | 0 => Array.ofFn (constC (d := d) 1)
  | n + 1 => mulZ d m (powZ d m a n) a

theorem castV_mulZ {d m : ℕ} (a b : Array ℤ) :
    castV m (toFn d (mulZ d m a b)) = mulC (castV m (toFn d a)) (castV m (toFn d b)) := by
  have h := map_mulC (Int.castRingHom (ZMod m)) (toFn d a) (toFn d b)
  unfold castV; rw [← h]
  funext k
  simp [mulZ, mulC, ZMod.intCast_mod]

theorem castV_powZ {d m : ℕ} (b : Fin d → ℤ) (n : ℕ) :
    castV m (toFn d (powZ d m (Array.ofFn b) n)) = powC (castV m b) n := by
  induction n with
  | zero =>
    simp only [powZ, powC, toFn_ofFn]; unfold castV; rw [map_constC, map_one]
  | succ n ih => simp only [powZ, powC]; rw [castV_mulZ, ih, toFn_ofFn]

/-- Base-`m` code computed on an integer vector. -/
def encZ (d m : ℕ) (v : Fin d → ℤ) : ℕ := ∑ i : Fin d, (v i % (m : ℤ)).toNat * m ^ i.val

/-- Base-`m` code of a coordinate vector. -/
def enc {d m : ℕ} (v : Fin d → ZMod m) : ℕ := ∑ i : Fin d, (v i).val * m ^ i.val

/-- Vector with base-`m` code `n` (used only to enumerate while building tables). -/
def dec (d m n : ℕ) : Fin d → ZMod m := fun i => ((n / m ^ i.val % m : ℕ) : ZMod m)

/-- Bitmap of the image of `f`, enumerated through `dec`. -/
def mkTable (d m : ℕ) (f : (Fin d → ZMod m) → (Fin d → ZMod m)) : Array Bool :=
  (List.range (m ^ d)).foldl (fun arr n => arr.set! (enc (f (dec d m n))) true)
    (Array.replicate (m ^ d) false)

/-- Look up the bit of `v` in the `i`-th table of a list of tables. -/
def look {d m : ℕ} (T : List (Array Bool)) (i : ℕ) (v : Fin d → ZMod m) : Bool :=
  (T.getD i #[]).getD (enc v) false

/-- The certificate: table `i` contains every element `c i · β ^ p`. -/
def TableComplete (d m p : ℕ) (c : ℕ → Fin d → ZMod m) (T : List (Array Bool)) (N : ℕ) :
    Prop :=
  ∀ i < N, ∀ β : Fin d → ZMod m, look T i (mulC (c i) (powC β p)) = true

theorem look_of_complete {d m p N : ℕ} {c : ℕ → Fin d → ZMod m} {T : List (Array Bool)}
    (hT : TableComplete d m p c T N) {i : ℕ} (hi : i < N) {v β : Fin d → ZMod m}
    (hv : v = mulC (c i) (powC β p)) : look T i v = true := by
  subst hv; exact hT i hi β

theorem enc_castV {d m : ℕ} [NeZero m] (v : Fin d → ℤ) : enc (castV m v) = encZ d m v := by
  unfold enc encZ castV
  refine Finset.sum_congr rfl fun i _ => ?_
  congr 1
  rw [← ZMod.val_intCast, Int.toNat_natCast]; rfl

theorem castV_val {d m : ℕ} [NeZero m] (β : Fin d → ZMod m) :
    castV m (fun i => ((β i).val : ℤ)) = β := by
  funext i; simp [castV]

end Beal
