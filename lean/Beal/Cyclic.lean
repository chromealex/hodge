import Beal.Prelude

/-!
# Pure cyclic rings `R[T]/(T^d - 2)` in coordinates

An element `a₀ + a₁ T + ⋯ + a_{d-1} T^{d-1}` of `R[T]/(T^d - 2)` is stored as its
coordinate vector `a : Fin d → R`.  For `R = ℤ` and `d = 3, 5, 7` this is the ring of
integers `ℤ[∛2]`, `ℤ[⁵√2]`, `ℤ[⁷√2]` (the polynomials `T^d - 2` are Eisenstein at `2` and,
after `T ↦ T + 2`, at `d`, so these orders are maximal).

Multiplication is written out explicitly (`mulC`), so that every statement below can be
read without knowing any library API, and so that the same definition can be *evaluated*
over `ZMod m` by `native_decide`.  We only prove the few algebraic facts we need:
compatibility with ring homomorphisms (reduction mod `m`) and with scalars.
-/

namespace Beal

open Finset

variable {d : ℕ} {R S : Type*} [CommRing R] [CommRing S]

/-- Materialise a vector (purely a performance device for compiled code; `memo f = f`). -/
def memo (f : Fin d → R) : Fin d → R :=
  let l := Array.ofFn f
  have hl : l.size = d := Array.size_ofFn
  fun k => l[k.val]'(by rw [hl]; exact k.isLt)

@[simp] theorem memo_eq (f : Fin d → R) : memo f = f := by
  funext k; simp [memo]

/-- The coefficient formula for the product in `R[T]/(T^d - 2)`. -/
def mulRaw (a b : Fin d → R) (k : Fin d) : R :=
  ∑ i : Fin d, ∑ j : Fin d,
    ((if i.val + j.val = k.val then a i * b j else 0) +
     (if i.val + j.val = k.val + d then 2 * (a i * b j) else 0))

/-- Product in `R[T]/(T^d - 2)`, in coordinates: `T^d` is replaced by `2`. -/
def mulC (a b : Fin d → R) : Fin d → R := memo (mulRaw a b)

/-- The element `c` (a constant) of `R[T]/(T^d - 2)`. -/
def constC (c : R) : Fin d → R := fun k => if k.val = 0 then c else 0

/-- `a ^ n` in `R[T]/(T^d - 2)`. -/
def powC (a : Fin d → R) : ℕ → (Fin d → R)
  | 0 => constC 1
  | n + 1 => mulC (powC a n) a

/-- The element `T ^ n = 2 ^ (n / d) · T ^ (n % d)` of `R[T]/(T^d - 2)`, in coordinates. -/
def monoC (d n : ℕ) : Fin d → R := fun k => if k.val = n % d then 2 ^ (n / d) else 0

/-! ### Compatibility with ring homomorphisms -/

theorem map_mulC (f : R →+* S) (a b : Fin d → R) :
    (fun k => f (mulC a b k)) = mulC (fun k => f (a k)) (fun k => f (b k)) := by
  funext k
  have h2 : f 2 = 2 := map_ofNat f 2
  simp only [mulC, memo_eq, mulRaw, map_sum, map_add]
  refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
  congr 1 <;> split_ifs <;> simp [h2]

theorem map_constC (f : R →+* S) (c : R) :
    (fun k => f ((constC c : Fin d → R) k)) = constC (f c) := by
  funext k; simp only [constC]; split_ifs <;> simp

theorem map_powC (f : R →+* S) (a : Fin d → R) (n : ℕ) :
    (fun k => f (powC a n k)) = powC (fun k => f (a k)) n := by
  induction n with
  | zero => simp only [powC]; rw [map_constC, map_one]
  | succ n ih => simp only [powC]; rw [map_mulC, ih]

theorem map_monoC (f : R →+* S) (n : ℕ) :
    (fun k => f ((monoC d n : Fin d → R) k)) = monoC d n := by
  have h2 : f 2 = 2 := map_ofNat f 2
  funext k; simp only [monoC]; split_ifs <;> simp [h2]

/-! ### Scalars -/

theorem mulC_smul_left (c : R) (a b : Fin d → R) : mulC (c • a) b = c • mulC a b := by
  funext k
  simp only [mulC, memo_eq, mulRaw, Pi.smul_apply, smul_eq_mul, Finset.mul_sum]
  refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
  split_ifs <;> ring

theorem mulC_smul_right (c : R) (a b : Fin d → R) : mulC a (c • b) = c • mulC a b := by
  funext k
  simp only [mulC, memo_eq, mulRaw, Pi.smul_apply, smul_eq_mul, Finset.mul_sum]
  refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
  split_ifs <;> ring

theorem powC_smul (c : R) (a : Fin d → R) (n : ℕ) : powC (c • a) n = c ^ n • powC a n := by
  induction n with
  | zero => simp [powC]
  | succ n ih =>
    simp only [powC]
    rw [ih, mulC_smul_left, mulC_smul_right, smul_smul, pow_succ]

theorem constC_mul (c u : R) : (constC (u * c) : Fin d → R) = u • constC c := by
  funext k; simp only [constC, Pi.smul_apply, smul_eq_mul]; split_ifs <;> simp

/-- `T ^ (d j + s) = 2 ^ j · T ^ s`. -/
theorem monoC_shift (j s : ℕ) (hd : 0 < d) :
    (monoC d (d * j + s) : Fin d → R) = (2 : R) ^ j • monoC d s := by
  funext k
  have h1 : (d * j + s) % d = s % d := by rw [Nat.mul_add_mod]
  have h2 : (d * j + s) / d = j + s / d := by
    rw [Nat.mul_add_div hd]
  simp only [monoC, Pi.smul_apply, smul_eq_mul, h1, h2, pow_add]
  split_ifs <;> simp

end Beal
