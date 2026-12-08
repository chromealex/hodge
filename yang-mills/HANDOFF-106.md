# Stage 106 handoff

Parent 57e4eb7e320fde9268188e29d3b4e024d74ed791. Scope yang-mills only.

Results: use the actual Stage104–105 conditional prediction ||E[g0|Z]||²<=v||g||² for physical innovations J=K minus U, K=retained-plus-holonomy space, U=retained Y. Since u0,u1 are Z-measurable for u in U and g is orthogonal to u, <g,P u>=E[conj(g0)(u1-u0)], giving D*D<=2v A relative to actual retained deficit A. In compression P_K, R<=sqrt(v), F=I-R>=1-sqrt(v); exact internal Schur S_eff=A-D*F^-1D obeys (1-rho)A<=S_eff<=A with rho=2v/(1-sqrt(v)), informative v<1/4. Memory tails <=rho (sqrt(v))^n A and restricted gap comparison with supplied gamma. Under Stage105 length/count hypotheses rho->0 with no relative inverse-gap cost. Explicit abstract positive contraction with ||P J||²=2t²->0 but memory fraction 1/(1+t)->1 shows small spectral overlap alone insufficient. Critical limitation: this is exact only within K, not full physical Schur to U; omitted O=K^perp can further decrease energy. No actual retained gamma, full gap, running scale, or continuum proof. Independent analytic review open; dependencies Stages35,73,104,105.

Tests: 22/22 exact arithmetic and finite positive-contraction/path assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. The binary and abstract matrix examples are not Wilson spectral data.

Run:
    node yang-mills/holonomy-relative-memory-test.mjs
    node yang-mills/holonomy-relative-memory-cli.mjs budget 1 16 4
    node yang-mills/holonomy-relative-memory-cli.mjs plan 100 1 100000 100000 100000 100000 100000 100000 1 2 3 4
    node yang-mills/run-all.mjs

Next: control the full O complement or the exact retained Schur after eliminating it. Do not equate P_K powers with full P moments or restricted gap lower with full physical lower.
