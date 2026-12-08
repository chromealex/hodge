# HANDOFF-29 — second complete triadic image of 864b1

## Delivered
- PROOF-29.md: local Eisenstein construction, degree-12
  arithmetic, complete multiplicative cube-class basis,
  certified local points and resulting support refinement.
- derive29.py and proof-local29.py: exact Python generator.
- results/local29-summary.json: basis, RREF, coordinate
  conventions, witness x and precision data, full-output hashes.

## Verification
Python runs at coefficient precision 3^30 and 3^34:
both rank seven with identical rows. At 3^30:
13 x trials, 7 accepted square roots, 12 usable evaluations,
38 character controls. Hensel verified projected k-coordinate
y witnesses, and radicand square root in m. The 2187 distinct
linear combinations were independently enumerated; all
valuation coordinates zero. Source and summary blob hashes
matched local files, and the committed-name script produced
byte-identical full output. No independent second implementation
of the local field engine. No new GP run or class group result.

## Reproduction
From beal-search/:
```sh
python3 proof-local29.py 2 30 > /tmp/local29.json
python3 proof-local29.py 2 34 > /tmp/local29-replay.json
shasum -a 256 /tmp/local29.json /tmp/local29-replay.json
```
Compare with certificateSha256 in results/local29-summary.json.
Do not use Python -O, since assertions are part of the certificate.
The full generated files include the local cubic, square roots
and y coordinates. The two precision outputs need not be
byte-identical to each other; their basis rows must agree.

## Next
Construct the remaining K completion (e,f)=(6,1) above 3
and its degree-12 M completion. Obtain its rank-seven local
image. Then all 864b1 local conditions are computed.
The global S-class arithmetic and localization maps remain
necessary for the Selmer intersection and rank bound.
Do not confuse 13/20 local basis dimensions with progress
toward proof completeness. All four global cases remain open.
Mac BNF and counterexample-search checkpoints untouched.
