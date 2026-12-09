# HC for Fano / rationally connected sixfolds: what is known, where the wall is, what our families give

Thread "Разведать HC для шестимерных Фано", 2026-12-09. Status: survey + one computation; NOT independently reviewed.

## 1. Why the fourfold engine stops at dimension 4

Our engine: symmetry -> quotient Y -> Y rationally connected (RC) -> every Hodge class of Y algebraic.
The last arrow is a theorem only in dimension <= 4 (Bloch–Srinivas 1983, Conte–Murre 1978 for uniruled fourfolds).
For an RC variety Y of dimension 6 what is known unconditionally:

| degree | status for RC (even: CH_0(Y_Ω) supported on a threefold) |
|---|---|
| H^2, H^10 | Lefschetz (1,1) + curves: always |
| H^4 | Bloch–Srinivas: CH_0 supported on dim <= 3 => HC for codim-2 classes |
| H^8 | hard Lefschetz L: H^4 -> H^8 is an isomorphism of Hodge structures, L of an algebraic class is algebraic |
| **H^6 (Hodge classes of type (3,3))** | **open in general** |

Decomposition of the diagonal (Bloch–Srinivas) gives N^1 H^6 = H^6: H^6(Y) comes from H^4 of a resolved divisor
(a fivefold), i.e. HC on H^6(Y) is reduced to HC for codim-2 classes on an arbitrary fivefold: no gain. So for sixfolds
"Fano" alone buys nothing in the middle degree. A sextic sixfold in P^7 is itself Fano (K = -2H) and HC for it is open.

## 2. The known sufficient criterion (Laterveer 1998; Vial 2013, Thm 7.1)

**Theorem (Laterveer, J. Math. Kyoto Univ. 38 (1998); in Vial, "Algebraic cycles and fibrations", Thm 7.1, n = 3).**
Let Y be smooth projective of dimension 6. If CH_0(Y_Ω)_Q is supported on a threefold and CH_1(Y_Ω)_Q is supported
on a fourfold (Ω a universal domain), then Y satisfies the Hodge conjecture.

Mechanism: the generalized decomposition of the diagonal sends H^6(Y) through H^6 of a threefold, H^6 of a fourfold
(dual to H^2) and H^2 of a resolved codim-2 subvariety; all three satisfy HC by Lefschetz (1,1).
**Necessary Hodge condition** (same decomposition): H^6(Y) has Hodge level <= 2, i.e. h^{6,0} = h^{5,1} = 0
(H^6 "of K3 type" or Hodge–Tate). Equivalently: HC on H^6(Y) follows from the *generalized* Hodge conjecture
"H^6(Y) has geometric coniveau 2" — this is exactly what is open beyond the examples below.

### Fano sixfolds where HC is known (all via this criterion)
- **cubic sixfolds** (and cubic hypersurfaces of dimension <= 8): CH_1(Y)_Q = Q for dim >= 5 (ELV/Otwinowska;
  Vial §7.2.2; Voisin, J. Math. Sci. Univ. Tokyo 22 (2015) cites "cubic hypersurfaces of dimension <= 8" as known).
- **complete intersections of 2 or 3 quadrics** of dimension 6 (ELV: Σ binom(d_i+1, 2) <= N gives CH_1 = Q).
- **Gushel–Mukai sixfolds**: CH_0^hom = CH_1^hom = 0 (Bai, arXiv 2201.11175, Thm 5.1); GHC for all GM varieties
  (Fu–Moonen, EPIGA). H^6 is of K3 type: this is the model case "K3-type middle cohomology + small CH_1".
- fibrations with quadric / cubic / cellular fibres over low-dimensional bases (Vial, Prop. 7.4–7.8).
- toric, homogeneous, cellular: trivial.

### Where it is open
- **quartic sixfolds**: h^{5,1} = 1 (Griffiths residue: R_0), so CH_1 is *not* supported on a fourfold
  (the criterion's necessary condition fails). HC open (Fermat quartic: Shioda/Ran).
- quintic and sextic sixfolds (h^{5,1} large): open. Cubic ∩ quadric sixfold in P^8: Hodge level 2 (Griffiths),
  CH_1 not covered by ELV; Vial Prop. 7.7 treats (2,3) fibres over a curve — whether it covers the sixfold itself:
  TO CHECK.
- Voisin (loc. cit., Thm 0.6, 3.3) proves the converse direction (geometric coniveau => small Chow groups, also
  G-equivariantly, for hypersurfaces in varieties with trivial Chow groups). It does not produce coniveau.

## 3. What this means for our monomial sixfold families (`level_test.py`)

For a family X_s ⊂ P^7 of degree d with monomial set S and a persistent character a, let
H_a = {g ∈ (Z/d)^8 : g·m = 0 (m ∈ S), g·a = 0} and Y_a = X_s/H_a. By Pontryagin duality
H^6_prim(Y_a) = span{e_b : b a character in the subgroup <S, a>}, type q = Σb/d − 1, constant in s.
Y_a is a quotient of a Fano hypersurface (d <= 7), so CH_0(Y_a) = Q. The rational Hodge class of the Galois orbit
of a lies in H^6(Y_a). Laterveer's criterion for Y_a needs (i) no b ∈ <S,a> of type q ∈ {0,1,5,6} — computable —
and (ii) CH_1(Y_a,Ω)_Q supported on a fourfold — the open geometric step.

Results (J = Shioda–Katsura pieces from atlas-general; "level<=2" = condition (i)):

| d | components | persistent classes | J | pass (i) | J ∪ (i) | components fully in J ∪ (i) |
|---|---|---|---|---|---|---|
| 3 | 9 | 418 | 258 | 418 | 418 | 9 (and here (ii) holds: HC for cubic sixfolds is known) |
| 4 | 183 | 52419 | 31523 | 47441 | 50629 | 173 |
| 5 | 9 | 9904 | 4000 | 6352 | 6928 | 5 |

For d = 4 condition (i) fails exactly when (1,...,1) ∈ <S, a> (the unique (5,1) character), e.g. S ∋ x0x1x2x3, x4x5x6x7.
Per-component tables: `level_d{d}_n8.txt`.

**Consequences.**
1. d = 3 sixfold atlas: **9/9 components, 418/418 classes: HC for every smooth member** — by the literature
   (Laterveer + CH_1 = Q for cubics), not by us. This corrects atlas-general/README (it said "cubic sixfolds open").
2. d = 4: 1790 classes (52419 − 50629) are obstructed for the diagonal-quotient route; any proof for them must use
   non-diagonal symmetry or something else. For the other 47441, the route is not obstructed Hodge-theoretically, but
   condition (ii) is a GHC/Bloch-type statement for a K3-type piece and is NOT proved here.

## 4. Proposed subtask (realistic) and status

**Target: prove (ii) for one d = 4 quotient Y_a, i.e. CH_1(Y_a) supported on a fourfold.** Tools that do this in the
known cases: (a) many low-degree subvarieties through a point (ELV) — fails for quartics as a whole, but may hold
H_a-equivariantly; (b) an explicit fibration of Y_a (or a birational model) by quadrics/cubics over a base of
dim <= 3 (Vial); (c) an EPW/K3-type correspondence as for GM sixfolds (Bai). The cheapest first check is (b):
Y_a = X/H_a is a hypersurface in the toric variety P^7/H_a; when H_a contains μ_4 or μ_2 on a single variable the
quotient has a "y = x^2" or "y = x^4" coordinate and Y_a becomes a weighted hypersurface in which some variables enter
only in low degree — a quadric/cubic bundle structure over a projection. Next step: enumerate H_a for the 47441
classes, write the weighted model of Y_a, and list those where some projection makes Y_a a quadric (or cubic) bundle
over a base of dimension <= 3. Not started beyond (i).

Honest expectation: (ii) for a genuine quartic-sixfold quotient would be a new result on Chow groups (Bloch-type);
the chance for a random component is low, but a quadric-bundle model would make it routine.

## 5. Criterion QB: quadric-bundle quotients (unconditional; `quadric_bundle.py`)

**Proposition QB.** Let d be even, h = d/2, X_s = {Σ x_i^d + Σ_{m∈S} s_m x^m = 0} ⊂ P^7 smooth, and J ⊂ {0..7} with
|J| ≥ 4 such that every m ∈ S has m_j ∈ {0, h} for j ∈ J. Let K = μ_h^J act by x_j ↦ ζ x_j (j ∈ J), ζ^h = 1.
Assume the constant quadratic form Q0(y) = Σ_{j∈J} y_j^2 + Σ_{m = x_j^h x_k^h, j,k∈J} s_m y_j y_k has rank ≥ 4
(true near the Fermat point). Then every Hodge class in H^6(X_s, Q)^K is algebraic. In particular, every persistent
character a with a_j = h for all j ∈ J gives algebraic classes on X_s.

*Proof.* (1) Y = X_s/K is the hypersurface {G = 0} ⊂ P(1^{8−|J|}, h^{|J|}), y_j = x_j^h, and G has degree ≤ 2 in the y's:
x_j^d = y_j^2, a monomial of S contributes y_j y_k, y_j·(x-part) or a pure x-part. (2) Let W → P^{7−|J|} be the
weighted blow-up of P(1,…,h,…) along P(h^{|J|}) = {x = 0}: a P^{|J|}-bundle (coordinates y and a scaling t).
The strict transform Ŷ = {Q0(y) + t·L_b(y) + t^2 c_b = 0} ⊂ W is projective, maps birationally onto Y and surjects onto
B = P^{7−|J|} (dim ≤ 3); every closed fibre is a quadric of rank ≥ 4 in P^{|J|}, hence irreducible of dim ≥ 3 with
CH_0 = CH_1 = Q (smooth: classical; rank 4 in P^4: cone over P^1×P^1, CH_k(cone) = CH_{k−1}(base)). Same over Ω.
(3) Vial, Thm 6.10 (no smoothness or flatness needed): CH_0(Ŷ_Ω), CH_1(Ŷ_Ω) have niveau ≤ dim B ≤ 3; pushing forward,
the same for Y_Ω; and CH_i(Y)_Q = CH_i(X_s)_Q^K (finite quotient). (4) Laterveer/Vial Thm 7.1 for the Chow motive
(X_s, π_K), π_K = |K|^{-1} Σ_{g∈K} Γ_g: the decomposition of the projector π_K (instead of Δ) is obtained by the same
Bloch–Srinivas iteration, using π_K∘π_K = π_K; it gives HC for π_K H^6(X_s) = H^6(X_s)^K. ∎
Reviewer: check (4) (motivic form of Thm 7.1) and the fibre claim in (2) at points where L_b, c_b vanish.

**Sanity.** H^6(X)^K has Hodge level ≤ 2: an invariant b has b_j = h on J, so Σb ≥ 4h + 4 > d + … — for d = 4,
Σb ≥ 12 > 8: no (5,1). Consistent with §3.

**Coverage, quartic sixfold atlas (d = 4):**

| persistent classes | J | QB | QB not in J | J ∪ QB | components fully covered |
|---|---|---|---|---|---|
| 52419 | 31523 | 9114 | **2834** | 34357 | **76** (J alone: 61) |

Example (component 22000000 10111000): with y1 = x1^2, y5..y7 = x5^2..x7^2 the quotient is
y1^2 + s1 x0^2 y1 + y5^2 + y6^2 + y7^2 + (x0^4 + x2^4 + x3^4 + x4^4 + s2 x0x2x3x4) = 0, a quadric bundle over P^3.
Per-component table: `qb_d4_n8.txt`.

**What this does and does not do.** It is a genuinely sixfold-dimensional mechanism ("symmetry → quotient → quadric
bundle over a ≤3-dimensional base → small CH_1 → HC"), the exact analogue of our fourfold engine, and unconditional.
It covers only classes with ≥ 4 coordinates equal to d/2, so it never touches the K3/CY-type "hard" part
(the (5,1) piece and classes mixing it). Novelty: the ingredients (Vial's fibration theorem, Laterveer) are known;
the application to monomial/Fermat-type sixfold quotients — not found in a quick search; possibly folklore.

Next for this route: (a) d = 6 sextic sixfolds (a_j = 3, m_j ∈ {0,3}; components on the Mac); (b) cubic bundles
(d = 6, y = x^2, |J| ≥ 6, fibres cubic fivefolds, CH_1 = Q — needs care for singular cubics); (c) twisted J
(diagonal reflections x_i ↦ c x_j from Lemma R give more "square" coordinates after a linear change).

## Sources
- Vial, Algebraic cycles and fibrations, arXiv 1203.2650 (Thm 7.1, §7.2.2, Prop. 7.4–7.8).
- Laterveer, Algebraic varieties with small Chow groups, J. Math. Kyoto Univ. 38 (1998) 673–694.
- Otwinowska, C. R. Acad. Sci. 329 (1999) 51–56; Esnault–Levine–Viehweg, Duke 1997.
- Voisin, The generalized Hodge and Bloch conjectures are equivalent for general complete intersections II,
  J. Math. Sci. Univ. Tokyo 22 (2015) 491–517.
- Bai, Some motivic properties of Gushel–Mukai sixfolds, arXiv 2201.11175; Fu–Moonen, Algebraic cycles on GM varieties, EPIGA.

## 6. Sextic sixfolds (d = 6, n = 8), computed on the Mac (2026-12-09)

Components file and full tables: Mac `/Volumes/KINGSTON/Hodge/fano6-results/` (qb_d6_n8.txt, level_d6_n8.txt;
components_d6_n8.pkl in atlas-general-results/). First lines:
- `d=6 n=8: components 771 {'P': 2793771, 'J': 1531471, 'QB': 65124, 'JQB': 1555211, 'full': 179, 'newQB': 23740}`
- `d=6 n=8: components 771; bad characters 660; {'P': 2793771, 'J': 1531471, 'pass_': 2388899, 'passJ': 2502563, 'full': 496}`
352 components have J ∪ QB = 0. QB is a small addition for sextics (0.85% of classes).
