# BSD Stage 38 — stronger local filters and all-chart factor descent

Stage 37 left 17 curves with rank lower bound one and Monsky upper bound two. Reuse its exact resultant support and factor-pair classes. Add necessary simultaneous square-residue tests in normalized projective charts at 2^10, 3^5, 5^3, 7^3 and p² for p=11,13,17,19,23,29,31. Passing them is not a local-solubility proof. These tests did not eliminate any additional classes in this batch.

For both factor conics search for a primitive contact at height at most 512, using quadratic modular bit masks. The contact routine is checked against exhaustive small controls. For every nonzero coordinate of the selected contact generate a tangent-parametrization chart, checking its polynomial identity. Apply the existing exact invariant-guided minimizer to every chart. Search charts in order of reduced coefficient height in the shells 512,1536,4096, visiting primitive pairs outside the preceding shell only. If a quartic has no positive square roots in a shell, the same negative search result can be reused for quartics related by coordinate swap and sign reversal, because these preserve the homogeneous primitive search shell. Never cache positive-root searches as negative. Map every accepted square root back to both factor equations, the original 2-cover, and the original elliptic curve. Every accepted new point must raise the exact Monsky/Kummer rank certificate to (2,2).

## Executed summary
```json
{
  "targets": 17,
  "height": 4096,
  "contactBound": 512,
  "baseModels": 53,
  "squareclassesEnumerated": 412,
  "stage37Admissible": 328,
  "strongerAdmissible": 328,
  "classesWithContacts": 318,
  "conicCharts": 1772,
  "chartSearchPasses": 4033,
  "negativeCacheReuses": 3191,
  "exactQuarticTests": 18078,
  "rationalQuarticRoots": 10,
  "newRankTwo": 10,
  "rankOneOnly": 7
}
```

New rank-two curves: 3778, 4793, 4889, 7321, 8122, 8258, 8521, 9601, 9634, 9841.
Remaining: 3593, 4481, 5602, 7747, 9281, 9377, 9442.

E41 control: ["2157961","161","2758958280"].
All 17 curves were computed and their reports verified in four batches in isolated JavaScript with pinned repository arithmetic. The consolidated report covers precisely the unresolved Stage 37 targets; all saved rank certificates and batch accounting were checked again at aggregation. The initial monolithic execution timed out; the four bounded batch executions completed. Independent Node/Mac CLI replay is pending.

```sh
node bsd/factor-descent-wide-run.mjs
node bsd/factor-descent-wide-run.mjs --recompute
```

The verifier reconstructs models and validates witnesses, trial ordering and negative-cache accounting; recomputation also replays the actual searches. All charts means all nonzero pivot coordinates of the selected contact on each of the two conics, not all rational contacts. This is a bounded auxiliary descent on the selected congruent-number curves, not a complete descent theorem. Search exhaustion does not establish a negative rational-point result. No general BSD proof is claimed.
