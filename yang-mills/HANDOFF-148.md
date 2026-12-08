# Stage 148 handoff

Parent bbfaa363e310c2be4f64b7a9fe835e67f027e041. Scope yang-mills only.

Results: actual Stage45 vacuum F, mu. Solve H_t g=2(F'-mu F') by g=2A^-1 F'+2B(F,g) in absolute local Fourier row norm, nonconstant invariant Casimir>=12, G(s)=(32/9)/(1-128s/3)^3. g order j connected <=j+1 faces, g0=M/36. Actual smooth equivariant gradient flow Phi_t pushes Haar to mu_t by continuity equation. Pullback unitary preserves gauge/center; physical form q_t(u)=int grad*u G_t grad u Haar, G_t=J^-1 J^-T. Hess g row weighted 2^dist <=2G(2t)<8, ordinary norm<4, each link speed<=1. Jacobian weighted row/column and inverse <=exp(8t), metric weighted deviation <=17t, ordinary form comparison exp(±8t) A. Hessian time difference <=5016t (absolute coefficient tail and face quaternion derivative along parallel transport). Exact metric expansion G_t=I-2t Hess(M/36)+error norm<=12000t². Physical first form v1=-(1/18) Hess M contraction; each face bound 2/9 sqrt(q_p f q_p g), clean-clean vanishes by face parity. Flag incidence gives sum dirty q_p<=24N, clean q_p<=4A, hence |v1|<=11E+9sqrt(LE) normalized E=<N>, N=A-3L. Young and metric error give q_t>=3L+N/2-36100Lt², upper on P0<=3L+36000Lt². Actual min-max rank A_perp, next>=3L+3-36100Lt², physical band separation dimensionless>=max(0,3-72100Lt²). Extents>=5, real t<=1e-6, uniform transverse area, sufficient real scale L^-1/2. Stage136 bottom lower numerically stronger; new exact metric and real physical band separation. No fixed-t length-uniform gap, weak coupling or continuum result; independent review open.

Tests: 16/16 exact rational budget, flag/parity and matrix diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-vacuum-transport-test.mjs
    node yang-mills/winding-vacuum-transport-cli.mjs budget 64 30 1 1000000 1 1
    node yang-mills/run-all.mjs

Next: construct a dressed defect-relative comparison using the actual transported metric, eliminating the extensive Lt² error relative to the true winding background. Do not equate finite-lattice physical strong-coupling separation with the continuum mass gap.
