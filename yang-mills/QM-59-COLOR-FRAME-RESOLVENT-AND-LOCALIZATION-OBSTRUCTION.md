# QM-59 — uniform conditional color-frame Poincare, bounded resolvent and localization obstruction

Baseline fa23a7d12e97aea9e00ee16fb47db4f45be3a7ed, 2026-12-10, continuation of QM-58. Actual Wilson stationary three-slice law, even spatial torus n>=8. This proves a volume- and tilt-uniform conditional color-block Poincare inequality and a collective inverse-frame-weighted energy bound for a specific lifted resolvent approximation. It does NOT prove the same bound for the original midpoint function or a uniform physical spectral gap. The distinction is essential.

## 1. Uniform tilted S^3 Poincare by radial unimodality

Let mu_h(dq)=Z^-1 exp(h dot q) Haar(dq), h in R^4 arbitrary. Rotate h to the first coordinate, H=|h|, and write q=(cos theta,sin theta omega), theta in [0,pi], omega in S^2. The probability factorizes into normalized uniform S^2 and the radial density p(theta)=Z_r^-1 sin^2(theta) exp(H cos theta). Its logarithmic derivative is 2 cot theta-H sin theta. For theta>=pi/2 it is nonpositive. On (0,pi/2) its sign is that of 2 cos theta-H sin^2 theta, strictly decreasing until the unique zero (at pi/2 if H=0). Thus p increases up to a single mode m and decreases thereafter.

For any smooth scalar radial function F and theta>=m,

    |F(theta)-F(m)|^2 <= (theta-m) integral_m^theta |F'(s)|^2 ds.

Multiply by p(theta), use p(theta)<=p(s) for s between m and theta, and exchange the integrals. The factor integral_s^pi (theta-m)dtheta is at most pi^2/2. On theta<=m use the analogous inequality and monotonicity on the increasing half. Add the two inequalities over disjoint halves:

    Var_p(F)<= integral |F-F(m)|^2 p <= (pi^2/2) integral |F'|^2 p.

For smooth f on S^3, condition on theta and use Var decomposition into the angular variance and radial variance of the angular mean F(theta). The unit S^2 Poincare constant is 1/2 (first positive Laplacian eigenvalue 2). Jensen bounds |F'|^2 by the angular mean of |partial_theta f|^2. The round S^3 gradient squared is |partial_theta f|^2+sin(theta)^(-2)|grad_omega f|^2, so the two components give

    Var_mu_h(f) <= C integral |grad f|^2 dmu_h, C=pi^2/2.

Complex functions follow by real/imaginary decomposition; smooth functions extend by density to the closed gradient form. Endpoints of the polar chart have zero measure. No bound depending on H is required. This is a deliberately nonoptimal elementary constant, not an assertion about the sharp tilt-dependent gap.

## 2. Exact color factorization and frozen nonabelian frame

Let pi be the stationary three-slice law (W,U,V) of QM-44/45. Use one midpoint link color c=(i, sum_(j!=i) x_j mod 2), with even n. Conditional on the exterior E_c consisting of W,V and all other midpoint links, the target links form a product of the tilted Haar laws of section 1. Each spatial plaquette contains at most one target link, and temporal neighbors are frozen, so this is exact.

Use QM-58's six unregularized frame directions d_(l,r) (two transported plaquette pairs and their normalized cross products) for l in c. Every witness and connector is in directions perpendicular to i. Thus all frame directions and rho_l are E_c-measurable: they are fixed throughout the whole color fibre, not just while updating one link. By QM-58, 0<rho_l<=1/2 almost surely for each link, hence simultaneously on the finite color. The six-vector Gram matrix is >=rho_l I. At the null exteriors where a rho_l vanishes, define the normalized form arbitrarily, e.g. by ordinary gradient form, without changing any integrated result.

For each fixed good exterior define the conditional quadratic form

    E_c(f)=sum_(l in c) integral rho_l^(-2) sum_(r=1)^6 |D_(l,r)f|^2 d pi(U_c|E_c),

where D_(l,r) is the left quaternion derivative with fixed generator d_(l,r). The direction coefficients are finite and fixed on the compact fibre, with a strictly positive ellipticity bound for each fixed exterior. Even though they may be unbounded as functions of the exterior, the closed fibre forms define a measurable direct-integral closed form and a nonnegative self-adjoint operator L_c on L^2(pi). Equivalently first construct each one-link weighted diffusion by its Friedrichs form and take the tensor sum on each product fibre; the coefficients and positive densities are measurable in the parameters, and the resolvent is measurable by finite-dimensional smooth-basis variational approximation. No differentiation of rho_l or of the frozen exteriors is taken. Gauge covariance of the frame and conditional law ensures the form and operator preserve simultaneous gauge-invariant functions.

By the Gram bound,

    E_c(f) >= sum_l integral rho_l^(-1)|grad_l f|^2 >= 2 sum_l integral |grad_l f|^2.

Tensorize section 1 using conditional martingale differences for the product fibre (or variance decomposition and Jensen). This gives, on the full lifted space after integrating over the exterior,

    L_c >= gamma (I-P_c), gamma=2/C=4/pi^2,

where P_c is conditional expectation onto E_c. The kernel consists exactly of exterior-measurable functions. All constants are independent of beta, n and color size. This is a conditional fibre gap with inverse normalization, NOT a lower bound for the unnormalized frame or the physical Hamiltonian.

## 3. Bounded collective resolvent and inverse-gradient estimate

Let Jg=g(U) embed L^2(nu) into L^2(pi); nu=Omega^2 dU. Let g be invariant and psi=Omega g. Define the bounded defect R_c=L_c(I+L_c)^(-1). Spectral calculus gives

    gamma/(1+gamma)(I-P_c) <= R_c <= I-P_c.

Also I-P_c <= I-F_+ where F_+ conditions on V alone, because E_c includes V. The physical transfer identity of QM-44 gives

    <Jg,R_c Jg> <= ||(I-P_c)Jg||^2
                 <= <psi,(I-exp(-2a H_a))psi> =: D(psi).

The compressed operator J*R_c J is bounded and positive, and is quantitatively comparable to the conditional color variance, with constant gamma/(1+gamma). This uses the inverse-normalized six-direction form; it is not a new lower bound on the conditional color variance itself.

Let z_c=(I+L_c)^(-1)Jg. By completing the square or scalar spectral calculus,

    ||Jg-z_c||^2 + ||L_c^(1/2) z_c||^2 = <Jg,R_c Jg> <= D(psi).

The first section's Gram estimate and the direct-integral form now give the genuinely collective inverse-weighted derivative estimate

    sum_(l in c) integral rho_l^(-1)|grad_l z_c|^2 dpi <= D(psi).

For normalized physical band states with energy <=Lambda, D(psi)<=1-exp(-2a Lambda)<=2a Lambda. Thus both the squared approximation error and the entire weighted color-gradient sum are O(a Lambda) uniformly in color size and beta; summing the six separately smoothed functions gives <=6 D(psi). The z_c are gauge invariant when g is and retain the conditional nonconstant spectral components with finite spectral value through the strictly positive multiplier 1/(1+x).

Crucial limitation: z_c depends on W,V and other midpoint links, and a different z_c is used for each color. It need not be J of any physical state. This does not control sum rho_l^(-1)|grad_l g|^2 for the original g; the projection P_c Jg already provides a nearby exterior-measurable approximation with zero target derivatives. The resolvent theorem adds a quantitative energy/approximation trade-off with nonzero conditional components, but does not close the collective physical estimate sought in QM-58. One may not transfer this derivative inequality back through J* without controlling conditional-law derivatives. Nor may one interpret the fibre gap as a compressed midpoint gap, as explained in QM-45/46.

## 4. Explicit obstruction to using fixed-link tails as a collective relative estimate

Consider an abstract finite auxiliary product fibre of M independent fair signs X_1,...,X_M, and a frozen independent uniform label Y in {1,...,M}, M>=4. Set rho_Y=M^(-1/2), rho_l=1/2 for l!=Y. For each fixed l,

    Pr(rho_l<=t)<=min(1,4t^2).

Indeed below M^(-1/2) the event is empty; below 1/2 its probability is 1/M; at 1/2 and above the right side is one. Let f(Y,X)=X_Y. Given Y, it has conditional variance one, and its coordinate derivative in the discrete sense A_l f=(I-E_l)f equals zero unless l=Y, when A_l f=f. Consequently

    sum_l E|A_l f|^2 =1,
    sum_l E rho_l |A_l f|^2=M^(-1/2),
    sum_l E rho_l^(-1)|A_l f|^2=M^(1/2).

All fixed-link quadratic tails and even uniformly bounded individual inverse means (E rho_l^(-1)=2(1-1/M)+1/sqrt(M)) coexist with collective energy localization in the weak direction. No inference of a volume-uniform relative unnormalized frame comparison from such tail information plus conditional product structure alone is valid. This is not a Wilson low-band counterexample: f is arbitrary, not constrained by K smoothing or physical spectral calculus. To go further one must exploit exactly such additional information or a new spatial mixing/coarse-graining mechanism. Increasing the number of local witnesses without proving an energy anti-localization principle does not solve this issue.

## 5. Prior art, tests and next acceptance target

The radial argument is an elementary unimodal-density estimate; the von Mises-Fisher density and its polar symmetry are classical (Approximation of Densities on Riemannian Manifolds, Entropy 21 (2019), 43, DOI 10.3390/e21010043, indexed density/unimodality inspected). Product Poincare tensorization and conditional martingale variance are classical. The conditional color geometry and bounded transfer comparison are inherited from QM-45, and the six-direction frame from QM-58. Candidate incremental applications are the inverse-normalized conditional frame resolvent with simultaneous weighted gradient control on its lifted approximant, and the explicit quadratic-tail localization obstruction. No exhaustive novelty audit, priority claim, or independent review.

qm59-test.mjs: 91812 checks PASS in isolated JS runtime. Radial quadrature at 11 tilts H=0 through 300, 264 deterministic trigonometric test functions; unimodality and radial anchor bounds; 288 auxiliary tensor spectral models with up to 12 factors; localization-tail arithmetic. Largest observed radial Var/E ratio 0.142309 (rounded upward). The models are not interacting SU(2) Wilson simulations and do not verify the physical continuum. Full repository suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm59-test.mjs. Reproduce controls with node yang-mills/qm59-test.mjs. No prior proof rewritten.

Next: do not claim a new continuum step from conditional ellipticity. Target a genuinely physical block variance factorization on nu or an anti-localization bound for original low-band derivatives, e.g. a collective spectral/conditional martingale comparison with transfer smoothing, or pivot to the one-sided physical gap criterion of QM-46. No BP, IR, SSC or continuum gate is closed.
