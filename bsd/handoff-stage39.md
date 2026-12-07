# BSD Stage 39 — alternative rational conic contacts

Stage 38 left seven curves with rank lower bound one and Monsky upper bound two. Reuse its exact factor decomposition, local filters, primitive contacts and conic charts. From each existing conic contact, generate further rational contacts using the verified tangent parametrization at primitive directions of height at most 2. Normalize projective coordinates, choose at most two additional contacts of smallest coordinate height per family, and check each exact quadratic equation. For all nonzero pivot coordinates of these contacts, construct new projected quartics and apply the existing invariant minimizer.

Keep one deterministic representative for quartics identical up to swapping or reversing coordinate signs; this is a bounded search heuristic, not a proof of absence of rational points on every possible lift map. A representative may miss a nonexceptional lift if a square root on that representative is exceptional. Search new quartics through height 4096 and all representatives in the shell 4096 < height <= 8192. The inner-box exclusion for Stage 38 models is used only at the same contact bound 512. Verify every positive witness through both factor equations, the original cover and the exact Monsky/Kummer certificate.

## Executed summary
```json
{
  "targets": 7,
  "height": 8192,
  "contactBound": 512,
  "directionBound": 2,
  "contactsPerFamily": 2,
  "baseCharts": 721,
  "baseUnique": 154,
  "contactFamilies": 248,
  "alternativeContacts": 496,
  "alternativeUnique": 106,
  "uniqueQuartics": 260,
  "searchedShells": 339,
  "exactQuarticTests": 48039,
  "rationalQuarticRoots": 1,
  "newRankTwo": 1,
  "rankOneOnly": 6
}
```

New rank-two curves: 7747.
Remaining: 3593, 4481, 5602, 9281, 9377, 9442.

All seven curves were computed and their reports verified in four batches in isolated JavaScript with pinned repository arithmetic. The consolidated report covers precisely the unresolved Stage 38 targets; all saved rank certificates and batch accounting were checked again at aggregation. The Pythagorean alternative-contact control passes. Independent Node/Mac CLI replay is pending.

```sh
node bsd/factor-descent-contacts-run.mjs
node bsd/factor-descent-contacts-run.mjs --recompute
```

This stage expands parametrizations and search bounds; it is not a new complete higher descent. Search exhaustion does not establish a negative rational-point result, and no general BSD proof is claimed.
