# Stage 162 handoff

Parent 72a17e6198869713849d07c97423ca19ecb30f1b. Continuous spatial Wilson flow Phi_t=grad W, W=sum spatial half traces, no beta in flow normalization. Exact inverse log Haar Jacobian +12 int_0^t W(Phi_-s)ds from Delta W=-12 W. Actual central conditional log density original incident Wilson terms at Phi_-t plus Jacobian. Ambient quaternion difference comparison A=8I+N, N symmetric common-face multiplicity <=12 row/column. exp(sA) unweighted column<=exp20s, weighted 2^distance<=exp32s. Allocate each transformed face term to nearest of separated selected coordinates (>2R), freeze other selected at reference, single-factor log Lipschitz L_t=(6beta+48t)exp20t, full conditional log error epsilon<=2m(6beta+48t)exp32t*2^(-(R-1)), no volume multiplier. Interpolation bounded scalar expectation difference<=2epsilon. S³ cap lemma mean deficit gamma=1/[256(1+L_t)^2]. Stage160 private first-direction links packing m=ceil(b/(4R+1)); actual moment p_t=b^-2+(1-b^-2)min(1,exp(-m gamma)+2epsilon). Original physical P w<=p_t and low energy band weighted moment <=min(1,exp(aE)p_t). Choose R logarithmic plus linear in t for epsilon<=1/(4b²); beta<=b^.1,t<=log(b)/100 imply p_t->0, explicit growing continuous-time regime. Fixed physical diffusion time t~b² NOT controlled; no claim about full posterior, effective entrance or physical spectrum gap. All ledger gates open. Independent review needed.

Tests: 15/15 rational and finite geometry diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson flow or spectrum.

Run:
    node yang-mills/continuum-continuous-flow-damping-test.mjs
    node yang-mills/continuum-continuous-flow-damping-cli.mjs budget 1000000000000000 8 1 0 1
    node yang-mills/run-all.mjs

Next: investigate actual dissipative/typical-background estimates at t~b² or a different collective mechanism; do not extend worst-field sensitivity by assumption.
