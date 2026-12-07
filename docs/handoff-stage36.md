# HODGE — handoff, stages 35–36

Base: dc535ce225d75b06a37f7e35c243b3f1c848bc30.
Source: 576263209b0217c43e9a79b62435b743a46c6f01.
Tests: 25f9f1bae80b602f86f78a298e0c60d5a00248bf.
Mathematical notes: d753248f46e3ca7e264addafbf5eef65534944d9.

## Delivered

- Explicit rational Betti basis of five invariant primitive Fermat cycles, transported along a fixed nonsingular rational path in s=t/t_*. The derivation uses the closed rotation-difference simplex cycle and Dirichlet/gamma integrals, not an arbitrary complex basis of solutions.
- Initial gamma enclosures using finite rational Taylor integrals with explicit tail bounds, fixed-point real/complex intervals with outward integer rounding, and order-220 Taylor continuation on 80 steps. Singularity-free disks and row-sum majorant M=4 are certified at each step on both paths.
- Certified real rank-four period-and-first-derivative matrix and ratio intervals for its one-dimensional kernel. Exact continued fractions exclude coefficient heights up to 3993648499004792 and 5031170393343967188.
- Exact simultaneous lattice certificates using two ratios, verified unimodular basis changes, and rational Gram-Schmidt lower bounds. The excluded integer heights in the specified rational basis improve to 100489833687045723131 for z=1331/8 and 1723726728461758485592216 for z=125/27.
- Audit of the absolute Hodge route: the stage-34 potentially Tate obstruction excludes full adelic absolute Hodge classes in the invariant block, conditional on that proof. It does NOT imply absence of ordinary rational Betti Hodge classes. The spin representation has four successive Hodge weights (after shift), rather than weight-one abelian type; a naive Kuga-Satake reduction does not work. No applicable theorem proving general absoluteness of this block was found.
- The invariant rational Hodge rank remains unknown (zero or one). No new exact Hodge-rank bound for unrestricted height. The conditional primitive algebraic ranks from stage 34 remain 1200 and 1290, and conditional rational Hodge rank bounds remain 1200..1201 and 1290..1291.

## Verification

Python 3.13 environment. New implementation requires only the standard library. Executed locally:

    python3 invariant_periods.py
    python3 -m unittest discover -s tests -v

Five new tests PASS in 26.004 seconds in the stage-36 workspace. Independent controls include outward arithmetic, Machin-formula pi intervals and gamma reflection, the known Fermat rational Hodge line, the exact origin-series recurrence, minimum denominator checks against brute force, and a known rational pair with denominator seven that must not be excluded at height seven. The full certificate was separately run in 26.578 seconds.

Re-ran the twenty available stage-28 through stage-34 regression tests in their separate local workspace: 20/20 PASS in 28.054 seconds. Thus 25/25 available tests passed across two invocations; no combined full historical or remote CI run is claimed. The earlier historical files were unavailable locally, and direct git network access from the computation container was unavailable. The repository connector was used to publish the tested files.

New local and remote Git blob hashes match:

- invariant_periods.py: dd6df45fd98828ee9b03798633141dc939b516fa
- tests/test_invariant_periods.py: 88cdc5d3eb5c6247508d323944425157661d485b

The previous regression source and test files also match the hashes recorded in the corresponding stage handoffs. The tests verify finite arithmetic and numerical enclosures, not the general geometric results, transcendence, or the absence of all rational vectors.

## Limitations and next steps

The height bounds depend on the chosen rational basis and path; they are not bounds on the degree of algebraic cycles. Finite-height exclusion is not an irrationality proof. To settle the final invariant block, one needs an unconditional a priori rational-height bound, a suitable exact period/transcendence theorem, or a justified absoluteness/potentially-Tate theorem for the ordinary rational Hodge line. Increasing precision alone cannot finish the argument. No such input is established here. Independently review the geometric and arithmetic proofs, the rational cycle period normalization, and seek an exact structural argument for the rank-five block. Obtain independent expert review and run the complete historical suite from a full checkout. No proof or disproof of the general Hodge conjecture or priority claim.
