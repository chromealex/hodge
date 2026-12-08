# Stage 103 handoff

Parent 975a6800ea6ce5e4114ac8f2254389df69c47763. Scope yang-mills only.

Results: actual restored stationary physical three-slice law (Stages35/73) conditionally factors independent once-traversed loop links with field strengths <=6 beta. Their holonomy is an environment-dependent translate of a convolution of central tilted Haar kernels. Stage24 representation damping yields r_n<=exp[-n/(4 beta+2)], hence uniform density error epsilon<=(1+q)/(1-q)^3-1 with q=exp[-m/(4 beta+2)] for m selected links, all exterior values and surrounding volumes. Straight winding loop allows all L_i links; simple closed path allows ceil(length/13). For any centered square-integrable class function g of this bare holonomy, epsilon<1 implies ||P g||^2<=v||g||^2, v=min(1,epsilon^2/(1-epsilon),2epsilon/(1+epsilon)); physical spectral overlap ||E_r g||^2<=min(1,v/r^2)||g||^2. Same bound on centered holonomy-only projection of unit band states. No degree restriction. Along a->0, m/(4 beta+2)->infinity and bounded physical energy, this normalized overlap vanishes, including for neutral functions of squared winding trace. Conditional on length/scale hypotheses, not a proof of scale. Not a full-space gap, no claim for joint loop spaces, renormalized/dressed fields, or continuum construction.

Tests: 20/20 exact arithmetic and geometry assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. Independent analytic review open; dependencies Stages04,24,35,73.

Run:
    node yang-mills/physical-holonomy-overlap-test.mjs
    node yang-mills/physical-holonomy-overlap-cli.mjs straight 100 1 1608 99 100
    node yang-mills/physical-holonomy-overlap-cli.mjs geometry 4
    node yang-mills/run-all.mjs

Next: simultaneous loop families, stable combined spectral projections, dressed/coarse observables and actual collective physical spectral comparison. Do not equate suppression of individual bare holonomies with exclusion of all physical low-energy states.
