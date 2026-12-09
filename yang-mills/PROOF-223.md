# Stage 223 — finite-volume twisted gradient-flow coupling from actual Wilson integrals

Baseline 6fd8be66f25364664f1717b9a4c5079ac392e866. Actual four-dimensional SU(2) Wilson law on isotropic periodic L^4 tori, L>=3, with one nonzero electric twist bit (choose spatial axis 1 and temporal axis 4). The flow is the FULL four-dimensional gradient flow of the corrected Wilson action, not the earlier spatial-slice flow. This is a finite-volume scale-setting observable, not a reflection-positive slice construction. The twisted gradient-flow coupling is established literature: A. Ramos, JHEP 11 (2014) 101, https://doi.org/10.1007/JHEP11(2014)101 (perturbative normalization and numerical step scaling). The following fixed-cutoff Laplace derivation uses the repository's precise action and round metric conventions; no external novelty claim or import of a uniform nonperturbative theorem.

## 1. Exact observable and finite-volume regularity

Write S(U)=sum_p(1-sigma_p Re U_p), sigma_p the central twist signs, on the compact product SU(2)^(4 L^4). The probability mu_beta is normalized exp(-beta S) Haar. Let Phi_s be the smooth global flow of -grad S in the product round metric, with no beta multiplier. Compactness gives a diffeomorphism at every finite real s, and gauge equivariance follows from the invariant action and metric. Define
    F_s(U)=S(Phi_s U),     t_L=c L^2, c>0 fixed.
We have 0<=F_s<=S for s>=0 and dF_s/ds=-|grad S(Phi_s U)|^2. The observable is gauge invariant. It uses corrected plaquette energies in the actual twisted ensemble, not the untwisted partition ratio. F_s is strictly positive wherever S>0 since a finite-time diffeomorphism cannot send a nonminimum into the fixed minimum set. At fixed L and s, its expectation is real analytic in beta on the real axis (bounded integrands and positive partition denominator), and is strictly positive for every finite beta.

There is also a crude explicit lower: at each link Cauchy-Schwarz over its six incident faces and the identity |grad_e s_p|^2=1-s_p^2<=2(1-sigma_p s_p) give
    |grad S|^2 <= 48 S.
Hence F_s>=exp(-48s) S. At beta=0 each plaquette holonomy is Haar, so E_0 F_(t_L)>=6 L^4 exp(-48 c L^2). This confirms positivity with no numerical integral but does not give a nonzero large-L lower.

## 2. Fixed-cutoff nonperturbative Laplace asymptotic

Use Stage83's classification of corrected-flat configurations for nonzero electric twist. The zero set is a finite union of compact gauge orbits, and the Hessian H=d1* d1 has kernel exactly the tangent space to the orbit; H is positive on the normal space. All minima have the same normal eigenvalues, since their adjoint holonomy signs are identical up to orthogonal conjugation. Stage83 proves the geometric and Hessian statements; they remain subject to independent review.

In a tubular normal chart about a minimum m, with normal coordinate n,
    S(m,n)= (1/2)<n,H_m n> + O(|n|^3).
At a minimum Phi_s fixes m. The flow derivative at m solves the linearized gradient equation, so D Phi_s(m)=exp(-s H_m) on the normal space and is the identity tangentially. Taylor expansion of the smooth composed observable therefore gives
    F_s(m,n)= (1/2)<n,H_m exp(-2s H_m)n> + O(|n|^3).
Here L and s are FIXED; all Taylor constants may depend on both.

Use the same normal-coordinate Gaussian domination as Stage83: in sufficiently small tubes S>=k_L |n|^2, Haar has smooth positive Jacobian, and outside the tubes S has a positive minimum. Rescale n=x/sqrt(beta) and apply dominated convergence to the integrals of 1, beta F_s, beta S, and beta^2 F_s S. Bounds by polynomials times exp(-k_L |x|^2) justify the moments; outside-tube contributions vanish exponentially after the fixed powers of beta. Compact orbit integration has finite positive weights. At each minimum the normal Gaussian covariance is H_m^-1 and the spectra are identical. Therefore the leading expectations are independent of the orbit weights. In particular with K_L(s)=(1/2) Tr_normal exp(-2s H),
    lim_(beta->infinity) beta E_beta F_s=K_L(s)>0.           (1)
Also
    lim_(beta->infinity) beta^2 Cov_beta(F_s,S)=K_L(s).      (2)
Indeed for independent standard real normal coordinates z_j the limiting beta F_s=(1/2)sum_j exp(-2s lambda_j) z_j^2 and beta S=(1/2)sum_j z_j^2; Var(z_j^2)=2 gives exactly K_L(s). The mixture over minima introduces no extra covariance since both conditional limiting means are identical across the orbits. Differentiating the actual finite-volume Gibbs expectation gives d E_beta F_s/d beta=-Cov_beta(F_s,S). Consequently it is strictly decreasing for all sufficiently large beta at each fixed L,s. This does not prove global monotonicity or a uniform onset of monotonicity.

This is a fixed-dimensional limit of the actual normalized integrals rather than a replacement of the full probability by a Gaussian at joint growing volume. It derives the leading coefficient and derivative without a formal perturbation expansion.

## 3. Exact lattice normalization and finite positive continuum normalization

The three adjoint color boundary masks from Stage83 for the chosen one-bit twist are alpha^(1)=(0,0,0,1/2), alpha^(2)=(1/2,0,0,0), alpha^(3)=(1/2,0,0,1/2). Each is nonzero. For each k in (Z/LZ)^4 the positive Hessian eigenvalue
    lambda_(k,alpha)=4 sum_(mu=1)^4 sin^2(pi(k_mu+alpha_mu)/L)
has multiplicity three (the transverse directions). There is no harmonic zero mode. Complex Fourier multiplicities count the real trace via complexification, with no extra factor two. Thus
    K_L(c L^2)=(3/2) sum_alpha sum_k exp[-8 c L^2 sum_mu sin^2(pi(k_mu+alpha_mu)/L)]. (3)

Choose representatives k+alpha in [-L/2,L/2) coordinatewise. For each fixed integer k, L^2 sin^2(pi(k+alpha)/L)->pi^2(k+alpha)^2. The elementary sine lower on that representative interval gives L^2 sin^2(pi(k+alpha)/L)>=4(k+alpha)^2. Extend each finite sum to Z^4 by zero outside its representative box. The terms are dominated by the summable exp(-32 c |k+alpha|^2); dominated convergence for counting measure yields
    K_L(c L^2) -> K_infty(c)
      =(3/2) sum_alpha sum_(k in Z^4) exp[-8 pi^2 c |k+alpha|^2]. (4)
It is finite and strictly positive for every fixed c>0. A uniform positive lower on K_L follows even from a single one-antiperiodic color mode with k=0: sin x<=x implies K_L>=(3/2) exp(-2 pi^2 c). A uniform finite upper follows from the displayed summable Gaussian majorant. This is a classical Hessian heat trace, NOT the interacting physical transfer spectrum.

Define a normalized finite-volume coupling observable
    G_L(beta;c)=4 E_beta F_(c L^2) / K_L(c L^2).
Equivalently it is proportional to t_L^2 times the mean flowed plaquette defect, since t_L^2/L^4=c^2. Equation (1) gives at each fixed L
    lim_(beta->infinity) beta G_L(beta;c)=4,
and (2) gives lim beta^2 G_L'=-4. This convention normalizes to the bare g_0^2=4/beta at leading weak coupling. It is not necessarily identical to a published clover-energy discretization or flow-time convention.

## 4. Exact matching existence at finite cutoff; missing uniform estimate

At fixed L,c, G_L is positive and continuous, with limit zero at beta->infinity. Thus for each target 0<u<G_L(0;c) there exists a positive matching beta. The eventually negative derivative proves a unique large-beta root for sufficiently small u. In fact this is the unique root on the entire nonnegative beta axis for sufficiently small u: choose a fixed B beyond the onset of strict decrease; the minimum of the positive continuous G_L on [0,B] is strictly positive. For u below that minimum there are no roots there. At fixed L, as u->0 the unique root satisfies beta_L(u) u->4.

Neither the target threshold for uniqueness nor the beta beyond which the asymptotic holds is uniform in L. The explicit Haar lower in section 1 tends to zero after division by the finite positive normalization. Equation (4) controls the Gaussian coefficient only. In particular it is invalid to substitute beta_L~4/u at fixed u while sending L->infinity; the normal Hessian lower shrinks with L and the tube radii, complement action lower, and Taylor errors were all fixed-volume constants.

A physical scale prescription would fix u>0 and the shape parameter c, solve G_L(beta_L;c)=u on increasing L and assign a=R/L with reference physical length R. To make this an actual nonperturbative scale theorem one must prove existence of a matching sequence for a common fixed u, its divergence or other independently controlled UV regime, and step scaling/convergence. The estimates here supply none of that joint-volume control; the observable being dimensionless and gauge invariant is insufficient. A four-dimensional flowed observable crosses time-reflection planes and cannot automatically replace the Stage218 retained physical channel. No physical Hamiltonian gap follows from (4).

## 5. Handoff

New within the research branch: finite-cutoff normalized integral limit (1), derivative limit (2), explicit positive finite heat-trace normalization (3)-(4), and finite-L eventually unique small-target matching. Standard twisted gradient-flow normalization is not a new physics claim. The fixed-shape scale gate remains open. Next research should target a genuinely uniform nonlinear estimate for the actual flowed observable or a controlled finite-volume step-scaling construction; another evaluation of the same Gaussian sum is not sufficient. Stage218 and Stage219 remain intact; all six global gates are open. No numerical Wilson integration, full test run, formal proof verification, or independent review is claimed.
