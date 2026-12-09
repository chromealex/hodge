# Stage 251 — full-sphere mixing of aligned interacting Wilson stars and adaptive relative elimination

Baseline df06d239bf2f989ac888220dfa22f6329873a599. Actual isotropic finite spatial SU(2) Wilson theory, stationary restored four-slice path, spatial periods divisible by eight for the extensive regular geometry, beta sufficiently large. Stage250 disproves arbitrary-exterior polynomial mixing of a connected four-link star. Here prove a uniform, explicitly polylogarithmic-cost conditional bound on the same connected two-slice star under an exterior-only alignment criterion, WITHOUT truncating the free sphere variables. Construct adaptive elimination of arbitrarily many such stars, retaining the exceptional stars instead of trying to bound their relative resampling energy by their rarity. This supplies a relative physical-energy estimate for an adaptive observation and an actual state-weighted bound on the retained bad fraction. It does NOT prove a gap for the remaining interacting exterior or a continuum mass gap. Independent correctness and priority reviews open.

## 1. Exact conditional geometry and an exterior-only criterion

Use the four-slice stationary restored window [-1,0,1,2] of Stage35. The free variables in one group are four parallel direction-1 spatial links at each of times 0,1, with common longitudinal base and transverse offsets (0,0),(1,0),(-1,0),(0,1), as in Stage250. All other spatial links, all temporal links, and complete outer slices are fixed. The eight free unit quaternions q_i form two three-leaf stars with four temporal bonds pairing corresponding vertices. At general fixed exterior their exact conditional density is
    pi(dq) proportional to exp(beta [sum_i sum_(a in A_i) a dot q_i
                              +sum_(ij in G) q_i dot O_ij q_j]) prod_i dHaar(q_i).
The external staples a in A_i are unit quaternions. The maps O_ij are orthogonal real-linear maps with O_ji=O_ij^T; each is induced by the two fixed sides of an original shared face, with appropriate inversion/orientation. This follows by multilinearity and norm preservation of quaternion products. The central vertices have degree 4 (three spatial leaves plus their temporal counterpart) and two external staples (one frozen spatial face plus one outer temporal face). Each leaf has degree 2 (one spatial center plus its temporal counterpart) and four external staples (three frozen spatial faces and one outer temporal face). The sum of internal degree and external staple count is six at each site. No additional plaquette contains two free variables. The true outer vacuum factors are fixed. This is the original conditional Wilson density, not an approximating spin model.

For each i choose a_i^0 as one designated frozen spatial staple; there is at least one, including at the center. Use the same geometric designation at each middle time. Put e=1/100 and call the exterior good if simultaneously
    |a-a_i^0|<=e for every a in A_i,
    |O_ij a_j^0-a_i^0|<=e for every internal oriented adjacency ij.       (1)
The condition is independent of all eight free coordinates. It is gauge invariant because every coefficient transforms covariantly in its link's real orthogonal representation and shared-face maps intertwine the two representations. It is invariant under reflection t -> 1-t of the original path, which exchanges the stars and reverses the central temporal orientation. The same chosen frozen spatial staple rule is used on both layers.

There is a useful sufficient event in the full original law: all original plaquettes touching any of these eight free links have defect d_p=1-Re U_p <= u_*=e^2/18. Indeed each external contribution then has |a-q_i|<=sqrt(2 u_*) and each internal contribution has |q_i-O_ij q_j|<=sqrt(2 u_*). The triangle inequality gives external/reference differences <=2 sqrt(2 u_*) and internal reference differences <=3 sqrt(2 u_*)=e. Consequently failure of (1) is contained in the union of large-defect events on at most 48 original plaquettes. This statement concerns the actual geometry and gauge-covariant staples at arbitrary exterior; it does not depend on the special frozen identity values of Stage250.

## 2. A global entrance sweep and a contraction in a fixed product cap

Define the unscaled local field
    H_i(q)=sum_(a in A_i) a +sum_(j adjacent i) O_ij q_j,
and m_i(q)=H_i(q)/|H_i(q)| wherever H_i is nonzero. A one-site heatbath draws q_i from tilted Haar with field beta H_i(q). It leaves all other variables unchanged.

Assume (1). For a leaf, regardless of every other free variable, the field lies within 2+4e=2.04 of 4 a_i^0 and |H_i|>=1.96. For a vector lying in a ball of radius R<c about c a with |a|=1, its direction has sine of the angle to a <=R/c, positive cosine, and hence chord to a at most sqrt(2-2 sqrt(1-(R/c)^2)). This follows from the tangency of a ray from the origin to the ball, or by minimizing the distance from c a along that ray. Here the resulting leaf chord is <0.54.

Fix a tolerance delta<=0.01. During an initial sequential sweep update the six leaves in any fixed order, requiring each draw to lie at chord distance <=delta from its current mode m_i. All updated leaves then have chord <=0.55 from their own references. Next update the two centers successively. Their external field differs from 2 a_i^0 by <=2e, the three spatial leaves contribute a sum differing from 3 a_i^0 by <=3(0.55+e), and the temporal counterpart contributes a vector of norm one, regardless of its value. Thus the center field differs from 5 a_i^0 by at most 2.70, has magnitude >=2.30, and its direction has chord <0.57. Successful center updates end within 0.58. Throughout this sweep |H_i|>=1 on every updated site. After success every coordinate belongs to the closed product cap
    D={q: max_i |q_i-a_i^0|<=0.8}.
This entrance statement is from ANY initial eight-tuple on the full product of spheres, including antipodal values. It is not a conditional mixing estimate restricted to a cap.

Within D, each transported neighbor is at chord <=0.81 from a_i^0. Each external staple is at chord <=e. Hence
    a_i^0 dot H_i(q) >= (6-d_i)(1-e^2/2)+d_i(1-0.81^2/2)
                      >= 4.68,
where d_i is internal degree, either 2 or 4. In particular |H_i|>=4.68. For nonzero ambient vectors p,q, normalization satisfies
    |p/|p|-q/|q||<=|p-q|/min(|p|,|q|).
This follows by expanding the two squared norms; their difference is controlled by the product of the lengths. Since the field depends linearly on at most four neighbors, the simultaneous mode map m is a contraction in maximum chord metric on D:
    max_i |m_i(q)-m_i(q')| <= lambda max_i |q_i-q_i'|,
    lambda=7/8,
using 4/4.68<7/8. At the reference tuple, the field differs from 6 a_i^0 by <=6e, so the mode differs from a_i^0 by <=2e (normalize using the triangle inequality). Thus any mode at q in D is within lambda*0.8+2e=0.72 of its reference. Adding delta<=0.01 still stays in D. The contraction mapping theorem gives a unique fixed point q^* of m in this closed complete cap. No assertion about a global unique stationary point outside D is needed; the entrance sweep bypasses that question.

For a sequential sweep within D with every draw within delta of its current mode, denote the initial maximum distance to q^* by E. At intermediate steps the error is at most max(E,delta/(1-lambda))=max(E,8delta); at the end it is at most max(lambda E+delta,8delta). This follows by the Lipschitz bound at each changed coordinate and the fact that every coordinate is updated once. Starting from the entrance cap, after s successful additional sweeps the error is at most
    1.6 lambda^s+8delta.                                  (2)
This uses induction on the recurrence; both initial and fixed-point tuples lie in D. It is a deterministic statement about a sequence of successful full-sphere updates.

## 3. Quantified successful sweeps and a common full-sphere minorization

For a tilted Haar law exp(H m dot q)/z(H) on unit S^3, H>=1, the scalar Haar density is (2/pi)sqrt(1-x^2). Integration with d=1-x gives
    z(H)<= exp(H) H^(-3/2),
since (2 sqrt(2)/pi) Gamma(3/2)<1. Restricting to the chord cap of radius H^(-1/2) around m gives the lower
    z(H)>= exp(H-1/2)/(8 H^(3/2)),
using the elementary cap mass >=radius^3/8 for radius<=1 (Stage250). The upper holds for every H>0. For a chord radius delta and H>=1, split the exponential weight in half on the complement of the cap. The resulting bound is
    Pr(|q-m|>delta) <= exp(H/2-H delta^2/4) z(H/2)/z(H)
                     <=64 exp(-H delta^2/4).             (3)
This is a full-sphere bound, independent of the direction of the field.

For beta>=1 put
    s=ceil(log(2 sqrt(beta))/log(8/7)),
    delta=sqrt(4 log(1024(s+1))/beta).
In the rest of the proof assume beta is sufficiently large that delta<=0.01. Such a finite threshold exists, independently of exterior and spatial volume. The entrance sweep and the following s sweeps have 8(s+1) individual updates. At each step, conditional on success so far, the field magnitude is at least beta, by section 2. The conditional failure probability by (3) is <=1/[16(s+1)]. A union bound over the first failed update therefore proves that ALL prescribed sweeps succeed with probability >=1/2, uniformly over starting configurations. This probability is for the exact original untruncated heatbath, not for updates conditioned to succeed. By (2) and the definition of s, successful sweeps end with every coordinate within 9delta of q^*, since 1.6 lambda^s<=1/sqrt(beta)<=delta.

Take one further full sequential sweep, and prescribe the common target product of caps of radius beta^(-1/2) about the coordinates of q^*. Denote by nu the product of normalized Haar on these eight caps. If the preceding sweeps succeeded, every unupdated coordinate is within 9delta of q^*, and coordinates already drawn in their target caps are within delta. All such configurations lie in D: the previous ones already do by section 2, and the target caps do because q^* is within 0.72 of each reference, with radius <=delta. The current mode is within lambda*9delta of the corresponding fixed-point coordinate. Every point in its target cap is within 9delta of that mode. With beta<=H<=6 beta for the actual scaled field, its conditional density on that cap relative to Haar is at least
    beta^(3/2) exp(-243 beta delta^2).
Use m dot q=1-|m-q|^2/2 and the upper on z(H). The target cap Haar mass is >=beta^(-3/2)/8. Thus each one-site update minorizes normalized Haar on its specified cap with mass
    a_beta=(1/8) exp(-243 beta delta^2).
Sequential integration, restricting the previous updated coordinates to their target caps, gives the last complete sweep a minorant a_beta^8 nu for every initial tuple following successful sweeps. Combining with their probability yields a minorization of the entire prescribed deterministic sequence kernel K:
    K(q,dq') >= eta_beta nu(dq') for ALL q,
    eta_beta=(1/2) 8^(-8) exp(-1944 beta delta^2)
            =(1/2) 8^(-8) [1024(s+1)]^(-7776).         (4)
Each one-site heatbath preserves pi, so the deterministic sequence also preserves pi even though it need not be reversible. The target nu depends on the fixed exterior through q^* but not on the starting tuple. The constants in (4) are uniform over all good exteriors.

This is an explicit polylogarithmic, not exponential-in-beta, minorization for the specified fixed interacting graph. Constants and exponent are very conservative. No assertion of practical mixing time or sharp asymptotic is made.

## 4. Transfer of the minorization to a reversible conditional energy bound

Write E_i for the conditional expectation over one free link given the other seven in pi, and set H=(1/8) sum_i E_i, the positive selfadjoint random-scan heatbath Markov operator. Put q_H(g)=<g,(I-H)g> and l=8(s+2), the number of updates in the deterministic sequence of section 3.

For any centered g in L2(pi), the decomposition K=eta_beta nu+(1-eta_beta)R into probability kernels and stationarity imply
    Var_pi(Kg) <= (1-eta_beta) Var_pi(g).
Indeed the constant nu(g) contributes no variance, Jensen bounds Var_pi(Rg) by the variance in the output marginal pi R, and the mixture pi=eta_beta nu+(1-eta_beta) pi R implies (1-eta_beta) Var_(pi R)(g)<=Var_pi(g). The case eta_beta=1 is immediate. Therefore ||K|| on the centered space is <=sqrt(1-eta_beta), regardless of nonreversibility.

Sample the deterministic sequence from its stationary initial distribution pi. Every intermediate marginal is pi. The square of the total endpoint increment is bounded by l times the sum of the l individual squared increments, by Cauchy-Schwarz. For each heatbath update i, its mean squared increment is 2 <g,(I-E_i)g>, by conditional independent resampling. Every sweep updates each of the eight coordinates once, so their sum over l updates is 2 l q_H(g). On the other hand the endpoint mean square is 2(||g||^2-Re<g,Kg>) >=eta_beta ||g||^2. Consequently
    q_H(g) >= gamma_beta Var_pi(g),
    gamma_beta=eta_beta/(2 l^2).                         (5)
Complex functions obey the same proof. The result is a gap lower for the conditional random-scan sampler of the EIGHT full sphere variables, uniform over the chosen good exteriors. From (4), l=O(log(2+beta)), so gamma_beta^(-1)=O((log(2+beta))^7778), with a fixed but extremely large constant. This is stronger asymptotically than an inverse polynomial in beta, though entirely impractical as a numerical bound at moderate beta.

Let rho be the conditional maximal correlation between the two middle layers of this star. For unit centered functions f of layer 0 and g of layer 1, all updates of layer 1 leave f fixed. For an update of layer 0, g is measurable in the remaining seven coordinates, so conditional variance minimization gives <f,(I-E_i)f><=E_pi |f-g|^2. In particular q_H(f)<=E_pi |f-g|^2=2(1-Re<f,g>). Combine with (5), and optimize over f,g (including sign or complex phase), to obtain the independent bound
    1-rho >= gamma_beta/2.                               (6)
The inequality uses an all-function conditional joint heatbath gap, rather than a favorable pair angle for single links, and does not assume that the full layer marginals are log-concave. The contrast with Stage250 is exact: that example cannot satisfy (1). There is no arbitrary-exterior assertion in (6).

## 5. Adaptive elimination in the actual Wilson path, without a relative rare-energy assumption

For an extensive collection of disjoint interacting stars, use all longitudinal bases x_1 and transverse centers (x_2,x_3) both divisible by eight on compatible periodic spatial extents. At each center take the four direction-1 links of section 1. Distinct groups have no common variable and no spatial plaquette contains variables from two different groups: within one longitudinal base the transverse stars are separated, and a face with parallel direction-1 links has the same longitudinal base for both. The central temporal plaquettes only couple a spatial link to its corresponding copy at the adjacent time. The total selected spatial links per middle slice is V_s/16, where V_s is the spatial vertex count; this is one forty-eighth of the 3 V_s spatial positive links. Smaller deterministic collections with the same separation are also allowed.

In the actual restored four-slice law reveal Z consisting of every variable except all selected stars at the two middle times. Conditional on Z the stars are independent, with their original conditional laws described in section 1. The endpoint vacuum weights are fixed. Each goodness marker (1) is Z-measurable. Reveal the entire eight-tuple of every BAD star, retaining its data in a new observation Y together with Z and all markers. Given Y, every remaining good star still has exactly its original conditional law: the mask was chosen before revealing any free values, and independence given Z permits the additional bad values to be fixed without changing the others. No independence of markers or of the retained exterior marginal is asserted.

By (6) and exact tensorization of centered conditional expectation over independent good stars, the conditional maximal correlation between the remaining free variables in the two middle slices is at most 1-gamma_beta/2 on every Y. Empty good collections have zero conditional variance. For two independent restored paths use the same deterministic rule separately in each and take Y_all to be both adaptive observations. Their conditionally independent good stars again tensorize with the same bound, irrespective of how many there are. The observations are gauge invariant as sigma algebras and equivariant under exchanging copies; the marker rule is also reflection stable.

For any physical two-copy L2 function f, write f_t for its evaluation on the two full spatial orbits at t and P2=P tensor P for the true stationary physical transfer. The conditional squared increment is at least (gamma_beta/2) times the sum of the two conditional variances by the maximal correlation bound. Reflection of the actual path exchanges these variances in expectation. Since E|f_0-f_1|^2=2 <f,(I-P2)f>, this gives
    ||f_0-E[f_0|Y_all]||^2 <= (2/gamma_beta) <f,(I-P2)f>.  (7)
It also holds for one copy, with P in place of P2. The estimate is relative, independent of the number of stars and spatial volume, and includes arbitrary entangled superpositions. It does NOT bound the energy on the bad fibers: those fibers are retained. For globally antisymmetric f the conditional mean is exactly antisymmetric under exchanging the two observations, because the rule and both path laws are identical. In a tensor product spectral band [r,1], its squared norm is >=[1-(2/gamma_beta)(1-r^2)]_+ for normalized f. No independent physical spacing is supplied; if a proposed spacing a satisfies a (log(2+beta))^7778 ->0, the retained norm tends to one for bounded physical energy r=exp(-a E).

## 6. Actual state-weighted cost of the retained bad fraction

For a prescribed star let B be failure of (1). Its containment in the union of at most 48 original defect events of threshold u_* was established in section 1. Let B_ent be the actual Stage61 entropy upper, set C=12 B_ent+1 and alpha=7 beta/64, and let p=min(1,exp(C-alpha u_*)). In a normalized single-copy physical stationary band state f with P spectrum in [r,1], q=<f,(I-P)f><=1-r, a specified spatial defect at time 0 has endpoint state weight <=min(1,p/r) by Stage61 (if the uncapped exponential exceeds one, the capped bound is trivial). A temporal defect on the bond [-1,0] or [0,1] has time-0 weight <=min(1,p+q) by Stage233, using its symmetric original temporal-face insertion event. For a spatial face at time 1 or a temporal face on [1,2], first apply the analogous bound at time 1, then transfer to the weight at time 0:
    E[1_D |f_0|^2] <=2 E[1_D |f_1|^2]+2 E|f_0-f_1|^2
                    =2 E[1_D |f_1|^2]+4 q.
Consequently every specified defect event in the union has time-0 weight <=2 p/r+6 q, and
    E[1_B |f_0|^2] <= min(1,96 p/r+288 q).              (8)
The constants are conservative; no independence or comparison of excited-state densities with vacuum is used. The result depends on the actual inherited Stage61 and Stage233 bounds, not on good-field probabilities in a substitute model. At bounded B_ent and beta->infinity, p->0; the rate alpha u_* is extremely small but positive. For the actual vacuum take r=1, q=0.

For M predetermined separated stars let M_bad denote their number of bad markers. Summing (8) and dividing by M gives
    E[(M_bad/M)|f_0|^2] <= min(1,96 p/r+288 q).          (9)
This is an expected retained fraction in the weighted original path law, NOT a high-probability all-good event. It also bounds the analogous weight using the adaptive conditional mean, by conditional Jensen since the fraction is Y-measurable. Thus the cost of retaining the rare bad groups in the observation is small in actual low-band states under the stated asymptotics. There is no multiplication of the error by M in this fraction statement. It does not show that the entire bad sector has negligible energy or can be deleted without further proof.

## 7. Decision, provenance and limitations

The Stage250 counterexample is not bypassed by claiming that rare exteriors cannot carry energy. Instead their free variables are retained, and the genuinely interacting good conditional blocks obey the independent all-sphere estimate (5)-(6). The new candidate increment is the uniform entrance/contraction/minorization construction for the Wilson two-layer star, its polylogarithmic asymptotic bound, and the adaptive two-slice relative elimination (7) with actual marker cost (8)-(9). The strategy is applicable to the indicated fixed graph, not to arbitrary blocks with growing size or non-linear effective interactions.

Standard ingredients: tilted spherical Haar (von Mises-Fisher) normalization, elementary cap estimates, Banach contraction, Gibbs conditional resampling, common-minorant arguments, conditional variance, and tensorization. Related standard Gibbs-sampler literature includes Roberts and Rosenthal, On convergence rates of Gibbs samplers for uniform distributions, Ann. Appl. Probab. 8 (1998), 1291-1302 (bibliographic/excerpt search only); no theorem in that work is claimed to cover this interacting Wilson star. Compare internal Stages35,194-195,233,249-250. Stage194 already used exterior-measurable good masks on a different ribbon geometry; the novelty candidate here is not adaptive masking in itself. No exhaustive literature comparison or originality certification.

Next independent target: bound the actual collective retained dynamics after such adaptive elimination, or a mechanism that lets the retained observation lose its long-distance antisymmetry at bounded physical time. The observation still includes complete outer slices, non-linear couplings between retained groups, and the bad stars. The relative bound (7) is not a lower for the energy of all globally antisymmetric states; neither (8) nor (9) gives relative exceptional resampling-energy suppression. The physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group construction remain open. No numerical tests or independent proof verification were run; all derivations, including inherited Wilson path and spectral tails, require review.
