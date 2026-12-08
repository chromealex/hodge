# Stage 117 handoff

Parent 973a701ae3f88046d3a89d53a17ca53e0dd8a9a4. Scope yang-mills only.

Results: extend Stage18 open tree gauge to full periodic spatial 3D rectangular SU(2) lattice. Exact triangular bijection of 2V+1 non-tree Haar variables to 2V-2 rooted selected plaquette matrices plus three winding roots H_i, product Haar REFERENCE preserved, residual root conjugation. Nonwrap links depend only on Q, each wrap i is A_e(Q) H_i B_e(Q), center signs flip only corresponding seam. Spatial action at fixed Q has no triple H interaction; pair i,j uses at most L_k double seam faces, mixed Hessian <=4 beta L_k, projective log cross-difference <=pi² beta L_k. At Q=I exact action 2 sum_(i<j) L_k |Im H_i cross Im H_j|², compact quartic global interaction. In actual restored finite path fix Q, transformed temporal links and global endpoints: exact three-variable strip per slice, time bonds same direction only. Conditional on adjoint images and fixed endpoint signs, independent Ising sign chains with |J_i,t|<=beta V/L_i; no physical odd gap bound. No uniform kinetic or posterior estimate, no collective gap or continuum proof. Independent review open; dependencies Stages18,35,59,62.

Tests: 19/19 exact rational quaternion/geometry assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson spectral integration.

Run:
    node yang-mills/periodic-curvature-coordinates-test.mjs
    node yang-mills/periodic-curvature-coordinates-cli.mjs counts 64 64 64
    node yang-mills/periodic-curvature-coordinates-cli.mjs diagnostic 3 4 5
    node yang-mills/run-all.mjs

Next: actual noncentral global conditional dynamics and Q-dependent posterior/kinetic comparison, with independent collective local coercivity. Do not equate exact reference-coordinate Haar product with Wilson probability or conditional sign chains with the physical transfer.
