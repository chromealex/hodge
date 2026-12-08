# Stage 165 — volume-uniform conditional two-half gap after raw-block exclusion

Scope: actual finite periodic SU(2) Wilson theory and restored stationary path. Even b>=8, spatial periods divisible by b and >=2b. Use Stage164's raw low-curvature event C_b in every aligned spatial cube. Prove a new uniform conditional spectral estimate after conditioning ALL cubes to be good, for a specified family of interior spatial links. This is an actual all-function gap of a two-half conditional refresh on these links at fixed exterior. It is not a gap of the full stationary slice, and does not establish a continuum mass gap. Independent analytic review required.

## 1. Interior color and exact conditional product

Partition the spatial bases into half-open b-cubes, and denote local coordinates x,y,z in each cube by integers from 0 to b-1. Let C_j be the Stage164 event that the sum of xy defects with bases in cube j is <=20/b, equivalently mean <=20/b^4. Put G=intersection_j C_j^c. We condition the actual stationary finite window on both adjacent full slices and temporal links and all central raw links except F, the following interior color. In every cube select the positive x links at y=2,4,...,b-2, z=0,2,...,b-2, all x. Split F into A and B by even and odd x. Each cube has exactly m=(b/2)^2(b/2-1) links in each half, m even, m>=3b^3/32 for b>=8.

All selected links have even global y,z and the same direction. Two selected links cannot share a spatial plaquette, since the opposite x edges of any such face differ by one in y or z, and the periods are even. For each selected link the two xy faces incident to it have bases at its own y and y-1, BOTH in the same cube. This includes boundary x links; the base x is the same in both faces. Thus each constraint C_j depends only on the free links in cube j and the frozen exterior. A selected link appears in no other cube's xy constraint. In particular every xy face based at a selected link contains exactly that one selected link. This is why the interior restriction in y is needed. There is no assumption of independence of the full spatial cells.

At fixed exterior Z, by Stage73 the ORIGINAL free links have independent tilted Haar densities with fields of norm <=6 beta. The conditional law after imposing G is therefore EXACTLY a product across cubes of the independent link laws in each cube conditioned on C_j^c, provided the latter event has positive probability. The next estimate proves uniform positive probability for each factor. This is conditional on Z and G; the distribution of Z itself is not a product and is changed by the conditioning.

## 2. Uniform rejection bound even with either half fixed

For either half of the m selected links in one cube, fix the other half and every other link. Consider the m distinct xy plaquettes based at the selected free half. If C_j holds their defects have sum <=20/b, since they are among the nonnegative defects in C_j. Thus at least m/2 have defect <=40/(bm) <=1280/(3 b^4), and chord <30/b². The chord threshold is <=1/2 for b>=8. Their conditional product distributions, as in Stage164, have the cap upper
    u=min(1,16(1+6 beta)^(3/2)(30/b²)^3).
The union over subsets of m/2 faces therefore gives
    Pr(C_j | fixed other half, Z) <= p := min(1,2^m u^(m/2)).
This holds for either half, at every exterior; no relation between the fixed half and C_j is required. If u<=1/16 then p<=2^-m. For beta=O(log b), log p is bounded above by -c b³ log b for large b. The use of a wider defect threshold than Stage164 is necessary because we only see the selected interior faces of a half, not half of all cube faces.

## 3. A conditional two-block covariance lemma

Let alpha,lambda be independent probability laws for the two halves before conditioning in one cube, let pi=alpha tensor lambda, and let C be a measurable excluded event with pi(C|A)<=p and pi(C|B)<=p almost everywhere, p<1. Set s=pi(C^c)>=1-p and nu=pi(.|C^c). The marginal densities of nu relative to alpha,lambda lie between (1-p)/s and 1/s. For real or complex functions f(A),g(B) centered in the respective nu marginals, their pi means obey
    |pi f|=|pi(f 1_C)|<=p ||f||_(L2(alpha)),
    |pi g|<=p ||g||_(L2(lambda)).
Indeed use the appropriate conditional C probability and Cauchy-Schwarz. Further
    |pi(conj(f)g 1_C)| <= p ||f||_(L2(alpha))||g||_(L2(lambda))
by Cauchy-Schwarz on the restricted measure and the two uniform row bounds. Independence BEFORE conditioning gives pi(conj(f)g)=overline(pi f) pi g. Consequently
    |nu(conj(f)g)| <= (p+p²)/(1-p) ||f||_nu ||g||_nu.
We used ||f||_alpha²<=s/(1-p)||f||_nu² and the corresponding inequality for g. This is an all-function maximal correlation upper q=min(1,(p+p²)/(1-p)) for the two halves AFTER conditioning, including arbitrary rare-state localized functions. It is not a bound on total variation of the entire conditioned law across many cubes. In particular p<=1/16 gives q<=17/240.

At fixed exterior Z apply the lemma in every cube and use the exact product across cubes from section1. Maximal correlation between the union A of all first halves and the union B of all second halves is still <=q, with NO factor equal to the number of cubes. To see this, write the conditional-expectation channel from A functions to B functions as the tensor product of its cube channels. Each channel sends constants to constants and centered functions to centered functions, and has centered norm <=q. Decompose the product Hilbert spaces as the orthogonal sum over subsets of nonconstant factors. Every centered summand has at least one such factor, and its channel norm is <=q (more precisely <=q to the power of the subset size). The finite product proof also works on general compact link spaces by completion of simple tensors. No independence is assumed after integrating the exterior Z.

## 4. Actual conditional spectral gap and its energy interpretation

At fixed Z and G let E_A and E_B denote conditional expectation onto the union of A and B variables respectively. On the centered conditional Hilbert space their ranges have cross norm <=q. Thus ||E_A+E_B||<=1+q on that space: the map (u,v)->u+v from the direct sum of their centered ranges has squared norm <=1+q by the covariance bound and 2||u||||v||<=||u||²+||v||²; its adjoint is f->(E_A f,E_B f). It follows that
    E_nu Var_nu(f|A) + E_nu Var_nu(f|B)
         >= (1-q) Var_nu(f).                          (1)
Equivalently the sum of the two conditional heatbath deficits has gap >=1-q on the complete fixed-exterior good-region free-link space. With equal probability random choice of a half to refresh, the normalized deficit has gap >=(1-q)/2. This is a genuine conditional spectral estimate for the actual constrained link law, for arbitrary functions of ALL selected links at once. For p<=1/16 the latter lower is 223/480, independent of beta within the stated cap regime, the surrounding volume, and the number of blocks. It includes all gauge-invariant functions without needing to fix gauge. These conditional refreshes draw the entire chosen half from its true good-region law, not independent unconstrained draws. Their gap does not count the cost of implementing a refresh.

Let E denote stationary path expectation and let f be a physical slice function. Conditional on the global event G, integrate (1) over the actual Z distribution, obtaining
    (1-q) E[1_G Var(f(V_0)|Z,G)]
       <= E[1_G Var(f(V_0)|Z,A,G)] + E[1_G Var(f(V_0)|Z,B,G)].
All expressions are unnormalized by Pr(G). This is an exact energy comparison even if the global good event has small probability. No global rarity assumption or union bound in the comparison constant is needed. For any extension of f to the full physical slice, each term on the right is bounded by the corresponding original half conditional energy, since the event-conditioned variance times its probability is at most the original variance (law of total variance). Each half conditional energy in the original path is <=<f,(I-P²)f> by Stage73, since the conditioning contains a complete neighboring slice. More directly the variance on the left without its coefficient is itself <=<f,(I-P²)f> by the same law of total variance. We do not present (1) as an improvement of that upper. It proves stability of a specific parallel conditional refresh on the constrained domain, rather than a lower on the complete physical Dirichlet form.

In a finite spatial box with K cubes Stage164 gives P 1_(G^c)<=min(1,K p_164), and the stronger two-sided conditional hypothesis of Stage115 holds with that union bound. If K p_164->0, its relative return and full-spectrum comparisons can be used for this G without inventing a new spectral equivalence. But at fixed cutoff with arbitrarily large spatial volume, K p_164 need not be small. The present conditional estimate (1) is independent of K, even in that regime; it does not resolve the global comparison of the unrestricted and all-good measures for arbitrary volumes.

## 5. The precise missing collective estimate

Variance under the conditioned path decomposes as
    Var(f(V_0)|G) = E[Var(f(V_0)|Z,G)|G]
                   + Var(E[f(V_0)|Z,G]|G).
The new inequality controls only the first term. The second term is the collective posterior variance; it can contain every low physical mode that is measurable or nearly measurable in the frozen variables. For example a physical function of the trace of an unselected plaquette made entirely of y,z links is already Z-measurable, so the first term is zero even though the function is nonconstant at finite beta. Positive conditional density of the unconstrained field and an open nonempty good set imply such nonconstant observables exist (choose the other fields in the good region and vary a y,z link in a sufficiently small open set). Thus the new local gap CANNOT be read as a full physical gap. It would be necessary to control the variance of the conditional means or a collective comparison for an appropriate family of updates over changing exteriors. In particular assuming independence of the conditional exterior or using only its most probable values would be unjustified.

This is a nontrivial local probabilistic estimate for the actual constrained Wilson law which survives arbitrarily many blocks, not a proof of the required collective inequality. No estimate at positive physical flow time, weak-coupling full transfer gap, nonperturbative cutoff scale or continuum construction is proved. All Stage153 gates remain open. Next seek an actual collective bound on the posterior term, rather than continue refining rare-event estimates without such a mechanism. Independent analytic review required.

## 6. Implementation

continuum-good-half-gap.mjs computes rational outward budgets using (1+6 beta)^(3/2)<=(1+6 beta)^2, u<=2^-k and p<=2^-max(0,k*m/2-m) (materialization capped downward). It checks the periodic interior-color geometry and the correlation bound in an elementary finite missing-diagonal product example. These diagnostics do not evaluate the actual conditional Wilson integrals or independently prove the analytic statements.
