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
