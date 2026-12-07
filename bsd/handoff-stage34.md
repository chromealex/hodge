# BSD Stage 34 — search on standard split quadric intersections

Stage 33 constructed 144 smooth standard two-quadric models for nine unresolved classes in the odd split norm subfamily. This stage searches these models via both rational norm conics, retaining the exact squareclass of the relative projective scale. It is not complete minimisation of all 4-cover models.

For a fixed (d,e), the models differ only by gamma and other projection scalars. Parameterize the first norm conic by its Gaussian rotation, and compute the quartic e[(V+U)^2+U²] in the first pair of parameters. A square value produces the second conic coordinate. The reverse search uses d[(V−U)^2+U²]. Apply Stage 32 invariant-guided transformations, then the modular bit sieve in a primitive box of height 3072. Reconstruct the second conic parameter pair via the rotation inverse: for d=a²+b², X=V−sign*U, cos=aX+bU, sin=aU−bX, the inverse projective pair is [sin:dZ−cos], or [1:0] at the exceptional contact. Verify its three coordinate ratios exactly.

If the resulting scale delta=y/(t²+w²) has delta/gamma a rational square (or gamma*delta a square in the reverse search), scale the pairs by the numerator and denominator of that rational square root. The resulting integer four coordinates satisfy both actual Stage 33 quadrics. This explicit square-scale test is essential: a point on only the intermediate model is insufficient.

For every retained point, reconstruct the full Stage 31 coordinates by the recorded scalars, verify its third square relation, both original tangent-ratio relations, and the 2-cover equations. The original rational point is recovered with BigInt arithmetic. The independent Kummer/Monsky rank certificate must increase by exactly one. The control E_41 is reconstructed through the actual standard quadrics and full cover, not just from a known elliptic point. The verifier replays the model and full-cover map for every hit. No negative conclusion follows from an exhausted bounded search.

## Executed summary
{
  "targets": 61,
  "height": 3072,
  "splitClassesSearched": 9,
  "searchedNormQuartics": 16,
  "exactNormQuarticTests": 498,
  "rationalNormRoots": 9,
  "quadricHits": 9,
  "additionalPoints": 9,
  "newRankTwo": 6,
  "rankOneOnly": 55,
  "noPointYet": 0
}

E_41 control: {"models":16,"point":["42025","8","8598315"],"twist":[41,-41],"coordinates":["5","-4","1","-2"]}.

The 440-curve target census already has rigorous analytic rank-two certificates from Stage 26, so any new algebraic rank-two case adds an equal-rank certificate. The search and exact witness replay were executed in JavaScript. Independent Mac replay pending. The other 55 classes were outside Stage 33's supported construction and are unchanged.

Run:
```sh
node bsd/four-split-search-run.mjs
node bsd/four-split-search-run.mjs --recompute
```

No actual 8-descent, complete minimisation theorem, or general BSD proof is claimed.
