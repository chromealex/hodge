# Stage 245 — all-band regional swap suppression from boundary-charge uncertainty

Baseline 9a9515e60a89ee3d422521cb9b3118336d1bcd12. Actual isotropic finite spatial SU(2) Wilson theory with spatial periods divisible by four, beta>=8. Use the actual positive normalized physical transfer in product Haar space and the independently gauge-twirled regional swap of Stage244. Prove a joint low-representation exclusion for separated mixed boundary vertices of ANY deterministic proper edge region, followed by an area-order upper on the magnitude of the compressed regional exchange, uniform over the entire physical transfer band. In particular the actual symmetric vacuum pair satisfies the same suppression, including an explicit lower on its extended-space second Renyi entropy. This is a genuine regional estimate, not the collective sign contraction needed for a mass gap. Correctness and priority review open.

## 1. Boundary representations and a mixed plaquette witness

Let E be the positive spatial edges of the connected periodic cubic graph. Fix a nonempty proper deterministic subset R of E; R need not be connected. Write partial vertex gauge actions on R: at v rotate only the edges in R incident to v (left multiplication on outgoing edges and right inverse multiplication on incoming edges). Denote the representation of this SU(2) by G_(v,R). Actions at different vertices commute because on a shared edge they act at opposite ends. Let n_v label its irreducible representations, n_v=0,1,..., with dimension n_v+1, and let L_(v,R,N) project onto n_v<=N in the full one-copy raw Haar Hilbert space. Such spectral projectors commute with full vertex gauge transformations: at v the full action is the product of the partial action on R and its commuting complementary action, and at every other vertex the actions commute. Thus the projectors preserve the physical subspace. They also mutually commute for distinct vertices.

Call v mixed if at least one incident edge belongs to R and one belongs to its complement. Let boundary_R be the set of mixed vertices and k_R its cardinality. A nonempty proper subset of the edges of a connected graph with no isolated vertices has at least one mixed vertex. Otherwise membership would be constant along every chain of incident edges, hence on the entire graph.

At a mixed vertex v there are six distinct incident edges in the three spatial directions, with either sign. Among them there must be two perpendicular edges with opposite R membership: the graph on the six incident directions connecting perpendicular pairs is connected, and a nontrivial binary partition of a connected graph has a crossing edge. These two edges are the two sides at v of an elementary spatial plaquette p_v (possibly described by a reversed orientation and translated base). The other two edges of the face do not meet v. Under G_(v,R) exactly ONE of its two sides at v is rotated. Consequently as a function of the partial gauge rotation g_v in SU(2), its holonomy based at v is A g_v B or A g_v^(-1) B for fixed unit quaternions A,B, after cyclic rearrangement or reversal if needed for its scalar trace. Haar on g_v therefore induces exactly Haar on that plaquette holonomy, regardless of the exterior and starting field. This holds for arbitrary R, even when it contains loops and all kinds of intertwiner multiplicity spaces.

Choose a maximal set M of mixed vertices with pairwise graph distance at least three. Every mixed vertex lies within graph distance two of a selected vertex, by maximality. A degree-six graph ball of radius two has at most 1+6+36=43 vertices. Hence
    m=|M| >= k_R/43.                                      (1)
We use this conservative constant. The selected stars do not overlap and no p_v contains any other selected vertex, since the four vertices of a plaquette are all at distance at most two from v. In particular all witness faces are distinct. These geometry statements hold also on the stipulated periodic tori.

## 2. A product Haar uncertainty estimate along partial gauge orbits

Fix any subset J of M of cardinality j>=1. For each v in J choose a deterministic incident edge of R; these edges are distinct and no edge is incident to two selected vertices. Use its quaternion, inverted if incoming, as q_v, so that the action G_(v,R)(g) multiplies q_v on the left by g. Gauge-transform the other R-incident edges by q_v^(-1), leaving the selected coordinate as an independent parameter rather than replacing it by a variable identity in the measure. More explicitly, store the transformed other edge coordinates and reconstruct the original ones by the inverse partial action, with the selected oriented coordinate reconstructed as q_v (or q_v^(-1) in the original positive orientation). At fixed q_v each of these changes of the other quaternion coordinates is Haar-preserving left/right multiplication. Because the stars do not share edges, Fubini gives an exact product reference dq_J times Haar on all remaining coordinates. In these coordinates the partial gauge action on R at v is ordinary left multiplication on q_v and fixes the remaining coordinates. This is an orbit coordinate decomposition for the RAW product Haar measure, not a probability factorization of the interacting physical state.

In these coordinates the cutoff L_(v,R,N) is the Peter-Weyl cutoff of rank R_N=sum_(n=0)^N (n+1)^2 on the q_v factor. Its diagonal kernel equals R_N by translation invariance and normalized Haar. Fix remaining coordinates. By the witness construction, the event A_v={d_(p_v)<=u}, with d_p=1-s(U_p) and 0<u<=1, is a set in the single variable q_v of Haar volume <=u^(3/2), using the scalar Haar density (2/pi)sqrt(2d-d^2) and 4sqrt(2)/(3pi)<1. It depends on no other selected gauge variable because p_v contains none of their vertices. The event A_K=intersection_(v in K) A_v for K subset J is therefore a product of such sets in these fiber coordinates.

Let L_K be the product of the low-label projectors on K, L_empty=I. The Hilbert-Schmidt norm of a rank R_N projection multiplied by a set indicator of Haar measure p on its right equals sqrt(R_N p), because its kernel diagonal is R_N. The operator norm is no larger. Tensorization on K and direct integration in the remaining coordinates give the exact all-volume operator bound
    ||L_K 1_(A_K)|| <= a_N(u)^|K|,
    a_N(u)=min(1,sqrt(R_N u^(3/2))).                       (2)
In particular ||L_J 1_(A_K)|| obeys the same bound, since L_J=L_(J minus K) L_K. No commutation of plaquette multiplication and label projections is assumed. The operator comparison uses the unweighted Haar Hilbert space, with the actual physical states supplied separately in the next section.

## 3. Joint boundary-charge exclusion in the actual Wilson transfer band

In the physical Haar Hilbert space H let A=T/lambda0, lambda0 the actual largest eigenvalue, and E_r=1_[r,1](A), 0<r<=1. Use the unitary identification psi=h f with stationary L2(mu), mu=h^2 Haar. Assume the inherited entropy factor
    B_ent=1+6 log 2+(1/4) sum_i L_i^(-1) log(beta/8) <= B0.
Here and below L_i are spatial periods. Stage61's actual band exponential moment for any finite list of distinct spatial plaquettes, with unit weights and one time step, implies for each unit psi in ran E_r,
    int exp(alpha sum_(v in J) d_(p_v)) |psi|^2 dHaar
       <= r^(-1) exp(C j),
    alpha=7 beta/64, C=12 B0+1.                           (3)
The bound holds for every band superposition, not just the vacuum, and its factor r^(-1) is charged once for the WHOLE list. Stage53/61 derivations remain subject to independent review.

For this fixed J put l=ceil(j/2). Split configuration space into the event G_J that at least l witness plaquettes satisfy d_(p_v)<=u, and its complement. If G_J fails, at least j-l+1>=j/2 defects exceed u. Equation (3) and exponential Markov give
    ||1_(G_J^c) psi||^2 <= r^(-1) exp[(C-alpha u/2)j].
On G_J partition the configurations measurably according to one of the subsets K subset J of size l for which A_K holds (for example the first in a fixed ordering). Each resulting disjoint piece is contained in A_K. Using (2), the triangle inequality and at most 2^j pieces yields
    ||L_J 1_(G_J) psi|| <= 2^j a_N(u)^l
                         <= 2^j a_N(u)^(j/2).
Consequently, using ||L_J||<=1 and (x+y)^2<=2x^2+2y^2,
    ||L_J E_r||^2 <= min(1,4 r^(-1) zeta^j),
    zeta=max(4 a_N(u),exp(C-alpha u/2)).                  (4)
Indeed the squared good contribution is <=4^j a_N(u)^j and the squared bad contribution is bounded by the exponential moment. We use 2+2/r<=4/r. This is a joint LOW-representation exclusion for any separated collection of partial boundary charges, not the high-spin cutoff of Stage24 or the single full-edge statement of Stage244. It does not assert independent boundary charges.

For example, choose N=floor(beta^(1/4)), u=(512/7) log(beta)/beta once u<=1. Then
    a_N(u)=O(beta^(-3/8)(log beta)^(3/4)),
    exp(C-alpha u/2)=exp(C) beta^(-4),
so zeta->0 along beta->infinity at bounded B0. The constants in these asymptotic statements are independent of J, R, and the total volume. All estimates (1)-(4) are nonperturbative at the given finite cutoff; there is no claimed physical running scale.

## 4. Suppression of regional exchange on the complete physical band

On two independently gauge-invariant copies let Pi be the product of the full Gauss projections, S_R the raw swap of all edges in R, and B_R the restriction of Pi S_R Pi to H tensor H. Stage244 gives the exact regional twirl formula. In the irreducible boundary/vertex-group block alpha on each copy, it is zero unless the two labels alpha match, and in a matching block it is D_alpha^(-1) times the identity on the representation factors and the swap of the multiplicity factors, where D_alpha=prod_v (n_v+1). The representation dimensions include all vertex groups incident to R. Internal vertex charges are trivial on the physical states but need not be omitted to obtain an upper. In particular the absolute operator, which commutes with the label projectors, satisfies
    |B_R| <= prod_(v in M) (n_v^(1)+1)^(-1)                 (5)
as an operator form on the two-copy physical space. The notation on the right is functional calculus of the first-copy partial representation projectors. For clarity the independently twirled operator commutes with Pi; on its raw blocks its absolute value is the matching-label projection divided by D_alpha. Restriction to the reducing physical subspace preserves this absolute-value calculation. This does not require the multiplicity swap itself to be positive, or the boundary representation distribution to factor.

Let F be any unit vector in ran(E_r tensor E_r). We bound <F,|B_R|F>. The commuting first-copy partial-label projectors have a joint probability in F. For any subset J of M the probability all its labels satisfy n_v<=N is at most the right side of (4), because its projection is L_J tensor I and the first-copy band projection is E_r. This is true even for an entangled F.

If fewer than ceil(m/2) of the m labels are low, at least m/2 labels exceed N, and the right side of (5) is <=(N+2)^(-m/2). If at least ceil(m/2) labels are low, their joint probability is at most 2^m times the upper (4) with j=ceil(m/2), by a union over subsets. For zeta<=1 this gives the uniform bound
    ||(E_r tensor E_r) B_R (E_r tensor E_r)||
       <= min(1, (N+2)^(-m/2) + 4 r^(-1) (2 sqrt(zeta))^m). (6)
In fact the same upper applies to the positive compression of |B_R|, which is stronger. To justify the norm for the signed B_R use selfadjointness and |<F,B_R F>|<=<F,|B_R|F>. The union bound is over subsets of boundary vertices only, not over all spatial configurations or all regions; the constants are nevertheless uniform for every deterministic R. No simultaneous random-region choice is asserted.

Under the explicit choices of N,u in section 3, for sufficiently large beta depending only on B0, 2 sqrt(zeta)<=beta^(-1/8) (its asymptotic order is at most beta^(-3/16)(log beta)^(3/8)), and (N+2)^(-1/2)<=beta^(-1/8). For r>=r0>0, (1) and (6) imply
    ||(E_r tensor E_r) B_R (E_r tensor E_r)||
       <= min(1,(1+4/r0) exp[-(k_R/344) log beta]).       (7)
Thus EVERY deterministic proper region, connected or not, has a regional swap suppressed exponentially in its number of mixed vertices, at a rate increasing logarithmically in beta. The estimate includes vacuum and all possible low-energy states in both exchange parities. It applies also to the neutral sector by restriction. The particular inverse-dimension factor used in (5)-(7) is specific to non-Abelian SU(2): for Abelian one-dimensional irreducibles it does not yield this suppression. This is not a claim that Abelian regional swaps lack other sources of suppression.

## 5. Exact symmetric vacuum control and the remaining collective sign

Let h be the normalized positive physical Haar-space vacuum. In the raw edge tensor factorization H_raw=H_R tensor H_(E minus R), form the reduced density rho_R by tracing out complementary edges of |h><h|. Its purity satisfies the exact swap identity
    Tr rho_R^2=<h tensor h,S_R (h tensor h)>
               =<h tensor h,B_R (h tensor h)>.
This identity follows by expanding the pure state in any product orthonormal basis (or its Schmidt decomposition); it is valid for this extended raw Hilbert space. The physical gauge-invariant Hilbert space itself is not asserted to factor by regions. Since h belongs to E_1, (7) with r0=1 yields the extended-space second Renyi entropy bound
    -log Tr rho_R^2 >= max(0,(k_R/344) log beta - log 5).  (8)
This lower contains a kinematic boundary representation contribution; it is NOT a statement about distillable entanglement, continuum-subtracted entropy, or a gap. It applies to the exact vacuum of the interacting isotropic model under bounded B_ent. The same proof would constrain any pure physical band state in this reference factorization.

The complementary regional swap has S_(E minus R)=S_all S_R, where the global swap commutes with Pi and all regional raw swaps. Thus on H tensor H, B_(E minus R)=S_all B_R. In an exact symmetric or antisymmetric state, their expectations are equal or opposite, respectively, but both magnitudes are bounded by (7). The full global swap remains exactly +1 or -1 on its respective eigenspaces. It does not follow that a product of regional compressions approximates the global exchange. In particular no positive collective excitation-energy estimate follows from the area-order suppression: the symmetric vacuum already exhibits it. Equations (7)-(8) address a fixed-time gauge-representation mechanism, not the decay in Euclidean time of a signed transfer.

## 6. Prior art, handoff and decision

Known related framework: W. Donnelly, Decomposition of entanglement entropy in lattice gauge theory, Phys. Rev. D 85, 085004 (2012), https://doi.org/10.1103/PhysRevD.85.085004, arXiv:1109.0036; and Entanglement entropy and nonabelian gauge symmetry, arXiv:1406.7304. A targeted bibliographic/abstract search on 2026-12-09 confirms that the inverse representation-dimension contribution and the separation between representation factors and multiplicity spaces are established gauge-entanglement ideas. The exact purity identity and basic Schur averaging are also standard. This is not a full-text comparison or a priority certification.

Candidate increment: the actual Wilson-band joint boundary-charge uncertainty estimate (4), regional swap compression bound (6)-(7), and its explicit vacuum corollary (8), using mixed plaquette witnesses for arbitrary edge regions and charging the spectral normalization only once for a separated collection. These go beyond Stage244's matching of single edges. They are subject to independent analytic and prior-art review; they are not claimed to be absent from all earlier literature.

Decision: even a joint regional Gauss projection does not suffice as an unrenormalized sign detector, because the representation dimensions produce an overwhelming vacuum boundary factor. A future route should remove that factor at the operator/block level and control the remaining coupled multiplicity swap, not divide by an unknown expectation or discard signs. An independently controlled estimate discriminating global exchange parity is still needed. The physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group extension remain open. No numerical Wilson integrations, test execution, formal verification, independent proof review, or scientific novelty certification claimed.
