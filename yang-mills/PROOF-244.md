# Stage 244 — exact gauge-twirled replica swaps and weak-coupling exchange noise on physical bands

Baseline 949235acccf27b9fa82ca515e2609a725be4fc2e. Actual finite spatial SU(2) Wilson theory, physical transfer in the product-Haar Hilbert space, and exterior square of Stage240. First derive exact identities for local exchange compressed to the independently gauge-invariant two-copy subspace. Then prove, using actual physical band curvature bounds, that on a matching of spatial edges the raw local swap signs become almost unbiased, including in the exact symmetric vacuum pair. Independent proof review and priority review open. This is a quantitative obstruction to a specified local gauge-projected replica comparison, not a physical mass-gap estimate.

## 1. Local exchange and independent Gauss projection

Let H_raw=L2(G^E,dHaar), G=SU(2), with E the set of positive spatial edges of a periodic torus with periods >=4. Let Q be the orthogonal average over the full vertex gauge group G^V on H_raw; H=ran Q is the physical Hilbert space. On the two-copy space let Pi=Q tensor Q. Thus the two replicas obey Gauss's law independently; replacing Pi by a diagonal common gauge projection would be a different model.

For an edge e let S_e be the unitary selfadjoint involution interchanging its two complete group coordinates, leaving all other variables unchanged. Distinct S_e commute. Their total product S_all is the global copy exchange and preserves H tensor H; on exterior^2 H it equals -I.

For a bounded local operator O on an edge set R and physical two-copy states F,G, averaging O by conjugation under the two independent full vertex gauge groups leaves <F,O G> unchanged. Denote this average by Tw_R(O). Only the vertex gauges incident to R act nontrivially on O, because the action on other edges commutes with it. Consequently
    Pi O Pi = Pi Tw_R(O) Pi.                              (1)
The average is an operator conjugation (twirl), not an assumption that the actual gauge-invariant state is a product over R.

For a single edge with distinct endpoints, Peter-Weyl decomposes L2(SU(2)) as the multiplicity-free representation of the TWO endpoint groups SU(2) x SU(2):
    H_e = direct sum_(n>=0) V_n tensor V_n^*,
    d_n=n+1,  D_n=d_n^2.
Here n is twice the spin and D_n is the dimension of the entire one-edge irreducible endpoint representation. Write P_e,n for its orthogonal projection. It commutes with every vertex gauge and acts also on the physical Hilbert space. Independent twirling on the two copies eliminates all off-diagonal irreducible blocks by Schur orthogonality. On the block (n,m), S_e maps it into (m,n), so its diagonal block is zero unless n=m. When n=m, its trace is D_n (the trace of the swap on a D_n-dimensional Hilbert space squared). Independent conjugation averages that block to the scalar D_n/D_n^2. Therefore the exact operator identity on H tensor H is
    Pi S_e Pi |_(H tensor H)
       = B_e := sum_(n>=0) (n+1)^(-2) P_e,n^(1) P_e,n^(2). (2)
The sum converges strongly and defines a positive contraction. This proof includes pseudoreal SU(2) representations: the dual endpoint factors do not alter the irreducible dimension. No spin-network factorization of the state is required.

For Abelian compact groups the same calculation has coefficient one on matching one-dimensional representations, rather than (n+1)^(-2). Unequal labels still give zero. In SU(2) there is a separate strictly non-Abelian suppression even for two matching nontrivial labels.

## 2. General regions: where the sign can survive

For a deterministic set R of edges, decompose its raw one-copy Hilbert space as a representation of all vertex gauges incident to R:
    H_R = direct sum_alpha V_alpha tensor M_alpha,
where V_alpha are inequivalent irreducible representations of this product of compact vertex groups, D_alpha=dim V_alpha, and M_alpha are their multiplicity spaces (possibly infinite-dimensional). This is the ordinary compact-group isotypic decomposition. The raw simultaneous swap of all edges in R is the swap of the two H_R factors. For unequal alpha,beta blocks the independent twirl kills the swap. For equal alpha, write the swap as the product of the swap of the irrep factors and the swap of the multiplicity factors, using the canonical regrouping of tensor factors. Twirling the first gives its normalized trace 1/D_alpha; the second is untouched because the gauge action is trivial there. Thus
    Tw_R(S_R) = direct sum_(alpha,alpha)
                  (I_(V_alpha tensor V_alpha)/D_alpha)
                         tensor Swap_(M_alpha tensor M_alpha),          (3)
zero on unequal-label blocks, and identity on all complementary raw edges. Strong convergence or the bounded block decomposition justifies this even for infinite multiplicities. Apply (1) to obtain the physical compression. This formula does not assert that every negative multiplicity direction extends to a physical state on the full graph. Boundary representation matching and the outside Gauss constraints still matter.

In particular for a matching of edges (no two have a common endpoint), the local endpoint-group actions are independent, and the twirl of S_R factors into the one-edge twirls. Equivalently, the representation on that subset is multiplicity-free under its product of independent endpoint groups. Hence for every subset J of a fixed matching M,
    Pi prod_(e in J) S_e Pi |_(H tensor H) = prod_(e in J) B_e.         (4)
For the full spatial graph (3) instead retains the multiplicity of the trivial full vertex-group representation, namely H itself. Its swap is exactly the global swap on H tensor H. This is consistent with the negative eigenvalue on the exterior square. The independently gauge-projected single-edge swaps (2) all commute, since they are functions of edge labels, even if the edges share vertices. Their product over ALL edges is positive. It therefore cannot equal the global swap on any nonzero antisymmetric physical state. More precisely
    ||(S_all - prod_(e in E) B_e)|_(exterior^2 H)|| >= 1.             (5)
Indeed on a unit antisymmetric vector the difference has expectation -1 minus a nonnegative number. This applies also to the exterior square of the neutral sector whenever its dimension is >=2 (a constant and a nonconstant plaquette trace suffice). Equation (5) is an exact obstruction to independently restoring Gauss's law after every single-edge exchange: that procedure destroys the collective sign that Stage240 needs. It is not a bound for the actual exterior-square transfer.

The representation-theoretic ingredients in (2)-(3) are standard Schur averaging and are closely related to gauge-theory entanglement edge-state decompositions. See W. Donnelly, Decomposition of entanglement entropy in lattice gauge theory, Phys. Rev. D 85 (2012) 085004, DOI https://doi.org/10.1103/PhysRevD.85.085004. A targeted bibliographic/abstract search identified that related work; no full theorem-by-theorem novelty review was performed. The candidate incremental result is the actual Wilson-band estimate below and its consequence for exchange-sign comparisons, not the general twirling algebra.

## 3. Actual physical band occupation excludes low edge representations

Now use the isotropic SU(2) Wilson transfer T of Stage27 at beta>=8 and spatial periods divisible by four. In product Haar H let A=T/lambda0, lambda0 its true top eigenvalue, and let E_r=1_[r,1](A), 0<r<=1. This is the same band as the stationary P under the unitary map f -> h f, with actual positive vacuum h. All estimates below refer to the true interacting transfer, not the isolated kinetic operator.

Assume B_ent=1+6 log 2+(1/4) sum_i L_i^(-1) log(beta/8)<=B0. The repeated-history Stage61 bound for any fixed elementary spatial plaquette p gives for every unit psi in ran E_r,
    ||1_(d_p>u) psi||^2 <= min(1,r^(-1) exp(12 B0+1-7 beta u/64)),
where d_p=1-s(U_p) and u in (0,1]. This follows exactly by applying its band exponential moment to f=psi/h at B=1; the squared Haar norm of psi is the stationary state-weighted probability. The inherited Stage53/61 derivations remain subject to review.

Fix any edge e and choose an incident elementary spatial plaquette p. With every other edge fixed, the map U_e -> U_p is a Haar-preserving translation/inversion combination. Thus the Haar volume of the good set {d_p<=u} in this one free edge is at most u^(3/2), uniformly in the exterior: integrate the scalar Haar density (2/pi)sqrt(2d-d^2) from 0 to u and use 4sqrt(2)/(3pi)<1.

Let L_e,N=sum_(n=0)^N P_e,n be the cutoff projection, with one-edge rank R_N=sum_(n=0)^N (n+1)^2. Its kernel diagonal is the constant R_N by left/right invariance and normalization of Haar. For each fixed exterior, the Hilbert-Schmidt norm of L_e,N multiplied on the right by the good-set indicator is at most sqrt(R_N u^(3/2)): the squared norm equals the integral of the projection diagonal over that set. The same operator-norm upper holds for the full edge/exterior direct integral. Split psi into good and bad multiplication parts and apply the triangle inequality. This proves an all-band operator estimate
    ||L_e,N E_r||^2 <= delta :=
      min(1,[sqrt(R_N u^(3/2))
           + sqrt(min(1,r^(-1) exp(12 B0+1-7 beta u/64)))]^2).       (6)
The bound is uniform over the chosen edge and surrounding volume. No simultaneous all-edge independence or operator commutation between the plaquette indicator and L_e,N is assumed. The estimate is a LOW-representation exclusion, distinct from the high-representation tail on the symmetrically conjugated transfer of Stage24.

For example, choose N=floor(beta^(1/4)) and u=(128/7) log(beta)/beta once u<=1. Then exp(-7 beta u/64)=beta^-2, R_N<= (N+1)^3, and for r>=r0>0,
    delta=O(beta^(-3/4)(log beta)^(3/2)+beta^-2) ->0.
The O constant depends only on B0,r0. In particular it holds for the exact Haar-space vacuum h (r=1), and for arbitrary vectors in the specified band regardless of its dimension. It does not show that there are nonvacuum states with r near one.

## 4. Actual two-copy band estimates and the raw matching sign law

Let F be a normalized physical two-copy vector in ran(E_r tensor E_r), not necessarily decomposable, and allow either global exchange parity. For each e, the form of (2) and the label projections give the operator upper
    0<=B_e<=L_e,N^(1)+(N+2)^(-2) I.
The first term covers all labels n<=N in copy one; above N the coefficient is at most (N+2)^(-2). Thus, with delta from (6),
    0<=<F,B_e F><=epsilon_beta:=min(1,delta+(N+2)^(-2)).             (7)
This holds for arbitrary band superpositions, including vacuum wedges if present, with no factor proportional to volume. In particular the restricted norm of E_r tensor E_r sandwiching B_e is at most epsilon_beta. Under the example trajectory above epsilon_beta->0. The raw local exchange has nearly zero mean even in the actual symmetric vacuum pair h tensor h, whose global exchange is exactly +1. It is not a sign of physical excitation energy.

More is true for any vertex-disjoint matching M of m edges. Consider the joint spectral measurement of the commuting RAW involutions S_e, e in M, in the normalized state F; this is a well-defined probability on signs sigma_e in {+1,-1} in the extended raw Hilbert space. Its moments on every subset J are <F,prod_(e in J) S_e F>. By (4) they equal <F,prod_(e in J) B_e F>.

All the one-edge representation-label projections in both copies commute. Their joint weights in F define an actual probability on label arrays (n_e^(1),n_e^(2)). For each such label array define independent auxiliary signs with mean
    b_e=1_(n_e^(1)=n_e^(2))/(n_e^(1)+1)^2.
The subset moments of the mixture of these independent signs equal the moments just computed. Since all subset moments determine a finite binary law by Fourier inversion, this is EXACTLY the joint law of the raw swap signs. The labels here are a latent mixture for that law, not simultaneous projective measurements of S_e and each unswapped copy's label, which need not commute. No factorization of the true interacting state or its label law is assumed.

Let M_- count the number of -1 signs in this matching, m>=1. Conditional on the label array, it is a sum of independent Bernoulli variables with probabilities (1-b_e)/2. Its conditional variance is <=m/4. The conditional mean of M_-/m is 1/2-(sum b_e)/(2m). From (7), E b_e<=epsilon_beta. Since 0<=b_e<=1, Jensen or x^2<=x gives E[(sum b_e/m)^2]<=epsilon_beta. The conditional variance identity yields the quantitative all-band statement
    E_F[(M_-/m-1/2)^2] <= 1/(4m)+epsilon_beta/4.                   (8)
For any growing deterministic matching with m->infinity along beta->infinity and bounded B_ent,r>=r0, the negative sign fraction converges to 1/2 in mean square and probability. The result holds even in h tensor h, and also in any normalized antisymmetric state in the band if one exists. On even compatible spatial periods a matching of size V_s/2 exists by pairing each even-x vertex with its next x-neighbor. No assumption of the physical scale relation is needed; beta=O(log L_min) with beta->infinity is just one possible bounded-entropy regime.

For a fixed m the mixture description also bounds the total variation distance of the sign law from m independent fair signs by min(1,m epsilon_beta/2): conditional on labels, couple each Bernoulli sign to a fair sign with discrepancy b_e/2, then use a union bound and average. This does not claim whole-growing-matching total variation convergence outside that explicit budget. Equation (8) needs no such restriction.

## 5. Handoff and limits

New candidate increment: (6)-(8) quantitatively connect actual interacting physical band curvature to local replica-exchange sign statistics through low-representation exclusion and exact gauge averaging. They show that a large density of locally negative swap signs is not a detector of global antisymmetric physical excitations: the exact symmetric vacuum has the same limit. The purely algebraic obstruction (5) explains why simply inserting separate Gauss projections after local swaps cannot recover the sign of the physical exterior square. Neither result rules out a joint gauge projection on connected regions, or a mechanism controlling their multiplicity-space swap in (3).

Next genuine target: estimate transfer on the coupled representation-multiplicity spaces of connected regions, keeping the global sign and actual interacting spatial weight. In particular do not count raw local swap defects as physical antisymmetric energy; the true vacuum already produces them. A regionwise estimate must discriminate between the two exchange parities rather than merely detect high spins. No mass gap, physical scale relation, collective spectral upper, continuum reconstruction, all-group extension, or closed continuum gate is obtained. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed. Literature priority for the candidate increment is unverified.
