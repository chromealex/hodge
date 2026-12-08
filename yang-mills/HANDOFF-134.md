# Stage 134 handoff

Parent 1f8aad869d8fa5ffb62b28ab6eb1eeb78a835a20. Scope yang-mills only.

Results: all extents >4n+4 at finite order n. General bounded local selfadjoint resonant O (support connected <=r face occurrences, gauge/plane parity invariant). Clean in enlarged anchor cube radius 2r+2 implies chosen fundamental edges on support coincide with straight line selected at anchor plane (propagate vertex parity); local minimum Casimir and preserved plane parities force only same occupied longitudinal planes on output; difference graph of longitudinal edges even so complete circles only, excluded by support span. Same labels and internal degree-two singlets; endpoint product irreducibility forces scalar on clean physical input, equal to normalized straight trace expectation. Translation-covariant per-anchor background sum is exactly (a_r V+b_r L) I even for layer-dependent chosen positions. Difference supported on flagged cube projections; sum bound ±c_r N, c_r=(2/3)(4r+5)^3 M_r, anchored norm per vertex M_r, N=A-3L. Stage132/133 sharper first two constants retained. Finite iterative period average/skew sawtooth U_j=exp(t^j S_j) keeps connected order-r support and yields exact real remainder <=V C_n t^(n+1) for t<=1. Integer anchored commutator bound B=2(4(p+q)+5)^3 m_p m_q; finite Taylor integral recursion (drop factorials) bounds C_n, independent of volume. Reference background c(t), alpha=1-sum c_r t^r, actual band separation >=max(0,6 alpha-2 V C_n t^(n+1)) for alpha>0. Sufficient scale L^-1/(n+1) at fixed area and FIXED n, not uniform in n. Positive majorant grows at least factorially, zero radius for that majorant only; actual coefficient convergence not determined. No fixed-t full gap, weak coupling or continuum result. Independent review open.

Tests: 19/19 exact rational/integer and finite parity/translation/minimum assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-all-order-subtraction-test.mjs
    node yang-mills/winding-all-order-subtraction-cli.mjs majorant 4
    node yang-mills/winding-all-order-subtraction-cli.mjs budget 64 21 21 0 4 1 100000000000000000000 1 1
    node yang-mills/run-all.mjs

Next: seek a resummation or relative nonresonant bound not subject to the factorial absolute normal-form accounting; do not infer convergence from the formal scalar subtraction at all finite orders.
