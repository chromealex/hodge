# QM-41 — exact Gaussian Wilson holonomy potential and its volume scale

Baseline c6ba2e26da789afb2bcb989759639c6e6355d96d, 2026-12-10. Follow QM-40. This is a theorem for the explicitly declared quadratic transverse fluctuation model about commuting flat SU(2) backgrounds, not a spectral comparison with the interacting physical Wilson transfer. The continuum one-loop potential is classical (van Baal and Koller 1987); the lattice winding representation and uniform cutoff convergence below are the candidate technical increment.

## 1. Quadratic transverse dispersion and normalization

Spatial torus N^3, spacing a, L=Na. Set U_i=exp(i C_i sigma_3/(2N)), so the fundamental winding eigenvalues are exp(+-i C_i/2). Charged adjoint fluctuations have phases +-C_i/N and neutral fluctuations have phase zero. The flat-background covariant forward difference has symbol d_i=exp(i(2 pi k_i+C_i)/N)-1, k in {0,...,N-1}^3. Expanding each spatial Wilson plaquette to quadratic order gives the squared norm of d_i A_j-d_j A_i; the identity sum_(i<j)|d_i A_j-d_j A_i|^2=|d|^2 |A|^2-|d* A|^2 gives two transverse polarizations at every nonzero d. The quadratic temporal plaquette in temporal gauge gives the nearest-neighbor time difference. The neutral contribution cancels in a background difference. The two charged real colors, each with two physical transverse polarizations, supply the factor 2 for zero-point energy (four real oscillators times 1/2, equivalently two complex transverse modes summed over one charged momentum grid). At d=0 use continuous extension of the frequency sum, NOT a Gaussian ground state for the singular constant modes. Those modes require independent interacting treatment.

For a real nonzero quadratic mode with x=|d|^2, the temporal kernel is proportional to exp[-beta'((q-q')^2/2+x(q^2+q'^2)/4)] with beta'>0. The Gaussian transfer frequency satisfies cosh(w)=1+x/2, by the Mehler kernel or discrete Euler equation, hence w(x)=2 asinh(sqrt(x)/2). Its angle-dependent zero-point part is w/(2a). Normalization independent of x cancels; the Gaussian integral ground eigenvalue can also be computed by completing the square. Define the finite lattice frequency-sum potential

    x_k(C)=4 sum_i sin^2((2 pi k_i+C_i)/(2N)),
    V_N(C)=(2/a) sum_k [w(x_k(C))-w(x_k(0))].

This is a continuous extension of a Gaussian frequency sum, not the exact effective action after integrating all nonquadratic Wilson modes. In particular no Born-Oppenheimer theorem or uniform small-fluctuation approximation is assumed.

## 2. Positive winding expansion at every cutoff

For x>=0,

    w(x)=integral_0^infty (1-exp(-t x)) nu(t) dt,
    nu(t)=exp(-2t) I_0(2t)/t.

Indeed w'(x)=1/sqrt(x(x+4)), and the Laplace transform of exp(-2t) I_0(2t) equals this derivative: use I_0(2t)=(2 pi)^(-1) integral exp(2t cos p) dp and evaluate the elementary circle integral of 1/(x+2-2 cos p). Integration from zero gives the stated identity by positivity, including x=0. Here I_m is the modified Bessel function, equivalently the Fourier coefficient of exp(2t cos p). Let

    p_t(v)=exp(-6t) product_i I_|v_i|(2t), v in Z^3,

the probability kernel of the continuous-time nearest-neighbor walk jumping at rate 1 to each of six neighbors. Each coefficient is strictly positive for t>0 by the Poisson jump expansion. Fourier filtering the shifted grid gives

    sum_k exp(-t x_k(C)) = N^3 sum_m p_t(Nm) exp(i m dot C).

Pair m and -m. The heat-trace difference is a sum of nonnegative terms, so Tonelli yields the exact representation

    V_N(C)=(2N^3/a) sum_(m != 0) (1-cos(m dot C)) J_N(m),
    J_N(m)=integral_0^infty nu(t) p_t(Nm) dt > 0.

The integrals and sum are finite because they equal the finite difference of frequency sums, or by the estimates below. Therefore V_N>=0, with equality iff C in (2 pi Z)^3: the three coordinate winding terms already force this. It is invariant under the Weyl reflection C->-C, spatial cubic symmetries and C->C+2 pi e_i (electric center). On the fundamental holonomy torus of periods 4 pi there are eight center-related minima prior to quotient by the Weyl reflection; these minima are distinct under periodic fundamental gauge transformations. This conclusion is exact for V_N, including finite N, and does not resolve tunneling between minima.

## 3. Uniform continuum limit and volume scale

Prove convergence uniformly in C:

    L V_N(C) -> (2/pi^2) sum_(m != 0) (1-cos(m dot C))/|m|^4.

The following elementary heat-kernel details make the limiting operations explicit. The circle integral gives nu(t)<=C0/t for t<=1 and nu(t)<=C0 t^(-3/2) for t>=1 (bound 1-cos p below by c p^2 on [-pi,pi]); by rescaling p=s/sqrt(t), t^(3/2) nu(t)->1/(2 sqrt(pi)). Constants below are numerical and independent of N, a, C.

For t>=1 the walk Fourier integral gives the off-diagonal bound

    p_t(v) <= K t^(-3/2) exp[-c min(|v|^2/t,|v|)].

To see it, shift the integration contour of the coordinate with largest |v_i| by imaginary displacement of magnitude h=min(1,|v_i|/(4e t)) with sign producing exp(-h |v_i|). The periodic analytic integrand has no poles and vertical edges cancel. The shifted real damping is at least the unshifted damping since cosh h>=1; the extra prefactor exp(2t(cosh h-1)-h|v_i|) is bounded by the stated exponential using cosh h-1<=e h^2/2. The remaining three Fourier integrals are bounded by K t^(-3/2). Equivalence of max and Euclidean norms changes numerical constants only.

For 0<t<1, sum_(m != 0) p_t(Nm) <= Pr(Poisson(6t)>=N) <= (6t)^N/N! (factorial moment). Thus N^4 integral_0^1 nu(t) sum p_t(Nm) dt <= K N^3 6^N/N! ->0.

For 1<=t<N and m !=0, min(N^2 |m|^2/t,N|m|)>=N |m|. Summing the exponential over the lattice and integrating t^-3 gives a bound K N^4 exp(-c' N) ->0. For N<=t<=N^2 the same minimum is >=(N^2/t)|m|. Writing t=N^2 u, the integrand N^6 nu(N^2 u) sum_(m !=0) p_(N^2 u)(Nm) is bounded by K u^-3 exp(-c'/u) for 1/N<=u<=1. For u>=1, Fourier filtering at C=0 gives sum_m p_t(Nm)=N^-3 sum_k exp(-t x_k(0))<=K/N^3: center the k representatives and use x_k(0)>=c |k|^2/N^2. The rescaled integrand is then <=K u^-3/2. These bounds are integrable and also bound the integrands weighted by 1-cos, uniformly by an extra factor 2.

For each fixed u>0 and m, the Fourier integral after scaling p=q/N and using the Gaussian bound gives

    N^3 p_(N^2 u)(Nm) -> (4 pi u)^(-3/2) exp(-|m|^2/(4u)).

This is direct dominated convergence on the expanding Fourier cube, since N^2*4 sum sin^2(q_i/(2N))>=c|q|^2. For each fixed u the shifted-contour estimate also dominates the sum over m by a summable exponential for all sufficiently large N (min(|m|^2/u,N|m|)>=min(1/u,1)|m| for |m|>=1). The small-t bounds and the integrable rescaled bounds therefore give convergence in L^1 over u and counting measure over m !=0, by dominated convergence of the absolute differences (or nonnegative total mass convergence plus pointwise convergence). Multiplication by 1-cos then gives uniform convergence over C. Finally

    N^4 J_N(m) -> (1/(16 pi^2)) integral_0^infty u^-3 exp(-|m|^2/(4u)) du
                = 1/(pi^2 |m|^4).

The series is absolutely convergent in dimension 3. The preceding bounds also give sup_C V_N(C)<=K/L uniformly in N>=2 (finitely many small N absorbed into K), independent of a. A matching lower on the barrier height follows from the limiting coordinate winding coefficient at C=pi e_1, for all sufficiently large N. Thus the Gaussian global holonomy barrier is of order 1/L, not a fixed infinite-volume mass. At fixed physical L and a->0 this gives the classical torus result; no interacting correction was estimated.

## 4. Consequences and limits

The Gaussian mechanism genuinely lifts the classical flat valley at finite volume but cannot alone provide a volume-uniform positive barrier. For example, on a DECLARED auxiliary scalar holonomy model -epsilon Delta_C/L+V_N(C), periodic with period 4 pi and Weyl-even, the center-even subspace has two independent smooth functions 1 and cos C_1. By min-max the first two eigenvalues on that sector are <=(epsilon+K)/L (use their orthogonal span and the supremum of V_N), and both are nonnegative. Hence that auxiliary neutral gap <=(epsilon+K)/L; if epsilon stays bounded it vanishes as L->infinity. This is not a Wilson variational upper bound, since no isometric embedding of this auxiliary model into the interacting low band was proved. The charged center sectors cannot be inferred from local curvature of a well, either. The singular modes at C in 2 pi Z^3 require non-Gaussian quartic commutator interactions and proper Gauss constraints. Bare beta(a)->infty does not by itself control interacting errors at growing N or at large physical L. No physical good-domain coercivity or BP, IR, SSC or continuum gate closure.

Next: investigate a non-Gaussian zero-mode model as a benchmark, then establish an actual cutoff/volume-uniform coupling or comparison to the Wilson physical transfer. The relevant comparison must retain spatially varying modes; a Gaussian torus barrier alone is not the sought mass mechanism.

## 5. Prior art and controls

P. van Baal and J. Koller, QCD on a Torus, and Electric Flux Energies from Tunneling, Annals of Physics 174 (1987), 299-371, p.314 Eq. (4.4)-(4.6), https://www.ilorentz.org/research/vanbaal/DECEASED/HOME/JOUR/APNY174_299.pdf . The page and equations were visually inspected. Their continuum result is exactly our limiting potential; their treatment excludes constant modes from the effective correction and explicitly treats them separately. No novelty claim for the continuum potential, dispersion, Gaussian mechanism, Fourier filtering, heat kernel techniques or min-max. Candidate incremental result is the positive exact winding representation and uniform isotropic Wilson cutoff limit for the declared frequency sum, with explicit scale obstruction in the QM-40 setting. No exhaustive prior-art audit or independent review.

Executed 1853 counted deterministic JS control cases in an isolated runtime: 1201 dispersion identities, 351 periodicity/Weyl/permutation comparisons, 117 positivity cases (also strict for nonzero sampled angles), 4 sampled convergence diagnostics, 180 cycle heat-kernel checks. At C=(pi,0,0), LV_N = 3.223185650189407, 3.2135895304381847, 3.2112664729356766 for N=16,32,64. These are finite floating-point checks, not proofs of convergence or of the full physical theory. Companion qm41-test.mjs reproduces the checks. No full repository suite, interacting simulation or continuum construction was run.
