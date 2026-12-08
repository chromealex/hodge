# Stage 127 handoff

Parent 7286910b91130b68ac45dabdff69ab38b2be2d6e. Scope yang-mills only.

Results: all-face product X_l=U_l+t sum_(4 incident p)(S_lp/21-s_p U_l/42). Actual Stage45 vacuum, extents>=5, t<=1/10000. Supports have 13 links, each raw link at most two supports, 4L shared off-line links, root line links private. Exact cancellation all first-order residuals; free Laplacian cross terms start at t² and vanish in leading pairing by distinct-face parity. Conditional local integral over <=27 links including private reserve (also dressed), <=54 affected factors; normalize outside product, actual density |w-1|<=5000t, J>=1/4; conditional ratios within 7e6 K t of constant coefficient. Single chosen-face pairing -1/84, total -L/21; D2 tangency and other face parities zero. Uniform per-trial |R-3L+(L/21)t²|<=2e9 L t³, actual sector bottom upper per link 3-t²/21+2e9t³; strict improvement certified only t<1/(42e9). All translated trials independent via one-plane center-sign evaluation I+(t/42) Adj; exact full rank V/L with no L restriction on t in stated interval. Gram/residual offdiagonal Taylor coefficients vanish below L d(x,y), fixed-volume Ritz second coefficient -L/21; NO uniform superposition Rayleigh or Gram lower, no complementary inverse or length-uniform analytic disk, weak-coupling or continuum proof. Independent review open; dependencies Stages45,123–126.

Tests: 23/23 exact rational and periodic support incidence assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/overlapping-winding-band-test.mjs
    node yang-mills/overlapping-winding-band-cli.mjs budget 64 1 1000000000000 1 1
    node yang-mills/overlapping-winding-band-cli.mjs geometry 5 6 7 0
    node yang-mills/run-all.mjs

Next: uniform relative Gram and residual-form control of arbitrary superpositions and the complement, not just individual Rayleigh quotients. Do not equate rank with uniform conditioning or a fixed-volume coefficient with a weak-coupling gap.
