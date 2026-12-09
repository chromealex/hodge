# Smoothness of the Hodge locus of CI surfaces in sextic fourfolds: what is known (2026-12-09)

Question asked: for which multidegrees (d1, d2, d3) and which points is the Hodge locus of a complete-intersection
(CI) surface in a sextic fourfold X in P^5 smooth? All 14 types tested in `hl_smooth.py` gave dim V = dim T.

## Answer: always, and this is a published theorem

**Kloosterman, arXiv:2104.14845, Thm 1.1 and Thm 4.14** (simplifying **Dan, arXiv:1404.7519**). Let Y in P^{2k+1}
be *any* smooth hypersurface of degree e >= 3 containing a k-dimensional complete intersection scheme
Z = {P_1 = ... = P_{k+1} = 0} of multidegree (d_1, ..., d_{k+1}) with 1 <= d_i <= e - 1, Y = sum P_i Q_i. Then

- (Lemma 4.12) the Zariski tangent space of NL([Z]_prim) at Y is I_e, where I = (P_1, ..., P_{k+1}, Q_1, ..., Q_{k+1});
- NL([Z]_prim) is smooth at Y, and its component through Y equals the locus of smooth hypersurfaces containing a
  CI of multidegree (d_1, ..., d_{k+1}).

No genericity of Y is assumed, so it applies at the Fermat point and at any of its torus/permutation images.
Z need not be reduced or irreducible: only a regular sequence P_1, ..., P_{k+1} is used.

For k = 2, e = 6 this is exactly the statement "dim V = dim T" of `hl_smooth.py`: J_6 is contained in I_6 (the partials of
sum A_i B_i lie in I), so V = I_6, and T = I_6 by Lemma 4.12. So **every** CI surface with d_i <= 5 on **every** smooth
sextic fourfold has a smooth Hodge locus. The degrees of the 14 tested types (computed 2026-12-09) are all inside:

| types | multidegree (d1, d2, d3) |
|---|---|
| I, C, PTS, LWC, LWD, CC, CP, PP, CP2 | (2, 2, 3) |
| II | (1, 3, 2) |
| CP1, TP1 | (2, 1, 3) |
| CP3 | (2, 3, 3) |
| QP | (2, 4, 3) |

(d_i = 6 means a B_i is constant; then Z is linked to a CI of smaller degree, Kloosterman Lemma 4.3.)

Older layers of the same fact:
- Bloch (1972): the variational Hodge conjecture holds for semiregular cycles; Buchweitz-Flenner extend it.
- Steenbrink: complete intersections in a hypersurface are semiregular, so the variational HC holds for [Z].
- Dan, arXiv:1404.7519, Thm 1.1: closure of NL(a[Z]) is a component of the CI-containing locus (any smooth X, d > deg Z
  in his normalisation); reducedness only for curves on surfaces.
- Movasati-Villaflor (Periods of linear cycles, arXiv:1705.00084) and Villaflor (arXiv:2001.01019): Fermat-specific results,
  mostly linear cycles and type (1, ..., 1, 2); Villaflor 1812.03964 gives the formula P_[Z] = det Jac used in our code.

## Consequences for this repository

1. The deformation step of the census (`hl_smooth.py`, HL-SMOOTH.md) is a theorem; the mod-p certificate is a consistency check
   of Kloosterman's Lemma 4.12, not new mathematics. A future write-up should cite Kloosterman Thm 4.14 for it.
2. That step no longer needs the Villaflor formula: T = I_6 is proved directly. Villaflor is still used to find the
   **support** of [Z] (which Fermat characters it hits), which decides persistence.
3. Novelty of the catalog results lies only in (a) constructing the cycles and (b) the persistence/support bookkeeping,
   not in the smoothness of their Hodge loci.
4. As noted in catalog-new-cycle-types, the bottleneck is support, not deformation. The theorem makes that sharp: a persistent
   class that is not covered must be either a combination of CI classes whose parts are not persistent, or a non-CI class.

## Where the open problems actually are

- **Linear combinations.** Kloosterman, arXiv:2312.12363 (Rend. Circ. Mat. Palermo 2025 version, Thm 1.5): for CI cycles Y1, Y2
  with Y1 ∩ Y2 a CI and a degree inequality, NL([Y1] + c[Y2]) = NL([Y1]) ∩ NL([Y2]) for all but finitely many c. In that regime a
  combination of non-persistent CI classes is **never** persistent, so such combinations cannot fill the gaps. The gaps need either
  the finitely many exceptional c, configurations outside the theorem (split type, small k: Thm 1.3-1.4 there show NL of the sum can
  be strictly bigger), or a single CI scheme Z = Z1 ∪ Z2 (reducible CI, e.g. A_1 = l l'), which Thm 4.14 covers directly.
- **Joins.** Duque Franco-Villaflor, arXiv:2312.17222: P_J = P_{Z1} P_{Z2} for joins; fake linear cycles with non-reduced or
  singular Hodge loci exist for n = 4, d = 6. This is the known source of non-smooth Hodge loci through Fermat.
- **Non-CI surfaces** (e.g. on the mu_2 / mu_3 quotients y^2 + G = 0, z^3 + G = 0): no general smoothness theorem; semiregularity
  must be checked case by case.

See PROOFS.md for the one-step argument "persistent support + Thm 4.14 => algebraic on the very general member".
