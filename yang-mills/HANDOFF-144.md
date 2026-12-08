# Stage 144 handoff

Parent 7e0508c795a5d0d58b5cfca9e1b4fe578153dd3d. Scope yang-mills only.

Results: actual Stage140/143 auxiliary squared-window operator T(t) at b=3-1700t². Free diagonal F_w>=3N,N²/L, N=C-3L, complement>=18, C²<=19L²(1+F_w). Stage45 order-j labels total<=4j, output C'<=2C+48j². Absolute coefficient row estimates sum_l||D_l f_n||<=12|t| C a(f_n), sum_l||A D_l f_n||<=48|t| C² a(f_n); expansion T-T0 gives relative norm <=64|t| against A², <=1216 L²|t| against T0+1. R=1/(100000 L²), delta<1/50, complementary inverse on |z|<=4 and Schur G norm<1, first two orders zero (constant and linear). Actual elliptic auxiliary group rank V/L below4, all others>=4, roots <=u²/(1-u), u=|t|/R. At fixed lattice unrestricted first-order residual minimization equals second Schur form (unitary density derivative absorbed in common v). Stage140 orthogonal fusion channels give exact collective coefficient L c(k), k=sum adjacent w products/s2, c=(1-k)/8+(3/4)(1-k²)/(130+66k), between D/16 and 13D/196, D=d2/s2. Cauchy on t,z disks yields actual lowest V/L eigenvalues |lambda-Lc t²|<=4u³ for real 0<=t<=R/4, uniform transverse area and proper window shape. Auxiliary gap >=4-u²/(1-u)>3 in that shrinking interval. No fixed-coupling longitudinal result, no physical H gap inference, no weak coupling or continuum result. Independent analytic review open.

Tests: 24/24 exact rational budget and finite free convolution/least-squares assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-square-background-test.mjs
    node yang-mills/winding-square-background-cli.mjs budget 64 30 8 1 2000000000 tent
    node yang-mills/run-all.mjs

Next: dressed excess-relative higher-order bound or a different physical route. Do not equate auxiliary spectrum with physical H or fixed-L transverse-uniform control with fixed-coupling longitudinal control.
