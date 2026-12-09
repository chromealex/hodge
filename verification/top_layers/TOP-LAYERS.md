# Top layers of the Hodge locus of sextic fourfolds through the Fermat point

Goal (atlas program, `atlas/ATLAS.md`): find the Hodge-locus components of **smallest codimension** that pass through the
Fermat sextic fourfold X0, and prove the Hodge conjecture (HC) for their very general member. The catalog families of
`CATALOG.md` sit deep (codimension 400+); this file covers the other end of the stratification.

Scripts (this folder): `fermat_tangent.py` (tangent codimension r(lambda), exact mod p), `second_order_class.py`
(quadratic obstructions for an arbitrary class), `census_two_planes.py`, `catalog_top_layers.py`.

## 1. Tool: tangent codimension of a class at X0

For a Hodge class lambda of X0 with polynomial P_lambda in R_12 (R = C[x]/(x_i^5); Villaflor Loyola: for a CI cycle
{A1=A2=A3=0}, F0 = sum A_i B_i, P = det Jac(A, B) up to a universal constant),

    T_lambda = {G in S_6 : G P_lambda = 0 in R_18},   r(lambda) = codim T_lambda = rank(G -> G P_lambda).

r(lambda) is a lower bound for the codimension of every component of HL(lambda) through X0. Computed modulo p = 10009
(p = 1 mod 12): rank_p <= rank_0, so r_p <= r_0 and dim T_p >= dim T_0.

**Normalisation of a plane class.** For the plane {x_i = eta x_j for (i,j) in sigma}, eta^6 = -1,
P = sgn(sigma) prod (6 eta) prod_pairs (x_i^5 - (eta x_j)^5)/(x_i - eta x_j). The sign of the pairing permutation and the
factor 6 eta are needed when adding plane classes: with them, [P] + [P'] for two planes of *different* pairings meeting in a
line has r = 32 (a quadric), while [P] - [P'] has r = 33.

**Certificate of smoothness.** If an explicit irreducible locus N of sextics containing a cycle Z (with [Z] = lambda) has
dim N >= 462 - r_p, then dim N <= dim HL(lambda) <= dim T_0 <= dim T_p = 462 - r_p <= dim N. So HL(lambda) is smooth at X0
and equals N near X0: N is a Hodge-locus component through X0, of codimension exactly r.

## 2. The components found (codimension in the space of sextics, equivalently in moduli)

| codim | cycle Z on the very general member | Z on X0 (degenerate) | r at X0 | dim N by count | smooth at X0 |
|---|---|---|---|---|---|
| 19 | plane | plane | 19 | 28 - 9 | yes (known) |
| 32 | quadric surface (CI (1,1,2)); same locus as quartic surfaces (1,1,4), linked in the P^3 | two planes through a line (r = 32 also for two pairings) | 32 | 49 - 17 | **yes**, dim V = dim T = 430 |
| 37 | cubic surface in a P^3 (CI (1,1,3)) | three planes through a line | 37 | 64 - 27 | **yes**, dim V = dim T = 425 |
| 38 | two planes meeting in a point | same | 38 | 55 - 17 | **yes** |
| 38 | two disjoint planes | same | 38 | 56 - 18 | **yes** |

(The locus of two planes through a line has codimension 35 but lies inside the quadric locus, so it is not a component for
[P] + [P'].)

Certificate (`certify_components.py`): dim V = 462 - r_p, where V is the image of the differential of a parametrisation of N:
V = (A, B)_6 + J_6 for the CI types (as in `HL-SMOOTH.md`), V = (I)_6 + J_6 with I = (h, a_i b_j) or I_1 I_2 for the plane pairs.
Then dim V <= dim N <= dim HL <= dim T_0 <= 462 - r_p = dim V.

Novelty: smoothness for CI types is Kloosterman (arXiv 2104.14845, Lemma 4.12, Thm 4.14), for sums of planes very likely
Kloosterman 2312.12363 Thm 1.5; Duque–Villaflor (2312.17222) show non-reduced/reducible loci for joins and fake cycles at
n = 4, d = 6 but give no codimensions. What is new here is the explicit list through X0 and §4, §5, §6.

## 3. HC for the very general member of these components

This is **known**: Otwinowska–Saito, *Monodromy of a family of hypersurfaces containing a given subvariety*
(Ann. Sci. ENS 2005, arXiv math/0404469), Theorem 0.4 and Corollary 0.5. Take Y = P^5, Z a surface with I_Z(delta) globally
generated and condition (0.1) (dim Z_{j} + j <= 4). If d >= delta + 2, the Hodge classes in H^4 of a general sextic X
containing Z are spanned by h^2 and the classes of the components of Z. Here delta = 1 (plane), 2 (quadric, pairs of planes),
3 (cubic surface), and d = 6. So HC holds for the very general member of all five components. Our input is only the
identification of these loci as smooth Hodge-locus components through X0.

## 4. Which catalog families lie in the top layers (`catalog_top_layers.py`)

A family Phi_M lies in the component of a class lambda near X0 iff lambda persists on Phi_M (support in P(M)), because
HL(lambda) is smooth there. Results over the 221 catalog families:

- **6** families lie in the plane locus: a whole 125-character block of a pairing is persistent. These are the binary-block
  (join-type) families, e.g. Fermat + s x4^3 x5^3 (1337 classes).
- **27 more** lie in the quadric locus (support 50: the planes x_i = +-eta x_j, a quadric x_i^2 - eta^2 x_j^2 in a P^3) or in
  the cubic-surface locus (support 25: x_i^3 - eta^3 x_j^3). Example: Fermat + s x3^2 x4^2 x5^2 (1062 classes) contains a
  quadric class; Fermat + s x4^3x5^3 + x3^3x5^3 + x3^3x4^3 (661) contains a cubic-surface class.
- The other 188, including the Dwork pencil, lie in none of these five components.

So for 33 catalog families the very general member contains a plane, a quadric or a cubic surface deforming the Fermat
configuration. This gives algebraic classes on them for free, but does not by itself cover all their persistent classes.

## 5. Fake linear cycles: tangent codimension 19, but obstructed

For d = 6 the classes of Aljovin–Movasati–Villaflor (*On fake linear cycles inside Fermat varieties*, ANT 2023,
arXiv 2112.14818) have P = c prod (x_{2j}^5 - (c_j x_{2j+1})^5)/(x_{2j} - c_j x_{2j+1}) with c_j^6 != -1. They are rational
Hodge classes with r = 19 (the minimum), but not linear cycles. The paper proves the Hodge locus is non-reduced at X0 and
does not give its reduced dimension. Villaflor's codim >= 32 bound for non-linear components (arXiv 2001.01019, Thm 3)
excludes d = 3, 4, 6. **So for sextics it is open whether a component of codimension 20..31 passes through X0.**

What we computed (`second_order_class.py`, floating point, c_j = i (1 + 4 sqrt(-3))/7):

- Method check: for a true plane, and for the true quadric class [P] + [P'], all second-order obstructions vanish
  (|q| < 1e-12), as they must for smooth loci. For "fake quadrics" [P] + 3[P'] and [P] - [P'] (r = 32) they do not vanish.
- Fake linear cycle: T has dimension 407 in the 426-dimensional slice. The quadratic obstructions, projected to coker L,
  span **147** independent forms. Their common radical has dimension **260**. Directions of the join family
  f0(x0,x1) + f1(x2,x3) + f2(x4,x5) are unobstructed at second order (the class stays Hodge there). At a generic such
  direction, the second-order cone has Zariski tangent dimension <= 353.

Not yet proved: the reduced dimension of HL(lambda_fake) at X0. A bound dim <= 393 (codim >= 33) would settle that fake
linear cycles do not give a component of codimension < 32 through X0.

**Update:** see `GAP-20-31.md`: exact second order shows codim C2 >= 32 (>= 37, >= 39 for some types) for all tested fake classes.

## 6. Census of two-plane classes (`census_two_planes.py`)

lambda = [P1] + s [P2] with P1 fixed and P2 any of the other 3239 Fermat planes, s in {1, -1, 2} (11 min, exact mod p):

| P1 ∩ P2 | planes | s = +1 | s = -1 | s = +2 |
|---|---|---|---|---|
| empty | 2465 | r = 38 | 38 | 38 |
| point | 723 | 38 | 38 | 38 |
| line | 51 | 32 (all) | 32 (15 same pairing), 33 (36) | 32 (15), 33 (36) |

**No two-plane class has r between 20 and 31.** The true quadric class (s = +1) always gives 32. Wrong combinations for planes of
the same pairing also give r = 32, but they are obstructed at second order ("fake quadrics", §5), so their reduced locus is
smaller. Pure tensor classes v1 (x) v2 (x) v3 over one pairing give r in {19, 32, 37, 71, 141}; again nothing in 20..31.

## Honest limits

- The table in §2 lists components found, not a proof that nothing else has codimension <= 38 through X0. Classes in our
  censuses with r < 32 are only the linear cycles and the fake linear cycles.
- Fermat-type CI loci at codim 32/37/38 are smooth at X0 by an exact mod-p certificate. The persistence statements of §4 use
  the Taylor criterion (PERSISTENCE.md) and the Villaflor formula, as in the rest of the repo.
- Second-order data in §5 is floating point (SVD tolerance 1e-8 relative), not a certificate.
