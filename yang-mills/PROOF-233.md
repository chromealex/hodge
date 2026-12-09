# Stage 233 — repeated temporal-bond exception operator and physical energy-weighted boundary cluster bounds

Baseline 8f15a6a2a7390b4086b0492954aa24b8203a04f7. Actual untwisted finite spatial SU(2) Wilson theory with stationary restored Euclidean path (Stage35), beta>=8 and spatial periods divisible by four; for boundary-pair application use the compatible Stage218 skeleton and Stage232 interior temporal stars. Extend the repeated-history argument of Stage61 from spatial-slice multiplication events to reflection-symmetric events involving an entire ORIGINAL temporal bond. Obtain an all-function energy-relative endpoint estimate, including simultaneous union/cluster events for the boundary pairs of Stage232. The inherited Stage53 orthant bounds need independent review. This does not control the exceptional conditional-resampling energy or prove a collective physical gap.

## 1. Symmetric bond-event insertion operator

Let P be the true normalized positive physical Markov transfer in stationary L2(mu), with physical orbit variables X_t. Write the restored raw spatial and temporal fields on bond [0,1] as U,V,T. A bond event D is measurable in precisely those fields, invariant under separate vertex gauges at both slices, and invariant under reversing the bond (exchange the slices and invert temporal links). Let K_D act by the event-inserted transition, so that
    <f,K_D g> = E_stationary[1_D conjugate(f(X_0)) g(X_1)].
It is an integral operator with nonnegative kernel dominated pointwise by the kernel of P. One can define it by integrating the temporal links with the event inserted, then performing the true vacuum transform; separate gauge invariance gives a well-defined kernel on the physical orbit space. Bond reflection gives selfadjointness. K_D need NOT be a positive semidefinite operator; do not use that assumption. It is bounded with norm <=1 by domination and Cauchy-Schwarz, or directly by the two stationary marginals.

The restored conditional law of the temporal links between full spatial endpoint orbits can be disintegrated bond by bond. More explicitly, in a stationary finite window Stage35 has original spatial half weights and endpoint vacuum factors, and the temporal integrations on distinct bonds factor at fixed spatial slices. Inserting a gauge-invariant bond function preserves separate gauge invariance of the integrated kernels. Consequently repeated translations D_j to successive bonds have joint probability
    Pr(D_0,...,D_(n-1))=<1,K_D^n 1>.
This uses the original time step and the actual physical path, not a Markov assumption about the retained skeleton.

Suppose independently that for every n>=1 this probability is <=p^n with 0<=p<=1. For a bounded physical f, positivity preservation gives
    0<=<f,K_D^(2n) f> <= ||f||_infinity^2 <1,K_D^(2n) 1>
                         <= ||f||_infinity^2 p^(2n).
The nonnegative quadratic form on the left follows from selfadjointness and the EVEN power, not positivity of K_D. The spectral theorem excludes all spectral support with absolute value >p for each bounded f; by density,
    ||K_D|| <= p.                                         (1)
Thus the actual exceptional transition operator is small in norm whenever the repeated-event probability bound is established. This is stronger than a single vacuum probability and applies also on all center sectors when D is center invariant.

## 2. State-weighted endpoint probability with one energy cost

For any complex physical f in L2(mu) let N=||f||^2 and q=<f,(I-P)f>. Reflection symmetry of the stationary bond with its event gives
    E[1_D |f(X_0)|^2]=E[1_D |f(X_1)|^2]
                     = Re <f,K_D f> + (1/2) E[1_D |f(X_0)-f(X_1)|^2].
The unrestricted last expectation equals 2q before multiplication by 1/2. Using (1) gives the all-function inequality
    E[1_D |f(X_i)|^2] <= min(N,p N+q), i=0,1.             (2)
Equivalently the endpoint conditional multiplication operator M_{Pr(D|X_i)} is bounded above in quadratic-form order by p I+(I-P), and below by zero. No vacuum probability has been substituted for the excited-state probability. In a normalized physical band H=-log(P)/a<=E this yields
    Pr_f(D) <= min(1,p+1-exp(-a E)) <= min(1,p+a E).       (3)
Here a>0 is independently specified if used as a physical spacing; no scale theorem is assumed. The bounds include arbitrary superpositions and density mixtures in the band, and the centered neutral restriction.

The same estimate holds for |E[f(X_i)|Y]|^2 on a retained observation Y whenever D is Y-measurable, by conditional Jensen. The event may be a union or a cluster condition: once a repeated-event budget for the ENTIRE event D is proved, its energy term in (2) is charged only ONCE. This differs from bounding each member separately by a vacuum probability plus q and adding the results.

## 3. Repeated histories for temporal-face defect events in the actual Wilson law

Write d_p=1-Re U_p for original temporal plaquettes. Set
    B_ent=1+6 log 2+(1/4) sum_(spatial i) L_i^-1 log(beta/8),
    alpha=7 beta/64, C_ent=12 B_ent+1.
Stage53's finite periodic mixed orthant bound and its positive-increment moment consequence apply to arbitrary distinct original spacetime faces, including temporal faces. To pass to the restored stationary bond law, fix the spatial lattice and beta and take the cyclic temporal circumference through multiples of four to infinity, keeping any finite list of n consecutive bond insertions fixed. The insertion kernels are bounded by the original positive kernel. The finite cyclic expectation of their product is the trace of the product of those insertions followed by T^(N_time-n), divided by Tr T^N_time, with T the actual physical transfer; this follows by integrating the temporal gauge variables bond by bond. Normalizing by its top eigenvalue and using the trace-norm convergence of its powers to the unique vacuum projection gives the restored stationary expectation. The same argument applies to bounded exponential-moment insertions, whose finite-window bound is finite at fixed cutoff. Thus the Stage53 estimates pass for every fixed n and with the limiting entropy above. Only AFTER this fixed-spatial-volume stationary limit take n arbitrarily large for (1).

For a specified set F of m temporal plaquettes on a single bond and a threshold x>=0, let D_F={sum_(p in F) d_p>=x}. The event is gauge and bond-reflection invariant. At each of n translated bonds it implies an aggregate defect >=x, and the n m plaquettes are distinct. Stage53's exponential moment with unit weights and Chernoff gives
    Pr(D_F at every one of n bonds)
       <= min(1,exp[-n(alpha x-C_ent m)]).
Hence (1)-(3) hold with p_F=min(1,exp[-alpha x+C_ent m]).

More generally let a bond event D be contained in a union of finitely many events of the preceding type with budgets (F_l,x_l), l=1,...,M. Assume D itself is symmetric under bond reflection and gauge invariant. For a repeated history, choose a witness l independently at each time in the union bound (not probabilistic independence). For a specified sequence of witnesses, all counted faces on different bonds are distinct even if spatial bases coincide. The same exponential moment gives an upper product of exp[-alpha x_l+C_ent |F_l|]. Summing over the M^n sequences yields
    Pr(D_0,...,D_(n-1)) <= p^n,
    p=min(1,sum_l exp[-alpha x_l+C_ent |F_l|]).            (4)
The one-energy-cost bound (2) follows for the whole union. One can use the minimum with any other independently proved repeated-history budget. This is an actual insertion-operator estimate in the untwisted Wilson law, not a conditional arbitrary-exterior tail.

## 4. Application to the bad retained temporal pair exteriors

For the specific retained temporal neighbors e,f of Stage232, their exact conditional density on the pair, at fixed other retained variables R, is proportional to
    exp[beta(q dot A+r dot B+q dot O r)],
where A,B are the sums of five unit staple coefficients excluding the shared plaquette and O is orthogonal. All eleven original faces are wholly retained. This is the general version of the cancellation witness; |A|,|B|<=5. Define for 0<d<=2 the bad exterior
    D_(e,f)={min(|A|,|B|)<5-d}.
It depends on neither free coordinate, is gauge invariant, and is invariant under bond reflection: inversion of the temporal quaternion at a reversed bond is orthogonal and the scalar face trace is unchanged, so the five-staple norm, equivalently the maximum of the five-trace sum over that free link, is unchanged. The pair is specified by its spatial bases and the bond, so its translation and reflection preserve the event geometry. All dependence is on this bond.

If |A|<5-d, the sum of the five corresponding original temporal plaquette defects exceeds d for EVERY value of q and r, since it is 5-q dot A. Likewise for B. Thus D_(e,f) is contained in the union of two defect-sum events with m=5, x=d. In particular (4) gives
    p_pair=min(1,2 exp[-alpha d+5 C_ent]).
It follows that in any normalized physical band H<=E the bad exterior has endpoint weight
    <= min(1,p_pair+a E).                                 (5)
This holds for the actual stationary law, not a stationary law inferred from a finite periodic reference. For a retained window Y containing those eleven faces the same bound holds weighted by the squared conditional insertion of f(X_i).

On the complementary good exterior, Stage96's general pair calculation (using Stage41 tilted-Haar Poincare) applies unchanged to the two retained temporal variables: every one-link conditional field magnitude is at least beta(4-d), so the conditional maximal correlation is at most
    rho_good=min(1,beta/max(3,beta(4-d)-3)).
The good estimate is all-function on its fiber, while (5) controls the bad-event weight only in physical endpoint states or their retained conditional insertions. The all-exterior obstruction of Stage232 remains valid. In particular for d=1 and sufficiently large beta the displayed good coefficient approaches 1/3 and the exceptional weight tends to zero locally if B_ent is bounded and a E->0. There is still no summable collective influence bound.

## 5. Many bad pairs, without multiplying the energy term

Let I be a finite deterministic list of M distinct unordered adjacent temporal pairs with wholly retained stars on one bond. For the stationary repeated-history argument repeat the same spatial template on every original bond; no temporal periodicity of the retention map is needed beyond the fact that the chosen stars are on persistent spatial interfaces (as in Stage232). In any case the event is defined on the original temporal bond even if an observation retains it only at specified times.

For a prescribed subset J of k pairs all bad, select one of the two five-face witnesses per pair. For a fixed witness selection there are at most 5k distinct faces and at least total defect d k counting with multiplicity. Each temporal face has two temporal edges; each edge is in at most six distinct adjacent temporal pairs. Thus any one face occurs as a witness at most 12 times. Its nonnegative defects imply that the sum over distinct witness faces is >=d k/12. For all histories choose witnesses separately at each bond; (4) gives a budget for a specified J of at most
    min(1, 2^k exp[-alpha d k/12 +5 C_ent k]).
For the event of at least k bad pairs somewhere in the list, union also over the binom(M,k) choices of J, yielding
    p_k=min(1, binom(M,k) 2^k exp[-alpha d k/12+5 C_ent k]).
If only a prescribed family of k-pair clusters is relevant, replace binom(M,k) by the number of that family. The repeated history construction is identical, and all these events are symmetric. Consequently the endpoint spectral-band weight is
    <= min(1,p_k+a E).                                     (6)
For an explicit improvement at k=1 use the direct p_pair above multiplied by M. In (6) the physical energy cost is not multiplied by the number of candidate pairs or clusters. For example for fixed d and bounded B_ent, with beta->infinity, any fixed family size or family whose log size plus k log 2 is dominated by the negative exponent gives p_k->0; to use on a growing spatial volume one must check this actual combinatorial condition. No universal assertion that there are no bad pairs anywhere on the lattice follows. No independence of pairs is assumed. Constants are conservative.

## 6. Handoff and limits

New result: (1)-(2) extend the Stage61 repeated-event operator argument to reflection-symmetric temporal BOND events, despite possible negative eigenvalues of their insertion operator. Stage192 gave an independent three-replica temporal tail with an additive energy cost; the present route gives a one-cost bound p+q for a whole symmetric event using repeated-history probabilities, including unions and clusters and the actual Stage232 bad exterior. It uses inherited Stage53 chessboard tails and does not replace Stage192's entropy-free estimate.

This does not provide relative control of the exceptional auxiliary form E[1_D Var_e(g)+1_D Var_f(g)] in units of its total conditional-resampling energy. For g a retained insertion, the commutation of 1_D with the projections gives an absolute bound by a multiple of E[1_D |g|^2], not a small relative energy factor. In particular the additive q in (2) is generally of the same order as the physical energy deficit one is trying to control. Moreover even the good pair coefficient is not a collective contraction estimate. The main next step must address collective boundary energy or covariance, not simply improve a local tail or substitute probability for energy. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed.
