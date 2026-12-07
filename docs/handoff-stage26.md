# HODGE — handoff, stages 25–26

## Delivered

- Exact projective pullback for the rank-three period equation of the 90-block mixed orbit (1,1,2,2,3,3) to the discriminant-six quaternionic Shimura curve, s=-(z-1)^2/(4z), z=t^6.
- Rational rank-three invariant piece of the conjugate character pair using sigma=(0 4)(1 5); candidate rational-local-system descent to the trace-zero quaternion adjoint representation and necessary/sufficient CM criterion.
- Exact arithmetic comparison with the complete finite rational CM norms for the first special parameter, and an independent level-five Atkin-Lehner fixed-point certificate at x=7/30 for the second.
- Corrected result: z=1331/8 is not CM, z=125/27 maps to the CM point of discriminant -120. Conditional primitive Hodge rank bounds 1200..1391 and 1290..1481 respectively, each with 36 symmetry-compatible ranks.
- The previous algebraic lower bound remains 1200 on both fibers; the 90 extra Hodge directions on the second fiber have not been realized by algebraic cycles.

Base: 71273ffc1bd4f0e512d523a1b3c6378de383f059.
Final corrected source: 8f6576cdbf56285426f02ecfb3e056f8ba5747f7.
Final corrected tests: a4b56ffb026ddaf0e57dc5e202342d556ded607d.
Mathematical notes: a68897af02c72183f1edead65425ff93d3a8c970.
README: cbd1486ea78bed479535e3b39923a72f958c1153.

## Verification

Python 3.13.5, SymPy 1.14.0, isolated local workspace. Executed python shimura_blocks.py and python -m unittest discover -s tests -v. Final result: 18/18 PASS in 27.181 seconds (five new and thirteen preceding tests available locally). The earlier 49 historical tests were not available in the local workspace; no full-repository or remote CI PASS is claimed.

The first version had a structural SymPy equality test rather than a rational-function equality test for a branch derivative; this was corrected. A more significant issue was identified when checking the original Elkies formulas: signed CM values in the secondary Errthum arXiv table do not agree with the normalization s=1-T. The initial commits e1b60b7b and 9860577c incorrectly excluded the second parameter; those results are superseded by the corrected source and tests above. We now use absolute norms for the first exclusion and the explicit signed fixed-point calculation for the second inclusion. The full available suite was rerun after this correction.

Corrected source and test Git blob hashes match the local tested files:
- shimura_blocks.py: ad959e00d772c90a5616176c72c67772011f5420
- tests/test_shimura_blocks.py: 5ba24db0b86f6117a00bf9aa9ab40a54d371430a

The earlier source/test hashes also matched the published stage-24 handoff and earlier files. The mathematical notes explicitly distinguish the Hodge rank argument from algebraic-cycle construction. The local-system descent and use of the CM classification require independent expert review; unit tests do not establish those theorems.

## Next steps

Seek algebraic surfaces or correspondences realizing the rank-90 CM orbit at z=125/27. The existing special degree-six surface orbit has zero projection onto this block. Consider the remaining four mixed orbits (capacities 1,30,120,40; total 191). Audit the earlier rational descent arguments, run the full historical suite in a complete checkout, and obtain independent mathematical review. No proof of the general Hodge conjecture or priority claim.
