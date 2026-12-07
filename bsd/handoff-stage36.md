# BSD Stage 36 — invariant-guided minimisation of equal-pair norm quartics

Start from the 51 remaining rank-one lower bounds in Stage 35. Rebuild every stored independent-coset equal-pair class with contact bound 512 (formerly 128); exact conic identities are still checked by Stage 35. For each successful parametrization apply the existing Stage 32 invariant-guided quartic transformations, using primes through 10000. Record the original, post-initial-reduction, and final absolute discriminants and the complete matrix and square scale. Check F(Mv)=s²G(v), including I,J,D covariance, on every model. Sort by reduced coefficient magnitude. Search primitive pairs of height 3072 using the established modular sieve. A positive square is mapped back through the transformation and the original norm conic; accept only an exact elliptic point with both cover equations, the expected Kummer class and an independent rank-two certificate from the existing repository's Monsky/Kummer routine.

The transformations are a bounded reduction strategy, not a theorem that every rational point has a small preimage in the chosen lattice, and not full 4- or 8-descent. Exhaustion gives no negative rational-point conclusion. The verifier regenerates all models, checks trial accounting, replays every saved witness and verifies all ranks. Search counters and negative outcomes are independently reproducible with --recompute.

## Executed summary
```json
{
  "targets": 51,
  "height": 3072,
  "contactBound": 512,
  "classes": 149,
  "modelsWithContact": 149,
  "newContacts": 6,
  "coveredCurves": 51,
  "modelsWithLowerDiscriminant": 101,
  "primeReductionSteps": 0,
  "neutralChartSteps": 0,
  "searchedModels": 149,
  "exactQuarticTests": 10543,
  "rationalQuarticRoots": 2,
  "newRankTwo": 2,
  "rankOneOnly": 49
}
```

E41 control: ["841","1","24360"]. The actual Stage 35, invariant, quartic and BSD arithmetic was loaded from the pinned repository sources in an isolated JavaScript execution. Stage 36 search and verifier executed there; an independent Node/Mac CLI replay is pending.

```sh
node bsd/equal-pair-minimized-run.mjs
node bsd/equal-pair-minimized-run.mjs --recompute
```

No general BSD proof is claimed.
