# Stage 150 handoff

Parent 5b4fc5884d258bd6c51719a625743ad048fcf848. Scope yang-mills only.

Results: arbitrary prescribed finite n, L>=4n+10, transverse extents>=5. Stage148 exact transported metric finite-order expansion uniform remainder M_n t^(n+1) A via derivative row/column and connected contractions. New support-preserving selective skew on ORIGINAL X: clean P_X straight restrictions, local parity minimum a<=3|X|, Q_> energies>a, B=(A_X-a)^-1 Q_> O_X P, S=B*-B. Finite label rank, vacuum/gauge/center preserving; [A,S]=-(Q_>OP+POQ_>), local form budget <=2b, skew norm and kinetic-weighted budget <=(1+3|X|)b by spectral ratio, no dimension counting. Buffer R_j=2j+4 only for flags/scalar counting, not generator. Clean physical resonant labels fixed by no full winding circle and endpoint Schur scalar; translated background L b_j, dirty relative bound C_j=[2+6s(2R_j+1)^3]J, s<=4j, final family incidence J, D_j P0=0. Actual finite real unitaries exp(t^j S_j), support <=j connected faces at order j, form remainder B_n t^(n+1) A independent of extents at fixed n. b1=0,b2=-1/21 from Stage123, b3=0 via face XOR; z3=3L-Lt²/21. alpha=1-sum C_j t^j-B_n t^(n+1), physical band separation >=max(0,6 alpha-6L B_n t^(n+1)) when alpha>0, sufficient scale L^-1/4 at n=3. Explicit positive incidence recurrence (overlap factors 8 total order, skew budget (1+12j)B_j); particular recurrence grows at least factorial-squared from m=1,h=1 terms, not a proof of actual divergence. No summable all-order bounds, no fixed-t large-L gap, no weak coupling or continuum result. Full numerical constants not instantiated.

Tests: 16/16 exact rational and finite algebra diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-transport-finite-order-test.mjs
    node yang-mills/winding-transport-finite-order-cli.mjs local 3 1 1
    node yang-mills/run-all.mjs

Next: improve the absolute recurrence with genuinely linked resummation, or seek an independent fixed-coupling excess-relative comparison. Do not infer convergence from finite-order existence. Independent review open.
