# Stage 147 handoff

Parent f25ddfd472a528fcc3a8ceeea049c4a3052fafa5. Scope yang-mills only.

Actual Stage146 Haar conjugation second Taylor coefficient W2=T2+1/2[T1+W1,S]. Singleton window c=I. On vertex-disjoint clean face pairs, only the prescribed two parity paths contribute; connected F2 and gradient-square terms cannot yield their eight-edge XOR. Empty-empty pair cancels. Empty transverse face p in source layer of occupied longitudinal face q (label-zero detour channel): increments u=(12,0),v=(3,3), incidences a=u,b=(9,3); before either change n=(0,0) on those layers. Path gaps 144,18,216,90; T1=-24,-6,-36,-42; skew 1/6,1/3,1/6,7/15. Direct T2 cross=6, commutator=-34/5, W2=13/5 times projected half traces, normalized output matrix element 13/40. Existing single-detour input in Q0 has T0=18 (layers0,1); m=2..L-2 and >=A_perp-8 transverse plaquettes avoiding q vertices give K=(L-3)(A_perp-8) orthogonal output blocks. Nuclear norm ratio16 (double detour ratio2 times transverse trace8). Actual second relative derivative coefficient norm lower Fourier>=26K/95, Haar>=13 sqrt(K)/760. Scalar subtraction cannot affect distinct-label transitions. Uniform fixed-disk absolute relative estimate for this generator impossible by Cauchy; no claim of actual resolvent singularity or gap closure. Stage146 first-order result unchanged, disconnected cancellation at second order false. Strong coupling only, no physical gap or continuum result. Independent review open.

Tests: 23/23 exact rational and geometry assertions executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-disconnected-square-obstruction-test.mjs
    node yang-mills/winding-disconnected-square-obstruction-cli.mjs budget 64 5 6
    node yang-mills/run-all.mjs

Next: change to a genuinely linked physical-H dressing or additional controlled non-scalar cancellation. Do not iterate the same auxiliary square generator under an assumption of disconnected cancellation.
