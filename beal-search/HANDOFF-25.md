# HANDOFF-25 — alternative 3-isogeny descent

## Delivered
- PROOF-25.md: order-three automorphism, rank parity, degree-nine
  isogeny, explicit induced kernel, relative quadratic norm-kernel
  description, vanishing local cohomology at 13 and sufficient rank
  criterion via Sel_lambda dimension <=6.
- proof_isogeny25.py: exact construction of degree-28 and degree-56
  field polynomials and independent determinant evaluation.
- results/isogeny25-summary.json: actual test results and hashes
  of the six polynomials and full generated JSON.
- proof_class25.gp: optional Mac field arithmetic driver, not run here.

## Actual verification
Linux Python/SymPy 1.14.0: 7 symbolic identities, 6 degree/squarefree
checks and 258 independent exact determinant evaluations passed.
All three relative decompositions at 13 have zero split places.
Git blob of the executed Python source checked exactly.
PARI/GP, Sage and cypari2 are not installed here. GP driver not
syntax- or runtime-tested. No 3-torsion group, S-unit generators,
local images at 2 or 3, Selmer group or numerical rank bound
computed. No previous full test suites rerun. Mac search untouched.

## Reproduction
From beal-search/ with Python and SymPy installed:
```sh
python3 proof_isogeny25.py --out /tmp/isogeny25-full.json
shasum -a 256 /tmp/isogeny25-full.json
```
The SHA-256 should match results/isogeny25-summary.json.

GP preflight, one field at a time (settings at startup as in
the successful Stage 20 runs; run from beal-search/):
```sh
{ printf 'beal_target=2;\nbeal_part=2;\nbeal_mode=0;\n'; cat proof_class25.gp; printf 'quit();\n'; } | gp -f -q -s 256M -D parisizemax=4000000000
```
beal_target=1,2,3 selects 864a1,864b1,864c1.
beal_part=1,2 selects degree 28 or 56 respectively.
beal_mode=0 does field/local decomposition; 1 adds a provisional
BNF; 2 additionally attempts quotient certification. Do not treat
provisional BNF as unconditional. The 56-degree calculation could
still be expensive, and the script has not run in this environment.

## Next
Compute actual relative class-group 3-rank bounds and S-unit data,
then the local lambda-Kummer subspaces and global intersection.
The required sufficient Selmer dimension <=6 remains unproved.
An ambient cohomology dimension is not the Selmer dimension;
a rank bound is not a rational-point classification.
