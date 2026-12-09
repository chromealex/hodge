# Lean 4 formalisation: `A³ + B⁵ = 2ⁿ` and `A³ + B⁷ = 2ⁿ`

Formal check of Theorem 1 of `beal-search/paper/x3yq-2n.tex`:

> For `q ∈ {5, 7}` there are no integers `A, B, n` with `gcd(A, B) = 1`, `|A|, |B| > 1`,
> `n ≥ 2` and `A³ + B^q = 2ⁿ`.

Main statements: `Beal.x3_y5_ne_pow_two`, `Beal.x3_y7_ne_pow_two` in `Beal/X3Yq.lean`.
Lean `v4.36.0`, Mathlib `v4.36.0`.

## What is proved in Lean and what is assumed

Proved in Lean (no `sorry`):

* parity (`A`, `B` odd) and `3 ∣ B → 3 ∣ n` (computation in `ZMod 9`);
* the reduction of `n` modulo `3q` and the splitting into the cases
  `3 ∣ n`, `q ∣ n`, `n ≡ 1 (mod 3q)`, other residues;
* the passage from a relation `θⁿ - A = ±εᵉβ^q` in `ℤ[∛2]` to a relation in
  `(ℤ/m)[θ]` after untwisting by `2^k` (`Beal/Reduce.lean`);
* **the whole sieve**: every residue `s ≢ 1 (mod 3q)` and every unit label `e` is
  impossible modulo `25` or `31` (`q = 5`), resp. `49` or `43` (`q = 7`).
  This is a finite computation over all `x, y ∈ ℤ/m` and all `β ∈ (ℤ/m)³`
  (up to `49³ = 117 649` elements per label), checked with `native_decide`.

Assumed (the `axiom`s in `Beal/Axioms.lean`; `#print axioms` at the end of
`Beal/X3Yq.lean` lists exactly which ones each theorem uses):

| axiom | content | source |
|---|---|---|
| `bruin_335` | `x³ + y³ = z⁵` primitive ⇒ `xyz = 0` | Bruin |
| `poonen_553` | `x⁵ + y⁵ = z³` primitive ⇒ `xyz = 0` | Poonen 1998 |
| `bbf_337` | `x³ + y³ = z⁷` primitive ⇒ `xyz = 0` | Bennett–Bruni–Freitas, Thm 1.1 |
| `darmon_merel_773` | `x⁷ + y⁷ = z³` primitive ⇒ `xyz = 0` | Darmon–Merel 1997 |
| `descent_cubic` | `θⁿ - A = ±εᵉβ^q` in `ℤ[∛2]` | `h(ℚ(∛2)) = 1`, `ε = θ - 1` fundamental unit |
| `chabauty_q5` | no `A³ + B⁵ = 2^{15k+1}`, `k ≥ 1`, `A, B` odd | paper §4–5 (rank 2 + Chabauty at 2) |
| `chabauty_q7` | no `A³ + B⁷ = 2^{21k+1}`, `k ≥ 1`, `A, B` odd | paper §6 |

The two Chabauty axioms are the deep, computer-assisted part of the paper (Selmer bound,
explicit divisors, 2-adic logarithms); Mathlib has no Jacobians or Coleman integration,
so they cannot be formalised today.

Trusted base besides the axioms: the Lean kernel, and the Lean compiler for the
`native_decide` steps (`Lean.ofReduceBool` appears in `#print axioms`).

### Remark: the quintic field is not needed

The paper's sieve uses both `ℚ(∛2)` (fifth/seventh powers) and `ℚ(⁵√2)`, `ℚ(⁷√2)` (cubes),
modulo `9, 25, 29` and `9, 49, 43`.  The formal sieve uses only `ℚ(∛2)`: moduli `25, 31`
already kill every residue `s ≠ 1` for `q = 5`, and `49, 43` for `q = 7`.
So the descent in `ℚ(⁵√2)` / `ℚ(⁷√2)` (class numbers, units modulo cubes) can be dropped
from the paper's proof.

## Layout

* `Beal/Cyclic.lean` — `R[T]/(T^d - 2)` in coordinates (`mulC`, `powC`, `monoC`), compatibility
  with ring maps and scalars.
* `Beal/Tables.lean` — bitmaps of `{c·β^p}` mod `m`, fast integer evaluation and its proof
  of correctness; only the *completeness* of a table is used, and it is checked by
  running over all `β`.
* `Beal/Reduce.lean` — reduction of a power relation modulo `m`.
* `Beal/Axioms.lean` — external inputs.
* `Beal/X3Yq.lean` — sieve, elementary lemmas, main theorems.

## Build

```
cd lean
lake exe cache get     # Mathlib cache
lake build             # the native_decide certificates take ~20-30 min on one core
```
