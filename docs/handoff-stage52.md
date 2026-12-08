# HODGE — handoff, stages 51–52

Base: 9b5b12f78a205311f6cdefd683d2213a13d5946f.
Source: c07d77a493fc2b5ed4a8e180afd54b87543e1e27.
Tests: b940260459fe8ead5411d25e8762d5bf31aaa0eb.
Mathematical notes: f5c0d417f0ffd7de35c8e0ea7df0b493b1f4b30f.

## Delivered

- Exact triple-torus quotient of degree 36, with the singles rotation replaced by a symplectic involution of the double-plane K3 family.
- Rational self-transpose projector avg(H)-avg(K), with 72 graph terms of coefficients +/-1/72 and Hodge vector (0,14,20,14,0).
- The involution alone covers both residual noninvariant orbits of the parity-Hesse route: 15 and 30 blocks, total middle capacity 60. The two routes cover 1295 of 1296 primitive blocks, cohomological dimension 2600 and middle capacity 1750.
- Theorem of Voisin on CH_0 of symplectic K3 involutions, rational Chow injectivity under field extension, and generic-point localization yield equality of the relative involution graph and the diagonal on a sufficiently small open product. Pullback to the fourfold gives a boundary-supported Chow decomposition of the joint projector. This puts both routes under the same algebraicity criterion, avoiding the earlier relative K3 divisor-spread argument and explicit persistent cycle constructions.
- The K3 open is existential, not given by explicit equations. The intended cubic-surface quotient was not obtained; the K3 factor is retained, with a different proof mechanism. No new total algebraic-rank bound, no resolution of the ordinary invariant rational Hodge question, and no priority claim. All mathematical arguments need independent expert review.

## Verification

Python 3.13.5, SymPy 1.14.0. Executed locally:

    python3 chow_k3.py
    python3 -m unittest discover -s tests -v

Five new tests passed in 1.077 seconds, exit code zero. They verify the isogeny kernel and involution, rational projector, missing orbit witnesses, independent full character coverage, and final certificate. The standalone certificate also completed. Tests verify finite arithmetic, not the general Chow-theoretic proof.

Verified local and remote Git blobs:

- chow_k3.py: 4351c59aa6ed9f20612d6c3dccdcb76c509c2a6e
- tests/test_chow_k3.py: 24396d73696a151596158027565ff66be1b39a0f

No historical regression suite or remote CI was run. Do not report a newly executed combined historical pass.

## Next steps

Independently review the short two-route proof, including generic-point descent of Chow rational equivalence, the stage-50 Hesse correspondence, boundary lifting through resolutions and character coverage. The most important unresolved task remains the invariant Betti Hodge line: seek a justified absoluteness or transcendence result or a genuinely new correspondence. The existing arithmetic obstruction is not by itself a proof of absence of a rational Betti Hodge vector.
