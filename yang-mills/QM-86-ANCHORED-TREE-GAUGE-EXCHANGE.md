# QM-86 — Anchored tree-gauge replica exchanges with a uniform local overlap

Baseline 2c1398af860729ea7f0c9bb4bf8ed305d99d7996 (QM-85).
Goal: test whether the raw-link overlap collapse survives an exact orbit-compatible change of proposal. For a nontrivial family of local anchored exchanges it does not: we obtain a lower bound independent of beta on the stated trajectory for a fixed number of exchanged links, conditional on the inherited defect moment. No long-distance covariance contraction is obtained.

## 1. Exact rooted tree coordinates and the reversible exchange

Use the ordinary finite periodic four-dimensional SU(2) Wilson law mu with density proportional to exp(beta sum_p Re U_p) relative to product Haar. Fix any deterministic spanning tree T of the lattice graph, a root r, and orientations of positive links. Let t_x be the ordered original link product from r to x along T (t_r=1). Set w_xy=t_x U_xy t_y^-1, also for inverse orientations. All tree w equal 1. The map U -> ((t_x)_{x!=r}, (w_e)_{e not in T}) is bijective, with inverse U_xy=t_x^-1 w_xy t_y. Product Haar in these coordinates is exactly the product of independent normalized Haar measures: traverse the tree outward, replacing each parent-child edge by t_child with one left translation and, if the edge orientation is reversed, inversion. Then conditional on the tree variables replace every chord by a left and right translation. This is a triangular Haar isomorphism, not an independence statement under the interacting law for the chords. The Wilson density depends only on w. The residual gauge action on the chords is common conjugation: a gauge transformation g sends t_x to g_r t_x g_x^-1 and w_e to g_r w_e g_r^-1. All physical orbit information, including winding holonomies, is retained modulo this residual conjugation.

For two independent replicas write chord arrays u,v and retain their tree frames unchanged. Fix a deterministic subset E of chords. Introduce an independent Haar h in SU(2). Define S_h by
    u'_e=h v_e h^-1, v'_e=h^-1 u_e h for e in E;
    u'_e=u_e, v'_e=v_e otherwise.
Keep h unchanged. For fixed h this is a product-Haar-preserving involution (apply it twice), including in the original coordinates by the triangular isomorphism. If the two residual root rotations are a,b, replace h by a h b^-1; the output chord arrays are then conjugated by a,b respectively. Haar h is invariant under that replacement. Hence the resulting randomized proposal with its Metropolis acceptance descends to the pair of physical orbit spaces without choosing a unique global conjugation representative or requiring a Faddeev-Popov density there. On the extended space P=mu tensor mu tensor Haar(h), its accepted flux has density min(1,R_h) relative to P, where
    R_h=exp[-beta Delta_h],
    Delta_h=sum_p [(d_p(U')+d_p(V'))-(d_p(U)+d_p(V))],
    d_p(U)=1-Re U_p.
The map (U,V,h)->(U',V',h) is an involution preserving the product Haar reference. Thus E_P R_h=1 and the accepted flux is invariant by change of variables, giving detailed balance for the projected kernel. The frames are unchanged, so in the original coordinates every unselected link, including all tree links, is unchanged. No optimal alignment or Jacobian assumption is made.

## 2. A local anchor removes the raw relative-frame cost

Restrict E to k positive links with two properties: (i) every plaquette contains at most one element of E; (ii) for every e in E there is an anchor plaquette p_e containing e whose other three edges are in T. The anchor trace then equals Re w_e, regardless of orientation. Thus writing D_e=d_{p_e}(U)+d_{p_e}(V), we have
    |u_e-h v_e h^-1| <= |u_e-1|+|v_e-1| <= 2 sqrt(D_e),
where the quaternion norm identity is |w-1|^2=2(1-Re w). This holds for arbitrary original fields, not just near the identity.

The total trace of the two anchor plaquettes is unchanged by the exchange, since Re w_e is swapped exactly. For a non-anchor affected plaquette p incident to e, use the common aligned coordinates for the second replica (conjugate its full chord field by h). Then the two original trace terms are dot(u_e,A) and dot(vtilde_e,B), where A,B are unit quaternion staples depending only on the unselected links. This representation works for either orientation by conjugation and the real Euclidean inner product. Here vtilde_e=h v_e h^-1. Let D_p=d_p(U)+d_p(V), delta=|u_e-vtilde_e|. We have
    |A-u_e|=sqrt(2 d_p(U)),
    |B-vtilde_e|=sqrt(2 d_p(V)).
The trace loss in the two replicas after the swap is
    Delta_p=dot(u_e-vtilde_e,A-B).
This identity equals the combined defect increase. By the triangle inequality,
    |Delta_p| <= delta^2 + delta[ sqrt(2 d_p(U))+sqrt(2 d_p(V)) ]
              <= 4 D_e + 4 sqrt(D_e D_p)
              <= 6 D_e + 2 D_p.                      (1)
There is no arbitrary relative-gauge mismatch in this estimate, even though h is completely uniform. It is local in the original gauge-invariant defects. Every e has six incident plaquettes, exactly one anchor and five others; by (i) these six-face sets are disjoint across e. Therefore
    |Delta_h| <= 30 sum_{e in E} D_e + 2 sum_{p in B} D_p,  (2)
where B consists of the 5k affected non-anchor faces. This estimate is uniform in h and holonomy and is not obtained by multiplying independent face integrals.

The family is nonempty at positive density. For even N>=4 take anchor (0,1)-plaquettes based at all-even coordinates, select their direction-0 edge at the base, and retain the other three edges of each anchor. These anchor paths are vertex-disjoint (including on the periodic torus), hence form a forest. Removing E from the original lattice leaves the graph connected: every removed edge has its three-edge retained detour, so any original walk can be rerouted. Extend the forest to a spanning tree of the graph with E removed. Distinct selected direction-0 edges cannot share a plaquette because their bases differ by even coordinate increments and opposite parallel edges in a plaquette are displaced by one lattice step. This works also for any subset of these anchors; k can be one or as large as (N/2)^4. More general disjoint anchor choices work whenever (i) and the anchor forest condition hold. The result is not stated for arbitrary dense slabs or arbitrary winding cuts.

## 3. Uniform in beta lower bound for actual mean acceptance

Use the inherited QM-82 / PROOF-53 defect estimate (not independently reverified here): for ordinary periodic N divisible by four, beta>=8 and alpha=7/64,
    E_mu exp[alpha beta sum_{p in K} d_p] <= exp(b0 |K|),
    b0=12[1+(6+2/N^4) log 2+log(beta/8)/N]+1
for any deterministic distinct face set K. The single-face case and Jensen give E_mu d_p <= b0/(alpha beta). Thus E_P D_e and E_P D_p are at most 2 b0/(alpha beta). Applying (2) to the actual extended stationary pair law,
    beta E_P |Delta_h| <= (30k+2*5k) 2 b0/alpha = 80 b0 k/alpha.
Since min(1,exp(-beta Delta_h)) >= exp(-beta |Delta_h|), Jensen yields
    A_aligned = E_P min(1,R_h) >= exp[-80 b0 k/alpha].   (3)
This is a lower bound on mean acceptance of the randomized orbit-compatible proposal, or equivalently overlap of the two extended measures related by its involution. No independence of adjacent defects is required; the singleton moment suffices. It is also a lower bound on the corresponding overlap before retaining h, by projection, though not an assertion that the projected transition is an involution.

On beta->infinity with beta=O(log N), b0 is bounded. For a fixed number k of selected local anchors the lower bound is positive uniformly along the trajectory. This contrasts with the raw-link deterministic exchange of the SAME E in QM-85, whose 6k partial faces and inherited moment yield mean acceptance <=exp(-6k q_beta), q_beta->infinity. Thus the raw overlap-collapse mechanism is not gauge-orbit invariant. The constants in (3) are extremely conservative and give no practical estimate of acceptance. For extensive k the lower bound can vanish exponentially in k. The mechanism also works in Abelian compact link models with the same norm and defect control and therefore is not a specifically non-Abelian confinement mechanism.

## 4. Signed source identity and precise limitation

Let F be bounded real gauge-invariant and depend only on chord coordinates in E (and fixed identity tree edges); for example, F may be the trace of one of the local anchor plaquettes, or a bounded function of anchor traces. Let G be bounded real gauge-invariant and depend only on complementary chord coordinates. An original loop not using E gives such a G after tree gauge. Invariance under global conjugation gives F(U')=F(V), F(V')=F(U), G(U')=G(U), G(V')=G(V). For H=(F(U)-F(V))(G(U)-G(V)), we therefore have H(S_h w)=-H(w). The accepted flux is invariant, so
    2 Cov_mu(F,G) = E_P[(1-R_h)_+ H],
    |Cov_mu(F,G)| <= (osc F)(osc G) [1-exp(-80 b0 k/alpha)]/2.
This bound improves the trivial raw exchange factor in the joint weak-coupling limit for fixed k but has no dependence on the distance to G. It does not show that the rejected contribution is small, even for one anchor. The independent replica product is not a physical transfer-time Markov chain for the Wilson vacuum. In particular the acceptance lower bound alone cannot be identified with a transfer spectral gap, a heatbath gap, or an infrared contraction.

A possible next test is a sequence of gauge-compatible local anchored exchanges, with source transport and cancellation controlled under the interacting measure. It would have to prove a strict distance-dependent contraction for the actual signed source response, not merely multiply individual acceptance probabilities or assume independent overlapping updates. The current construction does not exchange an entire macroscopic slab with controlled cost. No BP, IR, SSC or continuum gate closed.

## 5. Prior art, tests and handoff

Maximal tree gauge and residual global conjugation are standard, e.g. Grabowska, Kane and Bauer, A Fully Gauge-Fixed SU(2) Hamiltonian for Quantum Simulations, https://arxiv.org/abs/2409.10610 (abstract inspected); DeGrand and DeTar, Lattice Methods for Quantum Chromodynamics, section 5.3 (indexed excerpt inspected). Haar changes of coordinates, Metropolis detailed balance, and the accepted-flux identity are standard; QM-85 already proved the signed rejection identity for raw cuts. Searches for gauge-aligned replica exchanges also found an indexed example of local gauge transformations before link swaps in a different boundary-condition Metropolis construction (https://acris.aalto.fi/ws/portalfiles/portal/133405542/Jokela_Progress_in_the_lattice_evaluation.pdf), so no claim is made that gauge-before-swap is novel. Candidate incremental result is (1)-(3) for the actual Wilson pair on this positive-density family of anchored tree chords and the comparison with the same raw-link exchange. Preliminary nonexhaustive search only; no independent correctness or priority review.

Tests: qm86-test.mjs, 1456738 deterministic auxiliary checks PASS in isolated JS runtime; max scaled residual 1.521e-14. On an N=4 periodic 4D lattice with 16 anchors, construct and check the tree, fix and reconstruct both fields, test involution and residual covariance, preservation of unselected original links, anchor trace exchange, and the local/total defect bounds for general and small-angle quaternion fields. These are geometry/algebra checks, not a Wilson Gibbs simulation or proof of the inherited defect moment. Full repository suite not run. Reproduce: node yang-mills/qm86-test.mjs.

Changed files: this proof/handoff, qm86-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
