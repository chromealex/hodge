# Stage 16 — a contractive canonical interaction map near Haar

Scope: pure SU(2) on finite periodic four-dimensional lattices, with successive factor-two straight-path blockings (Stage 13). At every blocking the output torus has all extents >=5. The input may be arbitrary continuous bounded gauge-invariant interactions, individually invariant, not just Wilson plaquettes. Each interaction is indexed by a nonempty finite link support S (one term per support, zero if absent), and may depend on fewer links than its declared support. Constants may be ignored. This is a small-norm, fixed-lattice RG theorem, not an ultraviolet or physical-gap theorem. Classical weighted Kotecky–Preiss (KP) cluster expansion and elementary complex analysis are dependencies. Paper derivation, no novelty or Lean verification claim.

## 1. A weighted interaction space

Write Phi=(Phi_S), complex-valued continuous functions of the links in S, invariant under all vertex gauge transformations of the full lattice. Use
    ||Phi||_4 = max_e sum_{S containing e} 4^|S| ||Phi_S||_infinity.
On a fixed finite lattice this is a Banach norm on the finite product of the closed subspaces of gauge-invariant continuous functions (nonempty supports). Sums over the finite set of all supports may be computationally huge; finiteness is enough for the mathematical map. Bounds below are uniform in lattice volume. Real Phi defines a positive normalized Gibbs measure with density proportional to exp(sum Phi_S). Adding constants does not change it; we specify a canonical output decomposition instead of an arbitrary equivalent representation.

Let rho=||Phi||_4 <=rho0=1/32. Put f_S=exp(Phi_S)-1. For all complex Phi in this ball,
    ||f_S|| <= ||Phi_S||/(1-rho),
since exp(x)-1 <= x/(1-x) for 0<=x<1 and ||Phi_S||<=rho. The exact conditional Haar law at fixed coarse links V groups the fine links into disjoint two-edge paths and singletons (Stage 13). Define factors adjacent when their declared supports meet a common group; no self-adjacency is needed in this graph. Expanding product_S(1+f_S), then splitting into connected components, gives the finite hard-core polymer identity for Xi(V)=E_Haar[exp(sum Phi_S)|V]. Different compatible polymers use independent groups. A polymer gamma is a nonempty connected set of distinct factor labels, with activity z_gamma(V)=E[product f_S|V], bounded by product ||f_S||. Incompatibility means overlap or adjacency of factor labels. Put M(gamma)=sum_{S in gamma}|S|, counting support sizes with multiplicity rather than the size of their union.

## 2. A uniform tree bound and weighted KP

Take R=4, w=3, a=1/8; assign KP functions a(gamma)=a M(gamma) and g(gamma)=M(gamma) log(w). The absolute activity times exp(a(gamma)+g(gamma)) is bounded by the product of vertex weights
    t_S=||f_S|| w^|S| exp(a |S|).
For a fixed factor label S, the rooted connected-subset sum of products of t is at most the rooted graph-labeled tree sum. As in Stage 14, encode each connected subset by a canonical rooted spanning tree with children ordered by a fixed neighbor ordering; reconstruction recovers the subset. For an upper bound allow each tree node independently to select at most one child per neighbor, permitting repeated graph labels at other locations. For finite-height trees the recursion at S is t_S times the product of (1+rooted child sum) over neighbors.

Inductively assume the sum of child-root bounds over factor labels containing any specified fine link is at most rho. For neighbors of S, each shares a conditional group touched by S, and there are at most 2|S| fine links in the union of such groups. Thus the sum of child bounds over all neighbors is at most 2 rho |S| (overcounting is safe). The next tree-root bound at S is <=t_S exp(2 rho |S|). Summing this over S containing a fixed fine link e gives
    sum_{S contains e} t_S exp(2 rho |S|)
      <= rho/(1-rho) * sup_{s>=1} [w exp(a+2rho)/R]^s
      <= rho * [w/(R(1-a-2rho)(1-rho))].
The ratio w/[R(1-a-2rho)] is at most 12/13 <1, because rho<=1/32. The final multiplier is at most 384/403 <1. We used exp(x)<=1/(1-x) for 0<=x<1. This initializes at height zero as well (empty child sums), and closes the induction. By monotone convergence the sum of products of t over all connected factor subsets meeting a specified fine link is <=rho: count each via at least one root factor containing that link. For all ordinary KP-weighted polymer activities use their uniform majorants, not evaluated complex cancellations.

For a polymer gamma, incompatible ordinary polymers contain a factor sharing a group with some factor in gamma, or the same factor. Their weighted sum is <=2rho M(gamma) <= (1/16)M(gamma) < a M(gamma). Thus KP applies uniformly in V and volume. For any one coarse path e add a zero-activity probe polymer incompatible exactly with all ordinary polymers touching either fine link of that path. Its a-value is 2rho, its g-value zero. Its KP budget is valid by the rooted bound, and it contributes zero to all ordinary budgets. (At rho=0 all activities vanish and the conclusions are trivial.) The standard pinned KP bound then gives
    sum_{C touching the probe} H_C w^M(C) <= 2rho,
where C ranges over connected Mayer clusters of ordinary polymers, H_C is the product of the absolute activity majorants times the absolute Mayer combinatorial coefficient, and M(C) is the sum of the constituent M(gamma), counting repeated polymers. This is a bound on a sum of uniform absolute majorants. In finite volume the KP theorem also gives a convergent log Xi branch normalized at zero interaction; no zero-free assertion is made outside this ball.

## 3. Support reduction, gauge cancellation and actual map closure

For a polymer gamma, the conditional Haar proper-subset property of Stage 13 implies its activity depends only on coarse paths entirely covered by the union of its factor supports. Indeed, if either fine link of a path is absent, the joint law of the used proper subset is independent of the corresponding V_e, also with all other groups fixed. The gauge equivariance of conditional Haar and the individual gauge invariance of the f_S imply that each activity is gauge invariant as a function of its coarse links. This is valid for complex interactions as well.

For a cluster C let S_out(C) be the union, over its constituent polymers separately, of their complete coarse paths. Do not combine incomplete paths from distinct polymers: a cluster term is a product of the activities, not a single conditional Haar expectation of their combined fine factors. S_out is a combinatorial declared support, independent of the input function values. The cluster term h_C is gauge invariant, depends only on S_out, and ||h_C||<=H_C. If S_out is empty or is a forest, h_C is constant, since the coarse vertex gauge action is transitive on assignments on a forest (Stage 12). Discard those terms, including their constants. Every other support contains a cycle, hence has at least four distinct coarse edges because the coarse torus has girth four and extents >=5. Fine paths are disjoint, and each consists of two distinct fine links; thus
    2 |S_out(C)| <= M(C),    M(C)>=8
for all retained clusters. Repeated factor occurrences can only increase M. These statements require neither a bound on the diameter nor a bound on the number of input support labels.

Define the canonical output R(Phi)_S as the sum of all retained h_C with S_out(C)=S. In finite volume these sums converge absolutely uniformly by KP (use the pinned bound on at least one coarse link for nonconstant supports). Grouping cannot increase the interaction norm by the triangle inequality. Every retained term with e in S_out touches the probe for e. Consequently
    ||R(Phi)||_4
      <= max_e sum_{C: e in S_out} 4^|S_out| H_C
      <= max_e sum_{C: e in S_out} (2/3)^M(C) 3^M(C) H_C
      <= 2rho (2/3)^8 = kappa rho,
    kappa = 512/6561.
The output consists of continuous gauge-invariant functions: conditional Haar integrations are continuous in V by the explicit Haar change of variables, and uniform convergence preserves continuity. For real input the activities and coefficients are real, and the log expansion agrees with the real log of the positive conditional integral (continuous from zero, where Xi=1). The discarded forest contributions are constants independent of V. Thus R represents the exact blocked probability up to normalization, and maps the entire norm ball into a strictly smaller ball of the same interaction class. No assumption of closure within a single-plaquette action is made.

Let R_<M be the same construction but discard every cluster with total input support size >=M. The map is finite at a finite cutoff on a finite lattice (each factor support has size at least one). Its norm is <=kappa rho (indeed zero if M<=8). The difference from the exact canonical interaction has the uniform bound
    ||R(Phi)-R_<M(Phi)||_4 <= 2rho (2/3)^max(8,M).
This is an interaction norm, not merely a same-exterior or marginal bound.

## 4. A Lipschitz estimate for the actual map

A bound on ||R(Phi)|| alone need not imply contractivity on differences. Use the same canonical output labels for all inputs, including zero factors for absent supports. For complex input variations Phi+z H with ||Phi||+|z| ||H||<=rho0 the preceding KP proof applies with the uniform per-factor majorants ||Phi_S||+r||H_S|| on the disk |z|<=r, whose local norm is <=rho0. Therefore the grouped analytic cluster sums are uniformly absolutely convergent on that disk. They are holomorphic in its interior, by the holomorphy of exp(Phi_S+z H_S) and finite Haar integrations; uniform convergence follows from the same weighted majorants. This also justifies termwise Cauchy estimates. If H is nonzero and ||Phi||<=rho0/2, choose any r<rho0/(2||H||). On |z|=r, the output norm is <=kappa rho0. Cauchy's derivative estimate in the output interaction norm yields
    ||D_H R(Phi)||_4 <= kappa rho0/r.
For example apply the Cauchy integral termwise in the finite support-indexed Banach space, using the triangle inequality for the norm of the integral. Take r up to rho0/(2||H||) to get <=2kappa ||H||. For H=0 the derivative vanishes. The bound holds along the segment between any two inputs in the half-radius ball. Integrating the directional derivative gives
    ||R(Phi)-R(Psi)||_4 <= L ||Phi-Psi||_4,
    L=2kappa=1024/6561 <1,
when both input norms <=rho0/2. This is a genuine Lipschitz bound in a fixed canonical interaction representation, uniform in volume. It is not a metric on all Gibbs probability measures modulo arbitrary redistributions of equivalent potentials.

## 5. Iterated truncations with justified errors at every step

Suppose the original real gauge-invariant Phi_0 has norm rho_init<=rho0/2=1/64. Consider compatible nested tori with at least five sites along each output axis at every step. Let Phi_j=R(Phi_(j-1)) be the exact sequence and Psi_0=Phi_0, Psi_j=R_<M_j(Psi_(j-1)) the actual approximate sequence defined by the canonical cluster truncation, recomputing clusters of its actual current interactions. By section 3 both sequences stay in the half-radius ball, with norms <=kappa^j rho_init. The approximate norm is exactly zero after a cutoff <=8 and remains zero thereafter; the calculator can use that stronger fact.

Write E_j=||Phi_j-Psi_j||. Using sections 3-4 on the current two inputs,
    E_j <= L E_(j-1) + 2 ||Psi_(j-1)|| (2/3)^max(8,M_j).
Unlike Stage 15's conditional local-marginal recurrence, every perturbation budget here is supplied by the same theorem on the actual approximate input. Thus no independent per-step discrepancy assumptions are required for THIS algorithm in THIS norm ball. With any fixed finite cutoff, the additive upper bound also decays like kappa^(j-1); E_j tends to zero as j grows along compatible finite-volume sequences, since L<1 and kappa<1. Explicitly, with c=2 rho_init (2/3)^max(8,M) for fixed M, E_j<=c (L^j-kappa^j)/(L-kappa). The trivial bound E_j<=||Phi_j||+||Psi_j|| may be used in addition. This is not a claim about arbitrary truncation, numerically estimated coefficients, or large-norm input. It applies to exact evaluation of the specified finite cluster truncation.

For a real exact reference potential with norm rho and a real perturbation of norm E, Stage 15's conditional comparison gives a marginal bound. Indeed
    alpha <= max_e sum_{S contains e} (|S|-1)||Phi_S|| <= rho/16,
because (s-1)/4^s <=1/16 for integers s>=1. At the same exterior the difference of single-link log densities has oscillation <=2 sum ||Delta Phi_S|| <= E/2, since 4^s>=4. By the Stage 02 likelihood lemma the conditional TV discrepancy eta<=E/8. Therefore for a set A of coarse links,
    TV(mu|A,nu|A) <= min(1, |A| E/[8(1-rho/16)]).
This is an unconditional local marginal bound uniform in volume, not a global-volume TV bound.

For the usual four-dimensional Wilson log interaction Phi_p=beta s(U_p), every link lies on six plaquettes and each support has four distinct links, so ||Phi||_4=6*4^4 beta=1536 beta. The exact map contraction is proved in this sufficient Wilson region beta<=1/49152; the Lipschitz/actual iteration region used here is beta<=1/98304. This is very conservative, substantially smaller than the earlier full physical-transfer strong-coupling interval. No stronger physical-gap estimate follows merely from the norm contraction.

## 6. Implementation, limits and next steps

The exact arithmetic certificate uses rational bounds on the tree multiplier, the KP row budget, the structural support contraction and the Lipschitz constant. The schedule evaluator uses the proved recursive bounds for the specified canonical truncation, with the trivial norm cap and exact rational marginal estimates. The caller must supply correct sup-norm bounds and individually gauge-invariant interactions. The code does not enumerate all effective interaction coefficients or integrate arbitrary continuous functions. clusterSupport is a finite geometry diagnostic: it checks factor and cluster connectivity, complete paths within individual polymers, and forest cancellation. It is not a nonzero activity certificate. The arithmetic and geometric tests, including a full-path loop example, do not themselves prove the analytic theorem; independent review and Lean remain open.

All results concern a small neighborhood of product Haar. Four-dimensional asymptotic freedom requires a different ultraviolet regime (bare beta grows as the lattice cutoff is removed); nothing here controls that regime or proves the continuum construction, uniqueness, confinement, or a mass gap in continuum physical units. Do not infer the Millennium problem from fixed-spacing or small-norm multiscale decay. Stage 09/11's physical estimates are unchanged.

References: PROOF-02.md (likelihood oscillation); PROOF-10.md and PROOF-14.md (weighted KP and tree bounds); PROOF-12.md (forest gauge invariance); PROOF-13.md (conditional Haar and exact blocking); PROOF-15.md (conditional comparison); Kotecky–Preiss, Commun. Math. Phys. 103 (1986), 491–498, https://doi.org/10.1007/BF01211762.
