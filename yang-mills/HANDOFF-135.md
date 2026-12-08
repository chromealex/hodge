# Stage 135 handoff

Parent 04762e7f6e630db2a9eb31e174cdc7e43d63ccdf. Scope yang-mills only.

Results: Stage130 exact insertion decomposition for Stage127 trial f, tilt nu by prod|X|², r0/L=3+(nu(s0 fbar²)+nu(v0 fbar))/nu(fbar²). Joint tensor singlet/triplet contraction and local truncation give |r0/L-3-nu s0|<=1e6 t²(7/8)^L for L>=64,t<=1e-6. Actual vacuum analytic weighted interaction Stage46 plus line log|X|² polynomial analytic extension norm <=[(16384/3)+8*4^13]R<1/64 at R=1e-12. Pinned KP source zO for local s-link O gives uniform |nu O|<=8s4^s||O|| on disk. Scalar insertion series absolute at r=.001 <=1, order n support <=4n+26, inverse geometric expansion; expectation analytic bounded 1e20 uniformly. Connected source coefficients stabilize through k when all extents >64(k+2); analytic infinite-volume S_inf, finite-tail <=2e20 u^(k+1)/(1-u), u=|t|/R<1. Actual trial energy density tends 3+S_inf for real 0<=t<R; exact expansion 3-t²/21+O(t³), real remainder <=2e9t³ by Stage127. Limsup of sector bottom per link <= trial limit, no matching lower or full spectral normal form. Extremely conservative radius. No weak coupling, continuum or mass-gap theorem; independent review open.

Tests: 16/16 exact rational budget and finite connected cumulant assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-linked-density-test.mjs
    node yang-mills/winding-linked-density-cli.mjs budget 512 512 512 0 1 1000000000000000 2 1 1
    node yang-mills/run-all.mjs

Next: construct lower/complement form control using linked local energy defects rather than assuming this variational analytic limit is the exact sector energy. Do not equate convergence of a local expectation with convergence of the spectral normal form.
