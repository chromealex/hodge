import Beal.Axioms
import Beal.Reduce

/-!
# `A³ + B⁵ = 2ⁿ` and `A³ + B⁷ = 2ⁿ` have no coprime solutions with `|A|, |B| > 1`, `n ≥ 2`

Formal version of Theorem 1 of `beal-search/paper/x3yq-2n.tex`.

Proved here in Lean: parity, the congruence `3 ∣ B → 3 ∣ n`, the split by `n mod 3q`,
the reduction of the power relation in `ℤ[∛2]` modulo `m`, and the whole sieve
(finite computations checked by `native_decide`).  The sieve uses only the cubic
field: moduli `25, 31` for `q = 5` and `49, 43` for `q = 7` already exclude every residue
`s ≢ 1 (mod 3q)` (the paper also used the field `ℚ(ᵠ√2)`; it is not needed).
Used as axioms (see `Beal/Axioms.lean`): the classical cases `3 ∣ n`, `q ∣ n`,
the descent in `ℤ[∛2]`, and the Chabauty step for `n ≡ 1 (mod 3q)`.
-/

namespace Beal

/-! ## Tables of `ε^e · β^q` modulo `m` -/

/-- Unit label `e`: the constant `ε^e` modulo `m`. -/
def lab3 (m e : ℕ) : Fin 3 → ZMod m := castV m (powC εZ e)

/-- `ε^e β^q`, computed fast and encoded; `fastZ_eq` proves what it computes. -/
def fastZ (m q e : ℕ) (β : Fin 3 → ℤ) : ℕ :=
  encZ 3 m (toFn 3 (mulZ 3 m (powZ 3 m (Array.ofFn εZ) e) (powZ 3 m (Array.ofFn β) q)))

theorem fastZ_eq (m q e : ℕ) [NeZero m] (β : Fin 3 → ZMod m) :
    enc (mulC (lab3 m e) (powC β q)) = fastZ m q e (fun i => ((β i).val : ℤ)) := by
  rw [fastZ, ← enc_castV, castV_mulZ, castV_powZ, castV_powZ, castV_val]
  congr 2
  exact map_powC _ _ _

/-- Bitmap of `{ε^e β^q}` built from integer arithmetic. -/
def mkTableZ (m q e : ℕ) : Array Bool :=
  (List.range (m ^ 3)).foldl
    (fun arr n => arr.set! (fastZ m q e (fun i => ((n / m ^ i.val % m : ℕ) : ℤ))) true)
    (Array.replicate (m ^ 3) false)

def tab3 (m q : ℕ) : List (Array Bool) := (List.range q).map (mkTableZ m q)

/-- The completeness certificate in fast form. -/
abbrev FastComplete (m q : ℕ) (T : List (Array Bool)) : Prop :=
  ∀ β : Fin 3 → ZMod m, ∀ e < q,
    (T.getD e #[]).getD (fastZ m q e (fun i => ((β i).val : ℤ))) false = true

theorem complete_of_fast {m q : ℕ} [NeZero m] {T : List (Array Bool)}
    (h : FastComplete m q T) : TableComplete 3 m q (lab3 m) T q := by
  intro e he β; unfold look; rw [fastZ_eq]; exact h β e he

def T25 : List (Array Bool) := tab3 25 5
def T31 : List (Array Bool) := tab3 31 5
def T49 : List (Array Bool) := tab3 49 7
def T43 : List (Array Bool) := tab3 43 7

/-! ### Completeness certificates (checked by running over all `β`) -/

theorem T25_ok : TableComplete 3 25 5 (lab3 25) T25 5 :=
  complete_of_fast (by unfold FastComplete; native_decide)
theorem T31_ok : TableComplete 3 31 5 (lab3 31) T31 5 :=
  complete_of_fast (by unfold FastComplete; native_decide)
theorem T49_ok : TableComplete 3 49 7 (lab3 49) T49 7 :=
  complete_of_fast (by unfold FastComplete; native_decide)
theorem T43_ok : TableComplete 3 43 7 (lab3 43) T43 7 :=
  complete_of_fast (by unfold FastComplete; native_decide)

/-! ## The sieve -/

/-- Residue `s` and label `e` are impossible modulo `m`: no `x, y` with `x³ + y^q = 2^s`
make `θ^s - x` of the form `ε^e β^q` in `(ZMod m)[θ]`. -/
abbrev Kill (m q : ℕ) (T : List (Array Bool)) (s e : ℕ) : Prop :=
  ∀ x y : ZMod m, x ^ 3 + y ^ q = 2 ^ s → look T e (monoC 3 s - constC x) = false

theorem sieve5 : ∀ s ∈ [2, 4, 7, 8, 11, 13, 14], ∀ e < 5,
    Kill 25 5 T25 s e ∨ Kill 31 5 T31 s e := by
  unfold Kill; native_decide

theorem sieve7 : ∀ s ∈ [2, 4, 5, 8, 10, 11, 13, 16, 17, 19, 20], ∀ e < 7,
    Kill 49 7 T49 s e ∨ Kill 43 7 T43 s e := by
  unfold Kill; native_decide

/-! ## Elementary lemmas -/

theorem three_dvd_of {q : ℕ} (hq : 2 ≤ q) {A B : ℤ} {n : ℕ} (h : A ^ 3 + B ^ q = 2 ^ n)
    (hB : (3 : ℤ) ∣ B) : 3 ∣ n := by
  obtain ⟨t, rfl⟩ := hB
  have h9 := congrArg (Int.cast : ℤ → ZMod 9) h
  push_cast at h9
  have h0 : ((3 : ZMod 9) * t) ^ q = 0 := by
    obtain ⟨r, rfl⟩ := Nat.exists_eq_add_of_le hq
    rw [mul_pow, pow_add, show (3 : ZMod 9) ^ 2 = 0 by decide, zero_mul, zero_mul]
  rw [h0, add_zero, ← Nat.div_add_mod n 6, pow_add, pow_mul,
    show (2 : ZMod 9) ^ 6 = 1 by decide, one_pow, one_mul] at h9
  have key : ∀ a : ZMod 9, ∀ r < 6, a ^ 3 = 2 ^ r → r % 3 = 0 := by decide
  have := key _ _ (Nat.mod_lt _ (by norm_num)) h9
  omega

theorem odd_of_sol {q : ℕ} (hq : q ≠ 0) {A B : ℤ} {n : ℕ} (hc : IsCoprime A B) (hn : 1 ≤ n)
    (h : A ^ 3 + B ^ q = 2 ^ n) : Odd A ∧ Odd B := by
  have h2 : Even ((2 : ℤ) ^ n) := (Int.even_pow).2 ⟨even_two, by omega⟩
  rw [← h] at h2
  rcases Int.even_or_odd A with hA | hA
  · exfalso
    have hB : Even B := by
      have := (Int.even_add.1 h2).1 ((Int.even_pow).2 ⟨hA, by norm_num⟩)
      exact ((Int.even_pow).1 this).1
    obtain ⟨a, rfl⟩ := hA; obtain ⟨b, rfl⟩ := hB
    have := IsCoprime.isUnit_of_dvd' hc (show (2 : ℤ) ∣ a + a from ⟨a, by ring⟩)
      (show (2 : ℤ) ∣ b + b from ⟨b, by ring⟩)
    rw [Int.isUnit_iff] at this; omega
  · refine ⟨hA, ?_⟩
    rcases Int.even_or_odd B with hB | hB
    · exfalso
      have h3 : Odd (A ^ 3) := hA.pow
      have h5 : Even (B ^ q) := (Int.even_pow).2 ⟨hB, hq⟩
      exact (Int.not_even_iff_odd.2 h3) ((Int.even_add.1 h2).2 h5)
    · exact hB

theorem ne_zero_of_abs {A : ℤ} (h : 1 < |A|) : A ≠ 0 := by
  rintro rfl; simp at h

/-! ## Reduction modulo `m` -/

theorem two_inv_pow {m : ℕ} (u : ZMod m) (hu : u * 2 = 1) (k : ℕ) : u ^ k * 2 ^ k = 1 := by
  rw [← mul_pow, hu, one_pow]

theorem twisted_eq {m q : ℕ} {A B : ℤ} {k s : ℕ} (w : ZMod m) (hw : w * 2 ^ k = 1)
    (h : A ^ 3 + B ^ q = 2 ^ (3 * q * k + s)) :
    (w ^ q * (A : ZMod m)) ^ 3 + (w ^ 3 * (B : ZMod m)) ^ q = 2 ^ s := by
  have h' := congrArg (Int.cast : ℤ → ZMod m) h
  push_cast at h'
  rw [pow_add, pow_mul'] at h'
  have hw' : (w * 2 ^ k) ^ (3 * q) = 1 := by rw [hw, one_pow]
  rw [mul_pow, mul_pow, ← pow_mul, ← pow_mul, mul_comm q 3, mul_comm 3 q]
  rw [mul_pow, mul_comm 3 q] at hw'
  linear_combination w ^ (q * 3) * h' + (2 : ZMod m) ^ s * hw'

theorem cubic_side {m q : ℕ} (hq : Odd q) {A : ℤ} {k s : ℕ} (w : ZMod m)
    (hw : w * 2 ^ k = 1) {e : ℕ} {β : Fin 3 → ℤ} {σ : ℤ} (hσ : σ = 1 ∨ σ = -1)
    (h : monoC 3 (3 * q * k + s) - constC A = σ • mulC (powC εZ e) (powC β q)) :
    monoC 3 s - constC (w ^ q * (A : ZMod m)) =
      mulC (lab3 m e) (powC (((σ : ZMod m) * w) • castV m β) q) := by
  have hw' : w ^ q * 2 ^ (q * k) = 1 := by
    rw [pow_mul', ← mul_pow, hw, one_pow]
  rw [show 3 * q * k + s = 3 * (q * k) + s by ring] at h
  exact reduce_rel (by norm_num) hq _ _ _ _ hσ _ _ w hw' h

/-- Core of the sieve step: a relation and a killing modulus are incompatible. -/
theorem kill_contra {m q N : ℕ} [NeZero m] (hq : Odd q) {T : List (Array Bool)}
    (hT : TableComplete 3 m q (lab3 m) T N) (u : ZMod m) (hu : u * 2 = 1)
    {A B : ℤ} {k s e : ℕ} (he : e < N) {β : Fin 3 → ℤ} {σ : ℤ} (hσ : σ = 1 ∨ σ = -1)
    (h : A ^ 3 + B ^ q = 2 ^ (3 * q * k + s))
    (hrel : monoC 3 (3 * q * k + s) - constC A = σ • mulC (powC εZ e) (powC β q))
    (K : Kill m q T s e) : False := by
  have w := two_inv_pow u hu k
  have l := look_of_complete hT he (cubic_side hq _ w hσ hrel)
  rw [K _ _ (twisted_eq _ w h)] at l
  exact absurd l (by decide)

/-! ## Main theorems -/

/-- Shared skeleton: everything except the choice of `q`-specific inputs. -/
theorem main_q (q : ℕ) (hq : q = 5 ∨ q = 7) (A B : ℤ) (n : ℕ) (hc : IsCoprime A B)
    (hA : 1 < |A|) (hB : 1 < |B|) (hn : 2 ≤ n)
    (known3 : ∀ x y z : ℤ, IsCoprime x y → x ^ 3 + y ^ 3 = z ^ q → x * y * z = 0)
    (knownq : ∀ x y z : ℤ, IsCoprime x y → x ^ q + y ^ q = z ^ 3 → x * y * z = 0)
    (chab : ∀ k : ℕ, 1 ≤ k → A ^ 3 + B ^ q ≠ 2 ^ (3 * q * k + 1))
    (sieve : ∀ s, s % 3 ≠ 0 → s % q ≠ 0 → s < 3 * q → s ≠ 1 → ∀ e < q,
      ∀ (k : ℕ) (β : Fin 3 → ℤ) (σ : ℤ), (σ = 1 ∨ σ = -1) →
      A ^ 3 + B ^ q = 2 ^ (3 * q * k + s) →
      monoC 3 (3 * q * k + s) - constC A = σ • mulC (powC εZ e) (powC β q) → False)
    (h : A ^ 3 + B ^ q = 2 ^ n) : False := by
  have hq0 : 0 < q := by omega
  obtain ⟨oA, oB⟩ := odd_of_sol (by omega) hc (by omega) h
  have A0 := ne_zero_of_abs hA
  have B0 := ne_zero_of_abs hB
  by_cases h3 : 3 ∣ n
  · obtain ⟨j, rfl⟩ := h3
    have := known3 (2 ^ j) (-A) B
      (IsCoprime.neg_right (IsCoprime.pow_left (IsCoprime.symm oA.isCoprime_two)))
      (by rw [pow_mul'] at h; linear_combination (-1 : ℤ) * h)
    simp [A0, B0] at this
  by_cases hqn : q ∣ n
  · obtain ⟨j, rfl⟩ := hqn
    have := knownq (2 ^ j) (-B) A
      (IsCoprime.neg_right (IsCoprime.pow_left (IsCoprime.symm oB.isCoprime_two)))
      (by rw [pow_mul'] at h; rcases hq with rfl | rfl <;> linear_combination (-1 : ℤ) * h)
    simp [A0, B0] at this
  have n3B : ¬ (3 : ℤ) ∣ B := fun hB3 => h3 (three_dvd_of (by omega) h hB3)
  obtain ⟨e, he, β, σ, hσ, hrel⟩ :=
    descent_cubic q hq A B n oA h3 n3B (by linear_combination (-1 : ℤ) * h)
  have hn' : n = 3 * q * (n / (3 * q)) + n % (3 * q) := (Nat.div_add_mod n _).symm
  set k := n / (3 * q)
  set s := n % (3 * q)
  rw [hn'] at h hrel
  have hs3 : s % 3 ≠ 0 := by
    intro h0; apply h3; rw [hn']; exact Nat.dvd_add (Dvd.dvd.mul_right (Dvd.intro q rfl) k)
      (Nat.dvd_of_mod_eq_zero h0)
  have hsq : s % q ≠ 0 := by
    intro h0; apply hqn; rw [hn']; exact Nat.dvd_add
      (Dvd.dvd.mul_right (Dvd.intro_left 3 rfl) k) (Nat.dvd_of_mod_eq_zero h0)
  have hslt : s < 3 * q := Nat.mod_lt _ (by omega)
  by_cases hs1 : s = 1
  · rw [hs1] at h
    have hk : 1 ≤ k := by
      by_contra hk0
      have hk0' : k = 0 := Nat.lt_one_iff.mp (not_le.mp hk0)
      rw [hk0', hs1, mul_zero, zero_add] at hn'
      omega
    exact chab k hk h
  exact sieve s hs3 hsq hslt hs1 e he k β σ hσ h hrel

/-- **Theorem (q = 5).** `A³ + B⁵ = 2ⁿ` has no solutions with `gcd(A, B) = 1`,
`|A|, |B| > 1`, `n ≥ 2`. -/
theorem x3_y5_ne_pow_two (A B : ℤ) (n : ℕ) (hc : IsCoprime A B) (hA : 1 < |A|)
    (hB : 1 < |B|) (hn : 2 ≤ n) : A ^ 3 + B ^ 5 ≠ 2 ^ n := by
  intro h
  refine main_q 5 (Or.inl rfl) A B n hc hA hB hn bruin_335 poonen_553 ?_ ?_ h
  · intro k hk
    have oAB := odd_of_sol (by norm_num) hc (by omega) h
    exact chabauty_q5 A B k hk oAB.1 oAB.2
  · intro s h3 h5 hlt h1 e he k β σ hσ hs hrel
    have hmem : s ∈ [2, 4, 7, 8, 11, 13, 14] := by
      simp only [List.mem_cons, List.mem_nil_iff, or_false]; omega
    rcases sieve5 s hmem e he with K | K
    · exact kill_contra (by decide) T25_ok 13 (by decide) he hσ hs hrel K
    · exact kill_contra (by decide) T31_ok 16 (by decide) he hσ hs hrel K

/-- **Theorem (q = 7).** `A³ + B⁷ = 2ⁿ` has no solutions with `gcd(A, B) = 1`,
`|A|, |B| > 1`, `n ≥ 2`. -/
theorem x3_y7_ne_pow_two (A B : ℤ) (n : ℕ) (hc : IsCoprime A B) (hA : 1 < |A|)
    (hB : 1 < |B|) (hn : 2 ≤ n) : A ^ 3 + B ^ 7 ≠ 2 ^ n := by
  intro h
  refine main_q 7 (Or.inr rfl) A B n hc hA hB hn bbf_337 darmon_merel_773 ?_ ?_ h
  · intro k hk
    have oAB := odd_of_sol (by norm_num) hc (by omega) h
    exact chabauty_q7 A B k hk oAB.1 oAB.2
  · intro s h3 h7 hlt h1 e he k β σ hσ hs hrel
    have hmem : s ∈ [2, 4, 5, 8, 10, 11, 13, 16, 17, 19, 20] := by
      simp only [List.mem_cons, List.mem_nil_iff, or_false]; omega
    rcases sieve7 s hmem e he with K | K
    · exact kill_contra (by decide) T49_ok 25 (by decide) he hσ hs hrel K
    · exact kill_contra (by decide) T43_ok 22 (by decide) he hσ hs hrel K

end Beal

/-! Which axioms the main theorems depend on (printed during the build). -/
#print axioms Beal.x3_y5_ne_pow_two
#print axioms Beal.x3_y7_ne_pow_two
