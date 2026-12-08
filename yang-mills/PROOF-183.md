# Stage 183 — exact Gaussian transfer channel, posterior covariance and vacuum-relative criterion

Scope: actual finite periodic spatial SU(2) Wilson theory, spatial periods >=4, beta>0 (beta=0 algebraic limit), ordinary temporal-gauge transfer of Stages01,25 and its gauge-invariant physical restriction of Stage27. Factor the exact stationary pair through an auxiliary Euclidean Gaussian field, obtain exact relative variance and a covariance-weighted gradient inequality with no volume factor, identify its mean posterior covariance and an exact obstruction to a naive global log-concavity argument. No Gaussian approximation to the Wilson probability, weak-coupling mass-gap theorem, or continuum reconstruction. Independent analytic review required.

## 1. Exact positive latent representation

Use normalized Haar reference on M=3V spatial links, X=(S^3)^M. Write the ordinary transfer T(U,V)=w(U)w(V) exp(beta sum_e U_e dot V_e), with w the original spatial half-action weight (any constant kinetic normalization cancels below). Let h be its strictly positive normalized gauge-invariant top eigenfunction, lambda the top eigenvalue, and mu=h² Haar. Put b(U)=w(U)h(U). As in Stage25, the exact stationary raw pair has joint density
    lambda^-1 b(U)b(V) exp(beta sum_e U_e dot V_e)
relative to product Haar. The corresponding raw normalized Markov operator P_raw restricts to the actual physical P on gauge-invariant functions. Although the restored Wilson path has separate time-dependent gauges, the joint law of invariant slice observables equals the temporal-gauge auxiliary pair; temporal defect expectations there are obtained by choosing the temporal links I on that bond (or by the Stage35 restoration). We use only this exact pair law, not the unprojected cyclic auxiliary ensemble in a chessboard estimate.

On R^(4M) use standard independent normal probability gamma (identity covariance). The Gaussian moment identity and unit length of every link give
    exp(beta sum_e U_e dot V_e)
      = exp(-beta M) integral exp(sqrt(beta) xi dot (U+V)) gamma(dxi).
All integrands are nonnegative, so Fubini gives an exact augmentation of the pair. Define
    Z(xi)=integral b(U) exp(sqrt(beta) xi dot U) dHaar(U),
    nu(dxi)= [exp(-beta M)/lambda] Z(xi)^2 gamma(dxi),
    pi_xi(dU)=b(U) exp(sqrt(beta) xi dot U) dHaar(U)/Z(xi).
The Gaussian factor is auxiliary only: b contains the TRUE interacting vacuum and spatial weight. Normalization of nu follows exactly from the eigenvalue and ||h||=1. The joint augmented law is nu(dxi) pi_xi(dU) pi_xi(dV). Thus U,V are independent with the SAME conditional law at fixed xi, each marginal is mu, and conditional on U,V the xi law is Gaussian with identity covariance and mean sqrt(beta)(U+V). No product assertion about pi_xi over links is made.

A spatial vertex gauge g acts on each unit quaternion U_e by left/right multiplication, hence acts on its ambient R^4 as an orthogonal transformation; act by the same orthogonal transformation on xi_e. The functions b and Z are invariant and all conditional channels are equivariant. Define J:L2(mu)->L2(nu) by Jf=E[f(U)|xi], and its adjoint J* by conditional expectation of a latent observable given U. They are contractions preserving constants and the invariant subspaces. On the FULL raw space P_raw=J*J by the exact independent conditional pair; restrict to the physical invariant spaces to obtain P=J*J there. In particular for every physical L2 f,
    E_nu Var_(pi_xi)(f)=||f||²-||Jf||²=<f,(I-P)f>.       (1)
This is a vacuum-relative exact identity with the original one-step physical energy deficit, not a local conditional refresh inequality at fixed neighboring slices. For a normalized physical band H_phys=-log(P)/a<=E, (1) is <=1-exp(-aE)<=aE. The nonzero spectra of J*J and JJ* agree with multiplicities at fixed volume, by the usual bounded-channel Gram identity. The latent transition JJ* is a positive reversible Markov operator but it is not shown to be a spatially local or coarse-scale effective theory.

## 2. A covariance-weighted ALL-function derivative bound

Let m(xi)=E_(pi_xi) U in R^(4M), and C(xi)=Cov_(pi_xi)(U,U), the real ambient covariance matrix. Each pi_xi has a strictly positive smooth density on the entire product of spheres, so C is strictly positive definite: a linear function with nonzero coefficient at any link cannot be constant on that product. C and its inverse are continuous at every finite xi, with no global lower on eigenvalues claimed. Differentiating normalized integrals on this compact product gives
    grad log Z=sqrt(beta) m,     Hess log Z=beta C.
For real bounded f, put g=J f. Directional differentiation gives
    v dot grad g = sqrt(beta) Cov_(pi_xi)(f,v dot U).
This holds for every v, including v chosen after fixing xi. By covariance Cauchy-Schwarz,
    |v dot grad g|² <= beta Var_(pi_xi)(f) v^T C v.
Taking v=C^-1 grad g yields the exact pointwise inequality
    (grad g)^T C^-1 grad g <= beta Var_(pi_xi)(f).
For complex functions use real and imaginary parts, adding their energies. Integration and (1) imply
    int (grad Jf)^* C^-1 (grad Jf) dnu
         <= beta <f,(I-P)f>.                           (2)
No factor M or uniform upper on posterior covariance is needed. The bound also extends to arbitrary physical L2 f by bounded approximation, in the closure of the weighted gradient form. In detail the positive smooth density and continuous positive definite C give local equivalence to ordinary weighted Sobolev norms on compact xi sets. The nonnegative gradient form on the maximal weighted weak Sobolev domain is closed (local weak derivative limits identify the global derivative by compact test functions, and weighted L2 convergence gives lower semicontinuity). Bounded approximants of f converge under J in L2, and their differences obey (2), giving convergence in that form norm. Gauge-invariant approximants are obtained by truncation, or by ordinary Haar gauge averaging. Thus (2) is a statement for arbitrary physical states, not only differentiable functions of raw fields.

A sufficient genuinely collective criterion is a covariance-weighted Poincare inequality for the ACTUAL latent measure nu, at least on invariant functions in the form domain:
    Var_nu(G) <= C_* int (grad G)^* C^-1 (grad G) dnu.    (3)
If this is established for all such functions, or only for the range of J of centered invariant states, (1)-(2) give
    <f,Pf> = ||J f||² <= beta C_* <f,(I-P)f>
for centered physical f. Since P is positive, its full centered norm satisfies
    ||P||_centered <= beta C_* /(1+beta C_*),
    m_a >= log(1+1/(beta C_*))/a >= 1/[a(1+beta C_*)].
For beta C_*=0 the centered norm bound is zero, interpreted as infinite lattice gap if appropriate. This is a sufficient conditional bound in the original physical Hilbert space, with all center sectors covered. At a target E>0 with aE<1, C_* <= [(aE)^-1-1]/beta suffices. No such C_* at the required weak-coupling spatially uniform scale has been established. We do not merely assume a latent mass gap and declare the original one proved: (3) is the explicit unresolved collective estimate. The Gaussian integration introduces no exponential density-comparison loss in this implication.

## 3. Actual averaged covariance is small in deterministic directions

There is nevertheless an unconditional volume-free covariance statement for the actual nu, not an assumed Gaussian approximation. Conditional independence of U,V given xi gives the matrix identity
    E_nu C(xi) = (1/2) E[(U-V)(U-V)^T].                (4)
The expectation on the right is the true stationary raw pair of section1. It is invariant under simultaneous spatial vertex gauges. Distinct positive spatial links on periods >=4 have distinct unordered endpoint pairs; for two different links there is a vertex incident to one but not the other. The central gauge -I at that vertex changes the sign of one link difference and not the other. Thus every off-diagonal 4 by 4 block on the right vanishes. For a diagonal block, arbitrary independent left and right endpoint gauges act by orthogonal transformations transitively on the unit sphere; an invariant symmetric covariance matrix is scalar. Its trace is E |U_e-V_e|²/2=E(1-U_e dot V_e)=d_e, the true temporal face defect expectation in the restored law. Consequently
    E_nu C = direct_sum_e (d_e/4) I_4.                 (5)
For any actual uniform face-mean bound d_* (use the trivial 2, or Stage18 in its applicable fixed-spatial stationary limit), the deterministic-direction quadratic form satisfies E C <= d_* I/4, with no spatial-volume multiplier. The earlier unconditional rectangular Stage18 energy bound can be applied on the restored finite cyclic measure before the fixed-spatial time limit, bounding individual orientations by six times the average. Its O(log(beta)/beta) at fixed spatial lattice, or O(1/beta) along geometries with the specified boundary correction bounded, gives corresponding small mean covariance. No continuum relation of beta to a is inferred.

For instance for a constant deterministic vector v, (2)'s directional precursor gives
    |int v dot grad Jf dnu| <= sqrt(beta d_*/4) |v| sqrt(<f,(I-P)f>).
More generally a square-integrable vector test v(xi) with finite int v^T C v obeys the corresponding bound with that weighted norm, by pointwise Cauchy-Schwarz and integration. For invariant Jf the deterministic averaged derivative actually vanishes by gauge symmetry; the useful statement is the covariance identity (5) and the weighted inequality, not a nonzero constant-direction response. Crucially (5) cannot replace C(xi) by its mean in (2) or (3) for arbitrary xi-dependent directions. There is no inequality int u(xi)^T C(xi) u(xi)<=d_* int |u|²/4 merely from (5). The posterior fields and spectral-state derivatives are correlated; treating them as independent would repeat the rare-exterior error of Stage96.

## 4. Exact obstruction to global Euclidean log-concavity

The actual latent Lebesgue density is proportional to exp[-Phi(xi)], with
    Phi(xi)=|xi|²/2-2 log Z(xi),     Hess Phi=I-2 beta C(xi).
At xi=0, pi_0 is proportional to b(U) Haar. Its mean link vector is zero by the endpoint center gauge, its off-diagonal covariance blocks vanish by the same distinct-endpoint argument as in section3, and its diagonal blocks equal I_4/4 because each U_e has unit norm and the marginal is rotation invariant. Therefore
    grad Phi(0)=0,    Hess Phi(0)=(1-beta/2) I_(4M).     (6)
For beta>2 the origin is a strict local maximum of Phi, a strict local minimum of the latent Lebesgue density, and there is no globally positive Euclidean Hessian lower or global log-concavity of this actual density. This is an exact property of the interacting auxiliary law, independent of the unknown h. The obstruction is not resolved by the fact that its averaged covariance (5) can be small: (6) refers to a particular field with continuous neighboring behavior. It also cannot be dismissed by excluding a single zero-measure point if a proof demands pointwise convexity everywhere.

This is NOT a statement about convexity of a gauge-quotient density with a different reference measure, nor a counterexample to (3). In particular the origin may have very small statistical weight and the correct covariance-weighted metric is not the fixed Euclidean metric. A viable analysis must control the actual gauge-invariant collective measure and its low-frequency propagation, including any rare or flat global modes. Nothing in (6) proves that a useful weighted Poincare inequality is impossible.

## 5. Research status

This stage moves from temporal action optimization to an exact positive latent representation of the original physical transfer. The relative conditional variance is now exactly the physical deficit, and (2) gives an all-state gradient bound using the true posterior covariance metric. The averaged covariance is explicitly controlled by actual temporal defects, but no dimension-free estimate of the requisite collective variance (3) at physical scale is obtained. Absolute high-frequency auxiliary Casimir weights are not used; the conditional vacuum is exactly preserved. The direct global log-concavity route is ruled out by (6) at beta>2. Next investigate an actual gauge-invariant weighted Poincare or a nonlocal variance decomposition of this latent measure, without replacing h, its covariance field, or the weighted domain by a guessed Gaussian approximation. No independent Stage169 collective contraction, Stage176 retained weak-coupling gap, nonperturbative physical scale, continuum reconstruction, all-group extension, novelty claim or formal proof verification. All six Stage153 gates remain open globally. Independent analytic review required.

## 6. Implementation

continuum-gaussian-transfer-channel.mjs computes rational conditional mass and covariance budgets, exact origin Hessian, and tests the conditional-pair Gram and covariance identities in a finite rational latent model. It also verifies the distinct endpoint-pair geometry needed for the gauge-sign argument. The supplied C_* and d_* are input budgets, not outputs of Wilson integration. Tests do not evaluate the true latent density or its Poincare constant, or independently verify the analytic proof.
