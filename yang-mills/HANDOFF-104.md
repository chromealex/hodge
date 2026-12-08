# Stage 104 handoff

Parent b15d7252ec72acdf459b29d94f20c3ea802fc0ad. Scope yang-mills only.

Results: private once-traversed link subsets with conflict-independent union give conditional product law for joint holonomies in actual restored physical three-slice path, even if unselected path portions overlap. Stage103 density eps_i=s(q_i), Plancherel chi-square t_i=s(q_i^2), joint density lower A=prod(1-eps_i) and joint chi-square X<=prod(1+t_i)-1; scalable S=sum eps_i<1, T=sum t_i<1 imply A>=1-S, X<=T/(1-T). Arbitrary physical conditional innovations g(Y,X) with actual E[g|Y]=0 for retained central data Y obey ||P g||^2<=min(1,X/A)||g||^2; same projection bound for E_r and for J=Pi_YX-Pi_Y when sigma algebras gauge stable. Includes arbitrary joint neutral loop functions and products, not just individual loop weights. All straight parallel winding loops simultaneously admitted by transverse 3-coloring and longitudinal residue selection; k=L_j L_l, m>=floor(L_i/3), works on odd tori. Joint overlap vanishes for m/(4 beta+2)-log k -> +infinity, r bounded away from zero, compatible with conditional UV trajectory. No joint all-direction construction, no full retained complement estimate, physical mass gap or continuum proof. Independent analytic review open; dependencies Stages04,24,35,73,103.

Tests: 22/22 exact arithmetic and finite geometry/conditional-product algebra assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. The binary example is not Wilson spectral data.

Run:
    node yang-mills/joint-holonomy-innovations-test.mjs
    node yang-mills/joint-holonomy-innovations-cli.mjs geometry 5 7 9 1
    node yang-mills/joint-holonomy-innovations-cli.mjs parallel 100 1 100000 100000 100000 0 99 100
    node yang-mills/run-all.mjs

Next: actual retained-space coercivity and internal degrees of freedom along selected lines, or an energy-stable decomposition beyond holonomy products. Do not equate small conditional innovation weight with absence of low-energy states.
