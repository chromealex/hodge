# HODGE — handoff, stages 05–06

## Delivered

- Exact number-field determinant for the known Fermat Aoki–Shioda surface.
- First-order Dwork obstruction: 12 of its 20 nonzero character components
  violate the flat Hodge condition.
- Integer Fourier filter (1,1,0,-1,-1,0), isolating eight components whose
  Fermat symmetry orbit spans all 360 type-C directions.
- Exhaustive check of the 64 reduced subsets of the six translates.
- An annihilator/axis argument excluding a single projective
  complete-intersection representative of the filtered class at t=0.

Source and tests through 1af03d28e4f5c5a3a3235f97a57443be4b3d42ce.
Proof notes: 132d518db75da459b6037491ac1a16e95c50258b.

## Verification

Python 3.13, SymPy 1.14.0, isolated local workspace. Executed:

    python aoki.py
    python -m unittest discover -s tests -v

The CLI reported 20 original terms, 8 surviving at all positive
derivative orders, a 360-dimensional Fermat orbit, and no proper
nonempty binary subset with pure support. All 15 tests passed in
5.045 seconds (including all nine previous tests).

Local tested files matched the Git blob hashes read from GitHub:

- hodge.py: 854f482e40ee53558d5354c42212e26baaec3992
- tests/test_hodge.py: 0d91b72b82b618d016835af0b90673262dbba45c
- cycles.py: 4330df4275773e4fbbf78b124dace6a6ad490dcb
- tests/test_cycles.py: db7f6dfd05efd482f35b8504fdce18ae9e79beee
- aoki.py: 918131e5c360edf83073c5877a44cbb7b60b048d
- tests/test_aoki.py: 055e14751fe389c8c0dd09bb4e1f50349ee93613

Direct git clone was unavailable in the local environment, so the existing
source files were reproduced from their GitHub contents and verified by
their Git object hashes. Upload was through GitHub. No remote CI run or
independent mathematical review has been performed.

## Remaining research

The 360 type-C directions are isolated algebraically only at t=0.
Coverage by actual families on deformed fibers remains 810/1170.
The single-CI obstruction concerns the filtered class at t=0 only; it
does not exclude arbitrary surfaces or degenerating families.

Next: investigate correspondences and non-complete-intersection
families, starting with the signed cycle Z = S0+S1-S3-S4. A single
algebraic family of rational cycles realizing this particular flat
class would suffice to span type C by symmetry and base rotation.
Track specialization, primitive classes, and rational rank separately.
No general Hodge conjecture proof or novelty claim.
