# Stage 122 handoff

Parent e7eeb7f8bfb1872d96cdc6fc34a7dc5bfdeabb5f. Scope yang-mills only.

Results: actual fixed-spatial continuous-time lattice Hamiltonian H_phys=A/(2 kappa)+lambda S_sp (defect convention). Stage117 fixed-Q H variations Wz on wrapping links, W*W=diag(A_i), A_i=V/L_i. For gauge-invariant F with d_H=W*grad F, gradient energy >=sum |d_H|²/A_i. Gauge-horizontal projection Pi=I-D(D*D)^+D*, C=W*Pi W; exact minimum norm decomposition gradient²=d_H* C^+ d_H+orthogonal residual². At central flat Q=I,H=+-I sawtooth gauge field gives C=diag(V/L_i²) on all imaginary tangent directions. For holonomy-only f(H), disjoint rooted raw loops and bi-invariant multiplication give exact gradient²=sum L_i |grad_Hi f|² and Laplacian reduction. Coefficients differ by volume factors; not a single round kinetic model. Under product Haar each plaquette has >=2 links outside root loops, distinct faces share <=1; independent pivot integration gives E[M|H]=0, E[M²|H]=3V/4 for M=sum half traces. Exact Haar compressed H_phys free weighted rotor + 3V lambda, offdiagonal block B=-lambda M on U, B*B=3V lambda²/4 I. This is NOT an effective operator after curvature integration; no excitation-gap conclusion from absolute coupling norm. True ground-state multiplication form on holonomy-only f uses exact unknown mu_H=pushforward phi² Haar and same L_i coefficients, only variational upper gap if calculated. No spatial continuum/isotropic transfer equivalence or physical gap proof. Independent analytic review open; dependencies Stages43–45,62,117,121.

Tests: 20/20 exact rational geometry, horizontal projection and Haar moment assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual Wilson eigenvalues or vacuum integration.

Run:
    node yang-mills/rooted-holonomy-kinetics-test.mjs
    node yang-mills/rooted-holonomy-kinetics-cli.mjs metrics 64 64 64 1 1 1 1
    node yang-mills/rooted-holonomy-kinetics-cli.mjs geometry 3 4 5
    node yang-mills/run-all.mjs

Next: derive actual vacuum-weighted conditional or resolvent corrections including vacuum subtraction; do not identify Haar compression, fixed curvature classical potential, horizontal metric or actual effective quantum kinetic with one another.
