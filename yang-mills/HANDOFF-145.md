# Stage 145 handoff

Parent 498bfecd864923b187203a6eff35b166eb85e49d. Scope yang-mills only.

Results: actual Stage144 squared-window T at b=3-1700t². Free N=C-3L, F_w>=3N,N²/L, C²<=19L²(1+F_w). Each input raw label j_e(j_e+2)<=N+3 by plane-minimum allocation; order-p drift label total<=4p gives output N'<=33p²(N+1). Sum absolute linear nD and Dn <=500|t| C(N+1), C(N+1)/(1+F_w)<=5L. Other drift/center budgets give relative norm <=2500 L|t|+12000 L²|t|². R=1/(200000L), delta<1/50, actual auxiliary group rank V/L below4, others>=4; same second coefficient Lc(k). Cubic Schur coefficient identically zero for |z|<=4: order3 parity one/three faces, nonempty XOR (distinct faces share <=1 link) and too few faces to connect straight lines. For u=t/R<=1/4, actual lowest eigenvalues |lambda-Lc(k)t²|<=2u⁴, separation>3. Transverse-uniform, radius larger by L/2 vs Stage144 but still shrinking. Bare norm obstruction: T1 on P0 distinct single detours gives norm>=6L(1+k); on Q0 use single-detour input T0=18(1+k), 2(L-3) further detours, T1 factor>=3 multiplying drift -1/4, output nuclear norm twice input. Thus ||Q0 T1 Q0 (T0_Q0+1)^-1||>=3(L-3)/(19+18k)>=3(L-3)/37. Scalar subtraction cannot cancel offdiagonal blocks; a fixed-radius uniformly bounded bare relative Neumann estimate impossible by Cauchy, not a proof of actual resolvent singularity. No physical H gap, fixed-t length-uniform gap, weak coupling or continuum result. Independent review open.

Tests: 17/17 exact rational budget and finite label/parity diagnostics executed in JS isolate using identical emitted function bodies. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-square-excess-resolvent-test.mjs
    node yang-mills/winding-square-excess-resolvent-cli.mjs budget 64 30 1 2 1 51200000
    node yang-mills/run-all.mjs

Next: change the representation to a genuinely collective dressed or excess-local norm, or move to a direct physical mechanism. Bare relative norm tuning is obstructed at first order; do not identify an auxiliary gap with the physical mass gap.
