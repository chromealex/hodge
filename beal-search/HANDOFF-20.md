# HANDOFF-20 — certified 7-torsion and projective descent

## Inputs and result
User's Mac GP runs on proof_class16.gp (quotient certification only) completed with markers for all three fields. Provisional class numbers 2,1,1. Hence h_a divides 2 and h_b=h_c=1; all Cl(K)[7] vanish, no GRH for this conclusion. Exact GP version not supplied, no independent GP rerun. Stage 19's nine classes now exhaust V_7 after the necessary local filters; the singular branch 7|V is excluded. No target/twist pair globally excluded.

## Delivered
- PROOF-20.md: certified conclusion, exact simplification of the first unit, primitive integral norm rule, three homogeneous projective systems, primitive-field and injectivity argument, exact final arithmetic decoder.
- results/class20-mac.log: user-supplied successful GP output, with shell job-control lines removed.
- tests/verify_class20.mjs and results/class20-tests.json: log consistency and Stage 19 unit support checks; three negative log controls.
- proof-projective20.mjs and results/projective20.json: exact field and trace certificates.

## Actual verification
JavaScript functions executed through the tool environment on fetched repository inputs. Six Rabin certificates, three factorizations of type (1,13), 180 direct determinant/characteristic-polynomial comparisons, 168 trace checks and 30 projective controls passed. The class20 function accepted the supplied record and rejected three malformed controls; it checks the log, not PARI correctness or the underlying class-group computation. The Node CLI wrappers have not been executed here. Prior stages' suites were not rerun. Exploratory degree-one prime filters did not eliminate any additional entire class; no new local sieve certificate is claimed.

## Reproduction
From beal-search/:
```sh
node tests/verify_class20.mjs
node proof-projective20.mjs /tmp/projective20.json
cmp /tmp/projective20.json results/projective20.json
```
For a full independent GP rerun, follow the successful Stage 20-v2 method: set parisizemax at startup, feed the script without its internal default(parisizemax,...) line, use separate lines for beal_target, beal_full, script contents, and quit(). Require the explicit certification markers. Full certification is not needed to establish Cl(K)[7]=0.

## Next
Use the three homogeneous systems and norm constraints to find a global rational-point completeness argument. The unique rational point above each target j0 is already excluded by the arithmetic decoder. No claim that all other rational points have been excluded. The search engine and Mac checkpoint directories were not modified.
