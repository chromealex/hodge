# Stage 189 — exact local Gaussian attenuation and volume-free relative observation loss

Scope: actual finite periodic spatial SU(2) Wilson theory, beta>0 (beta=0 algebraic limit), exact stationary interacting Gaussian augmentation of Stage183. Rather than moving the whole latent field into a tiny ball as in Stage188, attenuate chosen Gaussian observations while preserving the original vacuum and stationary endpoint pair. Prove a relative all-function physical deficit comparison with a cost depending only on the total attenuated kinetic coupling. This does not prove a collective lower on the remaining channel or a continuum mass gap. Independent analytic review required.

## 1. Exact Gaussian attenuation with the original endpoint law unchanged

Keep Stage183 notation: M spatial links, X=(S^3)^M, b=w h from the actual interacting ground state, mu=h² Haar. The true stationary raw pair (U,V) has density proportional to b(U)b(V) exp(beta sum_e U_e dot V_e). On its exact augmentation xi_e=sqrt(beta)(U_e+V_e)+G_e, the G_e are independent standard four-dimensional Gaussians independent of the entire original endpoint pair. Conditional on xi, U,V are independent with the same posterior. The physical transfer satisfies P=J*J for Jf=E[f(U)|xi]; J acts on invariant physical functions and q(f)=<f,(I-P)f>.

Choose deterministic attenuation parameters 0<=tau_e<=1. Draw fresh independent standard Gaussian W, independent of all the original variables, and set
    Y_e=sqrt(1-tau_e) xi_e + sqrt(tau_e) W_e.
This changes only what is observed, not the original pair law or the vacuum. In particular U -> xi -> Y is a Markov channel. Conditional on the original endpoints Y_e is an independent unit-covariance Gaussian with mean sqrt(beta(1-tau_e))(U_e+V_e). For tau_e=1 the observation contains no endpoint information and can be dropped entirely; tau_e=0 retains xi_e.

For a fixed Y=y the EXACT conditional endpoint pair has density relative to product Haar proportional to
    b_y(U)b_y(V) exp(sum_e kappa_e U_e dot V_e),
    b_y(U)=b(U) exp(sum_e sqrt(beta(1-tau_e)) y_e dot U_e),
    kappa_e=beta tau_e.
To see this, multiply the original pair density by the Gaussian likelihood for y and expand its squared displacement. The terms -beta(1-tau_e)|U_e+V_e|²/2 subtract precisely beta(1-tau_e) U_e dot V_e, up to constants independent of both endpoints. All other terms belong to b_y. This is not a product posterior unless all residual kappa_e vanish. The prior b_y can contain arbitrarily strong nonlocal vacuum correlations. Gauge transformations act orthogonally on U,V,xi,W,Y blockwise, so the exact conditional channels are gauge equivariant. No gauge fixing or change of physical marginal is introduced.

Define the total residual kinetic budget K=sum_e kappa_e. A full erasure of m prescribed links gives K=beta m, while a weak attenuation spread over arbitrarily many links can have a fixed K. There is no assumption of independence or weak coupling in b_y.

## 2. A sharp arbitrary-prior conditional pair correlation bound

We give the needed elementary result for any positive continuous prior weight b_y on the compact product X and residual kernel
    k(U,V)=exp(sum_e kappa_e U_e dot V_e).
It is symmetric and positive semidefinite as an integral kernel, for instance by the Gaussian factorization for the residual nonnegative kappas. The normalized joint probability proportional to b_y(U)b_y(V)k(U,V) has identical marginals pi_y^end, and its conditional endpoint transition Q_y is reversible, positive and Markov on L2(pi_y^end). This is a CONDITIONAL transition, not the original physical operator P, and the conditional marginal is generally not mu.

For two input endpoints U,U', the normalized output rows have density ratio whose log oscillation in V is at most 4K. In fact the unnormalized log ratio is sum_e kappa_e (U_e-U'_e) dot V_e, with each term's oscillation <=4kappa_e; normalization changes only a constant.

For clarity recall the sharp TV consequence. For two probability densities with positive likelihood ratio R in [l,u], E R=1, total variation in the convention sup over events is E(R-1)_+. Convexity of (R-1)_+ and the chord bound on [l,u] give TV <=(1-l)(u-1)/(u-l), with zero if l=u=1. If u/l<=D, optimize over l<=1<=u (or increase u to Dl, then maximize over 1/D<=l<=1) to obtain
    TV <=(sqrt(D)-1)/(sqrt(D)+1).
The maximization follows by writing the upper as (D+1-Dl-1/l)/(D-1) and applying Dl+1/l>=2 sqrt(D). For D=exp(4K) this bounds every pair of rows by
    theta=(exp(2K)-1)/(exp(2K)+1)=tanh K.
Thus osc(Q_y F)<=theta osc(F) for bounded real F. At fixed y the kernel is continuous and strictly positive on the compact raw endpoint space and the conditional operator is selfadjoint positive. Iterating the oscillation contraction for bounded centered F gives ||Q_y^n F||_2<=theta^n osc(F). The spectral theorem and density of bounded centered functions give centered operator norm <=theta. The argument for complex F follows by real and imaginary parts. For K=0 the pair is a product and the centered norm is zero. Consequently for every f in the conditional L2 space,
    Cov_y(f(U),f(V)) <= theta Var_y(f(U)),
where for complex f use the real covariance with conjugation; reversibility makes the form real. This statement does not require the prior b_y to factor or have any uniform density ratio. The constant is uniform in y and all the remaining lattice.

At fixed finite cutoff f in L2(mu) belongs to conditional L2 for almost every y by disintegration, so the above result can be applied without regularity of f.

## 3. Exact relative observation and transfer comparison

Write J_tau f=E[f(U)|Y], and P_tau=J_tau*J_tau on the original physical Hilbert space L2(mu). This is an auxiliary positive reversible Markov operator with the ORIGINAL constant vacuum. It is not the physical transfer obtained by deleting Wilson plaquettes. By the channel relation,
    J_tau f=E[Jf(xi)|Y].
Orthogonal projection in the joint augmentation therefore gives
    0<=P_tau<=P,
    q_tau(f):=<f,(I-P_tau)f>=E Var(f(U)|Y),
    q_tau(f)-q(f)=E |Jf(xi)-J_tau f(Y)|².             (1)
The original physical deficit is also exactly
    q(f)=E |f(U)-f(V)|²/2.
At fixed Y, U,V have identical conditional marginal. Their conditional squared increment divided by two equals Var_y(f)-Cov_y(f(U),f(V)), because the common conditional mean cancels. By section2 it is >=(1-theta) Var_y(f). Integration proves, for EVERY physical L2 f,
    q(f)<=q_tau(f)<=C_K q(f),
    C_K=1/(1-tanh K)=(1+exp(2K))/2.                  (2)
In particular the exact squared observation loss satisfies
    E |Jf-J_tau f|² <= [(exp(2K)-1)/2] q(f).         (3)
These are relative form comparisons with no unknown gap, no low-energy restriction and no extensive volume factor when K is fixed. The same proof holds on the full raw space. It covers center-even states and arbitrary physical superpositions, since the maps commute with the seam symmetries and all gauge transformations for deterministic scalar block attenuations. No claim is made for masks selected from the observed field; such a selection changes the conditional likelihood argument.

For one fixed fully erased link, C_K=(1+exp(2 beta))/2. For partial attenuation choose any nonnegative fixed weights c_e with sum c_e<=1 and tau_e=min(1,c_e K0/beta), for a fixed K0>=0. Then K<=K0 even if the weights extend across the entire spatial lattice, and (2)-(3) have constants independent of beta and volume. Randomizing among predetermined attenuation patterns independently of the original fields, retaining the selected pattern as part of the observed data, also preserves the comparison with the maximum K (or the average C_K) by conditioning on the pattern. It does not imply the same for arbitrary data-dependent patterns.

## 4. All-level spectral comparison and the conditional physical scaling budget

Both P and P_tau are positive compact operators at fixed finite lattice. For P this follows from the continuous original kernel and positive ground-state normalization. For P_tau it follows from 0<=P_tau<=P: for the finite-rank spectral projection onto the largest eigenvalues of P, the tail compression of P_tau has norm at most that of P, and positivity bounds cross blocks by the square root of the tail norm, giving norm approximation by finite-rank operators. Use the centered physical space (or any common reducing sector). For ordered eigenvalues including multiplicities, min-max and (2) give
    max(0,1-C_K(1-lambda_j(P))) <= lambda_j(P_tau) <= lambda_j(P).
These inequalities do not require the two operators to commute or their eigenvectors to agree.

For normalized f in the original physical band H_phys=-log(P)/a<=E, (3) implies
    E |Jf-J_tau f|² <= min(1,[(exp(2K)-1)/2] aE).   (4)
Here q(f)<=1-exp(-aE)<=aE. The cap one is valid since the squared loss is at most ||Jf||²<=1. At a fixed K this loss tends to zero as aE->0, uniformly in spatial volume. For a full erasure of ONE link at increasing beta, the loss also vanishes at fixed physical E along the H_UV trajectory of Stage17 IF its independent assumptions hold: a is bounded above by a constant times beta^(51/121) exp(-s beta), s=3 pi²/11>2, so a exp(2 beta)->0. This is a conditional scale observation, NOT a derivation of the running scale. For two or more full erasures this particular estimate no longer supplies the same conclusion on that trajectory. No inference that actual two-link erasure fails is made. Also (4) is one-step observation error; it does not assert equality of physical spectra after repeating the auxiliary P_tau for a time of order 1/a. For full erasure C_K may grow with beta, so a useful physical gap for P_tau would not automatically imply a uniformly positive physical gap for P by (2).

## 5. Sharpness of the arbitrary-prior route and why the collective problem remains

The pair-angle step is sharp if one knows only the residual coupling budget and permits an arbitrary prior. On a two-point space with equally weighted signs +/- and all erased-link spins locked to the same sign, use pair weight exp(K s t). Its centered sign eigenvalue is exactly tanh K and q=1-tanh K for the normalized sign. With no remaining observation its conditional variance is one, saturating the factor C_K in (2). This finite auxiliary model is not a Wilson posterior, not a claim about actual low-energy states, and not a counterexample to a better SU(2)-specific estimate. It shows why one cannot replace the budget K by the largest individual kappa without an additional argument on the conditional prior. Even if individual erased coordinates are spatially separated, b_y may correlate them. Their conditional endpoint pairs need not factor.

The positive result is a genuinely volume-independent LOCAL relative comparison that keeps the true interacting vacuum and avoids the global collapse of Stage188. It is not yet a proof of collective mixing: erasing a positive fraction of all observations makes K extensive, and no independent bound for the remaining channel J_tau or its physical centered spectrum is known. A sum of local conditional observation losses also cannot be bounded by a fixed constant times q merely by applying (3) separately to all links. To progress toward the mass gap one needs a spatial decomposition of the ACTUAL residual posterior or a different collective mechanism controlling the full centered channel at physical time, rather than multiplying the local comparison over the entire lattice. The Stage183 collective weighted Poincare inequality and Stage169 independent correlation bound remain unproved. No weak-coupling mass gap uniform in spatial volume, independent physical scale, continuum reconstruction, all-group extension, novelty claim or formal proof verification is established. All Stage153 global gates remain open. Independent analytic review required.

## 6. Implementation

continuum-local-gaussian-erasure.mjs evaluates exact rational outward budgets for (2)-(4). The program accepts beta and the sum of deterministic attenuations (not a claim that arbitrary negative or greater-than-one individual attenuations are admissible). Using exp(2K)<=2^ceil(4K) yields a safe upper on C_K and the band observation loss. For large exponents it retains a symbolic exponent and returns no materialized upper rather than weakening a certified upper in the wrong direction; the band mass upper can always be capped at one. Exact rational diagnostics verify the finite odds ratio comparison, a sharp two-point model, and orthogonal Gaussian splitting coefficients. They do not integrate Wilson fields, compute physical spectra or independently verify the analytic proof.
