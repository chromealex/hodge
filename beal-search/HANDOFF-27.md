# HANDOFF-27 — full dyadic local basis for 864b1

## Delivered
- PROOF-27.md: explicit Eisenstein local field, cube characters,
  rigorous Hensel witnesses for the full local image, and reduction
  of the global support from {2,3} to {3} for 864b1.
- proof-local27.mjs and results/local27.json: executed generator,
  explicit factor, roots, basis and higher-precision replay.
- tests/verify_local27.py and results/local27-independent.json:
  independent exact multiplication-matrix verifier and actual output.

## Verification
JavaScript executed in the tool environment. Initial unit-only
search rank zero; final nonunit-enabled search rank two. Two
points above x=1+w, Hensel residual valuation 54, derivative
valuation 13, strict precision bounds. Radicand residual
valuations 36,37. Basis (0,2,0,1),(0,1,0,1), replay at modulus
2^28 agrees. Independent Python matrix verifier executed on
transcribed exact certificate inputs: PASS. Its committed source
blob is bd3424e9db5f617fb089c413702682b0fd381e5d, matching the
executed file. Node CLI wrapper not independently run.
No full global test rerun, no new GP execution or class-group
result. Local basis at 3 and Selmer rank bound remain unproved.

## Reproduction
From beal-search/:
```sh
node proof-local27.mjs /tmp/local27.json
cmp /tmp/local27.json results/local27.json
python3 tests/verify_local27.py results/descent13-12.json results/local27.json
```

## Next
For 864b1, use support S={3}. The ambient dimension is 18 plus
the relative S-class 3-rank with this new support, not necessarily
exactly two less than the earlier numerical dimension. Compute
the three local images over 3 (dimensions 4,7,7), then global
intersection once actual certified class and S-unit data are
available. No new target/twist excluded. Do not restart the Mac
BNF merely for this stage; search engine and checkpoints untouched.
