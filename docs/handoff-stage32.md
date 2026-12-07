# HODGE — handoff, stages 31–32

Base: 48fc9d797f83995eb01cbb42028115183874b06f.
Source: ede31b05223d4aa67d6b373af0851f448a72db85.
Tests: 9ea21b2a253ea3d96643dbfe1abd87a8fa813114.
Mathematical notes: e118c86515175a53e10931eb4df2d1829840576a.

## Delivered

- Exact finite etale projective-torus quotients of degrees 108, 36 and 36, inducing respectively a Hesse elliptic family, a double-plane K3 family and a (2,3) complete-intersection K3 family after simultaneous resolution of three A1 points.
- Complete character witnesses for the seven noninvariant mixed orbits: 545 blocks, cohomological dimension 1430, and 580 possible (2,2) directions.
- A candidate geometric-coniveau argument using finite quotient transfer, Deligne weights, fiberwise translation on the Hesse curves, and spread of Lefschetz divisor classes on the K3 fibers. The rational joint projector summands are supported on divisors. Applying the support/Gysin description and the Lefschetz (1,1) theorem would prove algebraicity of all their rational Hodge classes.
- The rank-90 CM orbit at z=125/27 is covered by this existence argument, conditional on review of the coniveau proof and stage-26 CM criterion. Explicit new surface equations have not been obtained. An explicit degree-18 Hesse support divisor gives a route to representatives.
- The 430 arithmetic algebraic exclusions from stage 30 would now also exclude Hodge classes, without assuming the Hodge conjecture. Combining the reviewed inputs would give noninvariant rank 1200 and 1290 on the two special fibers, and primitive Hodge and algebraic ranks in [1200,1201] and [1290,1291]. Only the invariant rank-five block, with one possible (2,2) direction, remains unresolved. The new argument plus the earlier pure-cycle constructions would give algebraicity of every noninvariant Hodge class on any smooth finite fiber. This is a candidate proof requiring expert review, not a proof of the general Hodge conjecture.

## Verification

Python 3.13.5, SymPy 1.14.0, NumPy 2.3.5. Executed python coniveau.py and python -m unittest discover -s tests -v in the available local workspace. Final result: 15/15 PASS in 20.561 seconds (five new and ten stage-28/30 regression tests). Initial coverage check exposed the 20-block orbit that does not admit the triple-K3 route; the two-pair K3 route covers it. A SymPy integer JSON serialization issue was corrected. Published source/test hashes match the final local files:

- coniveau.py: 19fe25a20d12548c5226717dc45f19c0534dbddf
- tests/test_coniveau.py: e3768b4233ecabd345af5ce0b03c265bfd6d473c

All four stage-28/30 source/test hashes also match the remote files. The full historical repository was not available locally; no remote CI or full historical PASS is claimed. Tests establish polynomial and finite character identities, not the general geometric proof. Independent expert review and a literature priority search are necessary.

## Next steps

1. Independently scrutinize the relative K3 divisor-spread argument, the weight-filtration descent through finite etale quotients, the support/Gysin lifting of rational Hodge classes, and the earlier CM and arithmetic inputs.
2. Investigate the invariant rank-five local system and its single possible Hodge direction at the two special fibers, without assuming algebraicity.
3. Resolve the explicit Hesse discriminant support and identify divisors producing the 90 CM classes; seek explicit equations or correspondences.
4. Run the entire historical test suite and seek independent mathematical review. No general Hodge conjecture proof or priority claim.
