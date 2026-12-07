# BSD Stage 46 — published rational points close the selected 440-curve cohort

Stage 45 left five curves with rank bounds 1 <= r <= 2. A literature/data lookup found two published rational points for each of the five curves in the Japanese-language Kaynet tables "Rational Points of Elliptic Curves". These are previously known coordinates, not new mathematical discoveries. All ten projective triples are stored verbatim as integer strings, with individual source URLs, in stage46-input.json.

For E_n: Y^2 Z = X^3 - n^2 X Z^2, verify the projective equation, primitive projective gcd, Z=b^3, X=a b, gcd(a,b)=1, and c=Y with c^2=a^3-n^2 a b^4. All checks use BigInt. The existing independent Monsky/Kummer certificate proves lower=upper=2 both for each published pair and for the previous repository point plus the second published point.

Sources:
- n=3593: https://www.kaynet.or.jp/~kay/misc/congr4000.html
- n=4481: https://www.kaynet.or.jp/~kay/misc/congr5000.html
- n=5602: https://www.kaynet.or.jp/~kay/misc/congr6000.html
- n=9377: https://www.kaynet.or.jp/~kay/misc/congr10000.html
- n=9442: https://www.kaynet.or.jp/~kay/misc/congr10000.html

Executed with the pinned repository certificate in isolated JavaScript:
```json
{
  "targets": 5,
  "newRankTwo": 5,
  "rankOneOnly": 0,
  "totalRankTwo": 440,
  "census": 440,
  "previousCensus": 435,
  "externalProjectivePointsVerified": 10,
  "publishedPairsVerified": 5
}
```
All five imported rank certificates have lower=upper=2 and zero Sha[2] dimension. With the earlier Stage 26 analytic rank entries, equality of algebraic and analytic ranks is established for these five. In the previous cumulative accounting this brings the selected 440-curve cohort to 440/440. A single bulk historical replay encountered a GitHub connection interruption; the five certificates were independently executed, but an exhaustive aggregate historical replay was not completed in this step. The Node filesystem CLI was assembled but has not been run end-to-end in a local checkout. Magma was not used. No new higher covering is claimed.

Replay:
```sh
node bsd/published-points-run.mjs
```

This proves equality of ranks for the specified finite cohort using previous analytic results and explicit rational witnesses. It does not prove general BSD, the leading-coefficient formula, or full finiteness of Sha at all primes. Next: independently consolidate historical witnesses and audit analytic certificates; then expand beyond the selected 440 cases and investigate the theoretical rank-two converse.
