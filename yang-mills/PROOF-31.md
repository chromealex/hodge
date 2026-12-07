# Stage 31 — relative exceptional-sector control and collective return-chain spectrum

Scope: pure SU(2) finite periodic spatial torus and the actual positive reversible physical ground-state Markov transfer of Stage 27, or any of its exact time powers. The abstract relative-sector theorem is independent of lattice volume. The local repair estimates are unconditional for actual physical transitions at every positive beta, but their constants deteriorate with beta and they concern specified local defects, not the event that the entire volume is good. The required collective gap of the good return chain is NOT proved at weak coupling. No novelty, continuum construction or formal verification claim.

## 1. Censoring an exceptional sector without dropping its physical states

Let P be a selfadjoint positive Markov contraction on L2(mu), with P1=1, where mu is the actual stationary physical probability. In the finite-volume Wilson model P can be the exact orbit transition at time L=B a>0; it is positive by the transfer construction of Stage 27. Partition its state space measurably into G and E, each of positive mu measure. Write orthogonal subspaces H_G,H_E of functions supported in the respective sets, with the original unnormalized restricted measures. Use block notation P_GG,P_GE,P_EG,P_EE; the off-diagonal blocks are adjoints. Suppose
    0 <= P_EE <= (1-eta) I_E, 0<eta<=1.
This is a relative operator bound, not a bound on mu(E). Put K=I_E-P_EE>=eta I and R=K^-1=sum_(n>=0) P_EE^n, a norm-convergent Neumann series. The good return kernel and harmonic extension are
    J=P_GG+P_GE R P_EG,   T=R P_EG.
J is the kernel of successive visits to G, including direct transitions from G to G; the series integrates paths with any number of consecutive visits to E before returning. Positivity preserving follows term by term. Selfadjointness and positive semidefiniteness follow from P_GG>=0 and R>=0. Since (I-P_EE)1_E=P_EG1_G, T1_G=1_E and J1_G=1_G by the Markov property. Thus J is a reversible positive Markov contraction for the normalized measure mu(.|G), equivalently for the unnormalized inner product. It is not the compression P_GG, a rejected-move chain, or the evolution on G obtained by simply discarding E. It includes all excursions through E. We also call it the trace chain, unrelated to taking the operator trace.

Suppose the good return chain satisfies for every u of mean zero on G
    <u,(I-J)u>_G >= g ||u||_G^2, 0<g<=1.
This is the collective assumption. It need not follow from a pointwise good-field chart or bounds on individual local conditional distributions. We now derive a sufficient full-space spectral estimate.

## 2. Schur energy identity and a quantitative full-space gap

Given f in L2(mu), subtract its mean on G from both restrictions and write u=(f-c)|G, v=(f-c)|E. Let z=v-Tu. Expanding the quadratic form, using K T=P_EG, gives the exact identity
    E_P(f)=<f,(I-P)f>=<u,(I-J)u>_G+<z,Kz>_E.
Subtracting the common constant does not change the form. Therefore E_P(f)>=g||u||^2+eta||z||^2. The variance Var_mu(f) is the infimum of ||f-c'||^2 over constants, and hence is <=||u||^2+||Tu+z||^2.

A useful sharper extension estimate uses POSITIVITY of the transfer, not only reversibility of a Markov process. Since 0<=P<=I, P-P^2>=0. Its EE compression gives
    P_EG P_GE <= P_EE-P_EE^2=P_EE K.
Conjugate by R and use commutation of R and P_EE to obtain
    T T* <= P_EE/(I-P_EE) <= (1-eta)/eta I_E.
Thus ||T||^2<=tau/eta, tau=1-eta. For X=sqrt(g)||u||, Y=sqrt(eta)||z||, the variance is at most
    X^2/g+(sqrt(tau/(eta g)) X+Y/sqrt(eta))^2.
This two-dimensional quadratic form has matrix
    M=[[1/(g eta), sqrt(tau/g)/eta],
       [sqrt(tau/g)/eta, 1/eta]].
Its largest eigenvalue is
    [1+g+sqrt((1-g)^2+4g tau)]/(2 g eta).
Therefore for the full physical centered subspace,
    1-||P|centered|| >= d_* =
      2 g eta/[1+g+sqrt((1-g)^2+4g(1-eta))]
      >= g eta/(1+g).
The use of the centered norm here is legitimate since P is positive and selfadjoint. The last inequality follows because the square root is at most 1+g. All constants are relative to the stationary L2 norm, including observables concentrated on E. There is no prefactor depending on mu(E) or a total number of spatial states. This proof includes nonlocal physical observables and does not assume that P commutes with the good/bad projection. If P is the exact B-step physical kernel, the physical gap obeys Delta>=d_* /(Ba) by -log r>=1-r; if r=0 the logarithmic interpretation is the limiting one. For a time upper bound L one can replace Ba by L. To obtain a uniform physical gap from this theorem one needs quantitatively sufficient g and eta at bounded physical time. The calculator reports a rational lower using outward upper square roots and a simpler symbolic product lower.

If E has zero measure it can be removed and the ordinary gap condition on G applies. If G has zero measure no such decomposition is possible. A killed compression bound at one time is not raised to a power to bound the compression of an exact time power; the projections do not generally commute with the transfer. Each application of this theorem uses the actual chosen P.

## 3. Actual all-beta repair and relative exit for local gauge-invariant defects

Consider first the ordinary full-field ground-state Markov transition of Stage 25 on a spatial slice. Its law given U is proportional to
    exp(beta sum_e U_e dot V_e) w(V) h(V) dV.
For each variable output link, osc(log h)<=6 beta by the positive ground-state equation: the four spatial terms in log w change by at most 4 beta and the single temporal likelihood factor inside the integral by at most 2 beta. Including the output w and the explicit temporal term gives a one-link log-density oscillation <=12 beta in the transition. These bounds hold at every finite volume and beta, for arbitrary other links and input U. By telescoping, conditioning on the exterior of a fixed set of m output links gives a density on those links with log oscillation <=12 beta m relative to normalized product Haar. Therefore every event whose conditional product-Haar fiber has probability >=p0 has transition conditional probability >=exp(-12 beta m) p0, uniformly in the exterior and input. This follows by comparing the unnormalized density minimum on the event to its maximum on the entire fiber.

We apply this to actual gauge-invariant events; since the full Markov transition projects to the physical quotient (Stage 27), a uniform lower on an invariant event passes to every orbit transition. No gauge-fixed law or independent approximation of the stationary measure is invoked. Three concrete repairs:
* A specified spatial plaquette: fix all output links except one of its four distinct links. The holonomy as a function of that link is a left/right translate of the link or inverse; it is Haar under the reference single-link law. The event ||U_p-1||<delta for 0<delta<=1 has reference probability >=delta^3/8 (Stage 18 Haar cap). Thus it is reached in one step with probability >=exp(-12 beta) delta^3/8, independently of the size of the surrounding graph. This applies at spatial extents >=2.
* Any specified set of k spatial plaquettes: choose all their incident links, at most 4k. Restrict each chosen link to the open identity chord cap of radius delta/4. Telescoping products of unit quaternions then makes each of the k plaquette chords <delta. The event of all such good plaquettes is invariant, even though the sufficient cap event need not be. The lower probability is >=exp(-48 beta k) [(delta/4)^3/8]^(4k). This is a fixed finite set repair, not a global-volume-free repair if k grows with volume.
* A specified spatial staple field (now the FOUR spatial plaquettes of a 3D slice, not the six spacetime plaquettes of Stage 30). For a link e the spatial field H_e=|beta sum_(p contains e) A_(e,p)| depends on the other links and is gauge invariant. Define weak to mean H_e<=4 beta(1-delta^2/2). At most twelve other links occur in the four staples. Restrict these links to identity chord caps of radius delta/4. Each staple is a product of three signed links so its chord <3delta/4, and its scalar part exceeds 1-delta^2/2. Consequently the sum has norm >4 beta(1-delta^2/2) and the weak event is exited. The same lower probability >=exp(-144 beta) [(delta/4)^3/8]^12 holds for the invariant good-staple event. It also exits any subset of the weak event, such as a connected weak-staple component of size at least k containing this prescribed root, regardless of k. We use spatial extents >=4 for the distinct-neighbor geometry in this statement.

For each repair G0 let epsilon be the displayed probability lower, or its rational dyadic lower. For ANY exceptional set E contained in G0^c, the actual physical P(y,E)<=1-epsilon for every y. This is also true of every exact power P^B, B>=1, by applying the last transition, not multiplying the escape probabilities across B steps. For the positive reversible P^B the killed EE block has norm <=1-epsilon: Cauchy-Schwarz for its sub-Markov rows gives |P_EE f|^2 <=(1-epsilon) P_EE(|f|^2), and after integrating, symmetry and its row bound give ||P_EE f||² <=(1-epsilon)^2 ||f||². Equivalently this is the symmetric kernel Schur test. Thus for observables supported on E the full Dirichlet form is at least epsilon times their squared L2 norm. The bound is RELATIVE and applies even when the observables are large on rare events. For the fine-time killed chain the probability of avoiding G for n consecutive steps starting in E is at most (1-epsilon)^n by induction. This survival estimate does NOT bound return to E after unrestricted evolution by the same power. There is no claim of improved eta for the unrestricted P^B.

The calculator takes m=1,4k or 12 respectively, cap radius r=delta or delta/4, and uses epsilon>=2^-k0 with
    k0=ceil(24 beta m)+m(3 ceil(log2(1/r))+3).
Here ceil-log2 can use ceil(1/r) and log 2>=1/2. The dyadic bound may be extremely small at weak coupling. It is nevertheless an actual all-beta local escape bound, uniform in the surrounding volume. When paired with a hypothetical good return-chain gap g it supplies the conditional physical lower [g/(1+g)] 2^-k0/(Ba). The code keeps the exponent symbolic if huge and never treats the supplied g as proved. The constants here do not establish that this lower stays positive in the continuum. Nor does a root repair control a union over all possible roots.

## 4. Weak spatial staples in the actual stationary physical slice

Stage 19 bounds simultaneous bad plaquettes in the full periodic 4D Wilson law. For spatial extents multiples of four, fix reference temporal extent N0 divisible by four, and take beta>=8. At any time extent N>=N0 divisible by four the Stage 18 partition-ratio bound entering its R decreases with N: writing V4=L0 L1 L2 N, it is
    B(beta,L,N)=1+(6+2/V4) log 2
             +(1/4)(1/L0+1/L1+1/L2+1/N) log(beta/8)
with logs replaced by the same outward upper bounds in the code. Since beta>=8 the coefficients are nonnegative. Hence the Stage 19 fixed-face bad event inequality exp[-R_N ceil(m/4)] is bounded by the same expression with the reference R_N0 for every such larger N. Use only a fixed finite list of spatial faces of a single slice. The finite-circumference gauge-orbit law is the physical cyclic transfer law (Stage 27); at fixed spatial volume its one-slice marginal converges in TV to the stationary physical law because the normalized powers converge in trace norm to the vacuum projector. This passes the inequality to the stationary physical marginal, including measurable bad-face indicators, taking the time limit first. No infinite spatial limit is interchanged.

A weak spatial staple forces at least one of its four spatial faces to be bad by the same alignment argument as Stage 30 (using four, not six, staples). Thus the stationary probability at one specified link is <=4 exp(-R_N0). For k specified distinct weak links choose one of four witness faces for each, at most 4^k assignments; any face can witness at most four links. Stage 19 gives the exponent ceil(k/16) R_N0. On the spatial link graph with adjacency by shared endpoint there are at most ten neighbors per edge, so connected rooted k-edge sets count at most 40^(k-1), by the ordered tree argument of Stage 10. Consequently
    mu(rooted weak component size>=k) <= min(1,40^(k-1) 4^k exp[-R_N0 ceil(k/16)]).
Exact rational dyadic bounds use 40<=2^6 and floor(R_N0 ceil(k/16)). The rare event also has the local exit lower from section 3, independent of the cluster size k. This makes precise two distinct controls: small stationary mass and a relative killed-sector norm. Neither implies the unknown return-chain gap on the good region. These are inherited unconditional stationary probabilities, not weak-field estimates in an arbitrary conditional boundary environment.

## 5. Exact finite model diagnostic

Take stationary law ((1-p)/2,(1-p)/2,p), p in (0,1), and a symmetric-in-the-two-good-states reversible transition that lumps to a binary sector chain P_sector=(1-epsilon)I+epsilon 1 mu_sector, mu_sector=(1-p,p), 0<epsilon<=1. Whenever a transition lands in G, choose its two states uniformly. The full spectrum is 1,1-epsilon,0: the sector-constant subspace has the binary eigenvalues and the antisymmetric good mode is killed. Thus the exact gap is epsilon, which may approach zero for arbitrarily small p. The good return trace chooses its two states uniformly, so g=1, while the killed bad block is 1-epsilon(1-p) and eta=epsilon(1-p). This illustrates why rare probability and fast within-good mixing are insufficient without relative exit. The new theorem correctly becomes weak as eta approaches zero. This finite model is not Yang-Mills.

The rational finite kernel audit verifies detailed balance, positivity of the original Markov operator via the weighted symmetric matrix diag(mu)P, the claimed killed bound, and the good return spectral hypothesis via rational Schur-complement PSD elimination. It computes the Neumann inverse exactly as a matrix inverse, checks the harmonic extension norm bound and independently verifies the full gap inequality as PSD of the weighted centered Dirichlet form. The energy diagnostic checks the exact Schur identity for given observables. Small spatial quaternion diagnostics check the actual four-staple geometry, gauge covariance and deterministic repair; they are floating point, not mathematical verification of the full Wilson spectrum.

## 6. Remaining obligations

The main improvement is a relative exceptional-sector spectral criterion and an explicit all-beta local repair for the physical kernel, supplementing Stage 30's unconditional rare-event control. The good-sector return operator includes excursions into exceptional configurations, and its required collective gap remains unproved at weak coupling. Root-local decompositions do not automatically combine into a global volume-uniform good-sector decomposition. The explicit local escape lower also decays exponentially in beta, so a separate analysis is needed for bounded physical time along beta->infinity. No new strong-coupling endpoint, uniform weak-coupling mass gap, UV-to-IR entrance or continuum existence/nontriviality. Independent mathematical review and Lean formalization remain open. No novelty claim.

References: PROOF.md and PROOF-25.md (positive transfer, ground-state transform and log oscillation), PROOF-18.md (Haar cap), PROOF-19.md (joint bad faces), PROOF-27.md (actual physical orbit law and exact time powers), PROOF-30.md (weak staple alignment and rare-state obstruction). The return-chain comparison follows from the Schur form identity and positivity as explicitly derived above.
