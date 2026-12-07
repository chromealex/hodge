# BSD Stage 40 — exact norm pencils over Q(sqrt(2))

The six remaining congruent-number curves have rank lower bound one and Monsky upper bound two. Reuse Stage 39 chart representatives. For each binary quartic F, form the rational rank-two Gram pencils corresponding to supported integral roots of z^3-3Iz+J=0. When a rank-two minor is minus twice an integer square, recover integral binary quadratic forms A,B with N(A+B sqrt(2))=(C/D) F. Remove the common content using the norm-Euclidean algorithm in Z[sqrt(2)], choose a small representative from a bounded unit range, and verify the norm identity coefficient-by-coefficient.

Away from primes dividing 2 C D Res(A,B), a primitive parameter pair cannot have both A and B divisible by the same rational prime. If F is a nonzero square, the valuations at unramified prime ideals outside this support must be even. In the norm-Euclidean ring Z[sqrt(2)], enumerate prime generators above supported rational primes, multiply them with exponent zero or one and unit representatives ±1, ±(1+sqrt(2)), and retain gamma with N(gamma) C D a rational square. The factorization is bounded to rational primes <=100000. Six norm models were skipped by this bound; no assertion of insolubility follows.

Write conjugate(gamma)*(A+B sqrt(2))=L+M sqrt(2). Project the condition that this is proportional over Q to (u+v sqrt(2))² to the pencil 2uv L-(u²+2v²)M=0 in the original binary variables. The discriminant of the pencil is another binary quartic. Check every accepted reduced discriminant square, solve its quadratic equation, check the original quartic square and exact norm identity, and replay the existing factor-descent lift and independent rank certificate. This projection relaxes the square-scalar condition, so it is a candidate search, not a proof of an exact Selmer group or a complete higher descent.

The control checks exact Euclidean division, norms of prime generators, a known polynomial norm identity, and enumeration of squareclasses. No new rational pencil root was found, so no successful end-to-end lift was exercised in this stage. All models and trial accounting were independently reconstructed by the verifier, and all prior point certificates checked again. All arithmetic was executed in isolated JavaScript using pinned repository sources in four batches at heights 1024 and 4096. The consolidated report covers the wider search. Independent Node/Mac CLI replay remains pending.

## Executed summary

```json
{
  "targets": 6,
  "height": 4096,
  "normModels": 57,
  "unsupportedFactorizations": 6,
  "squareclasses": 224,
  "pencilQuartics": 224,
  "searchedQuartics": 224,
  "exactQuarticTests": 28426,
  "rationalPencilRoots": 0,
  "newRankTwo": 0,
  "rankOneOnly": 6
}
```

Remaining: 3593, 4481, 5602, 9281, 9377, 9442.

```sh
node bsd/quadratic-norm-descent-run.mjs
node bsd/quadratic-norm-descent-run.mjs --recompute
```

The computation does not establish exact rank one, disprove BSD, or prove a general theorem. A next direction is genuine descent using the arithmetic of Q(sqrt(n)) and other quadratic fields, including ideal-class and unit information, rather than assuming these fields are principal ideal domains. Another independent direction is exact arithmetic with established higher-descent algorithms.

