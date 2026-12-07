# BSD Stage 48 — divisor-bucket primitive triangle search and 132 new rank equalities

## Method

For coprime integers u>v>0 of opposite parity, the area of the integer right triangle is A=u v (u-v)(u+v). All four factors are pairwise coprime. Let k be the squarefree kernel. If A=n s², then k(u)k(v)k(u-v)k(u+v)=n. In particular k(u),k(v) divide n and their product divides n. Group the integers up to the height H by their squarefree kernel, then enumerate only unordered kernel pairs a,b with ab|n. For each pair of integers from those buckets, enforce opposite parity, the residual kernel product n/(ab), and coprimality. Each qualifying pair is converted to an exact elliptic point by triangle.mjs and independently tested by the existing Kummer/Monsky certificate. Stop for that curve when the rank lower bound reaches 2. Primitive pairs of opposite parity give the usual Euclidean parameterization; the bounded search is not exhaustive over unbounded rational points.

All 862 Stage 47 targets with rank lower bound 1 were processed at H=100000. The integer kernel arithmetic is exact in the safe-integer range at this height. The search stops per target after its first independent witness; its counters therefore describe visited candidates, not a fully enumerated rectangular domain for solved curves. A failed search is not a rank-one certificate. Compared bucket output against an independent complete primitive-pair enumeration at heights 32,64,127: 1577 matching pairs across 1384 target-height comparisons. Every saved new witness was reconstructed and its rank certificate replayed.

## Analytic rank

For the 132 new algebraic rank-two cases, actually ran the previously established rigorous fixed-point/interval implementation adaptiveOdd from analytic-census.mjs in four batches of 33. All 132 lower intervals were positive before outward rounding. Stage 47 had independently checked exact central vanishing and even functional-equation sign for the entire candidate family. Under the established analytic error bounds (Stages 05, 19, 21), each positive second-derivative enclosure proves analytic rank 2. Consolidation checks coverage, endpoint ordering, and the original exact rank certificates; it does not turn an interval flag into a new independent proof of the analytic error estimates.

## Executed summary

```json
{
  "family": 3453,
  "previousEqualRanks": 621,
  "rankOneTargets": 862,
  "height": 100000,
  "parameterPairsTested": 119402502,
  "matchingPairs": 921,
  "newRankTwo": 132,
  "newAnalyticRankTwo": 132,
  "globalRankTwo": 753,
  "globalEqualRanks": 753,
  "rankOneLower": 730,
  "rankZeroLower": 1970,
  "unresolvedGlobal": 2700,
  "unresolvedAnalytic": []
}
```

Search, oracle, positive witness verification, all 132 analytic interval calculations and final aggregation ran in isolated JavaScript with pinned repository source. The Node filesystem CLI was assembled but has not been run on a local checkout. The new points are computational witnesses, not a claim of previously unknown mathematical results. No general rank-two converse, Sha finiteness at all primes, or leading-coefficient formula has been established. The 753/3453 count refers only to the selected finite family. The 730 and 1970 counts describe certified lower bounds, not asserted exact ranks.

## Replay

```sh
node bsd/stage48-run.mjs
node bsd/stage48-run.mjs --recompute-search --recompute-analytic
```

## Next stage

Search the 1970 curves without an independent witness using the same bucket method (allowing two rank increases), and extend the search to alternative conic covers for the remaining rank-one targets. For the theoretical route, keep separate the rational-point construction and the unproved implication from divisible Selmer classes to rational origin; no finite numerical registry eliminates the latter obstruction for the infinite family.
