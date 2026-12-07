# BSD Stage 32 — discriminant-guided binary quartic reduction and further point search

Stage 31 constructs the full three-quadric open models for the 65 missing independent classes on 62 curves. This stage uses both the original conic parametrizations and the intermediate discriminant pencils, with exact prime-wise quartic transformations. It does not claim complete minimization of the full 4-cover models.

For F=ax^4+bx^3y+cx²y²+dxy³+ey⁴ use I=12ae-3bd+c² and J=72ace+9bcd-27ad²-27b²e-2c³. D=4I³−J² is a fixed nonzero multiple of the discriminant. For F(Mv)=s²G(v), check the exact identities I(G)s⁴=I(F)det(M)⁴, J(G)s⁶=J(F)det(M)⁶, D(G)s¹²=D(F)det(M)¹².

After Stage 28's coefficient-height reduction, inspect primes up to 10000 with p⁴|I and p⁶|J. Remove square content at p or try the chart x=r y mod p if F(r,1)=0 mod p² and the derivative is zero mod p, plus the analogous infinity chart. Replace F by F(Mv)/p² when integral. This is a discriminant-neutral move (det M=p, s=p). Allow up to two such moves before removing further square content, accepting a sequence only if the resulting discriminant strictly decreases. Repeat at each prime at most twelve times. This follows the neutral-step principle of Cremona–Fisher–Stoll, *Minimisation and reduction of 2-, 3- and 4-coverings of elliptic curves*, Theorem 4.2 (https://arxiv.org/abs/0908.1741); our bounded implementation does not claim the full local minimisation theorem, especially at 2 or outside the prime/step limits. Finish with small integral determinant-one shears, including shifts proposed by the quartic's coefficients. Verify every accumulated transformation and invariant identity exactly.

For each missing class, prepare its three direct quartics and the available Stage 30 projected pencil quartics. Try them in increasing coefficient height. Apply the established modular bit sieve at height 1536, check square values exactly, and reconstruct the rational points. Projected hits additionally replay both original tangent-ratio square conditions. All new rank bounds are checked by the independent Kummer/Monsky certificate. A failed bounded search implies nothing about nonexistence of rational points.

## Executed summary
{
  "targets": 62,
  "height": 1536,
  "missingClasses": 65,
  "modelsPrepared": 576,
  "modelsWithLowerDiscriminant": 316,
  "neutralChartSteps": 497,
  "primeReductionSteps": 500,
  "searchedModels": 568,
  "exactQuarticTests": 9829,
  "rationalPencilRoots": 1,
  "directHits": 0,
  "projectedHits": 1,
  "newRankTwo": 1,
  "additionalPoints": 1,
  "rankOneOnly": 58,
  "noPointYet": 3
}

The original 440 target curves already have exact analytic-rank-two certificates, so every new rank-two rational witness pair also proves equality of ranks. All computations and witness replays ran in JavaScript. Independent Mac replay is pending.

Run:
```sh
node bsd/quartic-invariant-run.mjs
node bsd/quartic-invariant-run.mjs --recompute
```

This is bounded reduction and search, not full minimisation of 4-coverings in P3, not 8-descent, and not a general proof of BSD.
