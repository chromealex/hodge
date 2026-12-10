# QM-31 — uniform conditional residual comparison for the correlated reference

Baseline 1cc14c6e2cbff319f3d6bf2766a66c0f86e467bd, 2026-12-10. Follow QM-30. Establish a conditional small-residual estimate even at arbitrary frozen exteriors, a local comparison of reference and exact retained kernels, and an arbitrary-state residual bound. No uniform collective reference gap or cutoff-uniform physical-block comparison is obtained.

## 1. Uniform small-staple estimate in the original measure

Use QM-29's periodic checkerboard temporal elimination on even spatial sides >=6 and time side >=4. Write S for the eliminated odd temporal links, R for all retained links. For e in S, A_e is the sum of six unit staples, and r_e=r(beta |A_e|) is QM-30's unnormalized reference correction, with |r(t)|<=2 and |r(t)|<=3/(2t) for t>=2. In particular |r(t)|<=4/t for t>0.

Every retained link j occurring in A_e occurs in exactly one of its six staples (the incidence geometry of distinct elementary plaquettes around a link). For fixed all original links other than j, A_e=v+Oq where q is the unit quaternion of j and O is an orthogonal map: multiplication and possible inversion by fixed unit quaternions are orthogonal real-linear maps on R^4. A temporal witness may always be chosen as the opposite temporal link at e+E_1. This choice is injective over S and lies in R.

In the original conditional Wilson law q has a tilted Haar density exp(h dot q)/Z with |h|<=6 beta. QM-9's cap estimate bounds its maximum by C0(1+6 beta)^(3/2), C0=3 pi^3 exp(1/2)/8. For any Euclidean ball of radius u in R^4, its intersection with S^3 has Haar measure <=min(1,8u^3): if nonempty, choose one point of the intersection; the rest lies in a chord-radius 2u cap about that point. For u<=1/2 its angular radius is 2 arcsin(u)<=pi u, and its Haar mass is <=2(pi u)^3/(3 pi)<8u^3 by integrating sin^2(theta)<=theta^2. For u>=1/2 the trivial bound suffices.

Thus with B_beta=8 C0(1+6 beta)^(3/2),
    Pr(|A_e|<=u | all original links except j)<=min(1,B_beta u^3).
In particular |A_e|=0 has conditional probability zero. The layer-cake identity split at B_beta^(1/3) gives
    E[1/|A_e| | all original links except j]
      <= integral_0^infty min(1,B_beta/t^3) dt
      = (3/2) B_beta^(1/3).
For beta>0 this yields
    E[|r_e| | all original links except j] <= eta_beta,
    eta_beta=min(2,6 B_beta^(1/3)/beta).                         (1)
At beta=0 use eta_0=2. This is O(beta^-1/2) as beta->infinity, uniformly in volume and every exterior. It requires j to be a free updated link. It is not a statement that all exteriors themselves have regular staples.

The exact retained marginal has the same estimate conditional on its other retained links, by the tower property (r_e is retained-measurable). Conditional kernels have positive continuous densities on the compact group product, so the inequality extends to every fixed retained exterior by continuity for this bounded continuous residual. More generally it holds given any coarser exterior sigma algebra not observing j. This strengthens the type of control in QM-30, although the exponent is weaker than its equilibrium mean O(1/beta).

## 2. Uniform conditional reference comparison and free-energy cost

Let mu_R be the exact marginal, nu_R the reference of QM-30. Write mu_lambda proportional to mu_R exp(-lambda sum_e r_e), 0<=lambda<=1, so mu_0=mu_R and mu_1=nu_R. Each retained temporal link participates in at most six eliminated stars; each retained spatial link in at most two (one temporal plaquette at each adjacent time). For a conditional one-link update of j the changing sum contains at most six terms each bounded in absolute value by 2. Its oscillation is <=24. Thus the conditional likelihood ratio of mu_lambda relative to mu_R is <=exp(24). Combining with (1),
    E_lambda[|r_e| | retained exterior of j] <= eta'_beta,
    eta'_beta=min(2,exp(24) eta_beta),                          (2)
whenever j occurs in A_e. The constant is conservative. This does not assume the reference is itself a Wilson measure. Fixed exterior data cancel from the conditional normalization.

For a nonempty retained update set B, let T_B be the eliminated stars whose staple sum depends on some link in B, k_B=|T_B|<=6 |B|, and R_B=sum_(e in T_B) r_e. Freeze all retained links outside B. The normalized conditional reference law is obtained from the exact conditional law by multiplying by exp(-R_B) and renormalizing. Each e in T_B has a participating j in B; applying (2) to that link and then averaging proves E_lambda[|R_B|]<=k_B eta'_beta uniformly in the frozen exterior. Define Z_B(lambda)=E_(mu_R(.|B^c)) exp(-lambda R_B). Differentiation of this finite bounded integral gives
    |log Z_B(1)| <= k_B eta'_beta.                            (3)
Both conditional relative entropies (in either direction between exact and reference laws) are bounded by 2 k_B eta'_beta, using their log likelihood ratio R_B+log Z_B(1). Pinsker implies conditional TV <=min(1,sqrt(k_B eta'_beta)). For a single-link update one can also obtain a linear bound directly:
    TV <= E_mu |exp(-R_B)-1|/E_mu exp(-R_B)
       <= exp(4 k_B) k_B eta_beta.
Here |R_B|<=2 k_B, and (1) with a free j in B gives E_mu |R_B|<=k_B eta_beta. In particular all individual retained update kernels approach their reference counterparts uniformly over exterior at weak coupling. For a fixed number of stars the conditional partition comparison and entropy bound vanish. They need not do so at fixed physical update volume with growing fine resolution.

One may similarly compare effective wing kernels after integrating a separator B in the retained variables. All r_e not touching B are left as explicit exterior factors; the remaining ratio of integrated weights is exp(log Z_B(1)) with the bound (3). If the factors not touching B split into one factor on each wing and a constant, they cancel in the mixed cross-ratio, so the difference of the exact and reference mixed log cross-ratio functions is <=4 k_B eta'_beta. This statement requires the indicated separation of nonintegrated interactions (e.g. a thick enough separator for the local star supports). It is not a cutoff-uniform thick-slab result: k_B grows with the number of integrated stars. No smallness of the entire physical-volume residual is asserted.

## 3. Residual control for arbitrary original states

Work now in the original full Wilson L2 space and let H=sum_j (I-E_j) be its unscaled single-link heat-bath form. For any f let h=<f,Hf>. For each e in S choose the injective witness j(e)=e+E_1 of section 1. By (1),
    ||sqrt(|r_e|) E_j f||^2<=eta_beta ||E_j f||^2<=eta_beta ||f||^2.
The complementary contribution satisfies
    ||sqrt(|r_e|)(I-E_j)f||^2<=2 ||(I-E_j)f||^2.
Take a direct sum over e in any selected set S_0 of k eliminated links, use Minkowski, and use injectivity so the sum of witness energies is at most h. We obtain the all-function inequality
    <f,(sum_(e in S_0)|r_e|) f>
      <= (sqrt(k eta_beta)||f|| + sqrt(2 h))^2.                (4)
All operators/events and the residuals are gauge compatible; the same result holds on the gauge-invariant observable subspace. This is not merely an equilibrium probability estimate. In particular on the unscaled microscopic spectral band [0,L], the mean per selected star under any unit state is <=(sqrt(eta_beta)+sqrt(2L/k))^2. A small mean per star does not bound the full extensive residual, and (4) is not a relative defect-energy comparison by o(1)H. We do not substitute the physical transfer Hamiltonian for H or claim the same unscaled bound for arbitrary physical-size block families.

## 4. Decision and limits

The correlated reference is now a uniformly accurate local conditional model in the specific sense of (1)-(3), including arbitrary frozen exteriors when a participating link is refreshed. This is more than QM-30's equilibrium average; however, it does not prove a spectral gap of the reference. Nor does small uniform one-coordinate conditional TV imply a global gap comparison without a collective hypothesis. QM-28's latent binary mixture already exhibits conditional TV distance from uniform single-coordinate refresh <=eps/2 with eps=m^(-1/4) and vanishing global gap, while independent uniform coordinates have gap one. It is a model control, not a Wilson counterexample. A generic full-density bounded-perturbation comparison would charge the extensive oscillation; the improved integrated bound (3) still has a factor k_B. On logarithmic tuning and physical block volume k_B=O(a^-4), it does not give the needed uniform error. Neither the good-fibre gap, the reverse marginal/compressed form comparison, nor a reference low-energy collective coercivity estimate has been proved. The next acceptance target is an actual infrared comparison of normalized collective fluctuations, with cumulative error bounded on physical blocks, not further refinement of the one-star mean. The geometric mechanism is local, not an intrinsically non-Abelian mass mechanism. No BP, IR, SSC or historical continuum gate closure.

Prior art actually consulted this turn: Menz and Schlichting, Poincare and logarithmic Sobolev inequalities by decomposition of the energy landscape, Ann. Probab. 42 (2014), arXiv:1202.1510 (indexed Theorem 3.2 on the Holley-Stroock perturbation principle); Schlichting, Poincare and Log-Sobolev Inequalities for Mixtures, Entropy 21 (2019), 89 (indexed perturbation theorem). Conditional expectation, layer-cake integration, likelihood comparison, Pinsker and Minkowski are standard. Candidate technical increment is the private-staple small-ball argument and its uniform conditional and arbitrary-state application to QM-30's specific actual Wilson marginal/reference correction. No exhaustive novelty audit or independent review.

## 5. Diagnostics

Executed deterministic JS controls: 1728 checkerboard witness-injection/geometry checks on even spatial sides 6,8,10,12; 2000 spherical cap bound checks; six inverse-moment integral identities; 100 finite product-binary hybrid partition/entropy controls and 100 arbitrary-state residual form controls. All 3934 PASS. The binary controls use bounded model residuals, not Wilson simulations; the cap and integral checks are numerical sanity tests, not independent proof certification. No full repository suite run. qm31-test.mjs reproduces these checks.
