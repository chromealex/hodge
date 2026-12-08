# Stage 131 handoff

Parent a7c782296bccd5d83863346f252350ba4796091c. Scope yang-mills only.

Results: single odd direction i, L>=5 and all extents>=5. Complete free defect band 3L+6: simple winding paths on an unordered nearest transverse bond, two opposite transverse steps at distinct longitudinal positions, all remaining L steps forward. Rank 2(V/L)L(L-1). Excess 8 impossible (single even-label edge would be unused chord of straight loop); next free level 3L+12 attained by disjoint plaquette. First-order -2PMP exactly -1/2 adjacency of two noncolliding kinks on circle, each move shifts one by +/-1; no cross-bond move. Fourier a and Dirichlet relative coordinate r give slopes -2|cos(pi m/L)|cos(pi n/L), n=1..L-1, m=0..L-1, per bond; internal first-order spacings O(L^-2). Actual Stage45/47 vacuum-relative Schur disk T=1/[128(L+4)], |z-(3L+6)|<=2, Neumann ratio<=1/8, G norm<=4/7, all-order remainder <=(4/7)u²/(1-u), u=|t|/T. Actual isolated defect count and |z-(3L+6)|<=2t+remainder within real disk, uniform transverse area only. No fixed-t large-L interacting complement gap relative to dressed winding background, weak coupling, scale law or continuum proof. Independent review open; dependencies Stages45,47,59,123–125,127–130.

Tests: 22/22 exact rational and finite kink graph/ribbon assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-kink-band-test.mjs
    node yang-mills/winding-kink-band-cli.mjs budget 64 5 6 0 1 20000 1 1
    node yang-mills/winding-kink-band-cli.mjs graph 16
    node yang-mills/run-all.mjs

Next: dressed extended-segment and multiple-kink comparison, with a true lower on the excess energy relative to the dressed line, not merely the free threshold.
