# Stage 257 — uniform integrated temporal response of nonlinear curvature innovations

Baseline 4e704e492fd9d3f647baabddb40e3dd3cf8e50d4. Actual finite isotropic spatial SU(2) Wilson theory with stationary restored Euclidean path, spatial periods divisible by four, beta sufficiently large, and bounded inherited entropy B_ent<=B0. Replace the identity-background Hessian discussion by a direct statement about physical transfer dynamics. Construct an extensive family of neutral nonlinear curvature composites with a uniformly conditioned conditional innovation Gram matrix. After averaging the innovations back to physical slice space, prove a volume-independent inverse-energy and integrated temporal correlation matrix bound and a quantitative exclusion from arbitrarily low transfer bands. The result is for the derived innovation observables, not for the original unscreened curvature composites or the full neutral spectrum. Independent correctness and priority reviews open.

## 1. Extensive original-Wilson curvature composite family

At each root o on the spatial torus with all three coordinates divisible by four, use the three based elementary spatial holonomies A_o,B_o,C_o in the (1,2), (1,3), (2,3) planes of Stage241. Choose its three private edges: direction 1 at o+(0,1,0), direction 3 at o+(1,0,0), direction 2 at o+(0,0,1). The three private edges at a root lie in different anchor faces, and no elementary spatial face contains two of these selected edges (Stage241's incidence check). Distinct roots are separated by at least four steps in at least one periodic coordinate; all selected edges and anchor faces are contained in the corresponding unit coordinate cubes. Thus no elementary face contains private edges from distinct roots, and no anchor face at one root contains a private edge from another. For a period equal to four there is just one possible root coordinate in that direction; the same check using periodic lifts applies. There are M=V_s/64 roots.

Use the actual restored stationary window with spatial slices at times -1,0,1 and the intervening temporal links. Reveal Z consisting of every variable except all 3M private edges at time zero. By the original Wilson density (Stage35), conditional on Z all free quaternions are independent tilted Haar variables with field magnitudes at most 6 beta. The three based holonomies at each root are related to its three free variables by fixed orthogonal maps of quaternion coordinates, since the other anchor factors are fixed. Their conditional laws are therefore independent tilted Haar laws as well. This is exact conditional independence in the actual interacting law, not independence of stationary curvature at different roots. The original outer ground-state factors are held fixed; the complete physical slice at time 1 is measurable in Z. The exterior sigma algebra is stable under every original vertex gauge transformation and the spatial center seam symmetries.

At each root define u=sqrt(beta) Im A_o, v=sqrt(beta) Im B_o, w=sqrt(beta) Im C_o. Under a gauge transformation they all rotate by the same adjoint SO(3) action at the common root. Use the following ten real polynomials P_j(u,v,w):
    |u|^2, |v|^2, |w|^2, u dot v, u dot w, v dot w,
    u dot (v cross w),
    |u cross v|^2, |u cross w|^2, |v cross w|^2.
They are exact gauge-invariant, center-even slice observables, not gauge-fixed linear fields. In particular the determinant and three cross-square observables vanish when the anchor holonomies all lie in a common commuting SU(2) subgroup. For example |u cross v|^2=beta^2 |A_o B_o-B_o A_o|^2/4, using the exact quaternion commutator difference; the determinant is -beta^(3/2)/2 times the ordered-loop trace difference of Stage241. No approximation in beta occurs in their definitions.

Let H_phys=L2(mu) denote the physical stationary orbit Hilbert space, and P the actual normalized positive selfadjoint Markov transfer there. For each coefficient vector a in C^(10M), define the centered physical function
    V a = sum_(o,j) a_(o,j) [P_j(u_o,v_o,w_o)-E_mu P_j].
This finite-dimensional map V is into the centered neutral subspace. We will not assume an upper bound uniform in volume for its unconditional Gram V*V. Such a bound would already constrain actual collective static correlations.

## 2. A uniformly conditioned Gram for the local conditional innovations

Use the Stage53 stationary orthant estimate and assume B_ent<=B0. For each of the three prescribed anchor faces at every root, the actual mean defect d=1-Re q satisfies
    E d <= C0/beta,   C0=(768 B0+32)/7.
Moreover all fixed moments of beta d are bounded uniformly in beta and volume: integrate the tail bounded by exp[-(7/32)(t-768 B0/7)_+] at beta d>=t. The same holds for all fixed moments of sqrt(beta) Im q, since beta |Im q|^2<=2 beta d. Holder's inequality implies uniform fixed moments of each of the ten composites even without independence of their three holonomies under the stationary marginal. Denote by C_P a common finite upper on their second moments.

Fix a root and call its exterior good if E[d|Z]<=K/beta for each of its three anchors, where K=max(1,6 C0). By Markov's inequality and the union bound the actual probability of this root's good exterior is >=1/2. There is NO requirement that every root's exterior be good simultaneously.

For a single conditional holonomy write its exact law exp(H m dot q)/z(H) against normalized S^3 Haar, where H<=6 beta, |m|=1 (choose m=I at H=0), and E q=r(H)m, with 0<=r(H)<=1. At a good exterior, r(H) m_0>=1-K/beta. Assume beta>=2K. Then m_0>=1-K/beta and r(H)>=1-K/beta. Stage220's scalar integration by parts bound 1-r(H)>=3/(2H+3) implies
    H >= 3 beta/(2K)-3/2 >=3 beta/(4K).
Also |m-I|<=sqrt(2K/beta). Thus this is a genuinely aligned high-magnitude conditional field for the purposes of a LOWER density bound, not an assumption that all Wilson staple sums have these properties.

Use just the positive-scalar branch q=(sqrt(1-|z|^2/beta),z/sqrt(beta)) for |z|<=1 in R^3. Its normalized Haar density in z coordinates is beta^(-3/2)/(2 pi^2 sqrt(1-|z|^2/beta)), by the area formula for a hemisphere of unit S^3. Here beta>=max(2K,4) can be assumed. The chord to I is <=2/sqrt(beta). The tilted-Haar partition bound z(H)<=exp(H) H^(-3/2) for H>0 follows by the scalar density integration of Stage251. On this branch the conditional density is therefore at least
    c_K = (3/(4K))^(3/2) exp[-3(2+sqrt(2K))^2]/(2 pi^2)
relative to Lebesgue on the unit three-ball. Indeed m dot q=1-|m-q|^2/2 and H<=6 beta. The pushforward law of the imaginary variable may also receive the negative-scalar branch contribution; that contribution can only increase the density. This proof uses only a lower minorant, not a Gaussian limit or a claim that the conditional law is supported on the ball.

Let sigma be normalized Lebesgue probability on the product of three unit three-balls. By conditional independence, the joint law of (u,v,w) at any good exterior minorizes sigma with positive mass kappa=min(1,(c_K Vol(B_3))^3). The ten polynomials and the constant are linearly independent on this product. To verify this, separate their homogeneous degrees. The six quadratic forms are independent by testing one or two arbitrary nonzero vectors; the cubic determinant is nonzero for three independent vectors; for the three quartic cross squares set one vector to zero to isolate the pair of the other two, and choose that pair nonparallel. Polynomial identities on the open product would extend to all real vectors, so these tests suffice. Thus the real covariance matrix G_sigma of the ten polynomials in sigma is strictly positive definite: a zero-variance linear combination would be constant on an open set. Let lambda_sigma>0 be its smallest eigenvalue, an absolute finite-dimensional constant. No numerical value is claimed. For arbitrary complex coefficients c, minimization over a constant under the minorization gives
    Var(sum_j c_j P_j | Z) >= kappa lambda_sigma |c|^2
at that good exterior. Positivity on complex coefficients follows from the real symmetric covariance or real/imaginary decomposition.

At every exterior, the conditional variance of V a is the SUM of the rootwise conditional variances, since the free root triples are conditionally independent and the means subtracted in V a are deterministic. Taking expectation and using each root's individual good probability >=1/2 proves
    c_- |a|^2 <= E Var((V a)_0 | Z) <= c_+ |a|^2,          (1)
where c_-=kappa lambda_sigma/2>0 and c_+=10 C_P. For the upper, use conditional variance <= conditional second moment for the uncentered root sum, followed by Cauchy-Schwarz over the ten coordinates and the actual uniform second moments. These constants depend at most on B0 and the chosen fixed polynomial family, not on beta above threshold or the spatial volume. This is a joint Gram estimate for an extensive nonlinear family. No static or dynamical independence across roots is claimed outside the conditional fiber.

## 3. Physical slice operator of conditional innovations

Let i:H_phys -> L2(window law) be the isometry (i f)(window)=f(X_0), where X_t denotes the physical orbit at time t. Let C_Z be orthogonal conditional expectation onto the revealed exterior sigma algebra. Define the bounded physical slice operator
    B=i*(I-C_Z)i.
It is positive selfadjoint, 0<=B<=I, and B1=0. It preserves the neutral subspace because the observation and window law are equivariant under center seams. The returned function B f on the physical slice is exactly
    B f(X_0)=f(X_0)-E[E[f(X_0)|Z] | X_0].
This is an actual vacuum-relative conditional operation, not an explicit finite-range single-slice polynomial in the links. In particular the second expectation uses the true stationary neighboring slices, and may be nonlocal as a function of X_0.

Its quadratic form equals E Var(f(X_0)|Z). Since X_1 is measurable in Z, orthogonal conditional variance minimization and physical reversibility imply the all-function operator inequality
    0<=B<=I-P^2<=2(I-P).                                 (2)
Indeed E[f(X_0)|X_1]=(P f)(X_1) by stationarity and reversal of the actual physical path, and the original P is a positive contraction. The same argument applies to arbitrary complex functions. Nothing about a guessed vacuum wavefunction, Gaussian reference, or approximate Markov property for the exterior is used.

Equation (1) now says that the finite matrix
    G=V* B V
satisfies c_- I<=G<=c_+ I. In particular it is invertible, uniformly in the number of roots. We may form the map
    W=B V G^(-1/2) : C^(10M) -> H_phys.                 (3)
It produces actual centered neutral slice observables, the averaged and Gram-normalized curvature innovations. The name distinguishes them from the original unscreened composites V a. There is no claim that W is local: even the coefficient transformation G^(-1/2), though well conditioned, may mix roots.

The exact identities and contraction bound are
    V* W=G^(1/2),
    W* W=G^(-1/2) V* B^2 V G^(-1/2)<=I.                (4)
The first is the nondegenerate overlap with the original composite family, and the second uses B^2<=B. These statements require neither a uniform bound on V*V nor a lower bound on W*W. The finite-cutoff family W is linearly independent by the first identity.

## 4. A volume-independent integrated temporal matrix bound

Write D=I-P, a nonnegative selfadjoint operator. For eta>0 let D_eta=D+eta I. Equation (2) gives B<=2 D_eta. Therefore
    ||D_eta^(-1/2) B^(1/2)||^2 <=2,
since D_eta^(-1/2) B D_eta^(-1/2)<=2 I. Put U=B^(1/2)V G^(-1/2); then U* U=I by the definition of G, and W=B^(1/2) U. It follows that
    W* (I-P+eta I)^(-1) W <=2 I.                        (5)
This is a positive matrix form inequality, with no division by the unknown true spectral gap. It holds for every linear combination and every beta and volume satisfying the Gram hypotheses. By spectral monotone convergence as eta decreases to zero it gives the inverse-energy form bound at D=0 as well: the constant spectral projection of W is zero, and each spectral integral of 1/(1-lambda) for W a is at most 2 |a|^2. The limit would still be well-defined on this family if there were arbitrarily slow modes in a growing-volume limit.

Because P is positive and the geometric sum of lambda^t is at most 1/(1-lambda) on [0,1), (5) equivalently implies the exact finite-cutoff estimate
    sum_(t=0)^T W* P^t W <=2 I  for every integer T>=0.   (6)
The matrices on the left are individually positive semidefinite. Thus for EVERY unit coefficient vector a, the autocorrelations of the derived observable g=W a have sum at most 2, in lattice time, even as the number of roots grows. The statement also controls joint linear combinations, not just individual diagonal autocorrelations. It is an integrated spectral bound, not uniform exponential decay; a small spectral weight at an arbitrarily light excitation is not excluded. Also the normalization is in coefficient norm, not division by Var(g), which could be small for some growing-volume combination. These distinctions prevent interpreting (6) as a mass gap.

For E_r=1_[r,1](P), 0<r<1, (5) and spectral calculus give the sharp form of the resulting low-band exclusion:
    W* E_r W <=2(1-r) I,
    ||W* E_r|| <=sqrt(2(1-r)).                          (7)
For any normalized physical band superposition f, in particular any possible centered neutral slow state,
    sum_(o,j) |<g_(o,j), f>|^2 <=2(1-r),
where g_(o,j)=W e_(o,j) and e_(o,j) is the corresponding coefficient basis. This is an all-state, volume-independent bound on its aggregate overlap with the entire normalized nonlinear innovation family, not just with a single fast probe. The family depends on beta and on the true vacuum, as specified above. For r=1 the conclusion follows from orthogonality to constants at fixed cutoff. If an independent spacing a_lat tends to zero, r=exp(-a_lat E) with bounded physical energy E gives an overlap squared O(a_lat E). No physical scale relation is derived here.

## 5. What this implies for the original nonlinear curvature observables

By (4), for any coefficient vector a,
    ||W* V a||=||G^(1/2) a||>=sqrt(c_-) |a|.
Split V a into its physical spectral components in E_r and I-E_r. Equation (7) and ||W||<=1 imply
    sqrt(c_-) |a|
       <= sqrt(2(1-r)) ||E_r V a||+||(I-E_r) V a||.      (8)
In particular an original composite combination that lies entirely in E_r must have squared stationary norm >=c_- |a|^2/[2(1-r)]. More generally the same inequality quantifies the necessarily nonzero high-band component if the low-band susceptibility is small. This is a precise obstruction to making an extensive nonlinear curvature combination slow while keeping its variance per coefficient norm bounded. The bound also follows directly from (1)-(2) for a pure low-band combination, but (8) gives the separate overlap estimate and high-band component through the same uniformly normalized observable family. It does NOT prove that the unconditional covariance V*V is uniformly bounded, or that the projection of V a onto E_r vanishes. Large collective susceptibility and predictable exterior information can still carry light modes.

There is an exact complementary explanation:
    ||(I-C_Z)i f||^2 = <f,B f> <=2<f,D f>.
So any slow physical state is approximately measurable in the revealed exterior, which includes the entire neighboring slice. The finite conditional innovation matrix removes only the orthogonal variation around that exterior. Its positivity and its inverse-energy control are consistent with arbitrarily slow exterior degrees of freedom. In particular a fast local determinant or commutator-square signal, even across many roots, does not exclude massless propagation of other color-singlet composites.

To turn this approach into a collective spectral theorem one would need an independent LOWER frame estimate of the normalized innovations on the entire centered neutral low band (or a similarly controlled additional family), at the scale needed in (7). No such estimate follows from (1): it is a bound on the coefficient Gram of V through B, not a lower bound on W* acting on arbitrary states. Even qualitative density of a larger family of local observables at a fixed cutoff would not establish a uniform frame bound as volume and beta grow. The construction of W uses the actual conditional operator B, so a proposed new test cannot simply assume its inverse is bounded or redefine the family using the unknown spectral projection. The slow-sector test must be independently justified.

## 6. Decision, provenance, limitations

The candidate incremental results are the extensive, uniformly conditioned conditional Gram (1) for ten nonlinear neutral curvature composites including explicitly noncommuting-holonomy probes, and its vacuum-relative innovation normalization (3)-(4) producing the all-combination integrated temporal and low-band estimates (5)-(8). The upper bound on the conditional projection by the physical deficit in (2) is the established conditional-variance mechanism already used in Stages35 and 241-243. Conditional product minorization, covariance Gram matrices, spectral calculus and the inverse-form argument are standard mathematical tools, not claimed original in isolation. No new literature search or theorem-by-theorem priority comparison was performed in this stage. Inherited Stages35,53,220,241,251 require independent review, as does the present derivation.

This differs from Stage256's deterministic identity-background Hessian: all norms and correlations here are of actual stationary interacting Wilson observables. It also differs from a local Rayleigh estimate for a single ordered-loop difference: (5)-(7) control an entire growing matrix of genuine physical temporal autocorrelations, albeit for derived innovations rather than the original curvature polynomials. No uniform physical-time exponential decay, unrestricted susceptibility bound, lower frame estimate on light states, or mass-gap theorem is established. The next meaningful target is an independent estimate on the predictable exterior component of these composites or another genuinely collective lower bound; further enlarging the list of fast local polynomial probes alone is not a solution. All six global continuum gates remain open. No numerical tests, formal verification, independent proof review, or originality certification were performed.
