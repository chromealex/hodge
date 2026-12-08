# Stage 132 handoff

Parent c56946cf2921a56381af01559ee9efe136a047e5. Scope yang-mills only.

Results: actual continuous-time K=A+t V1, V1=-2 sum spatial half traces, single odd direction i. Choose one odd edge per longitudinal plane. Flag all other nonzero edges and chosen edges with label>1; count b<= (C-3L)/3. A face without flag has at most one fundamental, increments under fusion 12 or 6/14, no resonance. On each Casimir block E_C V_p E_C=B_p E_C V_p E_C B_p, norm<=2; sum face incidence four per edge gives ALL-LEVEL form |V_res| in form sense <=(8/3)(A-3L). Resonant reference straight band exact 3L, complement >=3L+6-16t. Actual local skew S_p=-i average (s-pi) conjugated V_p over period 2pi, [A,S_p]=-(V_p-V0_p), norm<=4; U=exp(t sum S_p) domain preserving, U* K U=A+t V_res+R, ||R||<=1248 N_v t² (13 overlapping faces, local bounded commutators). Actual gap above lowest A_perp eigenvalues >=max(0,6-16t-2496 N_v t²) for t<3/8; sufficient t<=1/16 and 1248 N_v t²<=1 gives >=3, divide by 2kappa. Raw band energies not vacuum-subtracted; gap unaffected. At fixed transverse area sufficient real interval O(L^-1/2), not complex disk; loses transverse-uniformity compared to Stage124. Also exact Haar compression to all 2^L binary ribbon paths =3L+3L/2-(3/2)sum ZZ-(t/2)sum X, all flips amplitude -1/2 in V1, resonant moves <=2 per kink; not invariant or effective physical spectrum. No fixed-t full length-uniform gap, weak coupling or continuum result. Independent review open; dependencies Stages45,59,123–124,131.

Tests: 23/23 exact rational and finite geometry/fusion/ribbon/commutator assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-resonant-normal-form-test.mjs
    node yang-mills/winding-resonant-normal-form-cli.mjs budget 64 5 6 0 1 100000 1 1
    node yang-mills/winding-resonant-normal-form-cli.mjs ribbon 10
    node yang-mills/run-all.mjs

Next: compute and control the actual second-order resonant normal form relative to excess after subtracting vacuum and winding-background energies; do not identify the first-order reference with the full interacting spectrum.
