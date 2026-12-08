# Stage 213 handoff

Parent 2c01eb4008f72acf5021c3c8a2f755d2ef7e564f. Actual spatial SU2 Wilson action, periods>=4. For any plaquette p choose four unit tangent insertions aligned after quaternion transport, all other links fixed. Exact Hess Rayleigh <=(16 s_p+sum_12 adjacent s_q)/4<=4s_p+3; nonnegative Hess forces s_p>=-3/4, -I face gives negative eigenvalue<=-1. All central-plaquette configurations critical; nonnegative Hess iff flat. Stage212 fixed-lattice terminal avoidance of min s<=-7/8 follows, no rate. Separately common U1 subgroup, principal angles |theta|<pi/3: cube Bianchi multiple 2pi of abs<2pi => closed real 2-cochain, coordinate torus sums 2pi n_ij independent of layer, bar_theta=2pi n_ij/(LiLj) orientation means. b=theta-bar closed zero Fourier mode, d wedge z and adjoint contraction, d d*+d*d=|z|² => primitive A with d1 A=b and ||A||<=Lmax/4||b||. Monotonicity sin derivative>=1/2, constant sin(bar) co-closed, pairing with primitive gives ||theta-bar||<=Lmax/2||grad S||. Full transverse derivatives vanish in common subgroup; critical iff constant curvature, zero flux iff flat for critical fields. Nonzero flux stability not classified generally. Subgroup preserved by exact flow; while remaining in chamber F=S(theta)-S(bar) between 1/4 and 1/2 squared deviation, F'<=-8F/Lmax². Zero flux S(0)<1/2 sufficient chamber persistence. No generic Wilson field entry, non-Abelian classification, joint-scale regularization, quantum gap or continuum gates closed. Independent review required.

10/10 exact finite arithmetic/geometry diagnostics evaluated in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no actual Wilson integration or independent verification.

Run:
    node yang-mills/continuum-rg-abelian-critical-classification-test.mjs
    node yang-mills/continuum-rg-abelian-critical-classification-cli.mjs 64 64 64
    node yang-mills/run-all.mjs
