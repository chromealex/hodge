# Stage 66 — non-Gaussian fast fibers and a spectral small-ball obstruction

Scope: SU(2) finite periodic spatial torus with extents >=2 for the deterministic hard chart; beta>=8 and extents divisible by four for the actual Wilson transfer small-ball result. The fast Dirichlet Schrödinger fibers below use the EXACT chart Wilson potential, but a stipulated Euclidean kinetic term, and are not an established reduction of the physical lattice kinetic operator. The small-ball estimate is for the actual full physical transfer. All paper arguments require independent review. No mass gap or continuum construction claim.

## 1. Uniform hard-chart convexity of the actual potential
Let V be the spatial vertex count and L=max_i L_i. Let H_hard be the real mean-zero ordinary divergence-free linear space of imaginary link variables Y, dimension d=6(V-1). This follows from the flat Fourier decomposition of Stage 62 (two transverse directions per color at every nonzero momentum). For x=(x_0,x_1,x_2) in R^9, write X_i=x_i/sqrt(V) and U_e(x,Y)=exp(Y_e) exp(X_i) for direction i. Take a fixed convex hard domain Omega_h={Y in H_hard: max_e|Y_e|<h}, h>0, and a slow product of balls max_i |X_i|<=r<=1. Set S_x(Y)=S(U(x,Y))-S(U(x,0)). Translation invariance implies S_x(0)=0 and its hard gradient at zero is zero for every x. The domain, coordinates and potential are translation invariant in the hard variables; no assertion of a complete nonlinear gauge section.

The product exponential has all mixed directional derivatives of order k bounded by products of direction norms: represent imaginary quaternions by skew-adjoint left multiplication matrices and differentiate exp with ordered simplex integrals, sum the k! allocations, each intervening exponential unitary. Conjugation of a factor preserves norm. Thus a mixed derivative of a plaquette trace in k distinct directions is bounded by the product, over directions, of the sums of their link norms around the face. The same holds for repeated directions and for separate X,Y factors, distributing derivatives by the product rule.

At Y=0 Stage 65 supplies Hess S_x[Z,Z]>=(1-6rL-13r^2 L^2)||d Z||^2 for Z in H_hard. Along tY the mixed derivative with Y,Z,Z has bound per face (sum|Y|)(sum|Z|)^2<=16 h sum_inc |Z|^2. Summing four face incidences per link gives <=64h||Z||^2. With the nonzero transverse Fourier gap 16/L^2 obtain throughout Omega_h
    Hess_Y S_x >= mu I,
    mu=(16/L^2)(1-eta), eta=6rL+13r^2 L^2+4hL^2.
In particular when eta<1 this is true uniform convexity, not only a bound comparing action at the origin. S_x(Y)>=mu||Y||^2/2. If eta>=1 the signed Hessian lower remains valid but the following sufficient convexity argument cannot be used.

For a unit direction v of the normalized slow coordinates x, its norm per link is <=1/sqrt(V). The same mixed derivative counting yields
    |partial_v Hess_Y S_x[Z,Z]| <=64/sqrt(V) ||Z||^2,
    |partial_v^2 Hess_Y S_x[Z,Z]| <=256/V ||Z||^2.
All slow derivatives of S_x(0) and grad_Y S_x(0) vanish, since both identities hold at every x. Integrating in Y therefore gives
    ||grad_Y partial_v S_x|| <=64/sqrt(V)||Y||,
    |partial_v^2 S_x| <=128/V ||Y||^2.
These are bounds for actual non-Abelian Wilson action on this chart; the exact jet diagnostic uses the same product rules at x=Y=0 with unnormalized homogeneous directions. The derivative estimates are not assertions about the kinetic metric or orbit volume.

## 2. A non-Gaussian Dirichlet fast fiber with a vacuum-subtracted gap
For b,lambda>0 define on L2(Omega_h) the auxiliary Dirichlet operator
    F_x=-b Delta_Y + lambda S_x(Y).
The domain is bounded convex in the hard subspace and the potential smooth and bounded on the closure at fixed finite lattice. Its Friedrichs form has compact resolvent by Rellich; the ground eigenfunction phi_x is real strictly positive in the connected interior, simple by the positivity-improving killed heat kernel. This is the exact fast ground state of this chosen fiber, not a Gaussian ansatz. With eta<1 set c=lambda mu/2 and omega=sqrt(c/b). The function lambda S_x-c||Y||^2 is convex. The Brascamp–Lieb ground-state log-concavity comparison for a harmonic potential plus convex remainder gives
    phi_x(Y)=const exp(-omega||Y||^2/2) times a log-concave function.
For clarity, the standard argument also applies to the present convex domain with Dirichlet condition: conjugate the harmonic oscillator by its Gaussian ground to obtain an Ornstein–Uhlenbeck semigroup. Its Gaussian transition has affine mean and preserves log concavity by the Prékopa marginal theorem. Multiplication by the exponential of a negative convex function preserves log concavity. Apply Trotter splitting with the convex remainder and a convex exterior barrier, then take the increasing-barrier Dirichlet form limit. One can extend the convex remainder from the bounded convex domain by the supremum of its supporting affine functions, which is finite and agrees there (bounded derivatives on the closure), and use j dist(Y,closure Omega_h)^2 as the exterior barrier. The form limit has zero extension outside Omega_h, equivalent to H0^1 on this convex Lipschitz domain. The rescaled positive semigroup limit yields the normalized ground after division by the harmonic Gaussian; log concavity passes to the limit (or to its continuous representative inside). Thus -log phi_x^2 is strongly convex with Hessian lower 2 omega I in the interior. By the Brascamp–Lieb variance inequality (including its convex-domain limit)
    Var_phi^2(f) <= (2 omega)^-1 int ||grad_Y f||^2 phi_x^2.
The ground-state transform of F_x is the form b int ||grad f||^2 phi_x^2 after subtracting its exact lowest energy e(x). This identity follows by integrating the ground eigen-equation, first on interior smooth vectors and then by form closure. The resulting excitation gap is at least
    gamma_exact=2 b omega=sqrt(2 b lambda mu).
Unlike a comparison of absolute eigenvalues of two high-dimensional oscillators, this lower has NO subtraction proportional to their vacuum energy. The cited classical convexity/variance theorem is Brascamp and Lieb, JFA 22 (1976), 366–389, DOI 10.1016/0022-1236(76)90004-5, Theorems 4.1 and 6.1 (see also arXiv:2009.00992, Lemma 4.4 for the harmonic-plus-convex argument). The displayed Dirichlet extension argument and subsequent constants need independent review.

## 3. Exact non-Gaussian vacuum response and a finite-volume error budget
Use any certified 0<gamma<=gamma_exact. The fast Poincare constant is <=b/gamma. Spatial translations preserve F_x and its hard domain. Uniqueness of the positive normalized ground implies E_phi^2 Y is translation invariant, hence zero because each hard direction has zero spatial mean. Applying the variance bound to an orthonormal coordinate basis in H_hard and also the deterministic domain bound gives
    M=E_phi^2 ||Y||^2 <= M_upper=min(3 V h^2, d b/gamma).
The fast operators have a common fixed Dirichlet domain and smoothly varying bounded multiplication potential, so their isolated simple normalized ground and eigenvalue vary differentiably (locally by the resolvent spectral projection; take the positive real phase). Differentiating the eigen-equation yields
    e'_v=<phi,W'_v phi>,
    partial_v phi= - (F_x-e(x))^-1_perp (W'_v-e'_v) phi,
    e''_vv=<phi,W''_vv phi>-2 <(W'_v-e'_v)phi,(F_x-e)^-1_perp (W'_v-e'_v)phi>,
where W=lambda S_x. The reduced inverse norm is <=1/gamma. By section 1 and Poincare,
    Var_phi^2(W'_v) <= C1=(4096 b lambda^2/gamma)(M_upper/V),
    ||partial_v phi||^2 <= C1/gamma^2,
    |e''_vv| <= C2=128 lambda M_upper/V+2 C1/gamma.
These bounds hold for each unit v, uniformly in the chosen slow domain. For nine orthonormal slow directions the Born-Huang derivative sum D<=9 C1/gamma^2. No factor equal to an absolute fast vacuum energy occurs. The exact negative reduced-resolvent term in the Hessian is important; a shifted scalar oscillator diagnostic checks the cancellation of its moving-center energy. By simultaneous global color rotations e(x) is invariant, so grad e(0)=0 (no nonzero rotation-invariant vector in three copies of the adjoint representation). Integrating the Hessian along the straight slow path gives
    |e(x)-e(0)| <= (C2/2)||x||^2 <= delta=(3 V r^2/2) C2.
All are actual properties of the defined non-Gaussian fibers. Constants may still deteriorate with L, couplings and the hard domain; there is no claimed cutoff-uniform bound on delta or D.

## 4. Gap comparison for the auxiliary coupled chart, subtracting only a constant
Take on the same product chart an auxiliary operator with slow kinetic -A Delta_x (A>0), the nonnegative slow homogeneous action lambda S(U(x,0)), and F_x. Use a fixed bounded slow domain and Dirichlet conditions. Suppose the actual slow reference (without F_x) has ground energy <=e0 and gap >=g>0. These are supplied hypotheses, NOT imported automatically from the R^9 quartic model of Stage 64. Subtract the single constant e(0), not the varying e(x). Fiber decomposition f=u phi_x+v and the estimate of Stage 65 give
    q(f)>= (1-eps) q_slow(u) -delta ||u||^2
       + [gamma-delta-A(eps^-1-1)D]||v||^2,
for 0<eps<1, with the nonnegative slow potential dropped on v. On the trial u phi_x the energy is <= q_slow(u)+(delta+AD)||u||^2. Restrict for E1 to the codimension-one subspace where u is orthogonal to the slow vacuum; use min-max and the vacuum upper. The auxiliary coupled gap is bounded below, if positive, by
    min[(1-eps)g-eps e0-2delta-AD, gamma-e0-2delta-AD/eps].
This differs from subtracting the x-dependent fast ground energy by hand: e(x)-e(0) is estimated as an actual additional slow potential. The result remains conditional on the specified auxiliary kinetic and domains and on the slow gap. It gives no actual full-lattice kinetic comparison or interchart tunneling bound.

## 5. Actual Wilson spectral small-ball and narrow-chart obstruction
Now return to the actual physical normalized Wilson transfer P and stationary law mu_vac (Stage 27), beta>=8, extents divisible by four, H=-log(P)/a. Stage 53 section 5 proves for a specified plaquette p and any one of its links, conditioning on every other raw link in the full periodic four-dimensional Gibbs law,
    Pr(||U_p-I||<=delta | all other raw links)<= p_delta=min(1,16(1+6 beta)^2 delta^3)
for 0<=delta<=1 (zero radius by continuity). For larger delta use the trivial upper 1. For every fixed finite list of distinct time slices take the same spatial plaquette at those times, and choose one pivot spatial link on each slice. Each event depends only on links at its own slice and hence is measurable outside every other pivot. Iterated conditioning using the uniform one-link cap bound gives probability of ALL events <=p_delta^n, without independence or a claim that the conditional law of one slice is Wilson. Pass to the stationary physical path by the cyclic trace limit at fixed spatial volume and beta, for each fixed n, as in Stage 61. This works at every integer skeleton spacing B>=1; take time circumference large enough to keep all slices distinct.

Apply Stage 61's repeated-event compression lemma to D={||U_p-I||<=delta}: ||1_D P^B 1_D||<=p_delta. Consequently every normalized vector psi in the actual spectral band [0,E] (also any center sector) has
    ||1_D psi||^2 <= min(1,exp(B a E) p_delta).
This is a low-band anti-concentration result for SMALL raw curvature, complementary to Stage 61's upper tails for large curvature. It is not a bound on a flowed plaquette. If delta=0 the multiplication event is null. The code uses outward e^x<=2^ceil(2x), with a trivial upper if exponent materialization is excessive.

On the entire local chart of section 1, every homogeneous plaquette chord <=2r^2 by Stage 64, and each left link perturbation has chord <=h. Product telescoping gives every perturbed plaquette chord <=2r^2+4h. Vertex gauges preserve the chord and center seams preserve plaquette holonomy. Therefore the union of ALL EIGHT center-translated chart images and their gauge orbits lies inside the SAME specified plaquette cap; no factor eight. The spectral mass of this union is at most the preceding small-ball band bound (the chart images can be taken closed for measurability).
The sufficient Stage 65 action comparison eta<1 entails rL<1/6 and hL^2<3/4, so delta<=4/L^2. The stronger convex chart here is narrower still. Along a conditional H_UV fixed positive physical box L proportional to 1/a, beta=O(log(1/a)), and fixed E,Ba bounded, the chart-union mass bound is O((1+beta)^2 L^-6) tending to zero. This applies also to the actual vacuum. It does NOT rule out a broader gauge-fixed chart, a renormalized smooth field, or a decomposition that integrates a much larger fluctuation region. It shows that the specific uniform small-amplitude sufficient estimates cannot justify localization of the full physical low-energy states in their tiny raw-field charts. No interpretation as an actual absence of a mass gap.

## 6. Implementation and remaining obligations
non-gaussian-fibers.mjs implements the signed hard convexity budget, rational fast gap lower using outward square root, derivative and vacuum-variation budgets, constant-subtracted coupled criterion, actual spectral small-ball and eight-chart cap estimates, exact rational mixed jets and shifted oscillator diagnostic. These check arithmetic and algebra, not the actual interacting quantum spectrum. The quantum chart kinetic, gauge Jacobian, broad fluctuation integration, uniform renormalized effective energy and physical center couplings are not established. The assumed physical scale remains unproved. No novelty, full weak-coupling mass gap or continuum construction claim. Internal references: PROOF-17.md, PROOF-27.md, PROOF-53.md, PROOF-61.md, PROOF-64.md, PROOF-65.md.
