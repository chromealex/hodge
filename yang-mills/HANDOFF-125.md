# Stage 125 handoff

Parent 0e613fd1a0d10cd40d7ccea01a91531036cd541c. Scope yang-mills only.

Results: actual Stage45 vacuum-transformed Hamiltonian, complete single-odd winding band Pi, length L>=5. D1 f=(A-C-12)M f/6. Stage123 shared-edge fusion gives exact Haar (D1Pi)*D1Pi=(L/3)Pi and norm squared of (A_Q-3L)^-1 Q D1Pi equals 13L/1764 on unit band vectors; first-order lift local along line but grows sqrt L. On one-detour input C=3L+6, use 2(L-3) independent second detours on untouched longitudinal edges away from first kink. Output amplitudes -1/4 and C=3L+12, yielding excess inverse Haar norm squared >=2(L-3)/576. Fundamental simple loop nuclear norm 2^(n-b) for 2b orientation changes via tensor delta pairs; double-detour/input ratio 2. Actual Stage124 Fourier norm of Q D1 Q (A_Q-3L)^-1 >=(L-3)/6, unchanged by scalar subtraction. Thus bare excess-Neumann route not length-uniform, no claim of nonanalytic actual energies.

Positive uniform fixed-t estimate: Stage45 true mu=h² Haar, rho, a=64t/3; g=chi2(W)=4s²-1, Ag=8L g, |grad_e g|<=4. D_rest sup<=2L(rho-a). Each D1 g term odd on private face link; sign pairing and |grad F|<=rho/4 give |mu G|<=rho mu|G|. Stationarity gives |mu g|<=delta=(2/3)t rho+rho²/8. Winding trace trial z/L=(3-m)/(1+m), m=mu g. Existing Stage59 lower plus NEW upper: 3(1-rho/2)<=z_min/L<=(3+delta)/(1-delta) at fixed real 0<=t<3/128, all volumes/lengths. No analytic disk uniform in L, no thermodynamic limit of tension, weak coupling, isotropic continuum equivalence or physical mass gap. Independent review open; dependencies Stages45,47,59,122–124.

Tests: 22/22 exact rational and finite detour geometry assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-excess-dressing-test.mjs
    node yang-mills/winding-excess-dressing-cli.mjs budget 64 1 128 1 1
    node yang-mills/winding-excess-dressing-cli.mjs geometry 5 6 7 0
    node yang-mills/run-all.mjs

Next: construct a genuinely dressed extensive winding background (local linked resummation) before trying excess-energy resolvents; or seek independent nonperturbative mechanism. No inference of weak-coupling gap from fixed-t strong-coupling bound.
