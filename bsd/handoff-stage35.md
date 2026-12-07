# BSD Stage 35 — equal-pair norm conic projection

All 55 remaining curves have one independent point and Monsky upper bound two. The known positive Kummer subgroup includes (1,1,1), torsion (n,2,sf(2n)), and the known point class. Multiplying a missing independent class by this subgroup generates a coset of four positive representatives. Allow any representative with two equal entries d and the remaining entry 1, including even n.

Write offsets o=(0,-n,n), with equal entries i,j and remaining k. Set h=o_i-o_j, q=o_k-o_i, H=h/d. The cover d U_i²-d U_j²=h T² has parametrization U_i=X²+HY², U_j=X²-HY², T=2XY. The remaining equation is U_k²=d(A²+KAB+B²), where A=X², B=HY² and K=2+4q/h is 0 or 6. The norm conic A²+KAB+B²=d Z² is parametrized from a bounded integral contact using Q(V)P-2B(P,V)V. All three quadratic forms are checked coefficient-by-coefficient. Small unimodular transforms reduce the quartic H A(r,s) B(r,s), and a modular sieve filters primitive projective pairs. Recover X/Y from the reduced ratio H A/B, check both cover equations, normalize denominators, and check the original elliptic point and exact positive Kummer class. The CLI independently checks every rank with the existing Monsky/Kummer certificate. This is a new bounded projection of the 2-cover, not a general 4- or 8-descent.

## Executed summary
```json
{
  "targets": 55,
  "height": 1024,
  "contactBound": 128,
  "classes": 160,
  "modelsWithContact": 154,
  "coveredCurves": 55,
  "searchedModels": 153,
  "exactQuarticTests": 20,
  "rationalQuarticRoots": 4,
  "newRankTwo": 4,
  "rankOneOnly": 51
}
```

E41 control: ["841","1","24360"]. Standalone exact arithmetic and Kummer independence witness replay executed in JavaScript. Independent Mac Node replay with the repository's original certificate remains pending. Contact-bound or search-bound exhaustion does not establish nonexistence of a rational point. No general BSD proof is claimed.

```sh
node bsd/equal-pair-search-run.mjs
node bsd/equal-pair-search-run.mjs --recompute
```
