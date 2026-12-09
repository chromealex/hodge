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

## Sources
- Vial, Algebraic cycles and fibrations, arXiv 1203.2650 (Thm 7.1, §7.2.2, Prop. 7.4–7.8).
- Laterveer, Algebraic varieties with small Chow groups, J. Math. Kyoto Univ. 38 (1998) 673–694.
- Otwinowska, C. R. Acad. Sci. 329 (1999) 51–56; Esnault–Levine–Viehweg, Duke 1997.
- Voisin, The generalized Hodge and Bloch conjectures are equivalent for general complete intersections II,
  J. Math. Sci. Univ. Tokyo 22 (2015) 491–517.
- Bai, Some motivic properties of Gushel–Mukai sixfolds, arXiv 2201.11175; Fu–Moonen, Algebraic cycles on GM varieties, EPIGA.
