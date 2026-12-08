# Stage 128 handoff

Parent d9e278b7765678001fa8b5498cfe87aaf9ba8e98. Scope yang-mills only.

Results: actual Stage45 vacuum, Stage127 all-face translated trials, extents>=5, L>=16, t<=1e-6. Norm g common >=(1-t)^(2L)/4. Condition on signs of original x line, projective and all other raw variables fixed. Order-n term has <=n parity bits on line (each face touches at most one), so cross trace/derivative numerators vanish below L even after exp(2F_sel); absolute conditional power majorant at r=.001 gives normalized |G_xy|<=16(2000t)^L, |Q_xy|<=2496 L(2000t)^L. Gradient form Q_xy=0 at transverse d>2, row<=29952 L b^L. Actual vacuum declared-term locality gives weighted Dobrushin row alpha<=16a/(1-2x0)^2<=1/16, a=64t/3,x0=128t/3. Conditional coupling yields Gram far <=56 L 2^L(3/4)^d. Geometric mean and shell sum <=224 give normalized Gram row eta<=7168 L(4000t)^floor(L/2)<=121856(4000t)^8. Thus (1-eta)I<=G<= (1+eta)I. All superposition Rayleigh quotients per link within [29952 b^L+4eta]/(1-eta) of individual quotient; combine Stage127 to get |R/L-3+t²/21|<=2.001e9 t³ uniform. All Ritz levels satisfy this; actual min-max gives at least V/L sector eigenvalues below upper, no lower on true levels or isolation. No complementary control, full analytic radius, weak coupling or continuum result. Independent review open; dependencies Stages45,123–124,127.

Tests: 18/18 exact rational budget, finite sign and shell assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-gram-stability-test.mjs
    node yang-mills/winding-gram-stability-cli.mjs budget 64 1 1000000 1 1
    node yang-mills/winding-gram-stability-cli.mjs geometry 5 7
    node yang-mills/run-all.mjs

Next: actual norm of off-band residual and collective defect complement; do not identify a well-conditioned Ritz trial band with the full physical spectral subspace.
