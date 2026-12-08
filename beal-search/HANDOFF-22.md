# HANDOFF-22 — arithmetic cusp seven-cover

## Delivered
- PROOF-22.md: full projective Galois image, arithmetic cusp module,
  norm-one torus isogeny over Q, exact vanishing criterion, evaluation
  space E_S, S-unit rank and Brauer-kernel computation.
- proof-galois22.mjs: exact finite group and F7 linear algebra audit,
  using committed certificates.
- results/galois22.json: actual executed audit output.

## Verification and limitations
The audit function executed in the JavaScript tool environment.
PGL=2184, PSL=1092, line stabilizer=156, 2184 pairing checks,
13-cycle invariant dimension 0, commuting algebra dimension 1,
E_S dimensions 8,9,12 and Brauer upper-kernel dimensions 1,0,0: PASS.
First attempt used the wrong Stage 18 JSON file for its local
degree data and failed; corrected to local7-18-tests.json and
reran successfully. Node CLI wrapper not executed here. The
class-number input is the user-supplied Stage 20 GP certification,
not a new independent rerun. No explicit S-unit basis, local
Selmer images or rational point classification. The full H^1
dimension in 864a1 is only bounded between 8 and 9. The computation
checks finite algebra; the proof uses standard modular curve
theory, etale Kummer theory, Hilbert 90, Shapiro and Brauer-Hasse-Noether.
No new target/twist exclusion. Mac search untouched.

## Reproduction
From beal-search/:
```sh
node proof-galois22.mjs /tmp/galois22.json
cmp /tmp/galois22.json results/galois22.json
```

## Next
Do not mistake E_S for a computed Selmer set or for a count
of rational points. All Beal points already have zero evaluation.
Use actual global S-unit generators and local restriction maps,
or construct a suitable Jacobian quotient and prove a global
obstruction for the zero fiber. All four global cases remain.
