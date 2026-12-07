# BSD Stage 11 — exact binary quartics and 8-descent bridge

Stage 10 gives function-field models; they are not yet minimized intersections of quadrics. To reach the next descent, this stage constructs a binary quartic for every Stage 09 basis class and provides an independent Magma path to standard 4- and 8-cover models. It does **not** claim a native 8-descent implementation.

## Exact construction
For the conic H_0 in (A,B,T), write q= d1 A²-d2 B²+2n T². Let P be the primitive contact point from Stage 09. Choose a coordinate where P is nonzero and a generic vector V on the complementary coordinate plane, linear in (m,l). Then U=q(V)P-2B_q(P,V)V is a homogeneous quadratic parametrization. The identity q(U)=0 follows immediately by bilinear expansion, since q(P)=0. Projection from P supplies its rational inverse away from the contact and degenerate directions. Removing common integer content leaves the same projective parametrization.

The missing coordinate satisfies (d0 U0)²=d0*(d1 A²+n T²). Substituting U gives the binary quartic F(m,l). Dividing F by the square of a common integer factor rescales the left coordinate only. Thus y²=F is birational over Q to the original 2-cover. All polynomial identities are checked coefficientwise with BigInt.

For F=a m^4+b m^3 l+c m²l²+d ml³+e l^4 use classical invariants I=12ae-3bd+c² and J=72ace+9bcd-27ad²-27b²e-2c³. The Jacobian model is y²=x³-27I x-27J. The code checks J=0, 4I³-J²>0 (nonzero discriminant) and 27I/n² is a rational fourth power, hence the Jacobian is Q-isomorphic to E_n, not merely a j=1728 twist.

## Results
127 curves, 254 exact quartics, zero invariant or polynomial identity failures. Coefficients and parametrizations are stored in stage11.json. The JavaScript calculation ran before commit; the Node replay remains to be run independently.

## Independent higher descent
Tom Fisher's algorithm and Magma documentation:
- https://arxiv.org/abs/1509.03234
- https://docs.magma-maths.org/v2.30-1/ArithmeticGeometry/EllipticCurvesOverQAndNumberFields/mordell-weil.html (FourDescent, EightDescent).

Use Magma FourDescent(f) on each quartic to produce intersections of quadrics, then EightDescent(C) on each result. The driver requests provable class-group bounds and does not skip any local solubility tests. It checks ordinary Cassels nonliftability, and for E_41 verifies at least one 8-cover above each basis class (as required by the already established rank two). It records counts for E_113 without assuming a specific Sha exponent. This is an external **unexecuted** backend driver; no 8-descent counts, timings or exact 2-primary order for E_113 have been obtained. Magma API compatibility and runtime results still need verification.

## Reproduce
```sh
node bsd/quartic-run.mjs --magma
# If Magma is installed:
magma bsd/eight-descent.m
```
For all 254 quartics, add --all to the Node command. This is potentially expensive. The first run should use the six controls. The generated bsd/eight-input.m is not tracked.
