# QM-56 — two-slice conditional collective covariance, uniformly in the physical low band

Baseline 46aa14664d49e4697a951135083681bda566747b, 2026-12-10, continuation of QM-55. Actual stationary finite-cutoff Wilson SU(2) transfer. The support-size term in QM-55 is removed for the entire fixed-coefficient adaptive family, not only for the vacuum. No positive gap or continuum gate is proved.

## 1. Exact conditional integration by parts on the stationary pair

Use the notation of QM-54/55: T0=M C M, M=exp(beta S/2) up to a constant, S=sum_p Re U_p, A=M Omega, F(U)=integral A(V) exp(beta U dot V) dV, nu=Omega^2 dU, L=log Omega^2. The eigenfunction equation implies

    L=beta S+2 log F+constant,
    log A=beta S+log F+constant.

The joint stationary law J(dU,dV)=nu(dU)K(U,dV) has symmetric density proportional to A(U) A(V) exp(beta U dot V). Consequently the conditional U|V law is K(V,dU), including for every fixed V using the smooth positive densities.

Let X be a smooth real Haar-divergence-free tangent vector field, with fixed external parameters, such that

    |X^2 S|<=B,   sum_l |X^2 U_l|<=D,

where B,D are deterministic uniform bounds. Set R=B+2D and v(U)=Var((XU) dot V|U). For the log density of U|V, denoted j_V(U), the exact derivatives are

    X j_V = beta XS + beta (m(U)+V) dot XU,
    X^2 j_V = beta X^2 S + beta^2 v + beta (m(U)+V) dot X^2 U.

The second equation follows by differentiating log F along the actual vector field, including acceleration. Since |m_l|,|V_l|<=1, X^2 j_V>=beta^2 v-beta R. Integrate X(e^{j_V} Xj_V) over product Haar. Compactness, divergence zero, and smooth strictly positive densities imply

    integral [beta^2 v(U)+(X j_V(U))^2] K(V,dU) <= beta R.       (1)

This holds for EVERY fixed V, not just for typical boundary configurations. In particular K v <= R/beta pointwise. It is an upper on a conditional average of the posterior covariance, not a pointwise upper on v itself. No high-temperature, mixing, or spectral-gap assumption is used.

## 2. Transfer smoothing and weighted covariance

Let k be any complex L^2(nu) function and g=Kk. At finite cutoff g is smooth. Define

    I=integral v |g|^2 dnu,
    G=||Xg||_nu^2,
    Q=||Xg+g XL||_nu^2.

Integrate (1) against |k(V)|^2 nu(dV), use reversibility and Tonelli:

    T=integral v K|k|^2 dnu <= R ||k||^2/beta.                (2)

The exact score identity is Xg=beta Cov(k(V),(XU) dot V |U). Conditional Cauchy-Schwarz, with complex variance defined using squared modulus, gives

    G <= beta^2 (T-I) <= beta R ||k||^2-beta^2 I.             (3)

On the other hand X^2 L=beta X^2 S+2 beta^2 v+2 beta m dot X^2 U>=2 beta^2 v-beta R. The weighted Haar integration-by-parts identity of QM-55 yields

    2 beta^2 I+Q <= beta R ||g||^2+G.                         (4)

Combine (3) and (4):

    3 beta^2 I+Q <= beta R (||g||^2+||k||^2).                 (5)

This is a norm bound on the smoothed multiplication form, not a claim that arbitrary multiplication by v preserves the spectral band. It avoids assuming that K|k|^2 is in that band, a generally invalid step.

## 3. Physical spectral-band application

For a normalized physical state psi=Omega g in [0,Lambda] of H_a, choose k=K^{-1}g on the band. The physical transfer relation implies ||g||=1 and ||k||^2<=exp(2a Lambda). For QM-55's holonomy-adaptive divergence-free fields X_c, set C=||c||_2^2, B=48 C, D=9 C, R=66 C. Equation (5) gives

    integral v_X |psi|^2 dU <= (22/beta)(1+exp(2a Lambda)) C.

Equation (3) gives ||Xg||^2<=66 beta exp(2a Lambda) C, also independent of support and volume. For the vacuum, retain the stronger QM-55 bound 33 C/beta. At fixed Lambda on the inherited beta~log(1/a) trajectory the covariance bound divided by C is O(1/beta) uniformly over all spatial sizes and deterministic coefficient supports, including full-volume supports. The derivative upper is O(beta), not O(a); it does not exclude low-energy excitations.

There is also a nonadaptive full tangent-frame variant. For arbitrary deterministic imaginary quaternions b_l, define XU_l=b_l U_l. Haar divergence vanishes; acceleration gives D=sum|b_l|^2, and the same four-factor plaquette differentiation as in QM-55 gives B=16 sum|b_l|^2. Thus R=18 sum|b_l|^2 and the weighted covariance bound is (6/beta)(1+exp(2a Lambda)) sum|b_l|^2. The vacuum bound is 9 sum|b_l|^2/beta. These left generators span the tangent space at every U but are not individually gauge equivariant for fixed color coefficients. Their integrated quadratic-form upper is not a pointwise operator upper for the full covariance, nor does it allow inserting U-dependent coefficients chosen as a function of the physical gradient.

## 4. Limits and next step

The theorem establishes a volume-uniform positive-low-band upper on collective posterior fluctuations for two families of vector fields, including physical quotient directions from QM-55. It is not a lower bound on transfer dissipation or physical horizontal coercivity. All steps use compact Haar invariance, bounded action curvature, reversibility and positive transfer smoothing, and the argument has an Abelian analogue. It does not resolve a massless countermodel. In particular replacing deterministic coefficients by adaptive physical gradients introduces divergence and acceleration terms; summing a per-direction bound across an extensive basis can restore a volume factor. No BP, IR, SSC or continuum gate closure.

Next: analyze noncommuting loop-generated vector fields and the cost of a physical horizontal frame with configuration-dependent coefficients, or exhibit a concrete Abelian model showing why even (1)-(5) cannot imply a gap without further dynamical input.

## 5. Prior art and controls

Haar integration by parts and Wilson loop derivatives are standard; see Chatterjee, Frasca, Ghoshal, Groote, Exact Lattice Identities and Continuum-Limit Dyson-Schwinger Equations for Yang-Mills Theory, arXiv:2608.05415 (abstract inspected, https://arxiv.org/abs/2608.05415). Conditional covariance score identities, conditional Cauchy-Schwarz, reversible stationary pair laws and spectral calculus are standard. Candidate technical increment is the fixed-opposite-slice covariance/Fisher bound (1) in the actual Wilson transfer and its combination (5) eliminating the QM-55 support term without assuming mixing. No exhaustive novelty audit, priority claim, or independent review.

Executed qm56-test.mjs in an isolated JS runtime: 259460 checks PASS, 10 auxiliary reversible circle transfer models (five beta values, two external fields), 160 periodic quadrature nodes, positive eigenvector iteration, detailed balance, fixed-boundary and weighted IBP, Fisher, score and combined inequalities. Maximum scaled numerical residual 1.81e-14, maximum iterate residual 2.48e-15. These controls are NOT simulations of SU(2) Wilson theory or independent verification of the analytical proof. The full repository suite was not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm56-test.mjs. No prior proof rewritten. Reproduce auxiliary controls with node yang-mills/qm56-test.mjs.
