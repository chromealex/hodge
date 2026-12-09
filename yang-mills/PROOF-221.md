# Stage 221 — actual twist likelihood overlap obstruction and exact translated-seam moments

Baseline 75d28657f605b6a3d50a2672766adfce20c38f8c. Actual SU(2) isotropic Wilson law on even L^4 periodic tori, L>=4, a single nonzero electric twist bit in direction i. All other couplings beta>=0. This stage gives an independent obstruction to direct twist reweighting on the Stage89 physical scale route, not a proof of confinement or divergence of matching beta. No novelty or independent review claim.

## 1. Uniform tilted-Haar curvature, including tangential directions

Let A(h)=log int exp(h dot q) dHaar(q), q in S^3, h in R^4. Its Hessian is Cov_h(q). If |h|=t<=1, its normalized density is >=exp(-2)>=1/9 relative to Haar. For any unit w, minimizing E_h(w dot q-c)^2 over real c gives Var_h(w dot q)>=1/36, since the corresponding Haar variance is 1/4.

For t>=1 align the first coordinate x with h. Section 2 of PROOF-220.md derives the following two interval probabilities for Y=t(1-x): Pr(Y in [1/8,1/4])>=1/150, Pr(Y in [3/4,1])>=1/50. In particular Var_h(x)>=1/(30000 t^2). Rotational invariance about h makes the covariance block diagonal with the other three eigenvalues each E_h(1-x^2)/3. On Y in [3/4,1], 1-x^2=(Y/t)(2-Y/t)>=3/(4t). Thus each tangential eigenvalue is >=1/(200t)>=1/(30000 t^2). This proves the matrix lower bound for all h:
    Hess A(h) >= I/[30000 max(1,|h|)^2].                       (1)
This deliberately crude bound is uniform even at vanishing staple sums and in the radial direction; it is not a collective covariance estimate.

For two normalized tilted Haar laws with fields h1,h2 of norm <=6 beta, their affinity (integral of square root of the product of densities) is
    exp[A((h1+h2)/2)-(A(h1)+A(h2))/2].
The segment is contained in the radius-6 beta ball, so strong convexity from (1) gives an upper
    exp[-|h1-h2|^2/(240000 max(1,6 beta)^2)].                 (2)
This uses the midpoint strong convexity coefficient 1/8.

## 2. A simultaneous private-link bound for the actual seam interpolation

Let S be the L^2 time-space plaquettes at the intersection of one time seam and one i-direction seam. Let mu_lambda, -beta<=lambda<=beta, be the actual probability with coupling lambda on S and beta everywhere else. Thus mu_beta is untwisted and mu_-beta is the specified twist.

On S select the faces whose two transverse coordinates are even, giving k=L^2/4 faces. For each select the positive temporal edge on the same fixed i-coordinate side of the face. Distinct selected temporal edges differ in a transverse coordinate by at least two periodic steps, so no elementary plaquette contains two. Each selected temporal edge is in exactly one seam plaquette (its other time-i face has adjacent i base), and five ordinary faces. Conditional on all other links, these k selected variables are independent under every mu_lambda. Each field is h_lambda=beta H+lambda v with |H|<=5, |v|=1; v and H depend on the same revealed exterior, not on lambda. Thus |h_lambda|<=6 beta and |h_lambda-h_lambda'|=|lambda-lambda'|.

Write Aff(mu,nu)=int sqrt(dmu dnu) relative to product Haar. Disintegrate over the identical exterior coordinate system. The conditional affinities multiply; the integral of the square root of the exterior marginal densities is <=1 by Cauchy-Schwarz, whether or not these marginals are close. Therefore (2) gives the actual global bound
    Aff(mu_lambda,mu_lambda') <= exp[-k (lambda-lambda')^2/
                                  (240000 max(1,6 beta)^2)]. (3)
In particular set
    D=beta^2 L^2/[240000 max(1,6 beta)^2].
Then Aff(mu_beta,mu_-beta)<=exp(-D). The TV convention is sup of event differences; TV>=1-Aff by min(p,q)<=sqrt(pq). Both laws are invariant under all vertex gauges, and their densities relative to Haar are invariant functions. Pushing forward to the raw-link vertex-gauge orbit quotient preserves the affinity and TV (disintegrate the common reference or use the invariant likelihood ratio). Therefore the same separation holds on that quotient. Center changes relocating a twist are not vertex gauge transformations; a different physical identification of the two spaces is not ruled out.

For every fixed beta>0, D grows quadratically with L; for beta>=1/6 it is exactly L^2/8640000, independent of beta. Consequently the normalized raw laws separate even in the weak-coupling regime. Nothing here assumes the value or limit of the ratio of their unnormalized partition functions.

## 3. Exact joint seam moments and an exponential reweighting obstruction

Use the Stage81 cohomologous translated seam representatives S_j, j=1,...,M=L^2, which are pairwise disjoint sets of plaquettes of the same orientation. Under mu_beta set
    r_j=exp(-2 beta sum_{p in S_j} s_p),  eta=Z_twist/Z_0>0.
Then E r_j=eta for each j. For every subset J of DISTINCT translated seams, multiplication by the product of r_j flips precisely those plaquette signs. The resulting sign cochain is cohomologous to zero for even |J| and the original twist for odd |J|. The exact link-center change of variables from Stage81 proves
    E prod_{j in J} r_j = 1 if |J| is even, eta otherwise.     (4)
In particular Cov(r_i,r_j)=1-eta^2 for i!=j. These are mixed moments, not the moments of independent local fluctuations. They do not determine eta. Diagonal moments are different: repeated factors strengthen the seam coupling rather than undoing the flip.

For each j let ell_j=r_j/eta, the normalized likelihood ratio, and ell_bar=M^-1 sum ell_j. Equation (3) yields E sqrt(ell_j)<=exp(-D). The pointwise sqrt-of-sum bound gives
    E sqrt(ell_bar)<=sqrt(M) exp(-D).
For either normalized estimator ell with mean one, Holder gives
    1=E ell <=(E sqrt(ell))^(2/3) (E ell^2)^(1/3).
Consequently E ell_j^2>=exp(2D), E ell_bar^2>=exp(2D)/M. Their relative variances are at least these numbers minus one, or zero if the lower is negative. The exact covariance identity (4) also gives
    Var(ell_bar) = Var(ell_1)/M + (1-1/M)(eta^-2-1).
Here diagonal variances agree by ordinary translations of the untwisted law. No Monte Carlo independence assumption entered these statements.

For N draws from the untwisted law, each with the correct marginal (possibly correlated), apply the same sqrt bound to their mean of ell_bar. Markov's inequality gives
    Pr(sample mean of ell_bar >=1/2) <= min(1,sqrt(2 N M) exp(-D)).
This is stronger than merely noting a large variance: for beta bounded below by a positive constant, every subexponential-in-L^2 sample count has probability tending to zero of even reaching half the true mean, despite unbiasedness. The conclusion concerns this DIRECT raw reweighting estimator, including averaging over all translated seams. It does not constrain thermodynamic integration, bridge sampling with appropriate intermediate measures, transformed ensembles, or exact integration. The very conservative coefficient D is not a claim about practical lattice sizes.

## 4. Consequences for scale matching and feasible interpolation

For any requested affinity lower alpha in (0,1), (3) implies a necessary step-size condition for adjacent interpolation laws to have affinity >=alpha:
    |lambda-lambda'| <= sqrt[240000 log(1/alpha)] max(1,6 beta)/sqrt(k).
Hence any ordered chain from -beta to beta with that overlap has at least
    2 beta sqrt(k)/[sqrt(240000 log(1/alpha)) max(1,6 beta)]
steps (round upward). This is only a necessary condition, not a sufficient overlap guarantee or computational complexity lower bound for all estimators. In contrast the deterministic quadrature error from Stage89 controls integration once actual mean intervals are supplied; it does not ensure these intervals can be sampled cheaply.

The same private-link proof and (1) imply Var_mu_lambda(X)>=k/[30000 max(1,6 beta)^2], X=sum_{p in S} s_p: condition on the exterior, where X is a constant plus sum of v dot q, then apply total variance. Thus log Z(lambda) has a strictly convex even curvature budget, but the free-energy difference log Z(beta)-log Z(-beta) is not determined by that curvature. A symmetric convex function can have equal endpoint values despite arbitrarily large curvature. The exact joint moments and small normalized overlap similarly cannot determine eta.

For the Stage89 roots eta_L=eta in (0,1), the raw overlap obstruction applies uniformly whenever beta_L is bounded away from zero (in particular the Stage89 strong-coupling exclusion supplies such a lower for all sufficiently large L). It DOES NOT prove beta_L->infinity. Establishing uniform suppression of the twisted free energy on every bounded beta interval would be a substantive new long-distance theorem; neither normalized separation nor raw likelihood self-averaging is available as a shortcut. Do not equate distinguishability of measures with difference of their partition sums.

## 5. Handoff and next direction

Keep the physical twist matching condition and the Stage89 deterministic integration prescription. Discard direct untwisted reweighting as an asymptotically reliable scale computation at polynomial sample budgets, even with translated-seam averaging. For analytic progress the necessary missing estimate is on the signed physical center-sector weights or on a controlled scale observable with a nontrivial large-volume limit, not another local reweighting bound. An independent proof of uniform finite-beta twist suppression is still missing. Stage218 observability and Stage219 obstruction are unchanged. All six global continuum gates remain open.

New mathematical arguments: uniform tilted-Haar covariance (1), actual interpolated-law separation (3), exact translated-seam mixed moments (4), and the resulting probability bound for raw reweighting. Inherited Stage220 interval estimates and Stage81 cochain identities require independent review, as do the present arguments. No actual numerical Wilson integral, sample experiment, or mass-gap computation has been run. No independent proof verification or novelty claim.
