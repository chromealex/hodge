# BSD Stage 26 — certify classical rank two and isolate the precise obstruction

Stage 22–24 were independently replayed on the user's Mac, with PASS. Stage 25 then searched the 115 cases not yet certified algebraically, producing 27 new rank-two witnesses. This stage reuses the interval estimates proved in Stages 05, 19 and 21, without using the p-adic corank or BSD to infer classical analytic rank. It checks every rational witness with the original Kummer/Monsky implementation, recomputes 115 classical second derivative intervals, and checks four old intervals for consistency. The ordinary prime used in Stage 24 is retained for each curve; its exact formal logarithm is recomputed on the new point witnesses. Every assertion about a Kato class concerns theorem-based existence and nonvanishing, not an actual cohomological computation.

## Executed summary

{
  "candidates": 440,
  "newAnalyticIntervals": 115,
  "positiveNewIntervals": 115,
  "analyticRankTwo": 440,
  "provedEqualRanks": 352,
  "knownPointRationalOriginUnresolved": 77,
  "noPointKnown": 11,
  "actualKatoClassesComputed": 0,
  "globalProvedRankTwo": 533,
  "globalProvedEqualRanks": 533,
  "unresolvedAnalyticIntervals": []
}

All arithmetic certificates and calculations in this report were executed in JavaScript. Independent Mac replay is pending.

## Augmentation semisimplicity is not a rank-two converse

For a good split ordinary prime p used in Stage 24, write X for the cyclotomic Selmer dual, R=Z_p[[T]]_(T), the DVR with residue field Q_p. The ordinary main conjecture and control identify the characteristic order at T=0 and the Q_p dimension of X/TX as in Stage 23. The two-dimensional Selmer certificate and a nonzero second coefficient force length_R X_(T)=2 and dim_Qp(X_(T)/T X_(T))=2. The elementary divisor theorem then gives X_(T) ≅ (R/TR)^2: both elementary divisors have exponent one. This is semisimplicity at the augmentation prime. It does NOT prove that Sha[p^infty] is finite.

The distinction also holds for height formulas. Schneider–Perrin-Riou's characteristic-order equality at the Mordell–Weil rank involves both nondegeneracy of the p-adic height on rational points and finiteness of the p-primary Sha. A nonzero quadratic coefficient alone gives the Selmer dimension and augmentation semisimplicity, not the Mordell–Weil rank. Reference: Balakrishnan, Muller and Stein, The p-adic Birch and Swinnerton-Dyer conjecture for modular abelian varieties (Theorem 1.7), https://www.math.uni-hamburg.de/home/js.mueller/pbsd.pdf .

At the level of abstract vector spaces, take S=Q_p^2 with loc(x,y)=x, F=Q_p(0,1), and kappa=(0,1). The data are compatible with W=Q_p(1,0) and D=S/W=Q_p, or with W=S and D=0. Thus the exact sequence and a nonzero fine class alone cannot distinguish the two ranks. This is a linear algebra illustration of insufficiency, not a construction of an elliptic curve with infinite Sha. Even at every finite p-power level, the divisible group (Q_p/Z_p)^2 can have a rank-one rational contribution with a divisible quotient or a rank-two rational contribution with zero quotient. Adding the same finite reduced group in both abstract models does not distinguish them either.

## A simultaneous-prime necessary condition for a hypothetical failure

For any of these central-vanishing even-sign CM curves, at every good split prime p>=5, the rank-zero and rank-one converses exclude Selmer corank zero and one (respectively Burungale–Tian, Annals of Mathematics 203 (2026), https://annals.math.princeton.edu/2026/203-1/p01; Invent. Math. 220 (2020), DOI 10.1007/s00222-019-00929-7). Thus the corank is at least two at every such prime, not merely those in our computational certificate. If the rational rank were below two, the Kummer exact sequence would force a nonzero divisible p-primary Sha at every one of these primes. Stage 17 gives the corresponding 2-primary obstruction as well. Finiteness of Sha[p^infty] at *one* good split p>=5 would therefore imply rank two, because Monsky already bounds the rank above by two. This deduction does not prove that such a prime exists.

A route toward a genuine converse is to prove rational origin of the generalized Kato class at a single suitable prime, or equivalently to prove finiteness there when the Selmer space has dimension two. Castella's nonvanishing theorem (https://arxiv.org/abs/2204.09608) does not give that last implication. The recent Calonge Fabregat preprint (https://arxiv.org/abs/2611.09192) assumes rank two, so cannot be used to fill the gap. No general cross-prime finiteness theorem or motivic rational-origin statement is proved here.

## Reproduce

```sh
node bsd/rank-two-obstruction-run.mjs
```

The finite calculations do not establish an infinite-family theorem or full BSD. No generalized Kato classes themselves have been computed.
