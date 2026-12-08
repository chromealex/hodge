# Stage 129 handoff

Parent b48ee60545c846ea4d5efe522addb57a71249a5f. Scope yang-mills only.

Results: actual Stage45 dimensionless vacuum-relative H=A+D, Stage127 all-face product f_x and Stage128 normalized Gram G>=I/2, L>=16, t<=1e-6. Residual R_x=(H-3L)f_x has no first order; exact insertion budget K_t<=158 L t², diagonal E R_x²/g<=2e6 L²t⁴ via reserve denominator. Conditional line-sign parity and absolute analytic majorant at r=.001 give normalized cross <=5e8 L²t⁴(2000t)^(L-4). Far use actual vacuum drift truncated at k=floor(d/16), support thickening and Stage128 weighted conditional comparison; tail sup<=2Lt²(1+t)^L x0^(k-2), far residual covariance <=1e8 L³t⁴2^L(d+1)^3 2^(-d/4). Split shells at 128L, each near/far offdiag row <=L²t⁴; residual Gram row <=3e6 L²t⁴. Thus actual ||(H-3L)Pi|| and ||(I-Pi)H Pi||<=2500 L t². Center z*=3L-Lt²/21, actual spectral outside mass on unit trial <=min(1,(3000Lt²/w)^2); w=6000Lt² gives >=3/4 inside and injection of rank V/L into actual spectral window. No complement gap, identification of lowest band, length-independent width, weak coupling or continuum result. Independent review open; dependencies Stages45,127,128.

Tests: 17/17 exact rational budget and finite spectral inequality assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-residual-window-test.mjs
    node yang-mills/winding-residual-window-cli.mjs budget 64 1 1000000 1 1 6000 1
    node yang-mills/run-all.mjs

Next: centered local residual covariance or a dressed complement defect-energy comparison. Do not equate spectral injection into an extensive window with isolation of the physical winding band or a weak-coupling result.
