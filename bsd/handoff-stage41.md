# BSD Stage 41 — real quadratic ideal classes and strict norm-square descent

## Scope and method

Stage 40 treated Q(sqrt(2)) using element factorization and a projective square condition. Stage 41 implements arithmetic in the full ring of integers of the relevant real quadratic fields, including fields with nontrivial ordinary ideal class group. It enumerates reduced ideals using purely periodic continued fractions, counts equivalence cycles, computes fundamental units from the principal cycle and checks ideal-class multiplication using HNF ideal products and exact continued-fraction reduction. For the standard reduced-ideal cycle theorem see https://link.springer.com/article/10.1007/s00605-026-02202-5, sections on reduced ideals and continued fractions. The computations use exact integers, not numerical approximations to regulators.

For a supported rank-two quartic Gram pencil, normalize the coefficient ideal to its reduced class representative and verify the resulting norm identity coefficient-by-coefficient. Factor the rational support of the discriminant, norm multiplier and resultant. For the prime ideals over that support enumerate parity ideals J. For every ordinary ideal class [I] such that [J]+2[I]=0, construct J I^2, verify a principal generator, and include the four unit squareclasses ±1 and ±epsilon. Retain the norm-compatible classes. This avoids assuming that all ideals are principal or that the class group has odd order. The parity enumeration is conditional on the specified support being fully factored; unsupported cases must be skipped.

Form the quadratic pencil for the projective square direction, minimize its discriminant quartic and search primitive pairs. A square discriminant alone does not establish a point: recover the original quartic parameters, require a nonzero exact original quartic square and verify that the field element divided by gamma is an actual square in the field. Replay the exact Stage 37 lift and the independent Monsky/Kummer certificate. The projective pencil is a search representation rather than an independently proven full Selmer or higher-descent algorithm.

## Field computations

Ten fields used by the remaining target models were certified by reduced-ideal cycle enumeration and group table checks. The ordinary class numbers and sizes of their 2-torsion subgroups are:

| Radicand | Class number | Size of Cl[2] | Norm of fundamental unit |
|---:|---:|---:|---:|
| 2 | 1 | 1 | -1 |
| 2801 | 1 | 1 | -1 |
| 3593 | 1 | 1 | -1 |
| 4481 | 3 | 1 | -1 |
| 4721 | 1 | 1 | -1 |
| 5602 | 2 | 2 | 1 |
| 9281 | 3 | 1 | -1 |
| 9377 | 1 | 1 | -1 |
| 18562 | 8 | 2 | 1 |
| 18754 | 8 | 2 | -1 |

## Executed summary

```json
{
  "targets": 6,
  "height": 4096,
  "modelsPerField": 2,
  "normModels": 30,
  "skippedModels": 0,
  "parityPatterns": 408,
  "principalProducts": 416,
  "squareclasses": 152,
  "pencilQuartics": 152,
  "searchedQuartics": 152,
  "exactQuarticTests": 16096,
  "rationalPencilRoots": 0,
  "newRankTwo": 0,
  "rankOneOnly": 6
}
```

All six target rows were computed and verified in four batches in isolated JavaScript with pinned repository source. All ten field reports were independently regenerated and the consolidated report verified. The additional end-to-end positive control replays the Stage 39 point on E_7747 through Q(sqrt(61)), requiring the exact field square and the same original rational point. This is a regression test, not a new rank-two result.

```json
{
  "n": 7747,
  "radicand": 61,
  "gamma": [
    "17",
    "5"
  ],
  "parameters": [
    "3167",
    "-14676"
  ],
  "squareRoot": [
    "87207",
    "-21010",
    "1"
  ],
  "point": [
    "1828350501405944418360329829683220916028689",
    "14548959408986102490",
    "1093366223293148500118079641121389641108165313553308494636275887"
  ],
  "rank": 2
}
```

The six remaining curves are 3593, 4481, 5602, 9281, 9377, 9442. No additional point was found. All remain with proven rank bounds 1 <= r <= 2; exhaustion of the selected searches proves no negative result.

## Replay

```sh
node bsd/general-quadratic-descent-run.mjs
node bsd/general-quadratic-descent-run.mjs --recompute
```

## Limitations and next work

Only positive squarefree real radicands <=100000 are implemented; only supported integral resolvent roots are tried. The search uses at most two usable norm models per field, a prime-support bound of 100000, at most ten prime ideals for each parity enumeration, bounded unit balancing, existing quartic minimization and search height 4096. The computations are not a complete higher descent or general BSD proof. Independent execution of the Node/Mac CLI remains pending. A next direction is genuine higher descent with local Selmer conditions and a checked reconstruction, or independent established 4/8-descent algorithms, instead of endlessly expanding equivalent projective pencils.

