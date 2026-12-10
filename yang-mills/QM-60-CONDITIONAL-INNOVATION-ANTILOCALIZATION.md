# QM-60 — conditional innovation anti-localization for the actual physical gradient

Baseline a0bed5657f1b850f794b31a63099f9c6fb5914aa, 2026-12-10, continuation of QM-59. Actual finite-cutoff isotropic Wilson SU(2) stationary chain on an even spatial torus n>=8. This stage proves a volume-uniform inverse-frame-weighted gradient estimate for one exact component of the original vacuum-transformed physical function, with an explicit remaining exterior-mixture component. It does NOT control the entire physical gradient, and does not establish a mass gap or continuum gate.

## 1. Conditional future color product and covariance decomposition

Write (W,U,V,Z) for four consecutive slices of the stationary temporal-gauge Wilson chain, with marginal nu=Omega^2 dU and transition K. Let c be one of the six spatial link colors of QM-45. Denote the future exterior by E=(Z,V_outside_c), and write B=(U_c,E). Given U,E, the law of V_c is an exact product of tilted Haar single-link measures. This follows by cancellation of the unknown vacuum factors in the conditional law of V given U,Z and the midpoint exterior. No spatial plaquette contains two links in c. The field of each future target link V_l has contributions from the fixed V exterior and the two temporal neighbors U_l,Z_l. In particular this conditional law depends only on B, not on U_outside_c. This latter conditional measurability is central to the argument.

For k in complex L^2(nu) put g=Kk. The QM-54 score identity with P_l(U)=I-U_l U_l^T gives

    grad_l g=beta P_l Cov(k(V),V_l | U).

All conditional covariances with a real vector use E[(k-Ek)(V_l-EV_l)] with no conjugation on the scalar; variances use squared complex modulus. Let

    kbar(B)=E[k(V)|U,E],  m_l(B)=E[V_l|U,E],
    I_l(U)=beta P_l E[Cov(k(V),V_l|U,E)|U],
    R_l(U)=beta P_l Cov(kbar(B),m_l(B)|U).

Then grad_l g=I_l+R_l exactly by the law of total covariance. I_l is the conditional-innovation component; R_l is the exterior-mixture component. They are tangent vector fields, not separate gradients of known scalar functions, and they need not be orthogonal in L^2(nu). For invariant k, the construction is equivariant under simultaneous gauge transformations because the conditioning coordinate sets are preserved. Neither separate vector field is asserted to be horizontal.

## 2. First-order orthogonality on the future color

On the product fibre B define

    f_l(B,V_l)=E[k(V)|B,V_l]-kbar(B),
    e_l(B)=E[|f_l|^2|B],
    d_in(B)=Var(k(V)|B).

The first-order components have conditional mean zero and are orthogonal across distinct l because the V_l are conditionally independent. Each is the orthogonal projection of k-kbar onto its centered single-coordinate subspace. Hence Bessel's inequality gives

    sum_(l in c) e_l(B)<=d_in(B).

This is not the opposite-direction Efron-Stein upper bound on the variance by a sum of full-coordinate conditional variances. It uses first-order components, not (I-P_l)k. Conditional covariance of k with V_l equals that of f_l with V_l. Since |V_l|=1,

    |P_l Cov(k,V_l|B)|^2
       <= e_l(B) E[|P_l(V_l-m_l)|^2|B] <= e_l(B).

Conditional Jensen over E given U then gives

    |I_l(U)|^2 <= beta^2 E[e_l(B)|U].                        (1)

Crucially e_l(B) is measurable in U_c and the future exterior E alone. It does not depend on the perpendicular midpoint witness variables appearing in rho_l of QM-58.

## 3. Conditional witness tail retained after freezing the color

Use the four transported plaquette witnesses of QM-58 for target l in c, entirely in the two spatial directions perpendicular to the target orientation. Their private links lie outside c. Put A_beta=4 C2(1+6 beta), C2=3 pi^3 exp(1/2)/2. Repeat the QM-58 private-edge tilted-Haar proof while keeping W,V,Z and U_c fixed. This is legitimate: all private links remain unfrozen, and a private U link conditioned on its entire exterior and W,V has exactly the local Wilson tilt of norm <=6 beta; Z adds no dependence given V by the Markov property. Each of the two bad-pair events remains measurable in the other's private-link exterior. The two applications of the tower property therefore give

    Pr(rho_l<=t | W,V,Z,U_c) <= q_beta(t)^2,
    q_beta(t)=min(1,A_beta t).

Take conditional expectation onto B=(U_c,Z,V_outside_c). The right side is deterministic. Thus

    E[1_{rho_l<=t}|B]<=q_beta(t)^2,
    E[rho_l^(-p)|B]<=2 A_beta^p/(2-p),  0<p<2.               (2)

The second inequality follows by layer cake as in QM-58. This strengthens the conditioning in QM-58 exactly in the way needed to separate the derivative energy e_l(B) from its witness weight. No independence of witness variables and the exterior is claimed. These are pointwise-in-conditioning almost-sure bounds for each fixed target link, not an all-links good event.

## 4. Collective derivative anti-localization theorem

For a measurable nonnegative weight h of rho_l, multiply (1) by h and integrate nu. Using that h is U-measurable, the resulting integral is bounded by beta^2 E[h(rho_l)e_l(B)] under the actual four-slice law. By (2), Bessel and total variance,

    sum_(l in c) integral rho_l^(-p)|I_l|^2 dnu
      <= [2 A_beta^p/(2-p)] beta^2 E d_in(B)
      <= [2 A_beta^p/(2-p)] beta^2 (||k||^2-||Kk||^2),

and

    sum_(l in c) integral 1_{rho_l<=t}|I_l|^2 dnu
      <= q_beta(t)^2 beta^2 E d_in(B)
      <= q_beta(t)^2 beta^2 (||k||^2-||Kk||^2).               (3)

The unweighted estimate is <=beta^2 E d_in(B). There is no factor |c|. The variance identity follows from stationarity of V and the conditional decomposition

    Var(k(V)|U)=E[d_in(B)|U]+Var(kbar(B)|U).

For a normalized physical band state psi=Omega g with energies in [0,Lambda], let k=K^(-1)g on the band. Then ||k||^2-||g||^2<=expm1(2a Lambda), giving in particular

    sum_(l in c) integral rho_l^(-1)|I_l|^2 dnu
      <= 2 A_beta beta^2 expm1(2a Lambda).                   (4)

At fixed Lambda on the stipulated logarithmic beta trajectory this is O(beta^3 a Lambda) uniformly in volume. It is an estimate on a component of the gradient of the ORIGINAL vacuum-transformed physical g, not on the lifted resolvent approximation z_c of QM-59 or the Haar gradient of psi. The same proof applies to all six colors separately; summing their disjoint link sets costs only a factor six on the bound (each color uses its own B and I_l). The weighted bad-event bound controls localization relative to the available conditional variance budget, not necessarily relative to the actual innovation gradient norm if it is much smaller.

## 5. Exact outstanding mixture obstruction

The remainder R_l is not controlled by the Bessel argument. Although the conditional mean m_l(B) is local in U_l, the exterior E is not product-distributed given U, and kbar(B) may be a collective observable. For each fixed l conditional Cauchy-Schwarz gives the crude estimate

    |R_l(U)|^2<=beta^2 Var(kbar(B)|U),

since |m_l|<=1. Summing this directly loses |c|. No cancellation between I_l and R_l is assumed.

An abstract conditional-product example demonstrates why orthogonality inside the future color alone is insufficient. Let a latent sign E take both values with positive probability given U, and let V_l be independent signs conditional on U,E, each with conditional mean rE, 0<r<1. Take k(V,E)=E (the latent sign can be part of the future exterior). Then e_l=0, I_l=0, but each R_l=beta r Var(E|U) in the scalar score analogy. Thus a coherent exterior mode gives squared remainder sum |c| beta^2 r^2 Var(E|U)^2, while the total variance budget is Var(E|U). This is an auxiliary covariance model, not an actual Wilson transfer, not a physical low-band example and not a counterexample to mass gap. It identifies exactly the missing estimate. In particular (4) does not imply a collective bound on the full gradient.

Next acceptance target: exploit the Wilson distribution of E, not just its conditional product interior, to control the exterior-mixture covariance. One candidate is a quantitative conditional covariance operator bound on the vector of posterior exterior means m_l(B) in the weighted physical horizontal sector. Such a bound must avoid a volume factor and cannot be inferred merely from QM-56's integrated fixed-direction matrix estimates. If a valid bound is unavailable, pivot to the one-sided physical criterion rather than repeat local frame improvements. No BP, IR, SSC or continuum gate closure.

## 6. Prior art, tests and handoff

The first-order orthogonal decomposition is classical Hoeffding/ANOVA; preliminary web search inspected the displayed Hoeffding decomposition statement in the Toulouse lecture notes (https://perso.math.univ-toulouse.fr/lagnoux/files/2023/01/lecture_GSA_CC.pdf#page=11) and the abstract of Hoeffding decomposition of functions of random dependent variables (https://www.sciencedirect.com/science/article/pii/S0047259X25000399). Total covariance, Bessel, conditional Jensen and layer cake are standard. Wilson conditional product factorization and private-edge tails are inherited from QM-45/58. Candidate incremental result is the strengthened witness conditioning combined with the first-order future-color score decomposition to remove the volume factor for the innovation part of actual physical low-band derivatives. No exhaustive novelty audit, priority claim, or independent review.

qm60-test.mjs: 317748 deterministic finite auxiliary controls PASS in isolated JS runtime, 60 product-mixture sign models with 4–6 target variables, checking first-order orthogonality bounds, score covariance decomposition, Jensen, weighted innovation, variance budget and coherent residual arithmetic. Maximum scaled numerical residual 1.45e-15 (rounded upward). The threshold control uses the selected witness label event, which coincides with the full weak event when its coefficient is strictly below the background coefficient; at m=4 it tests a subset only. No actual SU(2) Wilson simulation or full repository suite run. The analytic tail theorem relies on the earlier QM-58 lemma, not these sign controls.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm60-test.mjs. Reproduce auxiliary controls with node yang-mills/qm60-test.mjs. No prior proof rewritten.
