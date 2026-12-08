# Stage 168 handoff

Parent 8c3eab170a8b94c544a48358c77e27d9ebfd2954. Continuum-first route. Unconditioned Stage166 staggered raw reservoir, full temporal links retained. Central F0 conditional law given full [-2,2] window except F0 depends ONLY on retained Z[-2,2], because all six staples avoid all other deleted links, endpoints vacuum fixed. Tower gives E Var(f|Z)=E Var(f|full except F0)<=||f||²-||P f||²=<f,(I-P²)f>. Actual relative reconstruction D=1, n=1 at time step 2; bounded-energy posterior residual<=2aE, no beta/volume loss. A=P², r centered norm. Centered invariant retained windows [0,4], reflection [-4,0], shift by 2k; actual full-slice splitting q_k=||J* A^k J||<=r^k. For eigen Af=rf, shift central posterior, overlap>=1-(7/2)(1-r), yielding q_k>=r^k(1-(7/2)(1-r))_+²>=1-(k+7)(1-r). Hence 0<=r^k-q_k<=7/(k+1), uniform beta/volume/b. At fixed physical tau=2ak, q_k brackets exp(-tau m_a) with vanishing absolute error as a->0. Sufficient mass >=(1-q_k)/(2a(k+7)). Actual q_k upper<1 at physical separation still missing; fine retained observation not a physical coarse map, no weak-to-strong entrance, scale or continuum gates globally closed. All-good law not covered. Independent analytic review needed.

Tests 15/15 exact rational and finite geometry diagnostics in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed; no actual Wilson correlation or physical spectrum calculated.

Run:
    node yang-mills/continuum-staggered-observability-test.mjs
    node yang-mills/continuum-staggered-observability-cli.mjs budget 100 1 2 1 200
    node yang-mills/run-all.mjs

Next: bound actual retained-window maximal correlation at physical separation, with no inference from local conditional independence alone.
