# Stage 143 handoff

Parent 3319c748b1951387a5f2ee8005415bcaece46ae4. Scope yang-mills only.

Results: true Stage45 vacuum, Stage136 raw layer conditional spectra, b=3-1700t², K_l=H_l-b>=0, low K_l<=tau=3400t², high K_l>=2. Sharpen mixed Hessian locality: each raw conflict step changes longitudinal base by <=1, hence order n>=d, M<=24t(128t/3)^(d-1); far d>=2 rows sum M<=2300t², sqrt M<=88t. Near pairs use actual conditional low P contour |z|=1 and T=K+P>=1, B=sqrt(T)Q=sqrt(K)Q. [grad_m,P] norm<=8 M sqrt(q_l), [grad_m,sqrt T]<=5 M sqrt(q_l), sqrt T [grad_m,Q]<=12 M sqrt(q_l), so high sqrt commutator <=20 M sqrt(q_l). Weak mixed Dirichlet identity for B², low K P bounded tau, Young eta=1/16 and symmetrize: cross >=-(s_l+s_m)/16-(3/16+1600M²)(e_l+e_m)-(9600M²+4tau²)||f||². Sum ordered adjacent pairs plus Stage142 far bound using improved rows; actual D_(w,b)>=(3/4)S-E-12e6 Lt²||f||². E<=S/2+tau L||f||² implies D>=S/4-13e6 Lt²||f||²>=sum||Q_l f||²-13e6 Lt²||f||². Uniform t<=1e-6,L>=16, arbitrary normalized nonnegative windows and transverse extents>=5. No window denominator. Center shift to Stage140 trial zeta still costs 2hE/s2 (h<=1860t²). Extensive quadratic cost not subtracted, no centered interacting complement gap, weak coupling or continuum result. Independent review open.

Tests: 21/21 exact rational budget and cyclic distance assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-high-channel-recovery-test.mjs
    node yang-mills/winding-high-channel-recovery-cli.mjs budget 64 1 1000000 1 8 1 1
    node yang-mills/run-all.mjs

Next: identify/subtract the genuine collective quadratic cost or construct a different excess-relative comparison; do not identify the extensive error bound with a centered physical gap.
