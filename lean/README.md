# Lean 4 formalisations

1. `Beal/`: `A³ + B⁵ = 2ⁿ` and `A³ + B⁷ = 2ⁿ` (paper `beal-search/paper/x3yq-2n.tex`).
2. `Atlas/`: the quartic-sixfold atlas of `paper4/sixfolds.tex` (main): 183 components,
   52419 persistent classes, all covered by complete-intersection supports (Theorem 3.1 (4)).

# 1. `A³ + B⁵ = 2ⁿ` and `A³ + B⁷ = 2ⁿ`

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

## Layout (Beal)

* `Beal/Cyclic.lean` — `R[T]/(T^d - 2)` in coordinates (`mulC`, `powC`, `monoC`), compatibility
  with ring maps and scalars.
* `Beal/Tables.lean` — bitmaps of `{c·β^p}` mod `m`, fast integer evaluation and its proof
  of correctness; only the *completeness* of a table is used, and it is checked by
  running over all `β`.
* `Beal/Reduce.lean` — reduction of a power relation modulo `m`.
* `Beal/Axioms.lean` — external inputs.
* `Beal/X3Yq.lean` — sieve, elementary lemmas, main theorems.

# 2. Quartic-sixfold atlas (`Atlas/`)

Definitions (`Atlas/Basic.lean`), all in `(ℤ/4)⁸`: `IsChar a` (all `aᵢ ≠ 0`), `deg a = ∑ aᵢ`
(type `(3,3)` ⇔ `deg a = 16`), `LV S = AddSubgroup.closure` of the exponent vectors of `S`,
`Persistent S a` ⇔ `a` is a character and every character of `a + L` and of `3a + L` has type
`(3,3)`.  This is the definition of `verification/atlas-general/components.py` (`Setting.P`).

Proved for every one of the 183 components:

* `persistent_iff` — persistence equals an explicit finite check; `L` is certified by a BFS
  spanning tree (every listed element is in `L`) plus closure under the generators (every
  element of `L` is listed), using `4y = 0` for the negation step;
* `atlas_cover` — every persistent character lies in `π·supp(t)` for one of the 14 CI types `t`
  and a permutation `π` of the coordinates, with `π·supp(t)` entirely persistent.  Lean
  enumerates all `14 · 8!` relabellings itself and finds the 5097 distinct ones of the paper;
* `atlas_count` (`Atlas/Count.lean`) — `∑_c #{persistent characters} = 52419`.

Inputs taken as data (`Atlas/Data.lean`, exported by `tools/export_atlas.py`): the list of the
183 components (their completeness is the separate search of `atlas-general`), and the 14
supports from Villaflor Loyola's period formula (not re-derived in Lean).  The geometric part
of Theorem 3.1 (Kloosterman's theorem, spreading) is not formalised.

No axioms besides Lean's standard ones and the `native_decide` certificates; the whole check
takes ~17 min on one core.

## Sextic sixfolds (`Atlas/Sextic.lean`)

Same definitions with `d = 6` (`(ℤ/6)⁸`, type `(3,3)` ⇔ `∑ aᵢ = 24`, units `{1, 5}`).
For each of the 771 components of `verification/diagonal/data/components_d6_n8.pkl.gz`:

* `persistent_iff` — persistence equals a certified finite check.  Certificate: BFS tree +
  closure for `L` (so `E = L`), coset representatives `R` with `x = R[k] + E[w]` for each of the
  38165 middle characters, and for each representative a full purity check of its coset or
  a witness of impurity (`pure_add`: purity is constant on cosets);
* `sextic_count` — the number of persistent characters equals the recorded one on every
  component, `2793771` in total.

## Sextic sixfolds: complete-intersection cover (`Atlas/SexticCI.lean`)

Blocks on disjoint sets of variables: pairs `∏_{z∈T}(x_i − z x_j)` (5 patterns of local support
`{(b, 6−b) : b ∈ T'}`), quadruples AS1/AS2/H (local supports of 4/8/6 characters) and the
six-variable Hesse block HH (36 characters).  A design is a partition of the 8 variables into
blocks (4 pairs; quadruple + 2 pairs; 2 quadruples; HH + pair); its support is the product of the
local supports (`boxCodes`, via `List.sections`).

* `sextic_ci_cover` — on each of the 771 components there is a duplicate-free list of
  `ciCount[c]` character codes, each in the support of a valid design whose *whole* support is
  persistent (`CICovered`); in total **2135365** classes, all persistent classes on **34**
  components.
* Certificates (`Atlas/SexticCIData.lean`, ~100k designs) come from the untrusted generator
  `tools/gen_sextic_ci.py`; Lean decodes them, rebuilds a witness table, and checks every
  design's validity and full support plus, for each covered class, the witness tuple.

Not formalised (external inputs): that the support of the CI threefold of a design is this
product (Villaflor Loyola's formula, checked with Singular in `ci6_supports.py`), and that a CI
with persistent support deforms over the component (Kloosterman, Thm 4.14), i.e. that covered
classes are algebraic on every smooth member.

Note: `ci6_cover_10009.txt` and paper4 give 2134645; that file predates the HH block.  The
current `ci6_cover.py` gives the same per-component counts as Lean (the 720 extra classes sit
on 5 components, 144 each, all from HH + pair designs); the 34 full components are unchanged.

The remaining criteria (QB, QS, J3, JF, PFT, LV/KN/CU/DC/FC, FH, FP, JW, CR) are not formalised.

## Build

```
cd lean
lake exe cache get     # Mathlib cache
lake build             # the native_decide certificates take ~20-30 min on one core
```
