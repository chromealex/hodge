# BP-03 — volume-free weak spatial gradient estimate for the actual physical transfer

Baseline dcbc886695242052639f5d7366c718568605f175, 2026-12-09. Follow BP-03-VARYING-SCORE-AXES-INJECTIVITY.md. The previous conditional score hierarchy is injective but not coercive at fixed cutoff. Instead of trying to invert analytic continuation, differentiate the actual stationary Markov transfer and exploit an integrated cancellation of the unknown ground-state Hessian. This gives a collective weak derivative estimate for the transferred function itself and a precise weighted divergence right-inverse criterion. The required right-inverse bound at physical scales is NOT established. No mass gap.

## 1. Original finite-cutoff setting and geometry

Use the stationary raw temporal-gauge lift of the Wilson pair as in BP-03-ONE-SIDED-LOCAL-CROSS-RATIO.md. The finite spatial lattice has all periods at least four, m positive spatial links, beta>0. Let M=SU(2)^m with product unit-S^3 Riemannian metric and normalized product Haar dx. Its Ricci tensor is 2 times the metric, independently of m. Write
    b(x)=exp[(beta/2) sum_(spatial p) Re U_p(x)],
    h=b psi, C h(x)=integral exp(beta sum_e x_e dot y_e) h(y) dy,
    lambda psi=b C h, pi(dx)=psi(x)^2 dx.
The finite-cutoff positive raw ground state psi is invariant and smooth, since the transfer kernel is smooth, compact and strictly positive. Its minimum is positive at fixed cutoff; no uniform bound is assumed. The actual stationary pair law and conditional transition are
    J(dx,dy)=lambda^(-1) h(x)h(y) exp(beta sum_e x_e dot y_e) dx dy,
    P f(x)=integral exp(beta sum_e x_e dot y_e) h(y) f(y) dy / (C h)(x).
For physical invariant f the latter is precisely the physical Markov transfer. It is positive selfadjoint on physical L2(pi). Put A(f)=E_J Var(f(Y)|X)=||f||_pi^2-||P f||_pi^2. Work initially with real functions and vector fields; all quadratic estimates extend by complexification with Hermitian products. No temporal holonomy is discarded in a periodic integral; this is the stationary single-step lift.

For any tangent vector u=(u_e) at x, the product geodesic rotates each link with constant speed |u_e|. For an elementary plaquette trace, the absolute second derivative along this geodesic is bounded by (sum_(e in p)|u_e|)^2: the second derivative on each quaternion factor has norm |u_e|^2 and the paired first derivatives contribute at most 2|u_e||u_j| by unit-quaternion multiplication. Inversions are isometries of the sphere. Hence the bound is at most 4 sum_(e in p)|u_e|^2. Every positive spatial link belongs to four spatial elementary plaquettes. This proves the pointwise Hessian estimate
    |Hess log b(x)[u,u]| <= 8 beta |u|^2.               (1)
It is an operator form bound, not a componentwise estimate summed with an uncontrolled dimension factor.

## 2. Temporal score covariance and exact ground-state cancellation

At fixed x set S_u(x,Y)=beta sum_e u_e(x) dot Y_e, with u_e a tangent vector in ambient R^4. Differentiating the normalized conditional law gives
    u(Pf)(x)=Cov(f(Y),S_u(x,Y)|X=x).                   (2)
For f in L2(pi) the fixed-cutoff smooth positive kernel justifies differentiation and yields smooth Pf; no smoothness of f is required. Differentiating log C h twice along the geodesic with initial tangent u gives the exact covariance identity
    Var(S_u|X=x)
       = Hess log(C h)(x)[u,u]
            + beta sum_e |u_e|^2 E[x_e dot Y_e|X=x].
The second derivative of x_e along its geodesic is -|u_e|^2 x_e. Since log(pi density)=l=2 log b+2 log C h-2 log lambda by the actual ground-state equation, this becomes
    Var(S_u|X=x)
       = (1/2) Hess l(x)[u,u] - Hess log b(x)[u,u]
          + beta sum_e |u_e|^2 E[x_e dot Y_e|X=x].     (3)
This is exact even for a field u(x) depending on the entire current slice: the Hessians are evaluated at its pointwise tangent vector, without differentiating u in (3). There is no assumption of uniform pointwise upper Hessian for the vacuum, which would generally be a much stronger requirement.

## 3. Weighted divergence identity and volume-free weak gradient bound

For a smooth real vector field u on M, let div_pi u=div u+grad l dot u. On the compact boundaryless product of spheres, weighted integration by parts gives
    ||div_pi u||_pi^2
       = integral [tr((nabla u)^2)+Ric(u,u)-Hess l(u,u)] d pi. (4)
Here tr((nabla u)^2)=sum_ij (nabla_i u^j)(nabla_j u^i), not the generally larger squared Hilbert-Schmidt norm. To verify (4), write ||div_pi u||^2=-integral u dot grad(div_pi u) d pi. Commute the two covariant derivatives in grad(div u), producing the positive Ricci term, then integrate the derivative in the other index by parts. The term from differentiating the density cancels the term u^i(nabla_i u^j)(nabla_j l) from grad(u dot grad l). The remaining terms are the displayed trace and negative Hess l. This is the standard weighted divergence/Bochner identity. On the product sphere Ric(u,u)=2|u|^2.

Substitute (4) into the integral of (3). Using (1), x_e dot Y_e<=1 and tr((nabla u)^2)<=|nabla u|_HS^2 proves
    E_J Var(S_u|X) + (1/2)||div_pi u||_pi^2
       <= (1/2)||nabla u||_pi^2 + (1+9 beta)||u||_pi^2.    (5)
All derivative norms here use the product Riemannian metric and pi, not a product approximation to pi. In particular for every u the nonnegative quantity
    B_beta(u)=(1/2)||nabla u||_pi^2+(1+9 beta)||u||_pi^2
                                     -(1/2)||div_pi u||_pi^2
majorizes the actual averaged score variance. For complex u apply (5) to its real and imaginary parts and sum; the conditional variance is defined with the absolute square. The constants are independent of the number of spatial links. This is an integrated estimate on arbitrary collective field-dependent directions, NOT a pointwise conditional covariance upper or a bound on ordinary gradient by transfer energy in L2.

Integrate (2), and apply conditional and then global Cauchy-Schwarz, with complex conjugation on the test direction if needed:
    |<grad P f,u>_pi|^2
       = |E Cov(f(Y),S_u|X)|^2
       <= A(f) E Var(S_u|X)
       <= A(f) B_beta(u).                              (6)
In particular dropping the nonpositive divergence term gives the volume-free weak gradient estimate with the weighted first-Sobolev norm of u. The test vector field can be arbitrary on the raw product manifold; restricting f to invariant functions is valid because P agrees with the physical transfer there. We do not identify raw and physical spectra.

A useful special exact cancellation can be checked without vector-field curvature formula. If v is a fixed product of imaginary quaternion generators and V its left-multiplication tangent field, then V is Haar divergence free and its trajectories are product geodesics. For a real smooth scalar g and u=g V,
    integral g^2 V^2 l d pi
       = ||Vg||_pi^2 - ||Vg+g V l||_pi^2.
Thus the sharper special case of (5) is
    E g(X)^2 Var(S_V|X) + (1/2)||Vg+g V l||_pi^2
       <= 9 beta |v|^2 ||g||_pi^2 + (1/2)||Vg||_pi^2. (7)
Equivalently the Ricci contribution cancels the trace of the skew connection of V. This is a genuine control for weighted deterministic collective directions, even if the test scalar is concentrated in an atypical region. It is not a uniform pointwise conditional statement.

## 4. Consequence for every low-energy physical state

Let E_tau denote the physical spectral projection of P on [tau,1] with constants removed, 0<tau<=1. For f in ran E_tau use w=P^(-1)f on this band (a bounded inverse there). Then
    A(w)<= (tau^(-2)-1)||f||_pi^2.
By (6) and integration by parts,
    |<f,div_pi u>_pi|^2
       <= (tau^(-2)-1)||f||_pi^2 B_beta(u).              (8)
In particular the dual norm of the actual weak gradient using test norm
    ||u||_(1,beta)^2=(1/2)||nabla u||_pi^2
                                  +(1+9 beta)||u||_pi^2
is bounded in square by (tau^(-2)-1)||f||^2. For physical energy H_a=-log P/a<=E, tau=exp(-aE), so the coefficient is exp(2aE)-1=O(a E) at bounded E. This is a full collective weak spatial derivative estimate and does not rely on the first-order conditional score map's inversion. It applies to every vector in the band, not just individual eigenvectors. It does NOT control the ordinary L2 gradient norm or give a volume-uniform spatial Poincare inequality. The weight pi and test norm vary with the cutoff.

## 5. Exact divergence right-inverse target; no assumption of it

The estimate identifies a sufficient, independent spatial geometric target. Suppose for all centered physical g in a dense subspace there exist smooth real vector fields (or limits in the test norm) with div_pi u=g, such that
    B_beta(u) <= K_a ||g||_pi^2                           (9)
for K_a uniform in spatial volume. Approximate equality in divergence in L2 and the same limiting norm bound suffice. This is a hypothetical quantitative right-inverse estimate for the weighted divergence of the actual vacuum measure, NOT a consequence of (5). For complex g use the two real components.

Then by (6) and integration by parts, for every centered physical f,
    |<Pf,g>_pi|^2 <= K_a A(f)||g||_pi^2.
Taking the supremum over normalized centered g gives ||Pf||^2 <= K_a (||f||^2-||Pf||^2), or
    ||P||_centered <= sqrt(K_a/(1+K_a)).
Thus K_a<=C/a with common C>0 at small a would yield the physical energy lower (1/(2a)) log(1+a/C), tending to 1/(2C). More directly, even a right-inverse construction only on a proposed low-energy band would bound that band's energy via (8). This criterion is a conditional implication, not a closed step toward the continuum.

There is always a right inverse on smooth centered functions at a fixed finite cutoff by solving the weighted Poisson equation on the compact connected manifold, but estimates depend on pi; the fixed-volume argument gives no bound K_a<=C/a. For u=grad phi the cost involves the weighted Hessian norm of phi, and the unknown geometry of the stationary measure cannot be suppressed by treating it as Haar. In particular (5) is an UPPER bound on score variance, not an upper bound on the minimal right-inverse cost. The massless Gaussian controls already show why local derivative estimates cannot simply be turned into uniform spatial variance control. This proof uses only the local Hessian size of the Wilson plaquettes and the conditional exponential kernel; the product-sphere Ricci term appears with a positive sign in the cost, not a positive physical curvature lower capable of producing a mass. An analogous calculation is possible on U(1) with zero Ricci. No genuinely non-Abelian coercivity, no BP-03 completion, no historical continuum gate closure, no Yang-Mills mass gap. The next actual target is to construct a right inverse with physical-scale cost or a separate collective coercivity estimate; further local response refinements alone are not progress on that target.

## 6. Prior art and diagnostics

The differentiation of conditional expectations via conditional covariance is a standard statistical identity; related general formula in Dytso, Cardone and Zieder, Meta Derivative Identity for the Conditional Expectation (2023), https://digitalcommons.njit.edu/fac_pubs/1610/ (abstract inspected). The score/Hessian covariance relationship is classical; see Berkeley Stat 210A, Score Function and Fisher Information, https://stat210a.berkeley.edu/fall-2024/reader/score-fisher.html (section 4 inspected). The divergence identity is standard Riemannian integration by parts and is derived above. Candidate technical contribution is their combination with the actual Wilson ground-state equation, plaquette Hessian bound and integrated cancellation in (5)-(8), and the specified right-inverse test. No originality of the component identities, exhaustive literature audit, or independent correctness review is claimed.

Diagnostics actually run in Python/NumPy/SciPy: 1024 seeded quaternion plaquette geodesic second-derivative checks, maximum ratio to the upper bound 0.798142. Another 126 weighted single-quaternion checks on the exactly integrable control h(x)=exp(alpha x_0), alpha in {-20,-5,-1,0,1,5,20}, beta in {.1,1,4,16,64,256}, three test polynomials g, using 256-point Gauss-Jacobi quadrature and scaled Bessel ratios. Define its self-consistent b by b^2=h/(C h) (not a Wilson spatial weight). Compared direct conditional score variance to the differentiated log C h expression, the special weighted integration identity and weighted score covariance, with maximum relative errors 9.80e-16, 9.69e-14 and 9.07e-13 respectively. Checked the resulting bound with this control's own Hessian bound on log b; minimum slack .106963. These are control algebra and quadrature checks, not a numerical verification of the full vector-field identity on a Wilson ensemble or its spectrum. No executable files changed or full repository suite run. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
