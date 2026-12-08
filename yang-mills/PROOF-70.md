# Stage 70 — shifted resolvent and stable energy-weighted moment certificates

Scope: actual finite-cutoff positive physical transfer P, with Stage 34 relative fiber inequality L=I-P>=cQ. Abstract exact form inequalities and finite rational diagnostics. The moment errors below are hypotheses to be certified on the entire retained Hilbert space, not estimates already obtained for numerical Wilson integration. No weak-coupling mass gap or continuum construction. Independent review required.

## 1. Constant-shift Schur form
Let Pi retain the vacuum and Q=I-Pi. In retained/omitted blocks write L=[[A,B*],[B,F]], 0<=L<=I and L>=cQ. For z>0, G_z=Pi(L+z I)^-1 Pi restricted to retained space is boundedly invertible, with (1+z)^-1 I<=G_z<=z^-1 I. Block inversion gives
    S_z=G_z^-1-z I=A-B*(F+z I)^-1 B.
The exact S=A-B*F^-1 B. From Stage 68, v=-F^-1 B u minimizes the energy and c||v||^2<=<u,S u>. Hence
    0<=S_z-S=B*[F^-1-(F+z)^-1]B<=z B*F^-2 B<=(z/c) S.
In particular S<=S_z<=(1+z/c)S. This uses a scalar shift, and both forms annihilate the vacuum exactly. No extensive energy subtraction error.

## 2. Energy-weighted retained moments
Define H_z=I-z G_z=Pi L(L+z)^-1 Pi, D0=Pi L Pi. Functional calculus gives D0/(1+z)<=H_z<=D0/z and 0<=H_z<=(1+z)^-1 I. Also S_z=z[(I-H_z)^-1-I].
For T=2P-I, let M_j=Pi L T_j(T) Pi (T_j Chebyshev polynomial). They are selfadjoint, annihilate the vacuum and obey -D0<=M_j<=D0, since L commutes with T and |T_j|<=1 on [-1,1]. These are energy-weighted correlations, expressible as linear combinations of C_l-C_(l+1), l<=j, C_l=Pi P^l Pi. No inversion of the memory recurrence is necessary.
Choose rational r in (0,1) and z=(1-r)^2/(4r). The elementary Poisson-kernel series, from summing geometric series of exp(ij theta), gives
    (L+z)^-1 = b [I+2 sum_(j>=1) r^j T_j(T)],
    b=4r/(1-r^2).
Indeed on spectral parameter t=cos theta, L=(1-t)/2, denominator L+z=(1-2rt+r^2)/(4r). All series converge in norm. The sum of the positive scalar coefficients is exactly 1/z. Thus H_z=b[M_0+2 sum_(j>=1) r^j M_j]. Truncation at n has error in forms bounded by +/- tau D0/z with tau=2r^(n+1)/(1+r). If supplied selfadjoint estimates Mhat_j annihilate the vacuum and satisfy -epsilon D0<=Mhat_j-M_j<=epsilon D0 for all j<=n, the approximate sum Hhat obeys
    -theta H_z<=Hhat-H_z<=theta H_z,
    theta=(1+z)(tau+epsilon)/z.
The tail and estimation contributions are added, using positive coefficients. This avoids growth from the ordered memory recurrence; it does not guarantee that the M_j can be evaluated stably from noisy raw powers. The hypothesis on Mhat_j is substantive: errors in individual entries or scalar observables are not a form guarantee.

## 3. Inversion with a relative error margin
Assume theta<min(1,z). Then Hhat>=0 and Hhat< I. Define Shat=z[(I-Hhat)^-1-I]. The function f(x)=z[(1-x)^-1-1] is operator monotone for selfadjoint x<I, by the order reversing property of positive inverses. Apply it to (1-theta)H_z<=Hhat<=(1+theta)H_z. On scalar h in [0,1/(1+z)], ratios f((1+-theta)h)/f(h) equal (1+-theta)(1-h)/(1-(1+-theta)h), with the continuous value at h=0. The ratio bounds are
    l=(1-theta)/(1+theta/z), u=(1+theta)/(1-theta/z).
Therefore l S<=l S_z<=Shat<=u S_z<=u(1+z/c)S. Shat annihilates the vacuum if the estimated moments do. A certified lower Shat>=g Q_next transfers to S>=g/[u(1+z/c)] Q_next without requiring the reduced operator to be Wilson. These inequalities are on the full retained space, not on just a finite basis. If the margin fails the certificate is inconclusive, not evidence that a physical gap vanishes.

Alternatively, if an absolute norm bound ||Hhat-H_z||<=e and a centered lower Hhat>=h I are certified, let l0=(h-e)_+<1. Then S>= z l0/[(1-l0)(1+z/c)] I on centered retained space by spectral calculus. Apply Stage 68 harmonic-mean comparison and divide by a for a physical gap lower. A supplied l0>1/(1+z) contradicts the actual upper on H_z. This route allows absolute errors but requires enough accuracy to resolve the actual positive lower.

## 4. Explicit symbolic precision/degree plan
Let c>=2^-k, target j>=1, k>=1, h=ceil((k+j+2)/2), d=2^-h, r=1-d. Then z=d^2/(4r) lies between d^2/4 and d^2/2 (r>=1/2), so z/c<=2^-j/8. Choose n=(4h+j+11)*2^h and epsilon<=2^-(4h+j+10). The tail tau<=2 exp[-(n+1)d]<=2^-(4h+j+10) by e>=2. Thus tau+epsilon<=2^-(4h+j+9). Since z^2>=2^-(4h+4) and 1+z<=2, theta/z<=2^(-j-4). Indeed theta/z=(1+z)(tau+epsilon)/z^2. One may require tau+epsilon<=2^(-j-4) z^2/(1+z). This gives theta/z<=2^(-j-4), and theta<=z 2^(-j-4). The resulting form multipliers approach one with relative errors O(2^-j). Since tau<=2 exp[-(n+1)d], achieving this budget requires n=O((h+j)2^h) and certified weighted moment errors of order z^2 2^-j. These are counts of algebraic moment orders, not a practical integration complexity theorem. For one link Stage 34 gives c>=(1/2)exp(-2beta), so at fixed target j the analytic degree scales O(beta exp(beta)); precision is still exponentially stringent in beta. The exact Chebyshev coefficients are rational for rational r. No actual numerical Wilson moment accuracy is supplied.

## 5. Diagnostics and limitations
The finite rational diagnostic computes the exact Schur and shifted Schur forms by block inversion, independently evaluates energy-weighted Chebyshev moments, introduces a controlled perturbation proportional to D0, and tests the form and inversion inequalities via rational PSD checks. It is not a Wilson simulation. Need actual estimates of these correlation operators with certified error and actual retained coercivity, including all center sectors and all omitted states. The nonperturbative physical scale, continuum construction and full weak-coupling gap remain open. No novelty or formal verification claim.
Internal references: PROOF-34.md, PROOF-68.md, PROOF-69.md.
