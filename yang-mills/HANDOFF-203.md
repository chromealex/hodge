# Stage 203 handoff

Parent 7dc277a590594f86e66cbaa90964b0706daae174. Actual P=A*A of Stage202. Group strands by residual R after removing all simple p circuits and count k; common feature F_R s^k, grouped amplitude a_(R,k)(f)=sqrt(W_R w_R(k)/lambda) int b F_R s^k f. Exact a_(R,k+1)(f)=sqrt(w_R(k+1)/w_R(k)) a_(R,k)(s f); a_(R,2)(f)=sqrt(w_R(2)) a_(R,0)(s² f). Marked first moment sum N_p |a_L(f)|²=sum [4beta^ell/prod(4+d_x)] |a_L(s f)|². F all incident edges, ell<=m<=6ell, N=ceil(5beta m); on k0 residual N_F<=N sum d<=2N; AMGM yields w_R(2)>=c=8/67^(2ell), beta>=1. For normalized f, T=<f,Pf>, B=positive count amplitude mass, delta=||(1-s²)f||, tail p_N Stage202. sqrt(T-B)<=sqrt(B/c)+sqrt(p_N)+delta by even insertion and contraction. Hence B>=c/(1+c)[sqrt(T)-sqrt(p_N)-delta]_+². If T>=r and p_N+delta²<=r/8 then B/T>=c/[4(1+c)]. Actual elementary plaquette band delta²<=4u²+exp(aE+C_ent-alpha u) capped spatial probability, Stage61 beta>=8, periods divisible4, alpha=7beta/64. For aE<=1/2 T>=1/2; sufficient check p_N+delta²<=1/16 eventually uniform as beta grows under inherited entropy estimate. Expected fraction of present prescribed plaquette loops has same lower, no conditional independence or joint presence. True squared-amplitude law, not positive endpoint posterior. No coherent centered contraction; vacuum and centered states can both meet lower. No physical gap or continuum gates closed. Independent review needed incl Stage61.

Tests 11/11 exact rational diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integral, actual spectral computation or independent verification.

Run:
    node yang-mills/continuum-vacuum-even-loop-insertion-test.mjs
    node yang-mills/continuum-vacuum-even-loop-insertion-cli.mjs 100000000 1 1 1000000000 6 1 1 1000 24
    node yang-mills/run-all.mjs
