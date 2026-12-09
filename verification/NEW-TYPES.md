# New block types: generalised pair factor, T block, pair chain (`block_types.py`, `new_types.py`)

## Constructions (all at the Fermat point, F0 = A1B1 + A2B2 + A3B3)

- **Pair factor.** x^6 + y^6 = prod_k (x - q^(2k+1) y), q^4 - q^2 + 1 = 0. For any subset S of the six roots,
  A_S = prod_(k in S)(x - q^(2k+1) y) divides it. The old P block used only x^2 + y^2 (S = {0, 3}).
- **CP1, CP2, CP3.** C block (x0^2 - r x1x2, r^3 = 2, leftover Y = x1^3 + x2^3), pair factor A_S(x3, x4) with
  S = {0}, {0, 1}, {0, 2, 4} (degrees 1, 2, 3), A3 = Y + j x5^3. CP1 is the cone (x3 = q x4) over the
  Aoki-Shioda type curve {x0^2 = r x1x2, x1^3 + x2^3 = -j x5^3} on the Fermat sextic surface in (x0, x1, x2, x5).
- **TP1.** T block: with a, b, c = x0^2, x1^2, x2^2, x0^6 + x1^6 + x2^6 = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) + 3(x0x1x2)^2,
  so A1 = x0^2 + x1^2 + x2^2, A2 = x3 - q x4, A3 = s x0x1x2 + j x5^3 (s^2 = 3). PTS is the same with S = {0, 3}.
- **QP (pair chain).** x^6 + y^6 = (x^3 + y^3)^2 - 2(xy)^3 on (x0, x1) and (x2, x3), and
  (x0x1)^3 + (x2x3)^3 = (x0x1 + eta x2x3)(...), eta^3 = 1. So A1 = x0x1 + eta x2x3 (a quadric coupling two pairs),
  A2 = A_S(x4, x5) with S = {0, 1, 3, 4}, A3 = (x0^3 + x1^3) + j(x2^3 + x3^3).

The search (C or T block with every pair factor S, chain with every S and with two singles) produced more types, all
smooth as well; only those that add classes are kept.

## Certificates (`python3 new_types.py`)

Every branch: identity F0 = sum A_i B_i, hl_smooth.test gives dim V = dim T (smooth Hodge locus, HL-SMOOTH.md),
and ci_check gives dim V(A1, A2, A3) = 3 (Singular), so each is a complete intersection surface.

```
CP1 p 109 branches 24 support [20] smooth True CI True
CP2 p 109 branches 24 support [16] smooth True CI True
CP3 p 109 branches 24 support [4] smooth True CI True
TP1 p 13 branches 16 support [30] smooth True CI True
QP p 13 branches 24 support [16] smooth True CI True
```

So every role of these types whose support lies in P deforms to the very general member (same argument as HL-SMOOTH.md).

## Census

Baseline 9ea8f93 (pair criterion + old roles + binary blocks): 40227 of 49081, 62 of 221 families.
With the new types: **42171 of 49081 (+1944), 74 of 221 families fully covered (+12).**
Most of the gain is CP1 (cones over curves on the Fermat surface).

## Families with no role at all

20 families, 414 classes, still have no CI role whose support is persistent. None of the new types fits.
In each, the closest role has 2 (or 4) of its 4 (or 8) characters outside P: PP / CP3 type, whose support
is {a0, a1 in {2, 4}, a2 = a5 = 3}-like. Half of such a support is a single conjugate pair, but cutting it
needs a coupled union of planes, and unions of planes meeting in points are not complete intersections
(connectedness in codimension 1). These classes need a genuinely new construction (e.g. surfaces on the
mu_3 / mu_2 quotients {y^2 + G = 0}, {z^3 + G = 0} where x0 enters only as x0^6), not more block combinations.

```
[(0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 1, 4, 0, 1), (0, 0, 2, 2, 0, 2), (0, 0, 2, 2, 2, 0), (0, 0, 3, 0, 0, 3), (0, 0, 3, 0, 2, 1)] P 62 remaining 56 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 1, 4, 1, 0), (0, 0, 2, 2, 0, 2), (0, 0, 2, 2, 2, 0), (0, 0, 3, 0, 1, 2), (0, 0, 3, 0, 3, 0)] P 62 remaining 56 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 0, 2, 0, 2, 2), (0, 0, 2, 1, 3, 0), (0, 0, 2, 4, 0, 0), (0, 0, 4, 2, 0, 0)] P 62 remaining 56 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 1, 1, 0, 2, 2), (0, 1, 1, 1, 3, 0), (0, 1, 1, 4, 0, 0), (0, 2, 2, 2, 0, 0), (0, 3, 3, 0, 0, 0)] P 28 remaining 16 closest role (outside P, size, type) (4, 8, 'CP')
[(0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 1, 1, 0, 4, 0), (0, 1, 1, 2, 0, 2), (0, 1, 1, 3, 1, 0), (0, 2, 2, 0, 2, 0), (0, 3, 3, 0, 0, 0)] P 28 remaining 16 closest role (outside P, size, type) (4, 8, 'CP')
[(0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 1, 3, 0, 1, 1), (0, 2, 0, 0, 2, 2), (0, 2, 0, 1, 3, 0), (0, 2, 0, 4, 0, 0), (0, 4, 0, 2, 0, 0)] P 14 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 1, 3, 0, 2, 0), (0, 2, 0, 0, 4, 0), (0, 2, 0, 2, 0, 2), (0, 2, 0, 3, 1, 0), (0, 3, 3, 0, 0, 0), (0, 4, 0, 0, 2, 0)] P 14 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 0, 3, 0, 3, 0), (0, 0, 3, 3, 0, 0), (0, 2, 0, 0, 4, 0), (0, 2, 0, 2, 0, 2), (0, 2, 0, 3, 1, 0), (0, 2, 3, 0, 1, 0), (0, 4, 0, 0, 2, 0)] P 14 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 0, 2, 0, 2, 2), (0, 0, 2, 2, 0, 2), (0, 0, 4, 1, 0, 1)] P 62 remaining 56 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 1, 1, 0, 2, 2), (0, 1, 1, 2, 0, 2), (0, 2, 2, 1, 0, 1), (0, 3, 3, 0, 0, 0)] P 28 remaining 16 closest role (outside P, size, type) (4, 8, 'CP')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 1, 2, 0, 0, 3), (0, 1, 2, 1, 2, 0), (0, 1, 2, 3, 0, 0), (0, 2, 4, 0, 0, 0), (0, 3, 0, 0, 0, 3), (0, 3, 0, 1, 2, 0), (0, 3, 0, 3, 0, 0), (0, 4, 2, 0, 0, 0)] P 18 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 1, 2, 0, 2, 1), (0, 1, 2, 2, 0, 1), (0, 3, 0, 0, 0, 3), (0, 3, 0, 1, 2, 0), (0, 3, 0, 3, 0, 0)] P 12 remaining 12 closest role (outside P, size, type) (2, 4, 'CP3')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 1, 2, 0, 3, 0), (0, 1, 2, 2, 1, 0), (0, 2, 4, 0, 0, 0), (0, 3, 0, 0, 3, 0), (0, 3, 0, 2, 1, 0), (0, 4, 2, 0, 0, 0)] P 18 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 1, 3, 0, 1, 1), (0, 2, 0, 0, 2, 2), (0, 2, 0, 2, 0, 2), (0, 4, 0, 1, 0, 1)] P 14 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (0, 1, 3, 1, 0, 1), (0, 2, 0, 0, 2, 2), (0, 2, 0, 2, 0, 2), (0, 3, 3, 0, 0, 0), (0, 4, 0, 1, 0, 1)] P 14 remaining 8 closest role (outside P, size, type) (2, 4, 'PP')
[(0, 0, 0, 3, 3, 0), (0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0), (0, 0, 3, 0, 0, 3), (0, 0, 4, 1, 1, 0), (0, 2, 0, 1, 1, 2), (0, 2, 2, 0, 0, 2), (0, 4, 1, 0, 0, 1)] P 28 remaining 16 closest role (outside P, size, type) (4, 8, 'CP')
[(0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0), (1, 2, 0, 1, 1, 1), (3, 0, 3, 0, 0, 0)] P 24 remaining 24 closest role (outside P, size, type) (4, 8, 'CP')
[(0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0), (0, 1, 0, 0, 2, 3), (0, 1, 2, 2, 0, 1), (0, 2, 0, 0, 4, 0), (0, 2, 1, 1, 0, 2), (0, 3, 0, 0, 0, 3), (0, 4, 0, 0, 2, 0)] P 28 remaining 16 closest role (outside P, size, type) (4, 8, 'CP')
[(0, 0, 0, 3, 0, 3), (0, 0, 1, 1, 2, 2), (0, 0, 3, 0, 0, 3), (0, 0, 3, 3, 0, 0), (0, 2, 1, 2, 0, 1), (0, 2, 2, 0, 2, 0)] P 6 remaining 6 closest role (outside P, size, type) (2, 4, 'CP3')
[(0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0), (1, 1, 1, 2, 0, 1)] P 12 remaining 12 closest role (outside P, size, type) (4, 8, 'CP')
```

Status: the certificates are rigorous under the same standing assumptions as HL-SMOOTH.md (Villaflor formula for
P_lambda, Taylor persistence criterion). Not reviewed by an expert.

## Second pass on the 20 role-less families (negative results)

1. **Fully symmetric CIs do not exist.** Smallest family (6 classes, generators (0,0,1,1,2,2), (0,2,1,2,0,1)): the needed characters
   are annihilated by a torus subgroup H of order 432. The H-semi-invariant monomials of degree 1, 2 are single monomials,
   and every one containing x0 is a pure power of x0. Since x0^6 must come from some A_i B_i, an H-invariant CI has a factor
   x0^k, so it lies in {x0 = 0} and its class is a multiple of h^2.
2. **Block constructions on the quotients give nothing new.** In these families some variables enter only as x^6 or as
   x^2, x^3 (a0 = 3, a1, a4 in {2, 4} etc.), so the classes live on quotients y^2 + u^3 + v^3 + ... = 0. Writing the
   cubic part as a Fermat cubic surface in quadrics and splitting y^2 + G as (y - iM)(y + iM) only reproduces C/P/CP
   types (lines of the Fermat cubic surface are all of coordinate type, and its Picard group is spanned by lines,
   so conics and twisted cubics add no new classes).
3. **Planes.** Random Gauss-Newton search for planes on the Fermat sextic fourfold (3000 starts): 2871 solutions, all standard.
4. **Random CIs.** Gauss-Newton from random starts for degrees (2,2,3), (2,2,2), (3,3,3) with a numerical Villaflor
   support (FFT of det Jac on a 13^5 grid; checked against CP1). The solutions land on big components (pullbacks from
   the quadric / cubic quotients, supports of size 1 to 144); none fits a role-less family. Too slow in the cloud to be
   exhaustive.

**Structural reason.** Example ((0,0,0,1,1,4), (0,1,3,0,1,1)), 8 classes: a0, a1, a5 even and a2 = 3. Under the
Shioda-Katsura split (x0, x1, x5 | x2, x3, x4) a class is (line class on one Fermat surface) x (Aoki-Shioda class
(2,2,3,5) on the other), glued by the extra variable. The image of (line) x (curve) is a CP1-type cone, but its support is
a product. The persistent part needs the two sign choices of the glue variable coupled, i.e. two disjoint lines.
Their image is two cones meeting in finitely many points: not a complete intersection, so outside the hl_smooth method.
These classes need non-CI cycles (or a fixed-part argument for 1+5 joins), not more block types.

## Chain types QP3, QZ and the atlas gap (`atlas_gap_types.py`)

Two more chain variants, added to block_types.py:
- **QP3**: chain x0x1 + eta x2x3 with the cube factor A_{0,2,4}(x4, x5) (degree 3), A3 = Y1 + j Y2.
- **QZ**: the same chain, leftovers paired with singles: A2 = (x0^3 + x1^3) + j x4^3, A3 = (x2^3 + x3^3) + k x5^3.

Both: hl_smooth SMOOTH on every branch (support 8, dim V = dim T = 340), ci_check dim 3.

Effect on the 5 non-full atlas components (STRUCTURE-C.md §0), gap after base + fano-quotients:

| component | \|P\| | gap before | gap now |
|---|---|---|---|
| dim 4: Dwork + x0^3x1^3 + x2^3x3^3 + x4^3x5^3 | 360 | 192 | **96** |
| dim 5 (582) | 582 | 144 | 144 |
| dim 5 (574) | 574 | 16 | 16 |
| dim 7 | 432 | 32 | 32 |
| dim 8 | 268 | 48 | 48 |

In the dim-4 component the remaining 96 are (1,1,3,3,5,5) x48 and (1,2,3,3,4,5) x48. No other pair-factor or chain variant
of the search helps there, nor in the 2 open catalog families (24 + 64 classes). A torus-subgroup-restricted CI search
(A_i semi-invariant under subgroups of order 12 to 72 of the symmetry group of the open classes) on the catalog family
{x2x3x4x5^3, x2^2x3^2x4^2, x0x1x4^2x5^2, x0^3x1^3} found no CI with support in P.
