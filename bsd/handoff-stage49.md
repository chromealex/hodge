# BSD Stage 49 — shared-kernel batch search and 192 new rank equalities

## Algorithm

For a coprime primitive pair u>v>0 of opposite parity, the area of its Euclidean right triangle is u v (u-v)(u+v). Its four factors are pairwise coprime, so their squarefree kernels multiply to the squarefree area n. For all 2700 unresolved targets, construct a shared index keyed by unordered pairs (a,b) of squarefree divisors with ab dividing at least one target n. Each key stores the set of allowable residuals n/(ab). The integers with kernel a are exactly a*i²; likewise for b. Enumerate each bucket pair once across the whole family, enforce opposite parity, test the residual kernel product and gcd, then dispatch to the target n. For a=b enumerate each unordered pair once. The scan is complete for the selected target set and primitive parameters u,v<=H; no completeness claim about unbounded rational points follows.

H=1000000. Every integer product in the modular-free bucket scan is exactly representable in JavaScript: each residual kernel product is at most |u-v|(u+v)<=H²<2^53, and multiplying by ab is performed only after matching an allowed residual, yielding a target n<=100000. The point reconstruction and rank checks use exact integer arithmetic. Stop testing a target's point independence once its rank lower bound reaches 2, but continue the shared scan, retaining total match counters. The positive witnesses are replayed from their actual primitive parameter pairs and checked by the existing Kummer/Monsky certificate.

Small complete brute-force controls at heights 32,64,127 covered 1577 primitive pairs and 1384 target-height comparisons, with a separate two-independent-hit control at n=34. All 2700 targets are covered: 1970 with initial rank lower bound zero and 730 with initial rank lower bound one. The new lower-bound improvements are 619 from zero to one, 105 from zero to two, and 87 from one to two. The 916 count refers to new independent witness points relative to the previously stored points of each individual curve, not 916 new rank equalities or a claim that the points are unknown in the literature.

## Analytic rank

Actually computed all 192 new rigorous second-derivative enclosures with the previous adaptiveOdd implementation in four batches of 48. All positive. Together with the exact central vanishing and even functional-equation sign previously checked in Stage 47 and the analytic interval error bounds established in earlier stages, these give analytic rank 2 for the 192 new algebraic rank-two cases. Consolidation checks coverage, endpoint ordering, rank witnesses and accounting; it does not independently rederive the earlier interval error bounds.

## Executed summary

```json
{
  "family": 3453,
  "previousEqualRanks": 753,
  "targets": 2700,
  "height": 1000000,
  "sharedKernelGroups": 23790,
  "parameterPairsTested": 265649294,
  "primitiveMatches": 1683,
  "independentPoints": 916,
  "zeroToOne": 619,
  "zeroToTwo": 105,
  "oneToTwo": 87,
  "newRankTwo": 192,
  "newAnalyticRankTwo": 192,
  "globalRankTwo": 945,
  "globalEqualRanks": 945,
  "rankOneLower": 1262,
  "rankZeroLower": 1246,
  "unresolvedGlobal": 2508,
  "unresolvedAnalytic": []
}
```

Search, brute-force oracle, point replay, analytic batches and aggregation actually ran in isolated JavaScript using pinned repository source. The local filesystem CLI was assembled but has not been run on the user's Mac. No general rank-two converse, Sha finiteness at all primes, or leading-coefficient formula has been established. The 945 count is for the finite selected family of 3453 curves, not a measure of progress towards a universal BSD proof. The remaining rank-one and rank-zero counts are lower bounds only.

## Replay

```sh
node bsd/stage49-run.mjs
node bsd/stage49-run.mjs --recompute-search --recompute-analytic
```

## Next stage

The new lower-bound census gives 1262 curves with one known independent witness and 1246 without one. A practical next step is to consolidate the unresolved rows into an indexed registry, then search missing squareclasses via alternative conic charts, rather than endlessly increase triangle height. For the theoretical route, study exact local conditions and rational origin of missing Selmer classes; an everywhere locally soluble cover need not have a rational point. No universal BSD proof is claimed.
