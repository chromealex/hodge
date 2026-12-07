# BSD Stage 25 — exact rational-origin certificates on the Stage 24 target set

The user's Mac replayed Stages 22–24 with PASS: 440/440 curves have a theorem-based odd-prime Selmer dimension-two certificate; 325 already have proved algebraic rank two, 101 have one independent point, and 14 have no known point. This stage targets precisely the remaining 115 curves. It does not construct an explicit Kato class.

## The mathematical distinction

Castella, *Generalised Kato classes on CM elliptic curves of rank 2*, https://arxiv.org/abs/2204.09608, shows nonvanishing of the generalized Kato class under the two-dimensional Selmer/nonzero-localization hypotheses with admissible auxiliary choices. This class belongs to the fine Selmer line, but the theorem does not prove its rational origin. If we find two independent rational points then the dimension-two Selmer space equals the Mordell–Weil tensor space, so the entire fine line has rational origin and the chosen odd-primary Sha is finite. This is a finite collection of independently verified sufficient instances, not a general rank-two converse. A single known point need not generate the full rational rank; an unsuccessful search cannot prove rank one.

The recent preprint by Calonge Fabregat (Nov 2026), https://arxiv.org/abs/2611.09192, concerns rank-two regulator quotients and derived classes, but starts with a rank-two hypothesis. It cannot be used to deduce the second rational point in these unresolved cases. No proof of the required geometric or motivic rational-origin assertion was found in the cited nonvanishing theorems.

## Search improvement

Reuse the positive Kummer classes and the general conic parametrization of Stage 20. The missing classes are those outside the subgroup spanned by the known points and rational torsion. For a conic contact and homogeneous quadratic parametrization (A,B,T), the remaining equation is d A²+q T²=f C². The new bit-sieve packs necessary congruence conditions for this equation in 32-bit words for each m residue and a full row of l coordinates, using 18 pairwise coprime moduli 64,9,25 and primes through 61. A primitive (m,l) cannot both be divisible by the underlying prime. Intersect the periodic bit rows; evaluate the survivors using exact BigInt reconstruction. Bit operations are only necessary filters, never certificates of insolvability. Test the control E_41, independently reconstruct every retained witness and certify the Kummer lower bound with the original Monsky upper bound. The bounds are fixed for reproducibility; no search beyond them is claimed.

## Executed summary

{
  "targets": 115,
  "height": 512,
  "contactBound": 256,
  "attempts": 1067,
  "missingContacts": 212,
  "exactQuarticTests": 3243,
  "newRankTwo": 27,
  "additionalPoints": 30,
  "rankOneOnly": 77,
  "noPointYet": 11
}

All new point coordinates are exact rational certificates, and no new generalized Kato class has been calculated. The remaining cases are unresolved by this bounded search. Analytic rank-two certificates for new points are separate work. The calculation was executed in JavaScript, and the runner includes independent verification against the original Stage 01 rank algorithm. Mac replay pending.

Run:
```sh
node bsd/kato-point-search-run.mjs
node bsd/kato-point-search-run.mjs --recompute
```
