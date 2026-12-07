# Stage 30 — weak-field one-link transport, exceptional staple clusters and a cold-field obstruction

Scope: SU(2) with the unit-quaternion chord metric. The one-link tilted Haar statements are exact for any positive field magnitude. The probability bounds apply to the FULL periodic four-dimensional Wilson Gibbs measure under Stage 19's extents-divisible-by-four and beta>=8 hypotheses. They are unconditional, not estimates of arbitrary fixed exterior laws, and not estimates of the physical orbit bridge at bounded physical time. No weak-coupling mass-gap, continuum construction, novelty or formal verification claim.

## 1. All-field moment bounds in the locally aligned law

For h in R^4 with H=|h|>0 and m=h/H, write nu_h(dq)=exp(h dot q) Haar(dq)/Z(h). By rotational invariance of round S3, t=1-m dot q in [0,2] has density proportional to
    exp(-H t) sqrt(t(2-t)).
This is the semicircle density of one coordinate, expressed as a defect. Integrate the derivative of t^k exp(-Ht) sqrt(t(2-t)) for an integer k>=1. The endpoint boundary terms vanish, and the derivative is integrable (the possible inverse square root at 2 is integrable). Dividing by the normalization yields
    H E[t^k] = (k+1/2) E[t^(k-1)] - (1/2) E[t^k/(2-t)].
The last term is nonnegative, so
    E[t^k] <= min(2^k, (3/2)_k / H^k).
In particular E t<=3/(2H), E t^2<=15/(4H^2), and E||q-m||^2=2 E t<=3/H. The mean is A(H)m by rotational symmetry around m, with A(H)=1-E t; A(H)>=0 by the positive tilt of the even coordinate density. Hence A(H)>=max(0,1-3/(2H)). These estimates are independent of volume and do not assume h is a sum of perfectly aligned staples.

## 2. Chord Wasserstein estimate for two nonzero large fields

Let h=H m and h'=H' m', H,H'>=H0>0. Here W1 is computed on S3 with cost ||q-q'||. For equal magnitudes, take the rotation sending m to m' in their two-dimensional plane (at opposite directions use any perpendicular axis for a pi rotation). Its operator norm difference from the identity is |m-m'|. Pushing nu_(H m) forward by this rotation gives nu_(H m'), and the coupled chord cost is at most |m-m'|. This is a rotation of the round one-link group manifold, not a simultaneous transformation of the surrounding lattice.

For equal direction and unequal magnitudes, write q=cos(theta)m+sin(theta)n with n uniform on the orthogonal S2 and independent of theta. The angle density is proportional to exp(H cos theta) sin^2(theta) on [0,pi]. As H increases it is stochastically decreasing: the likelihood ratio between two tilts is a decreasing function of theta, so the CDFs are ordered (one sign change of their density difference, or the covariance identity for decreasing functions). Couple the angle quantiles using one uniform variable and use the same n for both q. The expected chord distance is at most the expected absolute angle difference, which by the ordering is the difference of the mean angles. Differentiation under the compact angle integral gives
    |d E_H theta/dH|=|Cov_H(theta,cos theta)|.
Since t=1-cos theta>=2 theta^2/pi^2 (concavity of sine on [0,pi/2]), theta^2<=5t using pi^2<10. Cauchy-Schwarz, with the preceding two moments, gives
    |Cov(theta,t)| <= sqrt(E theta^2 E t^2)
      <= sqrt(225/8) H^(-3/2) <=6 H^(-3/2).
Integrate over the radial interval to bound the chord transport by 6 |H-H'|/H0^(3/2).

Use the triangle inequality for W1 to combine the rotation and radial couplings. The exact Euclidean identity
    |h-h'|^2=(H-H')^2+H H' |m-m'|^2
and two-dimensional Cauchy-Schwarz then give
    W1(nu_h,nu_h') <= [sqrt(1+36/H0)/H0] |h-h'|.
This bound does NOT require that the straight line between h and h' stay at large magnitude (e.g. opposite directions are permitted). It is asymptotic to |h-h'|/H0 at large H0. The simpler bound (1+18/H0)/H0 follows from sqrt(1+x)<=1+x/2. The global bound W1<=|h-h'|/2 also follows from Stage 03's uniform tilted Haar covariance <=I/4: along the field interpolation an event derivative has magnitude <=E|centered score|/2 <=|delta h|/4, and chord diameter two converts TV to W1 by a common-density coupling. The calculator takes the minimum of valid bounds and uses outward rational square-root bounds; it does not calculate the optimal W1 coefficient. The radius and moment estimates are analytic, not quadrature results.

## 3. Good staple fields and unconditional exceptional clusters

For a positive link e=(x,y) of the full 4D periodic lattice, its six plaquette contributions can be written s(U_p)=U_e dot A_(e,p), with A_(e,p) a unit-quaternion staple independent of U_e. This follows by cyclically ordering the four factors of the oriented holonomy: when U_e occurs forward the staple is the inverse of the remaining ordered product; when inverse, it is that product. Each staple transforms as U_e under a vertex gauge transformation (one can also see this from the path endpoints). The conditional field is h_e=beta sum_(p contains e) A_(e,p). Thus H_e=|h_e| depends only on the other links and is gauge invariant.

Take 0<delta<=1. If all six incident plaquettes have chord defect strictly below delta, then for every such staple
    U_e dot A_(e,p) >1-delta^2/2,
since ||U_p-1||^2=2(1-s(U_p)). Consequently H_e>H0=6 beta (1-delta^2/2). Define a weak staple field by H_e<=H0. Every weak-field link forces at least one incident plaquette of chord defect >=delta. It does NOT force its own link to be far from identity in a chosen gauge; the event is gauge invariant.

Use Stage 19's unconditional fixed distinct bad-face set estimate exp[-R ceil(m/4)], with R=max(0,7 beta delta^2/16-96 B(beta,shape)). The probability of weakness at one prescribed link is <=min(1,6 exp(-R)). For any fixed k distinct weak links, assign a witness bad face to each (at most 6^k choices); each face contains at most four of those distinct links, so at least ceil(k/4) distinct faces are selected. For any assignment its probability is bounded by Stage 19 with ceil(ceil(k/4)/4)=ceil(k/16). Thus
    P(all k specified links weak) <= min(1, 6^k exp[-R ceil(k/16)]).
For the adjacency of unoriented links by shared endpoints in four dimensions, the degree is <=14 (two vertices with at most eight incident edges each, removing the link itself). A connected k-edge support containing a given root has at most (4*14)^(k-1)=56^(k-1) possibilities by the rooted ordered tree encoding of Stage 10. A component of size >=k has such a rooted k-subset. Hence
    P(root is in a weak-field component of size >=k)
        <= min(1, 56^(k-1) 6^k exp[-R ceil(k/16)]).
In particular R/16>log 6+log 56 suffices for exponential decay in the component size at fixed root. The code uses the rational upper logarithms of Stage 17 and a dyadic upper by flooring the positive net exponential rate. The estimates inherit Stage 19's finite-volume B and its hypotheses, so their use along varying volumes must keep that correction; no new unconditional uniform-in-all-beta spatial mixing is asserted. They are probabilities of configurations under the actual periodic Gibbs law, not conditional estimates after holding the outside of a bad region fixed, and not high-representation probabilities.

## 4. A genuine failure of a standard single-link chord Dobrushin scheme

One might hope to use section 2 and H_e approximately 6 beta to make the individual chord transport influences small. There is an obstruction even in the cold configuration. For extents >=4 each link has six incident plaquettes, and its 18 other-link incidences are DISTINCT: in each transverse direction the two parallel opposite links and four transverse links are distinct, and the groups for the three transverse directions do not overlap. Take every exterior link equal to identity, giving h_e=6 beta 1. Change just one of these 18 neighbor links from identity to exp(t v), v a unit imaginary quaternion. Exactly one staple changes to exp(+/- t v), the other five remain identity. Thus
    h_e(t)=beta(5 + exp(+/- t v)).
At t=0 its magnitude has zero derivative, while the derivative of its direction has norm 1/6. The mean of the conditional link is A(H_e(t)) h_e(t)/H_e(t); its derivative at zero has norm A(6 beta)/6. (A is smooth by the compact integral.) For any coupling the chord W1 is at least the distance between the ambient quaternion means, by Jensen/triangle inequality. Divide by the changed exterior link chord and take t->0; the denominator is asymptotic to |t|. Therefore each separate worst-case chord-Wasserstein influence coefficient is at least A(6 beta)/6. Their sum obeys
    row >= 3 A(6 beta) >= 3 max(0,1-1/(4 beta)).
In particular the sum exceeds one for beta>3/8 by this sufficient lower bound. The same calculation for the AUXILIARY temporal-gauge fine cylinder of Stage 01 has 12 distinct spatial neighbor links and two distinct temporal neighbors, again six staples or linear pair factors, giving
    row_aux >= (7/3) max(0,1-1/(4 beta)).
This exceeds one for beta>7/16. Use spatial extents >=4 and time circumference >=3 for this auxiliary count. These lower bounds hold also if the allowed environments include only an arbitrarily small neighborhood of the cold environment, since the variations are infinitesimal. They concern the ordinary sum of individual worst-case influences in the unweighted chord metric on full link configurations. They are NOT a lower bound on the actual physical bridge coefficient of Stage 29; cancellations, gauge quotient, collective updates and other metrics are not captured by that row. In particular failure of this sufficient Dobrushin approach is not a no-mass theorem.

Even H_e=0 is possible with a fixed exterior: set the six opposite parallel links of the six incident plaquettes to three +1 and three -1, all other exterior links identity. They are distinct, and each occurs only in its own incident plaquette. The six staples then sum to zero. This explicit example (a different configuration from Stage 19's five-negative frustrated target) rules out an unrestricted deterministic lower bound on H_e. The code constructs it and checks the staple sum.

## 5. Annealed transport and why an additive rare-event error is not sufficient

Consider ANY coupling of two configurations U,U' each with the actual full periodic Wilson marginal (same beta, shape). For a specified link e, the two tilted conditional laws depend on their respective exterior fields. On the event both magnitudes exceed H0, section 2 bounds their W1 by L(H0) |h_e-h'_e|. Telescoping the product of the three unit quaternions in each staple yields
    |h_e-h'_e|<= beta sum_(j incidence neighbor of e) ||U_j-U'_j||.
On the remaining event W1<=2. If p_bad bounds the one-link weak-field probability from section 3, a union bound gives
    E W1(nu_(h_e),nu_(h'_e))
      <= min(2, beta L(H0) sum_j E||U_j-U'_j|| +4 p_bad).
The two endpoint marginals need to be genuine Wilson laws to use this p_bad. The estimate does not apply to a pair of arbitrary fixed endpoint bridges and does not produce a multiplicative contraction even if its additive term is tiny. In particular after an update one cannot assume its error is proportional to the current mismatch or derive a spectral norm estimate by iterating this inequality. The cold lower bound already shows why the one-link triangle-inequality scheme is insufficient. Symbolic very small p_bad can be rounded upward at the chosen bits for the displayed annealed bound.

For an exact warning, consider a stationary two-state reversible chain with mu(1)=p in (0,1), mu(0)=1-p, and transition P=(1-epsilon)I+epsilon 1 mu, 0<epsilon<=1. Its centered eigenvalue is exactly 1-epsilon, independent of how small p is. At the stationary path's two-neighbor bridge let q(x,z) be its conditional probability of state 1. The average q under the actual stationary endpoint pair law equals p by the tower property. For two independent such endpoint pairs, the expected bridge W1 with the discrete distance is E|q-q'|<=E(q+q')=2p. Thus an arbitrarily small stationary average transport discrepancy can coexist with an arbitrarily slow excited mode (gap -log(1-epsilon)<=2epsilon for epsilon<=1/2). The arithmetic implementation computes the exact three-state masses and expected bridge discrepancy. This is not a Wilson measure; it demonstrates why unconditional rare-event control or averaged absolute transport without a relative functional inequality does not exclude slow rare-sector observables.

## 6. Implementation and remaining problem

weak-transport.mjs provides exact BigInt rational moments, large-field transport witnesses, cold influence lower bounds, Stage 19 weak-staple cluster estimates and the additive annealed inequality. The local geometry diagnostics compute staples from the actual oriented plaquette factors, verify their gauge covariance, target-link independence, trace identity and all 18 distinct neighbors. Small numerical quadrature verifies representative tilted Haar moments and the cold first-moment derivative; it is not interval arithmetic or a numerical optimal transport calculation. The rational rare-state example isolates the gap in the average-to-spectral inference. All analytic derivations are paper arguments, dependent on the cited earlier stages and subject to independent review.

The mathematical output at large beta is actual local concentration/transport and unconditional exceptional-region control, together with a rigorous obstruction to one specific fine-link Dobrushin scheme. It is not a volume-uniform weak-coupling gap, a bound on the full physical orbit bridge coefficients, a proof of UV-to-IR entrance or of continuum existence. A next step must treat collective gauge-invariant modes and rare sectors in a norm or relative variance inequality appropriate to the full physical spectrum at bounded physical time; one cannot infer that estimate just by applying the preceding strong-coupling Chebyshev recursion to these local weak-field constants.

References: PROOF-03.md (uniform tilted Haar covariance), PROOF-10.md (rooted connected support counting), PROOF-17.md (exact logarithm arithmetic and scaling), PROOF-19.md (unconditional joint bad-field estimates), PROOF-25.md (local-to-global obstruction), PROOF-27.md and PROOF-29.md (physical path variance and quotient transport). The moment, radial transport and cold derivative bounds are derived explicitly here.
