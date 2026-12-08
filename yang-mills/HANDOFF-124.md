# Stage 124 handoff

Parent 911f18f5b145d8a107a9f77989671a36cad3fe86. Scope yang-mills only.

Results: in actual continuous-time Hamiltonian single odd direction i, L>=5, free winding band 3L complete; plane odd/even label counts give EXACT complementary threshold 3L+6 (simple detour attains). Reuse actual Stage45 vacuum and Stage47 coefficient norm D A^-1<=rho/2. For T=1/[128(L+2)], |t|<=T, |z-3L|<=3, eps<=1/[6(L+2)], b=1/(L+2), Neumann ratio<=1/6. Actual vacuum-relative Schur G norm <=3L/[5(L+2)]<1; first order zero, so <=u², u=|t|/T. Translation diagonalizes scalar momentum equations; Rouche gives unique simple analytic branch each p, actual real energies via exact similarity. Cauchy and Stage123 coefficient give |z_p-3L+(L/21)t²|<=u³/(1-u). Mean branch dispersion remainder <=2u^(L+1)/(1-u) after exact Stage123 -2J_L t^L cosine term. Parity recursion through actual vacuum transform preserves n>=L d(x,y) selection; masked far G norm<=u^[L(R+1)], truncated analytic scalar root differs by <=2u^[L(R+1)] via Cauchy z derivative. All bounds uniform in transverse area at fixed L; radius shrinks as 1/L, no large-L fixed coupling or weak-coupling claim. No new continuum/scale/neutral gap result. Independent review open; dependencies Stages45,47,48,59,123.

Tests: 26/26 exact rational budget and finite plane/ribbon geometry assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-band-all-orders-test.mjs
    node yang-mills/winding-band-all-orders-cli.mjs budget 64 1 20000 2
    node yang-mills/winding-band-all-orders-cli.mjs geometry 5 6 7 0
    node yang-mills/run-all.mjs

Next: control relative excess energy above the extensive winding background (rather than relative total Casimir) or an independent nonperturbative approach. Do not extrapolate the fixed-L analytic disk.
