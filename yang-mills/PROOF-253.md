# Stage 253 — parallel block entrance and polynomial two-layer contraction on growing connected Wilson ribbons

Baseline ab5df74d098f6ae6e4569e5d780a39bf76b59833. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored four-slice path, spatial periods divisible by four and at least eight, beta sufficiently large. Extend the fixed-size aligned star control of Stage252 to connected spatial ribbons of length growing as exp(c beta) for a sufficiently small strictly positive constant c. Use temporal-pair updates for an entrance from arbitrary full-sphere configurations and parallel checkerboard updates for the cap comparison, so the number of BLOCK updates and conditional spectral estimate do not grow with ribbon length. Obtain a uniform full-sphere block-sampler gap and a polynomial two-layer maximal-correlation deficit, plus actual adaptive removal and rarity bounds. No contraction of the retained collective law or mass-gap theorem. Correctness and priority review open.

## 1. Original Wilson ribbon geometry

In the restored stationary window with spatial slices at times -1,0,1,2 retain all temporal links and the complete two outer spatial slices. At each middle time select the same contiguous interval of m positive direction-1 spatial links at fixed longitudinal base x_1 and fixed transverse coordinate x_3, varying x_2. The interval can be an open segment with frozen neighboring sites, or the full even periodic x_2 cycle. For a segment assume there is at least one frozen site outside it. Choose separated such ribbons so no spatial plaquette contains links from different ribbons, for example use even x_3 and segments separated by at least one unselected x_2 site at each x_1. Distinct x_1 bases of parallel links do not share spatial faces. Conditional on the original exterior the different ribbons are independent. The conditional law of one ribbon is exactly
    pi(dq) proportional to exp(beta [sum_i sum_(a in A_i) a dot q_i
                         +sum_(ij in G) q_i dot O_ij q_j]) prod_i Haar(dq_i).
Here i runs over 2m quaternions on the two middle layers, G is the ladder graph of the ribbon (within-layer nearest neighbors and vertical temporal pairs), O_ij are fixed orthogonal maps with O_ji=O_ij^T, and A_i are unit external staple vectors. This follows by the original plaquette geometry, since any shared face has just two varying parallel spatial links and all other sides fixed; outer temporal faces and frozen spatial faces give linear fields. Every free site has degree d_i<=3 and 6-d_i external staples. The two outer vacuum weights remain fixed. This is not a model substituted for Wilson theory.

Choose a designated frozen transverse spatial staple a_i^0 at every site (there are at least two such spatial faces in the x_3 direction). Use the same rule on both layers. With e=1/100 impose the exterior-only alignment criterion
    |a-a_i^0|<=e for each a in A_i,
    |O_ij a_j^0-a_i^0|<=e for every oriented internal adjacency.        (1)
It is gauge covariant, reflection stable, and independent of all free values. The proof of the sufficient defect criterion in Stage251 applies without any graph-size cost: if every incident original plaquette has defect <=u_*=e^2/18, then (1) holds by the triangle inequality. There are at most 12m incident faces, counting both layers. Unlike Stage252 the connected component here can have an unbounded number of sites.

## 2. A two-quaternion cone lemma for joint vertical updates

We need an entrance estimate that is valid even when ALL neighboring pairs start outside their aligned caps. Condition on the rest of the ribbon and jointly refresh the two spins of one vertical pair. After transporting the second spin by the orthogonal vertical bond map, their conditional weight is exactly
    exp(beta [A dot u+B dot v+u dot v]).
Let a be the first reference a_i^0 in these common coordinates. The second reference differs from a by <=e. If a site has l=6-d_i>=3 external staples, its conditional linear field in the vertical pair includes those l terms and at most 5-l arbitrary unit spatial neighbors. Hence before transport it differs from l times its own reference by at most 5-l+l e; after transport it differs from l a by at most 5-l+2l e. In particular both A and B have norms <=5, longitudinal components >=0.9, and directions making angle at most theta=arcsin(0.7)<pi/4 with a. Indeed the relative ball radius is at most 2/3+2e<0.7; the angle estimate is the elementary tangent-ray bound of Stage251. The longitudinal projection is at least l-(5-l+2l e)>=0.94. These estimates do not require any neighbor value to be close to a reference.

We prove that all maximizers of F(u,v)=A dot u+B dot v+u dot v lie in the closed cone of angle theta about a. First reflect any negative longitudinal component of u or v across the hyperplane perpendicular to a. The longitudinal external terms strictly increase whenever a negative component is reflected, and the pair dot product cannot decrease (the two longitudinal components are replaced by their absolute values). Thus maximizers are in the closed northern hemisphere. In that hemisphere write each spin as cos(phi) a+sin(phi) omega, phi in [0,pi/2], omega a unit vector perpendicular to a, with arbitrary choices at the poles. Replace both phi by min(phi,theta). For a field whose direction makes angle <=theta with a, the external dot product strictly increases if phi>theta: on [theta,pi/2] its derivative in phi is at most -|A| sin(phi-theta) for the corresponding field (use cos(phi)>=0). The pair dot product cannot decrease under the simultaneous clipping. In fact for original angles phi,psi and c=omega_u dot omega_v it equals cos(phi-psi)-(1-c)sin(phi)sin(psi). Clipping decreases |phi-psi| and decreases both sines, so both terms are nondecreasing. This proves the claim without any uniqueness or Hessian assumption. The cone chord radius sqrt(2-2 sqrt(1-0.7^2)) is <0.76, strictly below 0.79.

There is a uniform exponent loss kappa>0 for the closed set max(|u-a|,|v-a|)>=0.79, compared with max F. To prove this, rotate a to one fixed unit vector by an ambient orthogonal change and consider the compact field parameter set |A|,|B|<=5, A dot a,B dot a>=0.9, directions within theta. Both the unrestricted maximum of the continuous F and its maximum over the fixed closed bad set are continuous functions of (A,B) (uniform continuity or the elementary sup-norm difference bound). The preceding strict exclusion shows their difference is positive everywhere; compactness gives a strictly positive minimum. Take kappa to be the smaller of this minimum and 1. This is an existence proof of a uniform positive constant, not a numerically evaluated sharp value.

For beta>=1 the partition function of this pair is bounded below by the Haar mass of caps of fixed chord radius h=kappa/24 around any maximizer times exp(beta(max F-kappa/2)): changing each spin by h changes F by at most (5+5+2)h=12h. The two cap masses are each >=h^3/8 by Stage250. Therefore
    Pr(max_i |q_i-a_i^0|>0.8 | all other ribbon spins)
          <= C_pair exp(-kappa beta/2),
    C_pair=64 h^(-6).                                    (2)
Indeed the displayed event implies a chord >0.79 in the common reference coordinates. All estimates are uniform over arbitrary values of the other spins, every aligned exterior and every pair in the ribbon. The pair update is the exact original untruncated conditional law, not a cap-restricted replacement. Notice why updating the vertical pair jointly matters: the lower bound on its external field by itself does not exceed the strength of the vertical bond.

## 3. Constant number of parallel updates, for a growing connected ribbon

Color the spatial path or even spatial cycle of vertical pairs with two alternating colors. A pair-color heatbath updates ALL vertical pairs of that color simultaneously, conditional on their complement. Those pairs are conditionally independent since none are spatial neighbors. Run the two pair-color updates, one after the other. By (2) and a union bound, the probability of ending with all 2m sites in
    D={max_i |q_i-a_i^0|<=0.8}
is >=1-m C_pair exp(-kappa beta/2), uniformly over all initial configurations. Later updates of the second color do not change the first color. No independence of unconditioned spins is used.

Within D the deterministic mode map
    H_i(q)=sum_(a in A_i)a+sum_(j adjacent i) O_ij q_j,
    m_i(q)=H_i(q)/|H_i(q)|
obeys the same estimates as in Stage251/252, with d_i<=3 instead of <=4. The field projection onto a_i^0 is at least
    (6-d_i)(1-e^2/2)+d_i(1-0.81^2/2)>=4.68.
Normalization of vectors gives a maximum-chord Lipschitz bound <=(7/8)=lambda on D. At a^0 the mode differs from the reference by at most 2e, so all modes in D stay within 0.72 of the reference. The mode map has a unique fixed point q* in D, with maximum distance <=0.16 from a^0, by the contraction estimate. These arguments are uniform in m (the finite product with maximum metric is complete).

The whole ladder is bipartite, using the parity of x_2 plus time. A site-color heatbath updates all sites of one ladder color, conditionally independent given the other color. In D, if every draw is within delta=1/1000 of its current mode, the configuration stays in D. The two-color sweep reduces the maximum fixed-point error to at most max(lambda E+delta,8delta) when the starting error is E: this is the same per-update argument as Stage251, and sites within a color have no mutual dependence. After s=32 successful full sweeps the error is <=1.6 lambda^s+8delta<0.1. Thus the endpoint lies in
    D_* = product_i {q_i: |q_i-q_i*|<=0.1}.
The full-sphere tilt tail of Stage251, with |beta H_i|>=beta along successful sweeps, bounds the failure probability of a draw by 64 exp(-beta delta^2/4). Use a union bound over the 2m s draws, conditional on successes up to each independent color batch. No statement about all sites of the original spatial volume being good is needed.

Let K denote the sequence of the two pair-color updates followed by s two-site-color sweeps. This is ell=2+2s=66 BLOCK updates, not 66 individual sites. It preserves the exact pi, since each step is its own conditional expectation. We have
    inf_q K(q,D_*) >=1-m C_pair exp(-kappa beta/2)
                         -128 m s exp(-beta delta^2/4).               (3)
In particular define c_* = min(kappa/4,delta^2/8)>0. For every integer 1<=m<=exp(c_* beta), and all sufficiently large beta independent of m and exterior, (3) is >=1/2. This is an entrance into a fixed product cap with a uniformly bounded number of parallel block operations, even for growing connected regions. It is not a volume-independent number of single-site operations. The restriction on m is essential to this union estimate.

## 4. A uniform two-color block gap inside the product cap

Restrict and normalize pi on D_*, denoting it pi_*. This product of geodesically convex spherical caps lies in D. At the fixed point each H_i is parallel to q_i* with magnitude >=4.68. Perturbing its neighbors within the caps changes H_i by at most 4/10, so throughout each single-site cap fiber H_i dot q_i>=4.68(1-1/200)-0.4>=17/4. The same weighted Neumann curvature argument of Stage252 therefore gives each conditional cap law round Poincare gap at least L=2+17 beta/4. Given the opposite ladder color, the free color cap law is exactly a product of such laws; tensorization gives the same Poincare bound on the product round metric, with no m factor.

Write T for the conditional mean channel from functions of ladder color B to functions of ladder color A under pi_* (these are NOT the two temporal layers). For a bounded smooth test g of color B, differentiate Tg along a product tangent vector w on color A. The score for the conditional B law is
    beta sum_(j in B) sum_(i adjacent j) w_i dot O_ij q_j
up to its conditional mean. Its squared product spherical gradient is <=9 beta^2 |w|^2: the matrix of nonnegative adjacency norms has both row and column sums <=3, and hence Euclidean operator norm <=3 by Cauchy-Schwarz or the Schur test. Applying the conditional Poincare inequality both to the score and to g gives
    |grad Tg| <= (3 beta/L) Lip(g) <=(12/17) Lip(g).
Here Lip uses the product geodesic distance; the estimate follows by taking the supremum of unit directions w and bounding the conditional integral of |grad g|^2 by Lip(g)^2. The product cap is geodesically convex, so this is a Lipschitz contraction. The adjoint channel has the same bound. Iterating T*T on centered Lipschitz functions and using the finite diameter at each fixed m excludes spectral support above (12/17)^2 by the spectral theorem. The diameter need not be uniformly bounded: it only enters a prefactor before taking the nth root at FIXED m. Density extends the bound to the entire centered L2 space. Thus the maximal correlation between the two ladder colors in pi_* is <=12/17, uniformly in m and beta.

Let E_A^*,E_B^* be the conditional heatbath projections refreshing each entire color given its complement. On centered functions, the sum of the two projections has norm <=1+12/17 by the two-range Hilbert space argument. Consequently
    Var_(pi_*)(g) <=(17/5) [q_A^*(g)+q_B^*(g)],          (4)
where q_X^*=<g,(I-E_X^*)g>_(pi_*). This is a block inequality, rather than a sum of all individual site energies. It is this distinction that avoids a factor m when lifting the cap estimate.

## 5. Lift to the full sphere law with a size-independent block gap

On the original untruncated conditional law pi let E_1,E_2 be the two pair-color heatbath projections, E_3,E_4 the two ladder-site-color heatbath projections. Set H=(E_1+E_2+E_3+E_4)/4 and q_H(g)=<g,(I-H)g>_pi. These are four exact block conditionals and H is positive selfadjoint Markov. If a color is empty its projection is identity; the formulas still hold (a length-one ribbon has two nonempty ladder colors).

As in Stage252, restriction of any conditional variance to the block cap, weighted by its restricted mass and by the complementary cap indicator, cannot exceed the full conditional variance, by minimizing over constants. This applies to an entire block regardless of its dimension. Hence
    pi(D_*) Var_(pi_*)(g) <=(17/5)[q_3(g)+q_4(g)]
                           <=(68/5) q_H(g),             (5)
with q_i=<g,(I-E_i)g>_pi. No inverse cap probability enters.

Assume m<=exp(c_* beta) and beta sufficiently large so (3) gives K(q,D_*)>=1/2. Put c=E_(pi_*)g. For a stationary pair (q,q') generated by K,
    (1/2) int |g-c|^2 dpi
       <= E[1_(q' in D_*) |g(q)-c|^2]
       <=2 E|g(q)-g(q')|^2+2 pi(D_*) Var_(pi_*)(g).
For the ell=66 block sequence, every intermediate marginal is pi, and the mean-square increment at an update i is 2 q_i(g). Each pair color occurs once and each site color s times. Cauchy-Schwarz along the sequence gives
    E|g(q)-g(q')|^2 <=2 ell s sum_(i=1)^4 q_i(g)
                      =8 ell s q_H(g).
Use (5) and minimize over constants:
    Var_pi(g) <= (32 ell s+272/5) q_H(g) <=68000 q_H(g).   (6)
The inequalities hold for all L2 functions including arbitrary concentration outside D_*, by the exact unnormalized comparison and the uniform entrance. This gives a positive constant gap for the original four-block random-scan sampler, independent of beta and m in the stated growing-size range. It is NOT a uniform gap for random-scan single-site updates or for the physical transfer.

## 6. The actual two-layer correlation and adaptive removal

Let f(U),g(V) be unit centered functions of the two temporal layers under the conditional pi. For a pair-color block, fix the rest of the ribbon. Its law factors into independent vertical pairs, each with arbitrary linear fields of norm <=5 beta. Apply Stage249's actual conditional maximal-correlation bound, uniform over those fields, with
    D_beta=128 beta^2 (1+5 beta+(5/3) beta^2),
    rho_beta=sqrt(D_beta/(1+D_beta)).
Tensorization gives the same bound for the product of those pairs. The conditional squared difference of f and g is at least (1-rho_beta) times the sum of their two conditional variances. Thus for either pair-color block, q_i(f)<= E_pi|f-g|^2/(1-rho_beta). For either site-color block the free spins are independent conditionally, and f and g depend on disjoint temporal subsets of these free spins. Their conditional covariance is zero, so q_i(f)<=E_pi|f-g|^2, which also satisfies the preceding weaker upper. These statements use the original full-sphere conditional laws, not cap laws.

It follows from (6) that the maximal correlation rho_layer between the TWO temporal layers satisfies
    1-rho_layer >= (1-rho_beta)/136000
                  >=1/[272000(1+D_beta)].               (7)
Indeed 1/68000<=q_H(f)<=2(1-Re<f,g>)/(1-rho_beta), and optimize over both functions including the complex phase. This is a polynomial deficit uniform in the length of the interacting ribbon, with m allowed to grow exponentially at the specified small rate. We do not claim a beta-independent temporal-layer deficit; (6) concerns a different block sampler.

Now choose a deterministic separated array of such ribbons, all of length m in the allowed range. Mark a whole ribbon bad if (1) fails anywhere in it; the marker is measurable in the revealed exterior before any of the ribbon variables are revealed. Retain the complete bad ribbons in both middle slices and integrate the good ones. Conditional on the new observation Y, good ribbon laws still factor exactly, by original conditional independence. Their centered two-layer maximal correlations tensorize with the uniform deficit (7). For two independent restored copies condition on their respective observations together, Y_all. For arbitrary physical two-copy L2 f, reflection of the original four-slice window and the identical geometry give, exactly as in Stage252,
    ||f_0-E[f_0|Y_all]||^2
       <=272000(1+D_beta) <f,(I-P tensor P)f>.           (8)
The right hand side is the actual physical one-step energy form. There is no coefficient depending on the number or length of the ribbons. For one copy replace P tensor P by P. Antisymmetric f produces an exactly antisymmetric conditional mean under exchanging retained observations. The estimate does not give a collective contraction of the retained fields, and the observations retain full outer slices.

## 7. Actual rarity of the rejected growing ribbons and scope of the gain

The sufficient defect criterion in section 1 implies that a prescribed bad ribbon has a large defect >=u_*=e^2/18 on at least one of at most 12m original faces. In consecutive reflected four-slice windows translated by three time steps, the witness face sets are disjoint (spatial faces only at the two interior times, temporal faces on the three intervening bonds). With beta>=8 and compatible spatial periods, the inherited Stage53 orthant bound on the true stationary path gives
    R=(7 beta/32) [u_*-768 B_ent/(7 beta)]_+,
    p_m=min(1,12m exp(-R)).
The probability of that bad ribbon in each of n consecutive windows is <=p_m^n, by choosing one witness per window and applying the mixed orthant bound; no window independence is used. Stage252's reflected length-three insertion and endpoint-energy estimate applies verbatim to this event. For unit physical f with one-step energy q=<f,(I-P)f>,
    E[1_(bad ribbon) |f_0|^2] <= min(1,2 p_m+10 q).       (9)
The same bound for the vacuum can be sharpened to p_m directly. The energy correction is charged once for the whole ribbon rather than per site. The bound also controls its retained conditional-mean weight by Jensen. For a predetermined separated array of equal length ribbons, averaging gives the same upper on the expected bad fraction, including in actual physical band states. No all-good event throughout the entire array is asserted.

If B_ent is bounded and beta tends to infinity, choose any fixed 0<c<c_* also satisfying c<7u_*/32. Then (9) gives an exponentially small vacuum bad-ribbon fraction for m<=exp(c beta), and a vanishing state-weighted fraction if additionally q tends to zero. This applies to actual growing connected ribbon segments when the spatial extents allow such segments. For example, on compatible tori with x_2 divisible by m+1, take repeated length-m segments separated by one frozen site and all even x_3 rows; this selects fraction m/[6(m+1)] of all spatial positive links per middle slice. Neither the necessary spatial growth nor a physical scale relation is proved. Constants in c are deliberately extremely small and not computed numerically.

This advances beyond bounded-size independent stars: an entire connected, growing ladder has an independent conditional dynamical estimate with controlled full-sphere exits. The gain is NOT a bound on the long-distance correlations of the original three-dimensional retained variables. These variables still include all transverse links, the frozen gaps, all temporal links, bad ribbons, and the complete outer slices. Integrating a ribbon creates nonlinear coupled terms in the exterior; (7) cannot simply be iterated on that new measure. Small bad fraction is not small relative exceptional energy. The remaining infrared contraction needs a new mechanism.

## 8. Prior art and handoff

The elementary ingredients (compactness, conditional heatbath blocks, cone geometry, cap Poincare, covariance differentiation, tensorization and stationary energy comparison) are established mathematical tools. Related work found in this stage: Jonathan Leake and Anqi Li, Beyond the Bochner Method: Optimal Spectral Gaps for Block Dynamics of Spin Systems like the O(N) Model, arXiv:2611.05228 (3 Nov 2026), https://arxiv.org/abs/2611.05228. The abstract and retrieved Theorem 5 excerpt concern local-to-global block spectral-gap criteria, including a sufficient small interaction-norm criterion for O(N) spins with arbitrary external fields. That sufficient bound is not useful by itself at beta->infinity on this ribbon. We did not perform a full-text comparison or claim priority over its results. Internal antecedents are Stages193-195 (ribbon/cap), 249 (arbitrary linear pair), 251-252 (fixed-star alignment, entrance and rare windows). In particular block dynamics and the existence of a cap gap are not themselves novelty claims.

Candidate increment: the two-spin common-cone uniform entrance (2), a bounded NUMBER of parallel block updates entering the cap for growing connected ladders (3), the full-sphere size-independent four-block gap (6), and its conversion to the polynomial physical two-layer elimination (7)-(9). These are conditional statements with the explicit good-exterior geometry and length restriction. Review of the inherited lemmas and independent correctness/priority review remain open; no numerical tests or formal proof verification were run. All six global continuum gates remain open.

Next meaningful acceptance target: use the actual retained law after ribbon integration, with its coupled non-linear conditional partition functions, to control long-distance neutral excitations; or document a concrete obstruction before changing the main direction. Do not equate any finite list of conditional gap estimates with collective infrared mixing. No mass-gap theorem claimed.
