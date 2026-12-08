# Stage 138 handoff

Parent 195dbf90b05c43b87f9b41f1b798ab796685277d. Scope yang-mills only.

Results: weighted neighboring allocation A_i,l+alpha A_tr,l+(1-alpha) A_tr,l+1 sums to actual gradient form. Source face lift unchanged (1/3,-1/33); both neighbor projections see defect for 0<alpha<1, one at endpoints. Exact leading lowest projection-sum coefficient (31L/1089)(m-1)/m, m=3 interior,2 endpoints; interior 4/3 times Stage137. Alternative: cyclic windows r consecutive full raw layers, normalized sum S_r=(1/r)sum Q_a, joint odd fibers. Free kernel P0, free gap exactly1. Each face channel high in r+1 windows: r-1 both source/target (request b=1/6,-1/42), 1 source-only (a=1/3,-1/33),1 target-only (0). Exact least-squares optimum b+(a-2b)/(r+1); minimum [(a-b)^2+b^2-(a-2b)^2/(r+1)]/r. Lowest V/L actual projection-sum eigenvalues at fixed lattice = L c_r t²+O_lattice,r(t³), c_r=(C-D/(r+1))/r, C=1/72+(3/4)(1/154²+1/42²), D=(3/4)(4/231)². c_1=31/2178, strictly decreasing positive O(1/r); no uniform remainder. Actual conditional energy budget for t<=1/[128(r+1)]: free low 3r rank (4 A_perp)^r, next >=3(r+1), retained D1 zero via transverse parity; Schur width w<=3r rho²/4+3r(r+1)eps²/[1-(2r+1)eps]<=1000r(r+1)t²; high difference >2. Summing weighted windows gives q>=L(3-w/r)||f||²+2<f,S_r f>. Scalar bound not improved, interval shrinks with r. No actual global complementary gap, weak coupling or continuum result. Independent review open.

Tests: 29/29 exact rational and cyclic-window/least-squares assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-window-compatibility-test.mjs
    node yang-mills/winding-window-compatibility-cli.mjs windows 64 8
    node yang-mills/winding-window-compatibility-cli.mjs split 64 1 2
    node yang-mills/run-all.mjs

Next: uniform centered window-defect comparison or independent mechanism; do not infer a physical gap from decreasing Taylor coefficients or the free gap.
