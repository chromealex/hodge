# HODGE — handoff, stages 43–44

Base: 961777af63e22eb347dc6b259401d0f18fa8bb84.
Source: e4eb566e656bee83412d218b74f03fcde2264095.
Tests: 622c7c32e52bf829e12479d2462c782d633c6677.
Mathematical notes: f0af3542e7794fda0bd739124e61d5e96038cf99.

## Delivered

- Exact character-fixed deformation slices for the 120 tangent monomials from stage 42. Each slice has dimension five, with character multiplicities (1,1,1,1,1,0) and one tangent coordinate. The four normal coordinates have nondegenerate Hessian and are eliminated by the analytic implicit function theorem, respecting the residual cyclic group of order six.
- Full residue reduction through degree 36, using the invariant Picard–Fuchs equation to express eta_5 and eta_6. All nine terms of the weight-six scalar period are computed with exact symbolic coefficients, including the normal-coordinate corrections.
- The reduced sixth-order coefficient is a rational function kappa(z,X,Y) with X=t*h_3/h_2, Y=t^2*h_4/h_2. The exact normal leading coefficients are b2=(3X+1)/2 and c3=9X^2/2+5X/3-2Y+47/216. The d4 contribution cancels.
- Certified interval continuation (order 150, scale 10^80, 80 steps, majorant 4) encloses the scalar jets of the actual real Hodge line, without assuming rationality. The real parts of kappa are in [-0.00017235,-0.00017216] and [-0.000641521,-0.000641520] at z=1331/8 and 125/27 respectively. Both stage-42 quadratic coefficients are also nonzero.
- On each character-fixed slice the analytically reduced scalar period begins with nonzero kappa*u^6, so the derivative equation is a unit times u^5 and the local Hodge scheme has length five with isolated reduced point. By permutations this applies to all 120 monomial slices on both fibers.
- This result is restricted to character-fixed slices. It does not exclude arbitrary nonsymmetric arcs tangent to these monomials, remove the axes from the full tangent cone, establish isolation of the full locus, or improve the full dimension upper bound 91. It does not exclude the existence of the initial rational Hodge class. The conditional ranks and unrestricted invariant rational Hodge rank question (zero or one) remain unchanged.

## Verification

Python 3.13 environment. Executed locally:

    python3 invariant_prolongation.py
    python3 -m unittest discover -s tests -p test_invariant_prolongation.py -v
    python3 -m unittest discover -s tests -v

The standalone certificate completed in 20.755 seconds (wall time). Four new tests passed in 19.844 seconds. The combined available suite of 45 tests (41 previous and four new) passed in 82.975 seconds, exit code zero. New tests independently enumerate the subgroup-fixed characters, expand the Picard–Fuchs theta operator, verify the higher residue identities along alternative reduction coordinates, check all nine weighted terms and the normal elimination, validate interval polynomial arithmetic at rational inputs, and reproduce both certified sixth-order bounds.

Published source and test Git blobs agree with the locally tested files:

- invariant_prolongation.py: 97190fd102ca006554890378eb81c7bd9fd5a263
- tests/test_invariant_prolongation.py: a67dfbfd9dc9220d2b94cc1433f425c9aeb8f31f

No full historical repository checkout or remote CI run is claimed. The analytic conclusion relies on the earlier period basis, residue identification and Hodge-equation description; expert review remains necessary.

## Next steps

Study nonsymmetric prolongations of the full 120-dimensional tangent kernel, beginning with the reduced scalar-period potential beyond its cubic initial term. Analyze mixed-character tangent directions and allow normal-coordinate corrections, rather than confusing a straight-line calculation with the actual local Hodge scheme. A proof excluding all nonconstant deformations would still not by itself establish the nonexistence of a rational Hodge vector at the base point or the missing Betti-to-absolute comparison. Independently review the prior coniveau, CM, arithmetic and period arguments.
