# Stage 101 handoff

Parent 2909815694aa34a452ce6fd1ba8cd7cd7348d0bb. Scope yang-mills only.

Results: four exact center-plane symmetries of actual 4D untwisted Wilson heatbath, sixteen invariant reducing sectors. All nontrivial sectors exactly orthogonal to bounded-radius local sums if min L_i>2R+1, including their common-time or arbitrary-time linear spans; also energy-orthogonal. Build odd C1 plateau h of straight winding traces and product F_chi for each nonzero mask; variance >=1-q, energy <=9 n_chi min(q/3,q/max(3,3 beta-3)+p/3) for certified transition-strip union probability q and bad-staple probability p. Stage84 fixed-torus regular-stratum and partition estimates give q=O_L(1/log beta); p=O_L(beta^((9V-3)/2) exp(-3 beta)/log beta) by S>3 and the partition lower. Stage41 conditional Poincare then yields actual Rayleigh upper O_L(1/(beta log beta)). Stage98 compact bands below one give at least fifteen positive low-lying invariant heatbath eigenvectors (one per nontrivial sector) for sufficiently large beta at fixed L. Uniform positive O(1) lower for the full complement is obstructed at fixed L. No joint scaling, matching lower, all-even complement bound, physical mass gap or continuum construction. Independent analytic review open; Stage84/41/98 are explicit dependencies.

Tests: 20/20 exact arithmetic and geometry assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. CLI requires supplied certified q,p; it does not certify unknown probability constants.

Run:
    node yang-mills/winding-complement-test.mjs
    node yang-mills/winding-complement-cli.mjs geometry 4
    node yang-mills/winding-complement-cli.mjs budget 100 1 4 4 4 4 15 1 10 1 1000000
    node yang-mills/run-all.mjs

Next: center-even complement and joint-scale/physical transfer estimates; do not identify heatbath low eigenvalues with physical mass or assert absence of continuum gap.
