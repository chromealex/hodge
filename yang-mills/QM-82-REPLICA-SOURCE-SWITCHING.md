# QM-82 — Two-replica source switching and weak-coupling connectivity obstruction

Baseline eaa7c0adaa7956f1595205f4b6c56ca4f12ae5dd (QM-81).
We seek an actual Wilson-law bound on two-source pressure, rather than another spectral reformulation. An exact two-replica switching representation controls local-source covariances by connectivity. However, in this specific representation, independent gauge fluctuations make the active graph highly connected at weak coupling. The quantitative weak-coupling conclusion uses the inherited joint plaquette-defect moment estimate (independent review pending), not a new continuum assumption. No mass-gap proof.

## 1. Exact two-replica switching representation

On an ordinary finite periodic four-dimensional lattice of side N>=4, let mu be the Wilson probability with product Haar reference and weights exp(beta Re U_p), beta>=0. Let U,V be independent replicas. For each plaquette p with four distinct positive link variables define
    W_p(U,V)=exp(beta(Re U_p+Re V_p)).
For a subset s of its four links, let swap_s exchange U_e,V_e on those links, using inverse links consistently. Define
    m_p(U,V)=min_{s subset p} W_p(swap_s(U,V)).
This strictly positive minimum is invariant under any linkwise swap, and W_p itself is invariant under swapping ALL four links. Expand the two-replica density by W_p=m_p+(W_p-m_p). Introduce active plaquettes A with joint unnormalized density
    prod_{p not in A} m_p prod_{p in A}(W_p-m_p) dHaar(U)dHaar(V).
Summing over A recovers exactly mu times mu after normalization. Given U,V, marks are independent, with inactive probability m_p/W_p. The graph has original links as vertices, with all four links of each active plaquette joined, including isolated links as singleton components. Conditional on A, swapping the replicas on any union of these components preserves the density and Haar reference: each active face is either fully swapped or untouched, and inactive factors are invariant under arbitrary swaps. No independent component factorization of the interacting density is assumed.

For bounded real functions F,G supported on deterministic link sets S,T, respectively,
    Cov_mu(F,G)=(1/2) E[(F(U)-F(V))(G(U)-G(V))].
On the event that no active component intersects both S and T, swap the union of components meeting S. This is a measure-preserving involution (the selected components depend only on A); the F difference changes sign and the G difference does not. Thus exactly
    Cov_mu(F,G)=(1/2) E[1_{S<->T}(F(U)-F(V))(G(U)-G(V)],
    |Cov_mu(F,G)| <= (osc F)(osc G) Pr(S<->T)/2.          (1)
For strictly positive bounded source insertions F,G bounded away from zero, the ratio E(FG)/(EF EG) lies in a fixed positive interval. In particular its log absolute value is <= |Cov(F,G)|/min(E(FG),EF EG) by the mean value theorem. Thus (1) controls the normalized two-source pressure if the connection probability is small. This is an exact statement for the ordinary periodic Euclidean law; a stationary-vacuum limit requires the appropriate limit of local correlation functions. Positivity of the stationary transfer, not this switching argument, is what guarantees nonnegative identical-source time covariance. The representation is for the raw unfixed link variables; independent gauge transformations of the replicas need not preserve the marks.

## 2. Actual Wilson inactive-face bound via gauge randomization

Use two independent ordinary periodic Wilson laws and the inherited reflection-positive joint defect estimate of PROOF-53.md, quoted in FOUR-DIMENSIONAL-POSITIVE-CLUSTER-OBSTRUCTION.md. For N divisible by four and beta>=8, with d_p=1-Re U_p,
    E exp(alpha sum_{p in J} d_p) <= exp(b0 |J|),
    alpha=7 beta/64,
    b0=12[1+(6+2/N^4) log 2+log(beta/8)/N]+1.
This input holds for arbitrary distinct face sets J in one replica. We use it only in its stated periodic setting. It is not asserted for arbitrary exterior boundary conditions.

Take a face p based at a vertex x, and select its first oriented positive edge a. Write P=U_p,Q=V_p based at x and R=V_a U_a^{-1}. Swapping just a changes P,Q to RP,R^{-1}Q. Unit quaternion multiplication is an isometry, hence
    Re P+Re Q-Re(RP)-Re(R^{-1}Q)
      >=2(1-Re R)-d_P-d_Q-sqrt(2d_P)-sqrt(2d_Q).       (2)
In fact |Re(RP)-Re R|<=|P-1|=sqrt(2d_P), with the analogous bound for Q. Since the minimum m_p is no greater than the weight of this single swap, (2) bounds the inactive mark probability.

Call p good if both replica defects are <=delta, where delta=beta^(-1/2). Set r0=2 delta+2 sqrt(2 delta). If 1-Re R>=r0, the right side of (2) is >=r0. Average the second replica independently over a Haar gauge rotation at x, keeping the other vertices fixed. R is then Haar, since the edge starts at x and ends at a distinct vertex. The plaquette defects do not change under these gauge rotations. For unit Haar quaternion, the scalar s=Re R has density (2/pi)sqrt(1-s^2) on [-1,1], giving
    Pr(1-Re R<r0) <= (4 sqrt(2)/(3 pi)) r0^(3/2)
for 0<r0<=2, by integration of sqrt(2(1-s)). For sufficiently large beta define
    u_beta=min(1,(4 sqrt(2)/(3 pi)) r0^(3/2)+exp(-beta r0)).
Thus after the gauge average the inactive probability on a good p is <=u_beta=O(beta^(-3/8)); on a bad p it is <=1. For a set J of vertex-disjoint faces, the independent gauge averages at their base vertices do not affect any other face in J. Conditional on initial U,V the mark product on J therefore averages to <=prod_{p in J}(u_beta+1_bad(p)). Gauge invariance of each original Wilson law justifies inserting these averages without changing the expectation of the mark product.

For any subset D of distinct faces, the probability they are all bad is bounded by summing over assignments of each bad face to a replica with defect>delta. For a fixed assignment, apply the inherited joint moment bound separately in the two independent replicas and Markov's inequality. This gives
    Pr(all p in D bad) <= [2 exp(b0-alpha delta)]^|D|.
Expanding the preceding product yields, for vertex-disjoint J,
    Pr(all p in J inactive)<= v_beta^|J|,
    v_beta=u_beta+2 exp(b0-alpha delta).
Every vertex of the 4D torus belongs to 24 positive plaquettes (six orientations, four corners). From an arbitrary face set J greedily choose a vertex-disjoint subset of size >=|J|/96: selecting a face deletes at most 4*24 faces including itself. The event that all J are inactive implies that all selected faces are inactive. Consequently whenever v_beta<1,
    Pr(all p in J inactive)<= exp(-q_beta |J|),
    q_beta=-(log v_beta)/96.                              (3)
This is a joint bound without any assumption of independent marks after integrating fields. Along beta->infinity, beta=O(log N), b0 stays bounded, v_beta tends to zero and q_beta tends to infinity. The explicit estimate is weak (q_beta grows logarithmically in beta), but eventually beats the planar walk entropy. This argument depends on the compact noncommutative gauge averaging of raw relative links; it is not a physical infrared estimate or a claim that the analogous Abelian construction does not percolate.

## 3. Long-distance connectivity, not exponential source decoupling

Embed the two-dimensional square bond torus of coordinates (x_0,x_1) at fixed x_2,x_3=0. Map each direction-0 or direction-1 bond to its positive (0,2) or (1,2) plaquette at the same base. Adjacent bonds share the direction-2 link at their common vertex. Thus a connected active bond path joins the corresponding direction-2 links in the replica graph. The bond marks inherit (3) for every fixed distinct bond set.

For any two vertices x,y on the plane, if there is no active path from x to y, the set of vertices reachable from x has a cut separating x,y made of inactive bonds. The dual cut is an even-degree subgraph: each primal elementary square crosses an even number of cut edges. Decompose it into edge-disjoint simple dual cycles. Every primal path x to y crosses the cut an odd number of times, so at least one of the dual cycles crosses that path oddly. For length l<N a simple dual cycle has zero torus winding, lifts to a simple planar closed polygon and bounds an embedded disk; an odd intersection implies the disk contains exactly one of x,y. All its dual vertices then lie within coordinate distance l+1 of that endpoint (use the bounding rectangle of the lifted polygon). Such cycles are bounded in number by 2(2l+3)^2 *4*3^(l-1), overcounting start and orientation. For l>=N simply count all walks from all N^2 dual vertices, at most 4N^2*3^(l-1). The minimum length of a contractible simple cycle is four. Thus for q_beta>log 3,
    Pr(x not connected to y)
       <= (8/3) sum_{l=4}^{N-1}(2l+3)^2 exp[-(q_beta-log 3)l]
         +(4/3) N^2 exp[-(q_beta-log 3)N]/
                               (1-exp[-(q_beta-log 3)]).       (4)
The planar bound is uniform in x,y, including separations proportional to N. Both terms tend to zero on the stated joint sequences. The first is a convergent polynomially weighted geometric series tending to zero as q_beta->infinity, and the second tends to zero as N->infinity. This uses only the elementary planar dual cut argument and (3), not stochastic domination or independence.

In particular take local contractible plaquette sources at x and y whose supports include the direction-2 link based at x and y respectively; these may be separated in Euclidean time by a macroscopic distance. Their replica graph connection probability tends to one, not zero, on the logarithmic weak-coupling trajectory. Therefore the absolute connectivity upper (1) cannot on its own supply a small common-rate pressure bound on that trajectory for such fixed-oscillation sources. This is NOT a covariance lower bound: the signed integrand on the connected event may cancel almost completely. A gauge-aligned or other representation can also have different connectivity. No claim is made about typical physical correlations after continuum renormalization; the obstruction concerns a particular positive raw-link representation of the exact finite periodic integral.

## 4. Decision and handoff

The two-replica switching identity is an actual source-sensitive Wilson formula, but discarding the signed integrand on its connected event loses the cancellation needed at weak coupling. This is stronger than merely noting that a constant-splitting expansion winds: even two specified links in the embedded plane are connected with probability tending to one. The result is conditional on the inherited defect-moment estimate and its periodic hypotheses. It does not show the actual two-source pressure fails to decay, nor close a continuum gate.

Next acceptance target: do not seek another unsigned raw-link cluster connectivity upper. Retain the signed source differences inside the connected component and integrate gauge-relative frames or use a gauge-invariant coarse representation before bounding. The target must still be a strict interacting source-pressure bound for fixed physical support and arbitrary large physical separation. No BP, IR, SSC or continuum gate closed.

Prior art: Redner, Machta and Chayes, Graphical representations and cluster algorithms for critical points with fields, https://arxiv.org/abs/cond-mat/9802063; Machta, Newman and Chayes, Phys. Rev. E 62, 8782 (2000), https://doi.org/10.1103/PhysRevE.62.8782 (abstracts inspected). Replica exchanges and cluster representations are classical; the earlier repository FOUR-DIMENSIONAL-POSITIVE-CLUSTER-OBSTRUCTION already gives winding for a different one-replica constant-deletion expansion. Candidate incremental result is the specific min-over-swaps representation for Wilson plaquette pairs, exact local-source switching, gauge-averaged joint inactive estimate and two-specified-link connectivity obstruction. No exhaustive novelty or independent correctness review.

Tests: qm82-test.mjs, 140087 deterministic auxiliary checks PASS in isolated JS runtime. Includes 100 finite hyperedge replica expansions with exact covariance/disconnected switching, 20000 quaternion swap-cost checks, Haar cap bounds, and exhaustive 4D vertex incidence on N=4,8,16. Maximum scaled numerical residual 6.65e-15 (rounded upward). The dual-cut counting and inherited defect estimate are analytic inputs, not independently tested here; no interacting Gibbs simulation or full suite run. Reproduce: node yang-mills/qm82-test.mjs.

Changed files: this proof/handoff, qm82-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
