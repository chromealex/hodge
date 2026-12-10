# QM-76 — Exact transported Wilson action and inverse-flow reconstruction barrier

Baseline 0ee726176d2212b8c26bed5368e499dbe215689a (QM-75).
Question: can smoothing the field, performing a distributed magnetic reconstruction, and then reversing Wilson flow evade the earlier bare-color entropy obstacles? This stage proves an exact global relative-to-flat effective action bound and its exact transverse Hessian, including the Jacobian. These are statements about the pushed-forward finite Wilson density, not a typical-state entropy, a transition-probability bound, a physical block inequality, or a mass-gap proof.

## 1. Exact compact Wilson transported action

On a periodic four-dimensional n^4 lattice, n>=3, equip SU(2) on every positive link with the round unit S^3 metric and product normalized Haar. Let P=6 n^4 be the number of plaquettes and S0(U)=sum_p(1-Re U_p), Re the quaternion real part (half trace). Define Wilson flow by the ODE dU/dt=-grad S0, with this explicit time normalization. Compactness and smoothness imply a smooth diffeomorphism Phi_t for all finite real t, with inverse Phi_-t. Gauge invariance and metric invariance imply equivariance under the fixed local gauge group. Along the positive flow d S0/dt=-|grad S0|^2<=0.

Each plaquette depends linearly on each of its four distinct link quaternions (inversion is linear conjugation), and the S^3 Laplacian of a linear coordinate is -3 times that coordinate. Using Delta=div grad, summing over four links gives Delta S0=12 sum_p Re U_p=12(P-S0). Liouville's formula for the Jacobian relative to Haar therefore gives exactly

    log J_t(U)=-12 P t+12 integral_0^t S0(Phi_s U) ds.      (1)

This is the standard flow-Jacobian argument specialized to the present metric and SU(2) Wilson normalization; see Luscher prior art below.

Let mu be the original Wilson probability, density proportional to exp(-beta S0) relative to Haar, beta>=0. Let mu_t=(Phi_t)_*mu, and let A_t be its negative log unnormalized density relative to the SAME product Haar, namely

    A_t(V)=beta S0(Phi_-t V)+log J_t(Phi_-t V).

For the all-identity configuration I, which is flat and fixed by the flow, A_t(I)=-12 P t. In fact all flat configurations have this same value. Substitution of (1) gives the exact identity, for t>=0,

    A_t(V)-A_t(I)=beta S0(Phi_-t V)
                  +12 integral_0^t S0(Phi_(s-t) V) ds
                >=(beta+12t) S0(V).                       (2)

The inequality uses monotonic decrease of S0 in forward time and nonnegativity. It is global, with no small-field, volume, or coupling hypothesis. In particular flat fields minimize A_t for beta+12t>0. The coefficient 12 depends on the specified metric/time convention, not a universal physical normalization.

For a smooth diffeomorphism S in the flowed variables, define T=Phi_-t S Phi_t. Relative entropy is invariant under invertible changes of coordinates, so

    KL(T_*mu || mu)=KL(S_*mu_t || mu_t)
      = E_mu_t[A_t(SV)-A_t(V)-log J_S(V)].                (3)

The last identity follows from change of variables, not from Haar invariance of S. It extends to independent retained auxiliary axes with the product reference and joint Jacobian. If S preserves Haar, log J_S=0, but the history term of (2) remains. A gauge-equivariant S gives an equivariant T. A positive pointwise bound relative to flat does not bound the expectation of the DIFFERENCE in (3) from below; typical V is not flat. It also does not bound the physical gauge-orbit marginal density relative to an unspecified quotient reference, or Metropolis acceptance for typical V.

## 2. Finite-amplitude contractible flux cost at a flat reference

Reuse the QM-74 compact support profile on a cube [0,n]^4, n divisible by 4, embedded without wraparound in a torus of side N>=n+2. Set psi=max(0,min(1,min_i 4 min(x_i,n-x_i)/n)), U_0(x)=exp(A psi(x) u/n), U_1(x)=exp(B psi(x) v/n), other links identity, u,v orthogonal imaginary units, A,B fixed positive. Denote the resulting V by V_n. It is the same construction as QM-74 with A=2 phi and B=2 chi. On each direction-(0,1) face fully in the plateau, its commutator defect is 2 sin^2(A/n) sin^2(B/n), using the exact unit-quaternion commutator identity. There are (n/2)^2(n/2+1)^2>=n^4/16 such faces. For n large enough A/n,B/n<=pi/2, sin x>=2x/pi yields

    S0(V_n)>=2 A^2 B^2/pi^4 >0.                            (4)

QM-74 gives an O(1) upper as well, uniformly in exterior volume, and two noncommuting contractible loop holonomies exp(Au/2), exp(Bv/2) for e.g. A=B=pi. Thus the original classical action is O(beta), but the flowed density satisfies

    A_t(V_n)-A_t(I)>=(beta+12t) 2 A^2 B^2/pi^4.             (5)

At a fixed physical smoothing radius (n proportional to inverse lattice spacing and t=tau n^2 with fixed tau>0), the flowed action difference is at least order n^2. The normalized density ratio at these two specified representatives is at most exp(-the RHS of (5)). No inference is made about the relative volumes of neighborhoods or their probabilities. The comparison holds for a concrete Haar-translation from I to V_n, or any map with that endpoint when only its potential difference is considered; a state-dependent map can have a nontrivial compensating Jacobian. This is not a no-go theorem for arbitrary normalizing flows or physical block coupling.

## 3. Exact transverse flat Hessian, including the Jacobian

At I use tangent variables b_e in Im H, with U_e(eps)=exp(eps b_e). Let d1 be the oriented ordinary lattice curl acting independently in three color directions, and L=d1^* d1 with the Euclidean counting norm. The first variation of S0 at I vanishes, and expansion of each plaquette gives Hess_I S0=L. The derivative of the Wilson flow at its fixed point is D Phi_t(I)=exp(-t L). Since grad S0(I)=0, the Hessian of S0 composed with any Phi_s at I is exactly exp(-sL) L exp(-sL); terms involving the second derivative of the flow vanish. Differentiating (2)'s identity (not merely its lower bound), on the full tangent space,

    Hess_I A_t=beta L exp(2t L)
                      +12 integral_0^t L exp(2(t-s)L) ds
              =beta L exp(2t L)+6(exp(2t L)-I).           (6)

The integral formula also gives zero on ker L; no inverse is used there. For each eigenvalue q>=0 the Hessian eigenvalue is

    H_t(q)=beta q exp(2t q)+6(exp(2t q)-1).

The Jacobian contribution is positive on every nonzero mode. In the Gaussian comparison with action beta b^T L b/2 and the same linear flow, the Jacobian is constant, and the transported Hessian would instead be beta L exp(2tL). The difference in (6) comes from the actual compact nonlinear Wilson divergence, not an asserted Gaussian approximation of its vacuum.

For a real transverse mode in direction 0, depending on x1 with momentum 2pi/n, q_n=4 sin^2(pi/n), and amplitude A/n per link, b_0(x)=(A/n) cos(2pi x1/n) u, ||b||^2=A^2 n^2/2 on the n^4 torus. Thus t=tau n^2 gives

    Hess_I A_t[b,b] >= 3 A^2 n^2 (exp(2 tau n^2 q_n)-1).

Since n^2 q_n ->4 pi^2, this is order n^2 for fixed tau>0 and A nonzero, even though the classical Hessian beta q_n ||b||^2 is O(beta). This is an exact flat tangent calculation; it is not the physical invariant vacuum Laplacian or a spectral mass. The full Haar density and its Hessian should not be confused with a density with respect to a different quotient-coordinate volume, especially at the singular flat orbit.

## 4. Inverse flow amplifies the fine-frequency tail of a Lipschitz profile

On the n^4 torus with n=4k+2>=6, set m=n/2 (odd) and choose a direction-0 tangent field b_0(x)=(A/n) f(x1)u, other components zero, f(j)=1-|j-m|/m for j=0,...,n-1. It is a nonnegative periodic tent with lattice Lipschitz constant 2/n and transverse to the curl kernel except for its constant part. The Nyquist scalar Fourier coefficient of f is

    (1/n) sum_j (-1)^j f(j)=-2/n^2.

Indeed the alternating sum from j=0,...,m-1 pairs successive j into differences -1/m, with one even term (m-1)/m; adding j=m,...,n-1 by reflection gives -1/m. Equivalently apply the discrete second difference, supported at 0,m, whose Nyquist multiplier is 4. Hence the Nyquist component of b has norm 2|A|/n (count n^4 links in direction 0), and its transverse eigenvalue of L is exactly 4. Inverse flow at flat therefore obeys

    ||D Phi_-t(I) b|| >= (2|A|/n) exp(4t).

For any differentiable flowed-coordinate reconstruction path S_eps(I) with derivative b, the tangent of Phi_-t S_eps(I) at eps=0 is this inverse-flow tangent. Equation (6) gives, for beta>0,

    Hess_I A_t[b,b] >= (16 beta A^2/n^2) exp(8t).         (7)

This grows exponentially in n^2 at t=tau n^2. Bounds (6)-(7) are differential; at finite perturbation the group is compact and no exponential growth of actual finite distances is claimed. They show that a mere Lipschitz physical profile is not uniformly stable under inversion, and even a single smooth low-momentum mode has a positive Jacobian curvature budget. A profile chosen from the forward-flow image can evade the high-frequency differential example; no general assertion about all smooth or adaptive reconstructions.

## 5. Decision, prior art, handoff

The naive reversible smoothing route does not automatically repair the QM-74/75 obstruction. The transported measure's exact history contribution produces a large density cost at the flat reference, and reversing physical-time flow is strongly ill-conditioned in transverse fine modes. These results do not prove an original-measure expected entropy lower for a covariant flowed proposal, nor a uniform physical block contraction. In particular (2) cannot be subtracted at two typical endpoints to obtain a lower bound on (3).

Next acceptance target: abandon plain backward Wilson flow as a free reconstruction operation; if pursuing invertible transformations, use an explicitly measure-adapted transport and establish the needed state-weighted action-minus-log-Jacobian budget AND a neutral physical block variance bound. An alternative is to retain UV conditional randomness via disintegration rather than invert a smoothing map, and prove a uniform conditional variance capture estimate. Neither a finite-cutoff diffeomorphism nor an entropy identity alone is evidence of a mass gap. No BP, IR, SSC or continuum gate closed.

Prior art: Martin Luscher, Trivializing maps, the Wilson flow and the HMC algorithm, Commun. Math. Phys. 293 (2010), 899-919, https://arxiv.org/abs/0907.5491, https://doi.org/10.1007/s00220-009-0953-7; indexed abstract inspected. Bacchio, Kessel, Schaefer and Vaitl, Learning trivializing gradient flows for lattice gauge theories, Phys. Rev. D 107 (2023) L051504, https://doi.org/10.1103/PhysRevD.107.L051504; abstract inspected. Flow-Jacobian/change-of-variables and heat linearization are standard; QM-12 already discusses forward flow curvature and locality. Candidate incremental material is the explicit relative-to-flat global SU(2) density bound, its compact Jacobian flat Hessian, and their application to the specific QM-74 reconstruction and inverse-flow profile. No exhaustive novelty claim or independent correctness review.

Tests: qm76-test.mjs, 4663 deterministic controls PASS in isolated JS runtime, including S^3 plaquette Laplacian finite differences, periodic tent Fourier coefficient and discrete curl eigenvalues, log-stable inverse-flow Hessian lower arithmetic, and history curvature midpoint quadrature. Maximum scaled numerical residual 2.01e-4 (rounded upward, dominated by intentionally coarse exponential quadrature with tolerance 1e-3; finite differences use 2e-6). These are not simulations of the Wilson vacuum or independent analytic proof verification. Full suite not run. Reproduce: node yang-mills/qm76-test.mjs.

Changed files: this proof/handoff, qm76-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
