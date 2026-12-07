# HODGE — handoff, stages 47–48

Base: 9261e0e8968a19d80670da685d29c17441227090.
Source: e5949c04c3ebc608b12df429cc13fa6315ee37b4.
Tests: 5a30b591bf20d4dde3f7757b687aa00928ad3326.
Mathematical notes: d0c8e81929266a8f6193cad51bb6b35937380079.
Final test-coefficient correction: 84f0a69a7554a606c5b17bb1c4ae3436961aac8f.

## Delivered

- Independent enumeration of the three stage-32 torus maps and a fourth route using the singles rotation on the two-pair K3 quotient. The new rotation covers the 180-block pure orbit (1,1,3,4,4,5), with 360 middle directions.
- Extending the census to pure blocks gives 935 covered blocks, cohomological dimension 2240, middle capacity 1390: all 545 noninvariant mixed blocks (580 possible middle directions) and 390 pure blocks (810 middle directions). This is an independent geometric existence route for 810 already accounted-for directions, not an increase of the previously claimed algebraic rank.
- Four larger symmetry-restricted linear families of sextic polynomials with 12,16,16,10 coefficients, respectively; 6,8,10,4 independent first-order Fermat deformation directions. Their quotient fibers have double-plane K3, two versions of resolved (2,3) K3, or Hesse cubic equations. Every invariant monomial, effective kernel and residue action is checked.
- The four joint rational projector summands have complex Hodge vectors (0,24,32,24,0), (0,18,36,18,0), (0,16,36,16,0), and (0,6,12,6,0). These are capacities, not rational Hodge ranks, and cannot be summed across different families.
- Restated relative divisor-spread argument and audited the support/Gysin step against Voisin's The Hodge conjecture, Theorem 3 and Lemma 6, pp. 15–16. The definite coinvariant K3 lattice has finite monodromy. Actual divisor representatives after finite cover are still essential. The notes give a candidate specialization argument extending the whole projector-summand support from a generic coefficient line to every smooth member via a uniform relative support and topological transport.
- The two omitted Dwork orbits are the pure 360-block orbit (1,2,3,3,4,5), already accounted for by earlier family II, and the rank-five invariant block. The ordinary rational Hodge rank of the latter remains unknown (zero or one). No new exact total rank, no claim of proving the full Hodge conjecture on any of the larger families, and no priority claim. All mathematical arguments require independent review.

## Verification

A fresh isolated computation workspace was created for these two files. Python 3.13.5, SymPy 1.14.0. Executed locally:

    python3 coniveau_extensions.py
    python3 -m unittest discover -s tests -p test_coniveau_extensions.py -v

Initial six tests passed in 3.327 s. The smoothness control was then corrected to use the actual Fermat diagonal coefficients in each quotient model (the prior diagonal example was smooth but did not use all the actual coefficients). Final run: 6/6 PASS in 3.102 s. The standalone certificate also completed successfully. The tests enumerate the complete effective subgroup independently of its generators, verify every monomial by direct back-substitution, check Hodge dimensions, Fermat gradient ideals, residue phases, all orbit counts and negative controls.

Tested local Git blobs:

- coniveau_extensions.py: 9d2071a4bb1adecf0df41b68ded0dd8fe55ae742
- tests/test_coniveau_extensions.py: 7c6369a004025b150fd1dd0f3c19cfee68d884f3

Published blobs match these hashes. Direct Git access from the computation container failed with a DNS resolution error for github.com. The files were published via the repository connector. No historical regression suite or remote CI was run in this stage. In particular do not report 57/57 as a newly executed combined suite. Tests verify finite arithmetic, not the general support and specialization theorems.

## Next steps

Seek an independent review of the coniveau and specialization proof, especially the uniformity of the relative divisor construction. Investigate extensions to additional symmetry families and explicit cycle representatives for the 90 special CM directions. The missing Betti-to-absolute comparison or exact period/rationality theorem for the invariant block remains the key obstacle; the enlarged geometric coverage does not remove it. The previously planned full tangent-cone analysis beyond stage 46 was not executed in this stage: the priority was changed to auditing and generalizing the strongest geometric result.
