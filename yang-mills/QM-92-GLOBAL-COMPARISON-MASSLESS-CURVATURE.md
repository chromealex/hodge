# QM-92 — Global block comparison and exact massless curvature obstruction

Baseline b6811dae423ed753438a39e5686937aa51ef4674 (QM-91).
Result: the new local Wilson block dynamics is globally comparable to ordinary link heatbath, in both directions. An exact gauge-invariant Gaussian control has a diffusive gap and rules out any volume-uniform gap inference based solely on local conditional gaps and bounded-size updates. No continuum gate is closed.

## 1. Actual Wilson global form comparison

Use ordinary periodic 4D SU(2) Wilson measure mu, N>=4, beta>=1. For a positive target link j=(x,mu_direction), choose cyclic directions d=mu_direction+1 mod 4 and e=mu_direction+2 mod 4. Set i(j)=(x+hat e,d), the far d-edge of the (d,e) anchor plaquette at x. This is a bijection of positive links: recover the target direction from d and subtract the corresponding shift. No plaquette contains both i(j) and j, since perpendicular edges of a plaquette share a vertex, whereas these links do not. Consequently, conditional on their exterior, the two-link law is product, exactly as in QM-91.

Let Q_j be the conditional heatbath projection on link j, with energy E_j(F)=<F,(I-Q_j)F>=E Var(F|outside j). Let Q_B be the projection refreshing both links in B={i(j),j}. The product conditional law implies Q_i Q_j=Q_j Q_i=Q_B (also on the full Wilson space, by disintegration). Thus for V_B(F)=<F,(I-Q_B)F>,
    E_j(F)<=V_B(F)<=E_i(F)+E_j(F).
This is a projection inequality, or elementary product variance decomposition. It does not assert independence of different block exteriors.

Use the reversible QM-91 QKQ kernel L_j for each pair, with conditional gap gamma_beta=C/(1+6 beta)^4 from that stage. Conditional on the exterior, any stationary reversible Markov operator is an L2 contraction, hence its energy is at most twice the conditional variance (subtract the conditional mean). Disintegrating,
    gamma_beta V_B(F)<=<F,(I-L_j)F><=2 V_B(F).
Sum over every positive target j, with each clock of rate one. Define E_HB=sum_j E_j and E_block=sum_j <F,(I-L_j)F>. Bijection of i(j) gives exactly
    gamma_beta E_HB(F)<=E_block(F)<=4 E_HB(F).          (1)
For random-scan normalization divide both sides by the number of positive links; all gap claims here use unit rate per target. These inequalities hold for every L2 function and in particular on the gauge-invariant subspace (the kernels are gauge covariant). Taking infima of the Rayleigh quotients over centered functions on the same subspace gives
    gamma_beta gap_HB<=gap_block<=4 gap_HB.
At fixed beta, a volume-uniform positive gap for either family is equivalent to one for the other. The lower bound inherits the analytic QM-91 conditional comparison; the upper is unconditional. No Wilson global tensorization follows. Even an independent proof of a global auxiliary gap would not by itself identify the physical transfer gap.

## 2. A massless control on physical curvature, with no gauge zero-mode ambiguity

Let C^1 and C^2 be real Euclidean cochain spaces of positive links and oriented positive plaquettes on the same periodic graph. Define D:C^1 -> C^2 to be the forward lattice curl:
    (DA)_(x,mu,nu)=A_(x,mu)+A_(x+hat mu,nu)-A_(x+hat nu,mu)-A_(x,nu), mu<nu.
Take H=im D with its induced Euclidean metric. On H let B have normalized Gaussian density proportional to exp(-beta ||B||^2/2), beta>0. This is the noncompact free Maxwell curvature law after quotienting all zero modes of D, including flat harmonic links. B is gauge invariant; no divergent gauge volume or arbitrary mass regulator is used. It is not the compact U(1) Wilson law or interacting SU(2).

For link j, let v_j=D e_j, the curl of its unit coordinate. Its squared norm is 6 (six distinct incident plaquettes). The physical image of changing only this link is the line spanned by v_j. Conditional heatbath replaces the Gaussian component in that line with an independent centered Gaussian of variance beta^-1 in its unit coordinate; it holds the orthogonal projection fixed. Denote the resulting conditional expectation H_j. The Gaussian law is preserved. For a linear curvature test F_w(B)=<w,B>, w in H, w!=0,
    Var(F_w)=||w||^2/beta,
    E_HB(F_w)=sum_j <w,v_j>^2/(6 beta)=||D* w||^2/(6 beta).   (2)
There are no unphysical longitudinal link modes in this test space.

Choose a real transverse link wave A_(x,1)=cos(2 pi x_0/N), all other components zero. Set w=DA. Then w!=0 and D*D A=lambda_N A, lambda_N=4 sin^2(pi/N): only the (0,1) plaquette component survives, a forward difference in direction 0, and the adjoint is the backward difference. Thus DD* w=lambda_N w. By (2) its Rayleigh quotient is exactly lambda_N/6. In particular gap_HB<=lambda_N/6, tending to zero as N grows, independently of beta. This is a statement on actual physical curvature variables of this control, not on gauge-dependent link modes.

In fact the heatbath gap in this Gaussian quotient is exactly lambda_N/6. To see the lower bound on first Gaussian chaos, Fourier transform cochains. For nonzero momentum p the curl symbol is exterior multiplication by d(p)=(exp(i p_mu)-1)_mu, and on its image DD* acts by ||d(p)||^2 (decompose into wedge products with the first axis parallel to d(p)); at zero momentum the image is zero. The least eigenvalue on H is lambda_N. The first-chaos operator of H_j is the orthogonal projection P_j=I-v_j v_j*/6. On the n-th homogeneous Gaussian chaos H_j acts by P_j^{tensor n} on symmetric tensors. This standard identity also follows by conditioning the Wick exponential exp(<t,B>-||t||^2/(2 beta)) on the orthogonal complement of v_j, which replaces t by P_j t, then expanding in t. On the full tensor space I-P_j^{tensor n} >= (I-P_j) tensor I^{tensor(n-1)}, since the projections on different factors commute. Summing over j gives a lower bound lambda_N/6 times identity for all n>=1, also on the symmetric subspace by restriction of quadratic forms. Gaussian chaos spans L2 and constants constitute degree zero. This proves equality, not just a trial-function bound.

## 3. Bounded-size block no-go in the same massless control

Let an arbitrary collection of blocks of at most s physical links be given, with each link belonging to at most M blocks, s,M fixed independently of N. On each block allow any reversible stationary conditional update on the affine subspace B+span{v_j:j in block}, preserving the Gaussian conditional distribution with the orthogonal complement held fixed. This permits collective within-block moves, not just independent refreshes. The block Dirichlet form is at most twice the conditional variance. For linear F_w the conditional variance is beta^-1 ||Pi_B w||^2, Pi_B the orthogonal projection onto that span.

The Gram matrix G_B=(<v_i,v_j>) is integer symmetric positive semidefinite, has diagonal 6 and trace <=6s. The product of its nonzero eigenvalues is a positive integer (absolute first nonzero coefficient of its characteristic polynomial); all eigenvalues <=6s. Hence its smallest nonzero eigenvalue is >=(6s)^(-(s-1)). Singular blocks are allowed. It follows from singular-value decomposition that
    ||Pi_B w||^2 <= (6s)^(s-1) sum_(j in B) <v_j,w>^2.
Sum the energies of all updates and test the same transverse w:
    gap_any_local_blocks <= 2 M (6s)^(s-1) lambda_N.    (3)
The bound holds for each beta, even if the chosen reversible kernels depend on beta or N, with the stated fixed size and multiplicity. For independent two-link blocks the sharper comparison (1) without its lower bound gives <=4 lambda_N/6. The proof does not rule out nonlocal blocks growing with N or a specifically interacting non-Abelian global inequality. It proves that local block gaps alone cannot yield a volume-uniform infrared estimate, even when every Gaussian block heatbath has conditional gap one and the observables are physical curvatures.

## 4. Decision, provenance, handoff

The QM-91 block construction is quantitatively valid at the local level but its global gap question is equivalent, at fixed beta, to standard Wilson heatbath. Repeating improvements of local beta exponents does not supply the missing interacting collective input. Stop this local auxiliary gap route unless an independent infrared argument is available. The massless curvature benchmark shows exactly how physical long waves evade bounded-size update gaps. It is a Gaussian control, not proof that interacting SU(2) has no gap, and not a continuum transfer calculation. Next investigate an interacting coarse-scale variance decomposition with a physical transfer bridge, or a mechanism that controls the transverse low-frequency sector and demonstrably fails for this Gaussian control. No BP, IR, SSC or continuum gate closed.

Prior art: Dirichlet-form comparison is classical (Diaconis and Saloff-Coste, Comparison theorems for reversible Markov chains, Ann. Appl. Probab. 3 (1993), 696-730; comparison discussion retrieved at https://randall.math.gatech.edu/randtet.pdf#page=5). Fourier curl and Gaussian chaos projection are standard tools. Candidate incremental result is the exact bijective anchor accounting in (1) for the QM-91 kernel and the explicit physical curvature control (2)-(3) with integer-Gram constants. This is a negative methodological result; no exhaustive novelty audit or independent review.

Tests: qm92-test.mjs, 1104188 deterministic auxiliary checks PASS in isolated JS runtime, max residual 1.874e-14. Product variance inequalities, exhaustive cyclic anchor pairing and incidence, exact discrete Fourier curl mode and Rayleigh quotient on N=4,5,8,12,16; tensor projection Boolean eigenvalue check. No Wilson Gibbs simulation, measured interacting gap, or full repository suite. Reproduce: node yang-mills/qm92-test.mjs.
