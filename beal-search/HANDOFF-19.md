# HANDOFF-19 — complete ordinary unit bases modulo seven

## Delivered
- PROOF-19.md: exact unit certificate argument, completeness modulo
  seventh powers, principal-branch filtering and conditional consequences.
- proof_units19.py: independent ideal-lattice and local-character verifier
  using the certified maximal orders from Stage 16.
- results/units19-certificate.json: compact explicit products defining
  21 units in the three fields, with 74 supporting elements, all ideal
  factorization data and discovery metadata.
- results/units19-tests.json: actual exact verification output.
- unit_sieve19.py and results/unit-sieve19.json: exhaustive intersection
  with the full character sets of Stages 17/18 and actual output.

## Actual verification
Linux Python/SymPy: discovery via weighted LLL and smooth principal
ideal relations, followed by independent prime ideal power membership
verification. 74 exact norms, 604 membership/nonmembership checks,
21 unit products and 3 rank-seven character matrices: PASS.
The two implementations of the sieve (Gaussian elimination and
enumeration of all 823543 unit-class sums per field) agreed.
Accepted ordinary unit classes: 7,1,1; none in 864c1 singular branch.
All source and certificate blobs for the two committed executable
verifiers and three JSON outputs match the executed files byte-for-byte
(the compact certificate's JSON is normalized with final newline).
The exploratory weighted LLL and relation discovery script is not
committed; verification of the full explicit certificate requires
no discovery run. The Node runner for Stage 17 was not rerun here;
its local data was independently regenerated using the Stage 17
Python verifier function, and the full Stage 18 Python data was reused.
No class-group calculation (PARI/Sage unavailable; network download
failed). No claim that these seven units generate the full integral
unit group, only its quotient modulo seventh powers. No global
target/twist exclusion, no changes to counterexample search or Mac
checkpoint files. Historical C++ and Metal suites not rerun.

## Reproduction
From beal-search/ with Python and SymPy installed:
```sh
python3 proof_units19.py results/descent13-12.json results/order16.json results/units19-certificate.json --out /tmp/units19-tests.json
cmp /tmp/units19-tests.json results/units19-tests.json
node proof-local7-17-run.mjs /tmp/local17-full.json
python3 proof-local7-18.py /tmp/local18-full.json
python3 unit_sieve19.py /tmp/units19-tests.json /tmp/local17-full.json /tmp/local18-full.json --out /tmp/unit-sieve19.json
cmp /tmp/unit-sieve19.json results/unit-sieve19.json
```
Do not disable assertions in the earlier Stage 18 generator. The
new verifiers use explicit errors for required checks.

## Next
Obtain actual class-group 7-torsion certification. On a machine with
PARI/GP, use proof_class16.gp with beal_target=1,2,3 and beal_full=0
in independent runs. The quotient certificate suffices when the
provisional class number is prime to 7; require the explicit
successful certification marker, and review the logs for errors.
If there is possible 7-torsion, obtain exact representatives and
their local characters. Once the global space is complete, study
the remaining exact algebraic conditions rather than extending
arbitrary local searches. All four global cases still survive.
