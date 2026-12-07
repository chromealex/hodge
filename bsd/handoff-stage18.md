# BSD Stage 18 — wide exact rational-witness search

Stages 16–17 replayed on the user's Mac with PASS. Their theorem-based deductions are not a general rank-two converse. The aim here is to eliminate the possible infinitely divisible Sha obstruction by actually finding independent rational points.

All 3453 squarefree central-zero pure Selmer rank-two candidates from Stage 06 are considered. Seed the 53 earlier rank-two witnesses, then scan coprime pairs 1<=v<u<=8000 using the exact triangle construction in Stage 03. The squarefree kernel product is evaluated first, and the gcd check follows for matching candidates. For coprime pairs the kernel identity holds as proved in Stage 03. Irrelevant noncoprime pairs may produce spurious candidate keys but are always rejected before constructing a point. Every intermediate kernel product is <=8000^4<2^53. The final curve equation and signed squareclasses are exact BigInt calculations. No floating-point rank inference.

The implementation uses an independent incremental binary-elimination routine to compute the dimension of the Kummer image (including two rational torsion classes). A point is kept only if the dimension increases. Monsky's rank-two upper bound is supplied by the prior exact census and cross-checked independently by the Node runner. The new points are stored with their triangle parameters. A missing witness is only a bounded-search failure, never an assertion of rank zero or one.

## Results
{
  "limit": 8000,
  "candidates": 3453,
  "coprimePairs": 19455781,
  "matchedUnresolvedPairs": 2743,
  "previousRankTwo": 53,
  "newRankTwo": 269,
  "totalRankTwo": 322,
  "rankAtLeastOneOnly": 1022,
  "noIndependentPointYet": 2109
}

All curves with two independent witnesses have proved algebraic rank two and trivial Sha[2^infty]. Exact analytic rank two is already proved for the original 53; the new curves still require nonzero second-derivative certificates. The 3400 new candidates may include difficult large-height rational points. A finite census does not prove an infinite family.

Reproduce:
```sh
node bsd/wide-search-run.mjs
node bsd/wide-search-run.mjs --recompute
```

The computation and independent exact witness checks were executed in JavaScript before commit; Node replay on Mac pending.

Research reference: Burungale–Tian, Annals of Mathematics 203 (2026), https://annals.math.princeton.edu/2026/203-1/p01; the corank-zero theorem cannot be applied as a rank-two converse. The rank-two CM p-adic criterion in Banwait, arXiv:2609.08431, assumes Mordell–Weil rank two and works at good ordinary primes; it does not supply the missing rational generators.