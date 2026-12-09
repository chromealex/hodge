import Beal.Cyclic

/-!
# External inputs, stated as axioms

Everything in this project is proved in Lean **except the statements in this file**.
Each axiom is a published theorem or a computer-assisted result of the paper
`beal-search/paper/x3yq-2n.tex` whose proof is outside the reach of current Mathlib
(class groups of number fields, Jacobians of curves, Chabauty–Coleman).
`#print axioms` on the main theorem lists exactly which of them are used.

Notation: `monoC d n` is `θ^n` and `constC A` is `A` in `ℤ[θ] = ℤ[T]/(T^d - 2)`;
`mulC`, `powC` are multiplication and powers there (see `Beal/Cyclic.lean`).
-/

namespace Beal

/-- `ε = θ - 1`, a fundamental unit of `ℤ[∛2]`. -/
def εZ : Fin 3 → ℤ := ![-1, 1, 0]
/-- **Bruin** (Compositio 1999 / BBF Thm 1.1): `x³ + y³ = z⁵` has no primitive solution
with `xyz ≠ 0`. -/
axiom bruin_335 (x y z : ℤ) (hc : IsCoprime x y) (h : x ^ 3 + y ^ 3 = z ^ 5) :
    x * y * z = 0

/-- **Poonen** (Acta Arith. 1998): `x⁵ + y⁵ = z³` has no primitive solution with
`xyz ≠ 0`. -/
axiom poonen_553 (x y z : ℤ) (hc : IsCoprime x y) (h : x ^ 5 + y ^ 5 = z ^ 3) :
    x * y * z = 0

/-- **Bennett–Bruni–Freitas** (2015, Thm 1.1, all primes `3 ≤ p ≤ 10⁹`), case `p = 7`:
`x³ + y³ = z⁷` has no primitive solution with `xyz ≠ 0`. -/
axiom bbf_337 (x y z : ℤ) (hc : IsCoprime x y) (h : x ^ 3 + y ^ 3 = z ^ 7) :
    x * y * z = 0

/-- **Darmon–Merel** (Crelle 1997): `xⁿ + yⁿ = z³`, `n ≥ 3`, has no primitive solution with
`xyz ≠ 0`; case `n = 7`. -/
axiom darmon_merel_773 (x y z : ℤ) (hc : IsCoprime x y) (h : x ^ 7 + y ^ 7 = z ^ 3) :
    x * y * z = 0

/-- **Descent in `ℤ[∛2]`** (paper §3.1–3.3 and §6).  Inputs: `ℤ[∛2]` is the maximal order,
its class number is `1`, and its units are `±ε^ℤ` with `ε = θ - 1`.
If `A` is odd, `3 ∤ n`, `3 ∤ B` and `2^n - A³ = B^q` (`q = 5, 7`), then the conjugates of
`θ^n - A` are pairwise coprime, its norm is `B^q`, hence `θ^n - A = ± ε^e β^q`. -/
axiom descent_cubic (q : ℕ) (hq : q = 5 ∨ q = 7) (A B : ℤ) (n : ℕ) (hA : Odd A)
    (hn : ¬ 3 ∣ n) (hB : ¬ (3 : ℤ) ∣ B) (h : (2 : ℤ) ^ n - A ^ 3 = B ^ q) :
    ∃ e < q, ∃ (β : Fin 3 → ℤ) (σ : ℤ), (σ = 1 ∨ σ = -1) ∧
      monoC 3 n - constC A = σ • mulC (powC εZ e) (powC β q)

/-- **Rank 2 + Chabauty–Coleman at 2** (paper §4–5): the only rational point of
`C : x³ + y⁵ = 2` with `v₂(x/y²) ≥ 1` is `∞`.  For odd `A, B` and `k ≥ 1` the point
`(A/2^{5k}, B/2^{3k})` would be such a point. -/
axiom chabauty_q5 (A B : ℤ) (k : ℕ) (hk : 1 ≤ k) (hA : Odd A) (hB : Odd B) :
    A ^ 3 + B ^ 5 ≠ 2 ^ (15 * k + 1)

/-- **Rank 2 + Chabauty–Coleman at 2** (paper §6): the only rational point of
`C₇ : x³ + y⁷ = 2` with `v₂(y²/x) ≥ 1` is `∞`; the point `(A/2^{7k}, B/2^{3k})`
would be one. -/
axiom chabauty_q7 (A B : ℤ) (k : ℕ) (hk : 1 ≤ k) (hA : Odd A) (hB : Odd B) :
    A ^ 3 + B ^ 7 ≠ 2 ^ (21 * k + 1)

end Beal
