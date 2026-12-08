# Stage 151 handoff

Parent 8143ce7f542996321a98f6766408efefaefb392d. Scope yang-mills only.

Results: actual Stage45 conditional windows of r layers, 3<=r<L, extents>=5. Impose ONLY gauge invariance at internal vertices of layers 1..r-1, all incident raw links inside. Free minimum 3r, low rank 4 A_perp (open straight quaternion matrix coefficients), high>=3(r+1). Exterior freeze Fourier contraction Stage136. R=1/[128(r+1)], eps<=1/[6(r+1)], Schur norm<=2/3 for |z-3r|<=1, linear zero; real actual low rank by conditional spectral inclusion and continuity. Full incident face Casimir12, excess6/14, memory -1/84; last face Casimir9 (one fixed exterior edge), excess3/11, memory -1/44. Normalized open quaternion fusion weights 1/16,3/16 by reserve Haar and shared-link projection. Different faces/lines excluded by parity; direct D2 compression zero by reserve original link not touched by two-face F2 term and Haar Laplacian integral. Second coefficient scalar -[(r-1)/21+1/11] for EVERY exterior. Cauchy at u=t/R<=1/4 gives conditional low remainder <=2u³. Sum actual conditional energies /r: Z_L/L>=3-t²/21-10t²/(231r)-2(128(r+1)t)^3/r. Stage127 upper 3-t²/21+2e9 t³. Choose r=min(L-1,floor(t^-1/3)) at 0<t<=1e-6. In simultaneous t→0,L→∞ with arbitrary transverse extents>=5, actual normalized quadratic coefficient tends to -1/21; long enough L lower error O(t^(7/3)), upper O(t³). No fixed-t density existence, no actual band separation or Stage150 convergence claim, no weak coupling or continuum result. Independent review open.

Tests: 19/19 exact rational and budget assertions executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-open-segment-density-test.mjs
    node yang-mills/winding-open-segment-density-cli.mjs optimize 1000 1 1000000 25
    node yang-mills/run-all.mjs

Next: exploit the matching conditional energy density to construct a centered comparison, or prove stronger bulk-boundary additivity at fixed coupling. Do not equate the joint asymptotic of sector bottom with a fixed-coupling winding or continuum mass gap.
