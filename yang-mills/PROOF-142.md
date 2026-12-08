# Stage 142 — physical layer mixed-derivative comparison beyond unrestricted convolution

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, all spatial extents >=5, single odd direction i, L>=16, real 0<=t<=10^-6. Use the actual conditional layer Hamiltonians of Stage136 and square forms of Stages140–141. Prove an all-state recovery estimate with unit coefficient independent of the window length, at a lower common center, with explicit extensive additive error. Also derive a form commutator bound for slowly varying layer weights. This does not give a centered interacting complement gap or a continuum theorem. Independent analytic review required.

## 1. Mixed Hessian locality of the actual vacuum

Write mu=e^(2F) Haar/Z for the actual Stage45 vacuum, H=A+D for its dimensionless vacuum-relative Hamiltonian, and H_l=A_l-2 grad_l F dot grad_l for the disjoint raw layers B_l of Stage136. Work on the larger raw space odd under EVERY i-plane flip when needed; the physical single-odd sector is contained in it by Stage59. Denote q_l(f)=||grad_l f||_mu^2, q=sum_l q_l, and all norms below in the true mu. The raw conditional odd lower of Stage136 holds for arbitrary exterior and without vertex-gauge restriction. Therefore, also for each component of a vector-valued function that is odd under that plane,
    q_l(f)>=b||f||^2, b=3-1700t^2>0.
Put K_l=H_l-b and e_l(f)=q_l(f)-b||f||^2>=0, E=sum e_l=q-bL||f||^2. The operators H_l are the global direct integrals of the actual conditional selfadjoint diffusions; they commute with all plane flips, so K_l>=0 in the indicated raw odd space. All differential calculations below may first be made on smooth functions.

Let d=d(l,m) be cyclic longitudinal distance for l!=m, and let M_lm bound the operator norm of the mixed Hessian block Hess_(l,m) F pointwise in raw group tangent coordinates. Stage45's absolute per-link row norm of order n is <=a x^(n-1), a=64t/3, x=128t/3. Each term has a declared connected union of at most n faces and conflict-graph diameter <=n (Stage128). Each conflict step changes longitudinal raw-link base coordinate by at most two, hence no such term can meet both layers if n<ceil(d/2). The bound on mixed directional derivatives by n_e n_f times the nuclear coefficient norm, followed by the symmetric row/column matrix norm estimate of Stage45, gives
    M_lm = a x^(ceil(d/2)-1)/(1-x)
as a valid symmetric block norm majorant. In particular no factor equal to the layer area occurs. On the stated interval a/(1-x)<=24t, x<=1/16, so we may instead use
    M_lm=24t (1/16)^(ceil(d/2)-1).
At t=0 take all M zero. There are at most two layers at each positive distance. Grouping distances d=2j-1 and 2j, j>=1, yields the uniform row bounds
    sum_(m!=l) M_lm <=104t,
    sum_(m!=l) sqrt(M_lm) <=32 sqrt(t),
    sum_(m!=l) d(l,m) M_lm <=224t.                    (1)
For example the geometric sums giving these bounds are 96t/(1-1/16), 4 sqrt(24t)/(1-1/4), and 192t/(1-1/16)^2, respectively. All inequalities are conservative and use no comparison of whole-volume densities.

## 2. Exact mixed identity and regularized square roots

For distinct layers l,m, their raw invariant derivative frames commute. Integration by parts with respect to the actual vacuum measure gives
    Re <H_l f,H_m f> = ||grad_l grad_m f||^2
       -2 Re int Hess_(l,m) F(grad_l conjugate(f),grad_m f) dmu.
Indeed differentiate H_l in an exterior layer-m invariant direction: its kinetic part commutes with this derivative, and differentiation of its drift gives precisely minus twice the mixed Hessian contracted with grad_l. Then use H_l's layer Dirichlet form on each component of grad_m f. This mixed identity has no single-layer curvature term. In particular
    Re <K_l f,K_m f>
      = ||grad_l grad_m f||^2-b(q_l+q_m)+b^2||f||^2
         -2 Re int Hess_(l,m) F(grad_l conjugate(f),grad_m f) dmu. (2)

The mixed derivative structure also bounds the commutator with a regularized conditional square root. For any delta>0, put T_l=K_l+delta. This is at least delta on the globally i-plane-odd space, including on raw functions obtained by applying invariant derivatives in other layers. Such derivatives commute with central sign flips. For s>=0 let R_s=(T_l+s)^-1. The derivative commutator identity on layer-m exterior variables is
    [grad_m,T_l]g=-2 Hess_(m,l) F grad_l g,
with norm <=2 M_lm ||grad_l g||. As H_l commutes with R_s in its spectral calculus,
    ||grad_l R_s f||^2=<R_s f,H_l R_s f>
       <=(delta+s)^-2 q_l(f).
Also R_s acting componentwise has norm <=1/(delta+s). The integral formula for the positive square root now gives
    C f=[grad_m,sqrt(T_l)] f
        =(1/pi) int_0^infty s^(1/2) R_s [grad_m,T_l] R_s f ds,
    ||C f|| <= M_lm/sqrt(delta) sqrt(q_l(f)).            (3)
The last step uses int_0^infty s^(1/2)/(delta+s)^2 ds=pi/(2 sqrt(delta)). This estimate uses the gradient of f rather than a bound on the number of integrated links.

Here is a domain justification at fixed lattice. The conditional fiber coefficients and normalized densities are smooth in all raw variables since the actual F solves a smooth elliptic vacuum equation. In a fixed Haar fiber representation, conditional elliptic resolvents with a strictly positive spectral denominator are differentiable in each exterior coordinate on smooth input by the resolvent identity (the domains in the integrated coordinates are fixed Sobolev domains). Equivalently differentiate the original weighted differential expression, where the kinetic part is independent of the exterior and the derivative of the drift is exactly the displayed bounded-from-form-domain operator. The original-coordinate derivative identity for R_s is -R_s [grad_m,T_l] R_s on smooth input. Exterior integration uses the SAME mu and componentwise spectral theorem, not an independently normalized measure. The truncated square-root integral sqrt(T)=pi^-1 int s^-1/2 T(T+s)^-1 ds converges on smooth vectors in L2, and its exterior derivative commutator converges by the absolutely integrable norm estimate (3). The term sqrt(T_l) grad_m f exists for smooth f; hence closedness of the exterior weak derivative gives (3) and puts sqrt(T_l) f in its exterior form domain. This argument uses a positive regularization delta, not the conditional low-high separation of a tapered window.

## 3. Pairwise lower for centered layer products

For any 0<eta<1 the elementary norm inequality gives
    ||sqrt(T_l) grad_m f||^2
       >= (1-eta) ||grad_m sqrt(T_l) f||^2 - eta^-1 ||C f||^2.
The vector sqrt(T_l) f is still odd under the m-plane flip, since the layer operator commutes with that flip. It need not be gauge invariant for this step: Stage136's conditional lower was proved on the entire raw odd space. Thus
    ||sqrt(T_l) grad_m f||^2
       >= (1-eta)b||sqrt(T_l) f||^2
             - eta^-1 M_lm^2/delta q_l(f).
On the other hand, by the layer form identity applied to each component of grad_m f, the squared norm on the left equals
    ||grad_l grad_m f||^2-(b-delta) q_m(f).
Substitute in (2), and use ||sqrt(T_l)f||^2=e_l+delta||f||^2:
    Re <K_l f,K_m f>
       >= -eta b(e_l+delta||f||^2)-delta e_m
           - eta^-1 M_lm^2/delta q_l -2 M_lm sqrt(q_l q_m).
Take delta=eta=sqrt(M_lm), which is strictly below one on the positive-t interval. If M=0 take the limit delta=eta down to zero in the same inequality. Since the real mixed product is symmetric in l,m, average the result with indices exchanged. With b<=3, q_l=e_l+b||f||^2, and 2sqrt(q_l q_m)<=q_l+q_m, obtain
    Re <K_l f,K_m f>
       >= -(2 sqrt(M_lm)+(3/2)M_lm)(e_l+e_m)
             -12 M_lm ||f||^2.                         (4)
This inequality is the new use of the actual physical residual structure. It is not a bound for unrestricted Hilbert-valued sequences. The sign of an individual mixed product need not be positive. The estimates use the raw layer spectral lower and the mixed vacuum Hessian; they do not assume that the interacting layers commute or have a common low eigenvector.

## 4. Window-independent recovery with an additive cost

Use ANY nonnegative cyclic normalized window weights w_j, s2=sum w_j^2. Define D_(w,b)(f)=s2^-1 sum_a ||sum_l w_(l-a) K_l f||^2. This is Stage140's square form, with the common center now chosen to be b=3-1700t^2 rather than its trial center. Let c_lm=s2^-1 sum_a w_(l-a) w_(m-a). These convolution coefficients satisfy c_ll=1 and 0<=c_lm<=1 by positivity and Cauchy-Schwarz, with no inverse convolution. Expanding the square and bounding the off-diagonal terms by (4) gives
    D_(w,b)(f) >= sum_l ||K_l f||^2
                 -[128 sqrt(t)+312t] E(f)
                 -1248 L t ||f||^2.
Indeed the ordered off-diagonal sum of (2sqrt M+3M/2)(e_l+e_m) is at most (4*32 sqrt t+3*104t)E using (1); the constant part is bounded by 12*104 Lt. On t<=10^-6 this proves
    D_(w,b)(f) >= sum_l ||(H_l-b)f||^2
                 -132 sqrt(t) E(f)-1300 Lt||f||^2.       (5)
The recovery coefficient of the local squares is ONE, independent of w and its support size. This does not contradict Stage141's unrestricted sequence Fourier obstruction because the additive costs and the physical differential structure are essential. In the actual high conditional sector H_l>=6(1-rho/2), rho<=24t, so H_l-b>2. The spectral theorem and Stage136 yield also
    D_(w,b)(f) >=4 sum_l ||Q_l(t) f||^2
                   -132 sqrt(t) E(f)-1300 Lt||f||^2.
At t=0 all errors vanish and the sharper free lower 18(I-P0) from Stage140 follows directly from sum_l (A_l-3)^2>=3(A-3L). These comparisons hold initially on smooth physical vectors. At each finite lattice, on the square form domain the distributional sum of the window operators is H, a full elliptic second-order operator; Hf belongs to L2. Elliptic regularity then puts f in its second Sobolev domain, which is also a domain of all individual layer differential expressions. Approximation by smooth physical vectors in this Sobolev norm (Haar gauge and plane-character averaging preserves smoothness and the domain) extends the inequalities to the closed form domain. Smooth density multiplication is bounded with bounded derivatives at fixed volume; no volume-independent Sobolev constants are needed.

For comparison with Stage140's actual trial center zeta, |zeta-3|<=160t^2, set h=zeta-b, so 0<=h<=1860t^2. Since sum_a H_a=H and each normalized window has center shift h, the identity is
    D_(w,zeta)(f)=D_(w,b)(f)-2h E(f)/s2+L h^2||f||^2/s2.
In particular its lower has the additional excess loss 3720t^2 E/s2. The exact trial estimates of Stage140 apply to that center, not automatically to b. Conversely applying the squared triangle inequality to the shift gives a trial upper at b,
    D_(w,b)(f)/(L||f||^2)
      <=32e12[t^4+t^2 d2/s2]+2(1860t^2)^2/s2
for an individual Stage127 dressed straight trial; d2 is the sum of adjacent weight differences squared. This makes the centering tradeoff explicit. The additive cost 1300 Lt is extensive and much larger at small t than the t^2 winding energy shift. Thus (5) does NOT prove a centered interacting complement lower or improve the Stage136 sector-density lower.

## 5. Slowly varying layer operators: exact form commutator

There is a second consequence of the same mixed derivative identity. Let u_l be a complex cyclic sequence, H_u=sum_l u_l H_l, and Lip(u)=max_l |u_(l+1)-u_l|. For smooth physical f,g, polarization of section2's mixed identity gives
    <H f,H_u g>-<H_(conjugate u) f,H g>
       = -2 sum_(l!=m) (u_m-u_l)
             int Hess_(l,m) F(grad_l conjugate(f),grad_m g) dmu.
In fact the mixed second-derivative terms cancel exactly when exchanging l,m; the l=m terms have coefficient zero. We use the convention conjugate-linear first argument. With |u_m-u_l|<=d(l,m)Lip(u), the symmetric row/column estimate (1) gives
    |<H f,H_u g>-<H_(conjugate u) f,H g>|
         <=448t Lip(u) sqrt(q(f) q(g)).                 (6)
For normalized actual eigenvectors with dimensionless excitation energies z,z', both smooth by ellipticity, this implies
    |z-z'| |<f,H_u g>| <=448t Lip(u) sqrt(z z').
For the longitudinal Fourier wave u_l=exp(2 pi i k l/L), Lip(u)=2|sin(pi k/L)|. The zero mode commutes exactly with H. More generally let I,J be ordered finite nonnegative spectral intervals of H separated by g0>0, with upper endpoints E_I,E_J. At finite lattice their actual spectral ranges are finite-dimensional and smooth. The bounded matrix commutator H_I B-B H_J for B=P_I H_u P_J is bounded by 448t Lip(u) sqrt(E_I E_J), by (6) on arbitrary vectors in these ranges. If I lies below J, shift both finite matrices by the upper endpoint of I and integrate the identity for exp(s H_I) B exp(-s H_J) from zero to infinity; its norm decays at least exp(-s g0). The analogous reverse ordering follows by adjunction. Thus
    ||P_I H_u P_J|| <=448t Lip(u) sqrt(E_I E_J)/g0.
This bound uses an ALREADY specified separation of spectral intervals; it cannot be used circularly to assert that the physical mass gap exists. In particular near-degenerate eigenvalues and diagonal matrix elements are not controlled by division through (6).

## 6. Limits and implementation

The actual all-state estimate (5) uses the physics-specific derivative structure to avoid the window-size recovery factor, but only with an extensive additive error and a lower center. The form commutator (6) quantifies the suppression of transitions between already separated energies for slowly varying longitudinal weights. Neither result controls the true interacting winding background with a residual o(1) at fixed t as L grows. A sharper centered mixed estimate or a different decomposition of the true low energy is required. No weak-spatial-coupling mass gap, continuum existence, running scale, or isotropic Wilson continuum equivalence has been proved. Independent analytic review required; no novelty or formal verification claim.

winding-mixed-layer-recovery.mjs computes exact rational row, pair, excess and commutator budgets with outward rational sqrt(t), verifies cyclic overlap coefficients, and keeps the additive error explicit. Tests are arithmetic and combinatorial diagnostics, not numerical Wilson eigenvalues or independent proof verification.
