# HODGE — handoff, stages 23–24

## Delivered

- Exact Picard–Fuchs operators for all eight mixed character orbits (546 blocks). Derived the all-order coefficient recurrence and tested the first 121 Taylor orders.
- Three full symmetric-square operator identities; exact second-order Picard–Fuchs identity for E_k: y^2=x^3+3kx+2k; two exact projective normal-form comparisons.
- Explicit common parameter cover z=(h+27)^2/(108h) and j=(h+27)(h+243)^3/h^3 for the rank-two and one rank-three mixed orbit.
- Four ordinary good-reduction point-count certificates excluding CM at z=1331/8 and 125/27.
- Candidate local-system descent and Schneider argument excluding 270 possible rational Hodge directions on each of the two fibers. Conditional primitive rank bounds 1200 through 1481; 66 symmetry-compatible values. Five mixed orbits (281 possible directions) remain unresolved.

Base: 87cb708ca09fc3ed4039c071444bef0ed7e15028.
Source: c1fbf46d54f3c06f625042eecda87cc3f35aa43a.
Tests: 2f3d4d61704096808e422612cf7965dfdfb05233.
Notes: cbc3600cbbc33461a72fc0528c00a7bf8ca99b57.
README: 2e6f8480f502b546e3390501e8bbced497b1576d.

## Verification

Python 3.13.5, SymPy 1.14.0, isolated local workspace. Executed python mixed_periods.py and the four targeted tests:

    python -m unittest discover -s tests -p test_mixed_periods.py -v

Final result: 4/4 PASS in 6.151 seconds. The initial expected count of symmetry-compatible ranks in the test was incorrectly set to 64; enumeration and an independent direct-product calculation both give 66, and the test was corrected before the final successful run.

The attempted combined 13-test run hit the execution time limit during a historical test. Four stage-22 regression tests and two stage-20 tests completed successfully in that run, but no full-suite PASS is claimed. The other 49 historical tests were unavailable locally. No remote CI was run.

Published source and test Git blob hashes match the tested local files:
- mixed_periods.py: 0a1e05dd8a55068fcc309c14b6d805eb4511f7e2
- tests/test_mixed_periods.py: 277c566a6cf391f4dbe4a7ee31dde161d6507a95

The local-system descent and transcendence argument is mathematical reasoning documented in the notes, not a proof-assistant certificate or external review. The computations alone do not prove the Hodge rank bounds. The known persistent and special-fiber algebraic lower bounds depend on earlier stages.

## Next steps

Independently audit the rational-structure descent and the period comparison; classify the remaining five mixed orbits on both special fibers, starting with the 90-block symmetric-square equation with triangle exponents (1/6,1/2,1/6). Investigate exact quaternionic/CM tests or arithmetic reductions for that case, and the remaining higher-rank equations. Seek independent mathematical review and run the complete historical suite from a full checkout. No proof of the general Hodge conjecture or priority claim.
