# BSD Stage 21 — compressed Fourier series, sharper tail and analytic rank census

Stage 18–19 passed on the user's Mac. Stage 20 extends the algebraic rank-two witness set to 506 curves. This stage reuses the established interval primitives and exact CM trace table; it adds an independent compressed Fourier representation and a tighter rigorous coefficient-tail estimate.

## Odd-only polynomial and exact coefficients

Every coefficient with even index vanishes because the Euler factor at 2 is 1. Store a_(2i+1) in a compressed Int32Array, and implement the same multiplicative recurrence as Stage 05 on odd indices. For n<=100000 and M<=24n, |a_m|<=2m fits Int32; modular products in the Legendre calculation are <2^53. Every recurrence write checks the exact safe-integer and Hasse-derived coefficient bound. Independently compare compressed coefficients against the old dense recurrence through degree 10000 for eight curves. The table constructor records its requested limit, preventing calls beyond it.

For exact q_* in [q_l,q_h], q_h<1, put q0=floor(2^48 q_l)/2^48, an exactly representable dyadic. Let r=fl(q0²) and compute the odd polynomial as q0 * Horner(a_(2i+1),r). Each coefficient of index m=2i+1 accumulates at most 3i+2<=2m rounded factors, including reuse of the rounded r. With unit roundoff u=2^-53, gamma_(2m)<=4mu. Using |a_m|<=2m and q0<=q_h, the rounding contribution is <=8u sum m² q_h^m <=16u/(1-q_h)^3, plus a subnormal absolute error <2^-72 (fewer than 4M operations and propagation factors <=2). The input difference <=2^-47 adds at most 2^-45/(1-q_h)^3 by the derivative bound 2 sum m² q_h^(m-1)<=4/(1-q_h)^3. The same outward error 2^-44/(1-q_h)^3+2^-72 as Stage 19 encloses both. An exact polynomial oracle tests the interval. No floating-point exp/log is used. Compare new intervals for four old certified curves to both Stage 05 and Stage 19.

## Truncation proof

On panel [A,2A], A=2^j, use M=ceil(24n/A), lambda=A/n, l=j+1, and c>1/n. For the omitted m>M terms,
sum 2m exp(-m lambda) <= 2 exp(-M lambda) (M/lambda + 1/lambda²).
This follows from the geometric sums and inequalities 1/(exp(lambda)-1)<=1/lambda and exp(lambda)/(exp(lambda)-1)^2<=1/lambda². Integrating with log²(t)<=l² over length A bounds the omitted integral by 2 n² l²/A (M lambda+1) exp(-M lambda). Since M lambda>=24, the decreasing factor is <=25 exp(-24)<25/2^34. Summing l²/A over dyadic panels gives 12, so the total coefficient error is <=600 n²/2^34. Use Stage 05's proved Simpson error 8*7036*n²/(180*K^4) and time-tail n²/2^47 unchanged. Adapt K through 32,64,128,256. A positive lower bound, together with the exact central vanishing and even functional equation, proves analytic rank two; no interval containing zero is accepted.

## Results

{
  "algebraicRankTwo": 506,
  "previousEqualRanks": 141,
  "newEqualRankCertificates": 365,
  "certifiedEqualRanks": 506,
  "awaitingAnalyticCertificate": 0,
  "unresolvedAnalyticIntervals": [],
  "coveredParameterRanges": [
    [
      1,
      20000
    ],
    [
      20001,
      50000
    ],
    [
      50001,
      100000
    ]
  ]
}

Only rank-two curves with exact rational witnesses are selected. Old Stage 19 certificates remain unchanged; the committed batches target previously uncertified curves and are disjoint. The tool runtime executed the batch and regression checks. The Node runner recomputes every committed batch and independently checks the algebraic rank witnesses for newly considered curves; Mac replay pending. Uncomputed cases and failed interval enclosures remain open in this computational census, not mathematical counterexamples.

Run:
```sh
node bsd/analytic-census-run.mjs
```
