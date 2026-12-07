# BSD Stage 12 — rational 4-cover witnesses and exact Selmer towers

For each of the 53 rank-two curves certified in Stages 03–05, use the two independent rational points and the positive rational 2-torsion point (n,0). Their Kummer classes span the positive subgroup of dimension 3; the Stage 09 two basis triples therefore appear among the eight sums. Compute each sum with the exact rational group law, verifying curve membership. If a tangent vanishes, translate by twice the first rational generator, which leaves the Kummer class unchanged.

For x=A/B², the class d determines integer covering coordinates (B,sqrt(A/d0),sqrt((A-nB²)/d1),sqrt((A+nB²)/d2)). Evaluate the three primitive tangent forms there. If none vanish, choose a=sf(L0 L2), b=sf(L1 L2), with signed squarefree kernels supported on 2n; then z=sqrt(a L0 L2)/L2 and w=sqrt(b L1 L2)/L2 are rational. Check both equations z²L2=aL0 and w²L2=bL1 exactly. The result gives a global point on an explicit Stage 10 four-cover model, not just a local point.

## Results
53 curves, 106 explicit global four-cover witnesses, all exact rational arithmetic. The replay additionally compares the selected twists against the saved Stage 10 local census. The calculation was executed in JavaScript; the full Node replay (including that cross-check) is pending.

## Complete finite-level towers in the already proved rank-two cases
Since r=2 and Sha(E)[2]=0, Sha(E)[2^k]=0 for every k>=1 (any nonzero element of 2-power order would yield a nonzero element of order two). Rational torsion is exactly (Z/2)^2 for these squarefree congruent curves: halving (n,0) would require both n and 2n to be squares, and the other nonidentity 2-torsion points have a negative root difference. Hence the Kummer exact sequence gives
Sel_{2^k}(E) = E(Q)/2^k E(Q) ≅ (Z/2^k)^2 × (Z/2)^2.
In particular sizes are 16,64,256,1024 for 2,4,8,16 respectively, with surjective transition maps. This is a deduction from the previously proved algebraic rank and 2-descent; it does not independently compute an 8-descent or prove full Sha finite. Only 2-primary torsion is relevant to the displayed quotient; no statement about odd-primary Sha is needed.

For E_17, rank 0 and Sha[2^infty]=C2×C2 by the nondegenerate pairing (Stage 07). For E_113, rank 0 and Sha[2^infty] contains C4×C4, but the exact exponent has not yet been certified. No inference of a rational point from vanishing Cassels pairing is permitted. The separate Stage 11 Magma driver remains unexecuted.

## Reproduce
```sh
node bsd/global-lifts-run.mjs
```
