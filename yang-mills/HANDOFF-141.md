# Stage 141 handoff

Parent e592395369b3c5e19113ba179b59dbe8e34cf42d. Scope yang-mills only.

Results: actual Stage140 square form D_w, Hilbert-valued sequence v_l=(H_l-zeta)f. Exact cyclic Fourier multiplier |W(k)|²/s2, zero mode global residual, lower delta²/s2 sum||v_l||² if |W|>=delta. Construct centered triangular autocorrelation u_j=(m-|j|)/m² for proper r=2m-1<L, w=(1-delta)u+delta e0, delta=1/(m ceil sqrt m). Fourier nonnegative and >=delta, s2<=4/m and >=1/(2m), d2<=8/m³. Recovery >=1/(16m²), derivative ratio<=16/m². Actual Stage136 conditional high >=6(1-rho/2), Stage140 common center within 160t² of3, distance >2 for t<=1e-6. Hence all-state actual D_w>=1/(4m²)sum||Q_l(t)f||², also D_w >=(delta²/s2)[q(f)-L(3+w_1)||f||²]. Stage140 actual individual trial upper D/(Lg)<=256e12(t⁴+t²/m²). Free sharper D>=18(I-P0) still valid only at zero. General Fourier obstruction for arbitrary residual sequences: best recovery gamma=min |W|²/s2 <=d2/(2s2), also nonzero frequencies. Thus quadratic boundary suppression forces vanishing recovery in this comparison; spike is optimal order. Does not rule out stronger physical restricted sequence comparison. No centered interacting complement gap, weak coupling or continuum result; independent review open.

Tests: 26/26 exact rational profile/budget/convolution assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-invertible-windows-test.mjs
    node yang-mills/winding-invertible-windows-cli.mjs budget 64 8 1 1000000
    node yang-mills/run-all.mjs

Next: exploit actual gauge/gradient structure of nonzero longitudinal residual modes or a direct physical comparison; do not identify conditional defect lower with a centered global complementary gap.
