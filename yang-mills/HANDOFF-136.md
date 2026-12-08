# Stage 136 handoff

Parent 905d69aec7c247caf65c98521e33e4fbb6d996ed. Scope yang-mills only.

Results: actual Stage45 vacuum mu, dimensionless ground-subtracted H=A+D, extents>=5, single odd direction i, real t<=1/128. Partition positive raw links by source i-coordinate, all three orientations per disjoint B_l. Each i-incident face has two i-edges and one transverse edge inside that block. Actual conditional layer diffusion odd under plane flip, raw free minimum 3 of rank 4A_perp, complement >=6. Partial evaluation of matrix coefficients contractive in nuclear norm by trace-norm duality; actual vacuum per-link absolute gradient coefficient bounds rho/4, rest (rho-a)/4 retained at every exterior. Stage47 conditional D A^-1<=eps=rho/2. First-order P D1 P=0 via inside three-link face parity (transverse link cannot occur in free odd minimum). Uniform conditional Schur correction <=w=3rho²/4+(3rho²/2)/(1-3rho/2), rho<=24t<=3/16; w<=1700t², high levels >=6(1-eps)>=87/16. Conditional low rank exact by separation and continuity, fiberwise orthogonal high Q_l^mu. Summing disjoint actual gradient forms gives q(f)>=L(3-w)||f||²+2 sum_l ||Q_l^mu f||². Entire actual sector bottom z_min/L>=3-1700t² (quadratic rather than Stage59 linear error). Stage127 upper on common t<=1e-4; no matched coefficient or exact density limit. Conditional defect form is NOT a global complement coercivity: projections depend on exterior, alignment and background error uncontrolled. No weak coupling or continuum result; independent review open.

Tests: 24/24 exact rational and finite layer/parity/tensor assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-layer-coercivity-test.mjs
    node yang-mills/winding-layer-coercivity-cli.mjs budget 64 5 6 0 1 128 1 1
    node yang-mills/winding-layer-coercivity-cli.mjs geometry 5 6 7 0
    node yang-mills/run-all.mjs

Next: quantify compatibility of conditional low spaces and improve the extensive threshold toward the true winding density, rather than identifying conditional gaps with the global gap.
