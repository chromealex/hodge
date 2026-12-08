# HODGE — handoff, stages 49–50

Base: c5c7c88bbebb4165cf1208a0c536b50955c8453e.
Source: 39919f8eacaad5fd414c947515e1066e76229897.
Tests: 1129d6122bf9c667ba6f32cb45bb65b571735e96.
Mathematical notes: 95c17168802c44eb646460180b1a7c0ec57dac46.

## Delivered

- Degree-four torus quotient by simultaneous pair sign changes, with ordinary pair ratios as base and a residual order-three translation on the Hesse cubic.
- The full invariant linear family has 48 coefficient monomials and 36 independent first-order Fermat deformation directions. Direct smoothness and generic smoothness arguments give a nonempty good base for every smooth member, without the specialization argument from stage 48.
- A fixed rational projector has 12 graph terms (four with coefficient 1/6 and eight with coefficient -1/12), Hodge vector (0,90,300,90,0), and is an exact self-transpose idempotent.
- Permuted projectors cover 1250 Dwork blocks of dimension 2450 and middle capacity 1690, including all 750 pure blocks of total dimension 1170. The remaining 45 noninvariant blocks are covered by the old triple-K3 route. Together these two geometric routes cover 1295 blocks, dimension 2600, middle capacity 1750. The only omitted block is invariant (dimension five, middle capacity one).
- This supplies an independent existence argument for all 1170 previously constructed persistent directions. It does not increase the previously claimed algebraic rank.
- Explicit bad-base support: coordinate hyperplanes, the three binary sextics and the degree-18 Hesse discriminant. A degree-three etale cover gives a section at a flex; its tangent-line identity supplies a relative rational equivalence of translation graphs with the diagonal (integer annihilator 9 suffices). Consequently the rational joint projector restricts to zero in CH^4(U x U)_Q, not merely in cohomology. Chow localization and the Hodge conjecture in degree two and four on smooth projective threefolds give an alternative algebraicity argument for its image.
- A general boundary-supported correspondence criterion is formulated for finite etale maps from an open of any smooth projective fourfold to a torsion-translation genus-one fibration, without a global diagonal automorphism assumption on the source. It only applies to the relevant correspondence image; no construction for arbitrary nonsymmetric fourfolds is asserted.
- The two remaining noninvariant mixed orbits still rely on the previous triple-K3 argument. The invariant rational Hodge rank (zero or one), special-fiber rank bounds and Betti-to-absolute comparison gap are unchanged.

## Verification

Executed in a fresh local workspace with Python and SymPy:

    python parity_hesse.py
    python -m unittest discover -s tests -v

6/6 new tests passed in 1.229 seconds (exit code zero). The standalone certificate also completed successfully. These tests cover the isogeny kernel, exact projector idempotence, all 48 invariant monomials by back-substitution and independent enumeration, all 1296 blocks by the 15-pairing search, cubic singularity controls in all three charts, exact flex tangent identities, and the final two-route census.

Verified local Git blobs:

- parity_hesse.py: 6868e3f43f073b3d20cff29b7d345d920d4b251b
- tests/test_parity_hesse.py: e1da2d9b5a46abb261c94d39453a89f2878e7fd0

Both published blobs match these hashes. No historical regression suite or remote CI was run. Do not report a new combined historical pass. Tests certify finite arithmetic and polynomial identities, not the general geometric, Chow-theoretic or correspondence theorems.

## Next steps

Independently review the short two-route proof, particularly the relative K3 divisor-spread argument and the boundary-correspondence proof. Try to find a similarly explicit correspondence for the two remaining K3 orbits, then consider geometric applications beyond diagonal-symmetric families. The invariant rational Hodge line remains the central unresolved issue. The new argument does not prove its absence, absoluteness or algebraicity, nor the general Hodge conjecture. No novelty or priority claim.
