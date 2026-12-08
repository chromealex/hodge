# Stage 158 — sharp curvature-only normalization obstruction for averaged observations

Scope: actual spatial SU(2) configurations and the Stage156 volume-averaged observation, on compatible periodic spatial tori (all periods at least 2b), even b>=8. Establish a family in the exact identity observation fiber with nonzero arbitrarily small quaternion mean and uniformly O(b^-4) plaquette defects. This proves sharpness of the power of b in Stage157's first-moment probability comparison, even under gauge and translation invariant smooth positive auxiliary laws. Also give a small but genuine all-exterior lower probability of a small mean for the actual finite Wilson law. Neither a typical-boundary obstruction to the actual Wilson posterior nor a mass-gap counterexample. Independent analytic review required.

## 1. A nonlinear periodic field with all coarse links equal to identity

Fix a unit imaginary quaternion J, so exp(theta J)=cos(theta)+J sin(theta). All fields below are in its commuting subgroup, but are exact SU(2) configurations, not a linearization. Write R=b/2 and for integer y set d(y)=min(y mod b,b-(y mod b)). Define
    theta_y=2 pi d(y)/R,
    h_y=theta_y-kappa sin(theta_y),
    a_y=h_y/b,
with 0<kappa<=1/4. (The scalar kappa here is a profile parameter, not the Hamiltonian normalization.) Put
    U_x(x,y,z)=exp(a_y J), U_y=U_z=I,
independent of x,z and time, and all temporal links I. This is well-defined periodically since the fine y period is a multiple of b. The logarithm a_y J lies in the principal chart since 0<=h_y<=2 pi and b>=8. The only nonzero component of the logarithmic cochain is the x-component, independent of x, so its ordinary linear divergence is zero.

Use Stage156's tree paths C_X(u) inside a cell and C_(X+mu)(u) in the next cell, with the latter a translated copy. The field is invariant under every spatial translation by a multiple of b. Consequently the two tree products are identical. All group elements commute, so
    W_(X,mu)(u)=C_X(u) L_(X,mu)(u) C_(X+mu)(u)^-1=L_(X,mu)(u).
This holds for ANY choice of the translated connector paths, not only the specified coordinate order; averaging different such choices makes no difference. For mu=x, the central segment has fixed y and consists of b equal links, so W_x(u)=exp(h_(u_y) J). For mu=y,z it is I. The same computation works after any fine translation of the original field: the x mean over a full period b is unchanged.

As y runs from 0 to b-1, the numbers exp(theta_y J) contain each R-th root of unity exactly twice. Indeed the endpoints d=0,R each occur once and represent the same root; the intermediate d occur twice. Thus the original mean at kappa=0 is zero. For kappa>0 the imaginary parts of exp(h_y J) cancel in conjugate pairs (the phases theta and 2 pi-theta occur equally often). The mean is the real number
    m(kappa)=(1/b) sum_y cos(theta_y-kappa sin theta_y).
For 0<=s<=kappa, |sin(theta-s sin theta)-sin theta|<=s |sin theta|, hence
    sin(theta-s sin theta) sin theta >=(1-s) sin² theta.
Integrate in s using the derivative of cos(theta-s sin theta). Since the original cosines have average zero and the original sin² have average 1/2 (R>=4), obtain
    kappa/2-kappa²/4 <= m(kappa) <= kappa.              (1)
The upper follows from the Lipschitz bound on cos and |sin theta|<=1. Thus m(kappa)>0, and m(kappa) can be arbitrarily small even at a fixed b. The actual normalized coarse x link is +I, without using the fallback. The other coarse spatial links and the ordinary coarse temporal links are I. The construction is exactly in the nonlinear identity fiber of the Stage156 map. It also survives averaging over all translated connector orders.

## 2. Gauge-invariant curvature budget

Only the spatial x-y plaquettes can be nontrivial; their holonomies are exp(plus or minus (a_(y+1)-a_y)J). The cyclic distances d change by at most one per step, including the periodic seam. The scalar map theta -> theta-kappa sin theta has derivative at most 1+kappa<=5/4 in absolute value. Therefore
    |a_(y+1)-a_y| <= (1+kappa) 4 pi/b² <=5 pi/b² <16/b².
The chord is bounded by the phase difference and the Wilson defect by half its squared chord. Thus the actual configuration satisfies
    max_p |U_p-1| <=16/b²,
    max_p (1-Re U_p) <=128/b⁴.                        (2)
The other space-time plaquettes have defect zero. These are gauge-invariant statements. Some plaquettes are nonidentity, since the nonconstant scalar profile is strictly increasing with d and its nonzero adjacent changes are less than 2 pi. The configuration is not pure gauge. Its link logarithms can be of order b^-1; it need not satisfy the much smaller b^-2 chart radius of Stage157. There is no contradiction with that chart's nonlinear action lower.

In particular a lower on the mean norm depending only on an unscaled uniform small plaquette defect cannot hold uniformly in b, even on the exact hidden identity fiber and with the ordinary divergence condition. For fixed b the small-mean limit kappa->0 retains (2) with the same bound. The coherent integrated phase, not a large microscopic plaquette, produces the cancellation.

## 3. Sharpness of the first-moment probability power

The Stage157 estimate for ANY law with uniform bound d_* on expected plaquette defects reads
    Pr(|M|<=1-eta) <= min(1,4 b⁴ d_*/eta).
One might attempt to improve the power using a more symmetric choice of connector order. This cannot work if only d_* is used. Take kappa=1/8 in the construction and use the point mass at this configuration, or randomize all fine translations and independent vertex gauges. Gauge actions preserve the norm of M and all plaquette defects; translations preserve the entire mean computation. This produces a gauge- and translation-invariant law, with
    d_*<=128/b⁴,    Pr(|M_x|<=1/2)=1.
For any p<4 and constant C independent of b, a proposed inequality min(1,C b^p d_*/eta) with eta=1/2 would give at most 256 C b^(p-4), tending to zero. This disproves that class of inequalities. It is not a statement that the actual Wilson law has the same probabilities.

The obstruction is not an artifact of singular auxiliary probability laws. At kappa=1/8 perturb each fine link within chord h=1/(64 b²) of the constructed link (including the temporal links) by independent smooth compactly supported group noise. Telescoping products of unit quaternions shows each W changes in chord by at most 7b h (the Stage157 path length). Thus |M_x|<=1/8+7b h<1/4 everywhere on the perturbed support. Each plaquette chord increases by at most 4h, so its defect is at most (16+1/16)²/(2b⁴)<145/b⁴. Average this smooth law over fine translations and vertex gauges, which preserve the bounds and smoothness at finite volume. Finally mix with independent Haar of weight b^-4, obtaining a smooth strictly positive probability density relative to product Haar. Its uniform expected defect is <=147/b⁴ (every Haar defect is at most two), and
    Pr(|M_x|<=1/4)>=1-b^-4.
Thus the same obstruction to every power p<4 holds for smooth strictly positive gauge- and translation-invariant laws. These constructed laws are NOT the Wilson Gibbs family; positivity and invariance alone do not control the coherent phase. The claim is about the information available from a single moment, not a universal bound on the actual Wilson expectation.

This also corrects the preliminary idea of a b³ budget from symmetrizing connectors. Such a bound cannot follow from d_* alone. An improvement must exploit cancellation of curvature increments under the actual interacting law, or a different observation map and corresponding spectral bridge.

## 4. A genuine local probability lower in the actual Wilson measure

For completeness the small-mean event is not excluded by the support of the actual measure, even after conditioning on arbitrary exterior links. Fix one observed x link, kappa=1/8, and let S be the union of fine raw link supports of all its paths. They are in the two adjacent half-open spatial cells (tree paths inside their cells, central length-b paths between the offset endpoints). Hence |S|<=6b³. Fix every raw link outside S, with arbitrary values. At each finite beta>=0 the true conditional law under the four-dimensional periodic Wilson probability has density proportional to exp(beta sum of incident plaquette half traces) relative to product Haar on S. There are at most 6|S|<=36b³ affected plaquettes, and each half trace is between -1 and 1. Consequently its normalized density is everywhere at least exp(-72 beta b³). This bound does not assume the exterior is good.

Restrict each link in S to the chord cap of radius h_0=1/(64b) about its prescribed value from section1. Haar invariance and Stage18's cap estimate give Haar probability at least h_0³/8 per link. On the full product cap the observed mean changes by at most 7b h_0=7/64, so its norm is at most 1/8+7/64=15/64<1/4. All exterior values are irrelevant to this particular observation. Therefore the actual conditional probability satisfies
    Pr_beta(|M_x|<1/4 | outside S)
        >= exp(-72 beta b³) (h_0³/8)^(6b³).            (3)
The exponent and cap power are deliberately outward: if S or its affected count is smaller, the lower only improves. This holds for finite Wilson measures with spatial periods at least 2b and ordinary plaquette incidence at most six (take temporal extent >=3). It also gives the unconditional lower. For fixed finite spatial size and beta it passes to the stationary long-time path through the finite-window convergence, e.g. use the product cap's compact closure contained in the strict mean event and the closed-set inequality for weak convergence. The cap probabilities in (3) are much too small to imply typicality or obstruct a scale-uniform posterior theorem. In particular no positive lower independent of b or beta is claimed.

## 5. Consequences for the research route

Stage156's linear coercivity and Stage157's deterministic small-chart bound are not contradicted. The new result shows that neither small local gauge-invariant curvature, its first moment, nor a change of connector order can alone furnish a scale-uniform lower on |M| for the exact nonlinear observation. Tiny coherent fluxes integrated over area b² can produce phase cancellation. The missing control is on multi-plaquette correlations or on the exact effective observation law in the joint growing-block and weak-coupling regime. The physical observation/reconstruction estimate of Stage154 concerns actual conditional variances of arbitrary invariant functions; it is not refuted by these deterministic configurations. The first-moment obstruction rules out a particular proposed input to it.

Next examine exact observations that retain an additional magnitude or regularize the mean without discarding the signal, or obtain actual Wilson correlation estimates for the transported curvature increments. Any enlarged observation must have a separate observed-correlation estimate; it cannot be assumed to have product Haar reference. No weak-coupling entrance, relative reconstruction, physical spectrum bound, actual running scale or continuum construction is proved. All Stage153 continuum gates remain open. No novelty or formal verification claim; independent analytic review required.

## 6. Implementation

continuum-curvature-coherence.mjs checks the exact rational bounds for mean, curvature, smooth-law mixture, local cap probability and finite root multiplicities. It does not evaluate Wilson integrals or independently validate the paper argument.
