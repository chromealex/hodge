# PROOF-AR110 — Complete signed Frey filter and recomputed fifth-layer bound

## Scope and theorem
Retain AR65–109 and their earlier mathematical dependencies. For the rational residual branch (j=4 and one of the four rational newforms in AR81), at p=980893 at most **338 of 989813 projective reduction disks** can be occupied by rational points corresponding to the hypothetical primitive Beal solutions. This improves the conservative AR109 bound 677. This is a collective disk bound, not a bound on the number of rational points and not a list of 338 individually admissible residues. No conclusion for the unfinished nonrational forms follows. The unrestricted curve retains the AR108 bound 688 and AR100 point bound 396.

## 1. Correction to AR109
At p0=98473, a_p(E*)=178, giving signed residues {2,9} modulo 11. At p=980893, a_p(E*)=-1150, giving signed residues **{5,6}**, not {2,9}. AR109's sentence claiming the same signed set at both primes was a textual error; its actual verifier used the correct target -1150, and all 696-fiber computations and its uniform bound remain valid. AR109 conservatively retained 33 singular disks at p. They can all be excluded for the rational residual branch: at a singular projective parameter (norm difference zero), primitivity and the AR67 level-lowering local condition give signed residual trace +/- (p+1), namely {2,9}, disjoint from {5,6}. This is not an exclusion of these disks for the unrestricted trace curve. The signed trace criterion uses AR67/81, including the requisite modular and descent hypotheses.

## 2. Exact full trace filter
Use AR108's complete base census at p: 8180 regular fibers, 121 branches each, and three singular fibers of 11 branches each. In the regular parameter t=b/c the Frey curve can be taken up to quadratic twist to have coefficients (15t,5(5-t^3)); at infinity use (0,-5). Both charts give the same signed trace criterion as proved in AR109. We use absolute traces since both signs are permitted.
For efficiency the trace pass can exploit two projective transformations:
 - t -> omega*t, omega=618743, a primitive cube root of unity. The coefficients scale as a quadratic twist by omega^2, so the trace has the same absolute value.
 - t -> X^2/t, X=62776 with X^3=5. For nonzero finite t, twist by -X/t multiplies the linear coefficient by X^2/t^2 and the constant coefficient by -5/t^3, giving the coefficients of the transformed parameter. At zero and infinity the models (0,25),(0,-5) are twists by -1/X.
These preserve the regular-parameter census (checked by exact set membership). Thus 1364 representatives suffice. In addition, the direct implementation computes all 8180 individual character sums; **every absolute trace and pass bit agrees** with the orbit implementation. This direct replay makes the finite certificate independent of trusting the orbit reduction. The counts by absolute second coordinate S=0,..,10 are (114,117,123,135,102,120,120,102,135,123,117). Hence 1308 regular fibers pass and 158268 regular disks remain; all 33 singular disks fail. Target curve point count and all character sums computed over F_p by an exact table of quadratic characters and cubes, incrementally evaluating the linear term.

## 3. Shared third, fourth, and fifth descent maps
Apply the AR108 global maps without changing them: with s=S-2, k=2v1, n=2u1+4u2+5u3, y=(w1+w3,w2), the common conditions are
 v3=beta*s, n=d*k+e*s, y=L(s,k,u1,u2).
All coordinates are relative to the known rational point P; they are auxiliary coordinates, not higher invariants unless earlier global classes vanish. Retain the full absolute S=0 class rather than dividing by S. For every trace-passing fiber enumerate all 121 norm-one branches and compute the binomial shift coordinates from AR108. Over all eleven beta, exact third maximum is 14707. Over all 1331 (beta,d,e), exact fourth maximum is 1407.

For the known second group s=0, exact enumeration gives 1353 third-compatible rows and a new joint fifth cap vector (12,10,10,9,10,10,9,10,10,10,11), as in AR109. Recompute all 19487171 pairs of maps using exact bitsets; the eleven results agree. For nonzero s apply the same spread relaxation as AR108: identify (s,k,u1,u2) with (z0,z1) in F121^2 and partition into V_lambda=(z,lambda z). Each row specifies exactly 121 compatible two-dimensional restrictions among 14641 possible maps on its piece. Summing each piece's independent maximum is an upper bound on a single common global L, whether or not independently chosen maps agree. Add the independently computed s=0 cap for the same d. All 1331 triples of (beta,d,e) were examined, with 1577235 row examinations and 190845435 exact counter updates. The per-beta cap vector is (338,329,336,329,330,334,334,334,326,324,331). The largest relaxed regular cap is 338 at beta=0,d=6,e=9, made up of 329 nonzero-second and 9 zero-second rows. Since no singular disk passes the modular criterion, the bound is also 338 for all disks in the rational residual branch. The maximizer is not asserted to arise from actual global maps or rational points.

## 4. Replay and limitations
The saved AR108 base census was used, not recomputed in this turn. C++ trace enumeration executed in both modes and outputs were identical by cmp; Node.js enumeration and known-class bitset verifier executed PASS; compiled C++ spread executed PASS. The repository reproduction scripts adapt the already executed AR108 algorithms with filtered input and corrected cap vector. No novel theorem is claimed for character sums, twists, or linear algebra; priority of this particular coupled certificate is unresolved. Earlier mathematical dependencies have not received an independent comprehensive audit. No full classification, exact rank, completed Beal family exclusion, or numerical improvement to the unrestricted curve's global point bound. No claim that 338 is the exact maximum for one global L. Level10800 nonrational job 148987801759 was still in progress at last observation.

Reproduce from repository root on a little-endian machine:
  node beal-search/verifyAR106.mjs
  node beal-search/verifyAR108-base.mjs
  node beal-search/verifyAR110-prepare.mjs parameters > /tmp/ar110-ts.txt
  c++ -std=c++17 -O3 -Wall -Wextra beal-search/verifyAR110-trace.cpp -o /tmp/ar110-trace
  /tmp/ar110-trace < /tmp/ar110-ts.txt > /tmp/ar110-traces.txt
  /tmp/ar110-trace --direct < /tmp/ar110-ts.txt > /tmp/ar110-direct-traces.txt
  cmp /tmp/ar110-traces.txt /tmp/ar110-direct-traces.txt
  node beal-search/verifyAR110-prepare.mjs
  node beal-search/verifyAR110-sieve.mjs
  node beal-search/verifyAR110-known.mjs
  node beal-search/verifyAR110-export.mjs
  c++ -std=c++17 -O3 -Wall -Wextra beal-search/verifyAR110-spread.cpp -o /tmp/ar110-spread
  /tmp/ar110-spread /tmp/ar110-rows.bin
See ar110-result.json for the actual recorded counts. The first local known-class replay deliberately reused the old assertion and failed until changed to the AR109 expected vector; the corrected run passed. The local spread build emitted a misleading-indentation warning, fixed with braces in the saved script. Next: use common-map consistency across overlapping spread pieces or a rigorous joint cross-prime sieve to tighten the bound, then classify actual points.
