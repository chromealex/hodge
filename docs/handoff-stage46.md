# HODGE — handoff, stages 45–46

Base: b8ae9b5fb53cdfbc5fb1557921567997e5d68353.
Source: 802a5719d3d25e8423f9a0b6aaa171f0a5c9ad45.
Tests: dae12d391eae5a7184d53d56ebad0fce04876eed.
Mathematical notes: a108bbf46e3c69b82241ec94c19f7784f47c5a60.

## Delivered

- Full multivariate Taylor potential on all 120 tangent variables, with all 306 normal variables eliminated by the analytic implicit function theorem. Exact correction g4=f4|K-(1/2)q^T H^(-1)q computed using character buckets and the weighted-permutation normal Hessian.
- Exact sparse cubic (280 terms) and quartic (7350 formally nonzero terms, including 240 repeated-index terms). No assertion that every formal coefficient remains nonzero at every parameter specialization.
- Euler's identity gives the corrected quartic as a tangent-cone equation. Five independent diagonal derivations annihilate the cubic and give five further quartic expressions vanishing on the cone. The cubic incidence matrix has rank 115; each generic diagonal derivative of the quartic has 3300 terms. No regular-sequence claim.
- Positive-integer weighted monomial order, with 35 verified disjoint leading pairs of the 120 quadratic equations, improves the full local Hodge-scheme dimension bound from 91 to 85 on both special fibers.
- Classified 240 two-coordinate tangent planes in the cubic-gradient zero locus, in two types of size 60 and 180. The corrected quartic restricts to a scalar times u_i^2*u_j^2. The two normalized scalar formulas in X,Y,z have certified nonzero real parts on both target fibers, using the earlier exact interval continuation (order 150). Thus tangent vectors supported on exactly one of these pairs with both coefficients nonzero are excluded from the full tangent cone, even with nonsymmetric higher-order corrections. This does not exclude tangent vectors with extra nonzero leading coordinates, nor either coordinate axis.
- The full tangent cone is not proved isolated. No new unconditional rational Hodge rank or absoluteness result. The ordinary invariant rational Hodge rank is still unknown (zero or one).

## Verification

Python 3.13.5 environment. Executed locally:

    python3 invariant_multivariate.py
    python3 -m unittest discover -s tests -p test_invariant_multivariate.py -v
    python3 -m unittest discover -s tests -v

Six new tests passed in 27.069 seconds. All 51 tests available in the local workspace passed in one combined run in 113.676 seconds (45 previous and six new, exit code zero). The new tests independently compute the complete cubic support, verify every nonzero normal-gradient term and Hessian entry, compare all 240 repeated-index and 200 sampled distinct-index quartics with an alternate exact residue reduction and ordered-partition expansion, certify the diagonal incidence rank modulo 101, check the two-plane restrictions and weighted leading matching, and reproduce the certified interval bounds for both special fibers.

Local and remote source/test Git blob hashes agree:

- invariant_multivariate.py: cecc672ded4d2e1a32043857974efce9e9f902e5
- tests/test_invariant_multivariate.py: a89a4b3f533f1fa2db758d1f854b8efa87dccb63

The full historical repository was not checked out locally; no remote CI or full historical-suite pass is claimed. The analytic conclusions use the previous residue and Hodge-equation descriptions and remain subject to independent review.

## Next steps

Combine the homogeneous cubic-gradient equations with the Euler quartic and diagonal-symmetry quartics to obtain sharper support and dimension bounds. Study higher-order nonsymmetric arcs whose leading vector lies on a coordinate axis (the earlier symmetric slice result does not suffice). Keep the geometric obstruction separate from the unresolved rationality and absolute-Hodge comparison: even isolation of a hypothetical Hodge locus would not exclude its initial rational vector. No proof or disproof of the general Hodge conjecture, and no priority claim.
