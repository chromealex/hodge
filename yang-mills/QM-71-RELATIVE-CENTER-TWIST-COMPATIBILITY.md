# QM-71 — Relative center-twist compatibility in the original Wilson measure

Baseline: 971b4cd0ca36b9f48ca0367180a90427a293a5d9 (QM-70).
Research pivot: replace the standalone covariance-control route by a source-sensitive, nonperturbative block/topology question. This note gives an exact finite-volume coupling identity, not a mass-gap proof or a confinement theorem.

## 1. Exact positive representation with frozen observations

Let E and P be the links and plaquettes of a finite SU(2) Wilson lattice (with any fixed exterior incorporated in the plaquette words). Normalize Haar measure to probability. Write U_e=(-1)^{x_e}V_e(q_e), where q_e is the SO(3) quotient, V is a measurable section, and x_e is in F_2. Quotient Haar times independent uniform signs reconstructs Haar exactly. For fixed boundary links use their specified quotient and sign. Let D be the mod-two plaquette/link incidence matrix, with multiplicities reduced mod two. Put h_p=|Tr V_p|/2, J_p=beta h_p, and choose b_p so Tr V_p/2=(-1)^{b_p}h_p (arbitrary choice if h_p=0). Fixed exterior signs can be absorbed into b. For twist t in F_2^P the Wilson weight is exp(sum_p J_p (-1)^{(Dx+b+t)_p}).

For J>=0 and s in F_2,

    exp(J(-1)^s)=exp(-J)[1+(exp(2J)-1) 1_{s=0}].

Introduce an auxiliary active set A subset P with weight
    w(q,A)=prod_p exp(-J_p) prod_{p in A} (exp(2J_p)-1).

This is positive. Conditioned on U, activity is independent between plaquettes: probability 1-exp(-2J_p) on a satisfied twisted constraint and zero otherwise. The untwisted and twisted expanded measures have exactly the corresponding original Wilson marginal.

Partition variable links E=B disjoint union F, where B denotes signs to preserve (e.g. observed links and, if not already fixed, exterior links), F denotes free internal signs. Retain the entire quotient q, signs x_B=y, and A. Let D_AF and D_AB be restricted matrices, r_A=rank D_AF. Set c_A=(b+D_AB y)_A. Integration of the uniform free signs gives the unnormalized retained density relative to quotient Haar, counting measure on A and uniform signs y:

    m_t(q,y,A)=w(q,A) 2^{-r_A} 1_{c_A+t_A in Im D_AF}.       (1)

This follows because a nonempty affine solution space has exactly 2^{|F|-r_A} solutions. Fixed boundary data enter c and the quotient reference but not the counting argument. The proof does not use a Gaussian approximation, gauge fixing dynamics, or a perturbative expansion. A section change translates sign coordinates and b consistently; compatibility and the resulting TV distance are invariant under the common coordinate change. The activation law conditioned on U uses the signed plaquette trace and is gauge invariant.

## 2. Relative compatibility and exact overlap theorem

Call A good if t_A lies in Im D_AF. This event is independent of q and y. On good A, m_t=m_0 pointwise. On bad A, the two indicators in (1) cannot simultaneously be one, since two solutions would imply t_A in the image. Thus m_t m_0=0 on bad A.

By finite-dimensional F_2 duality, goodness is equivalent to

    <z,t_A>=0 for all z with D_AF^T z=0.                    (2)

The vector z is a mod-two active plaquette chain whose boundary has no free-link component: its boundary is supported on preserved or fixed links. Equation (2) is a relative topological test, including noncontractible chains when the geometry permits them. It is not a statement that all magnetic vortices of the continuum are thin center excitations.

Let Z_i=integral m_i, i=0,t, and G=integral_good m_0=integral_good m_t. Both partition functions are strictly positive in finite volume at finite beta. With TV defined as half of the L1 distance, the exact identity is

    TV(m_0/Z_0,m_t/Z_t)=1-G/max(Z_0,Z_t)
                       =max(P_0(bad),P_t(bad)).              (3)

Proof: the common density min(m_0/Z_0,m_t/Z_t) vanishes on bad A and equals m_0/max(Z_0,Z_t) on good A. Integrate and subtract from one. Formula (3) concerns the AUGMENTED retained marginal (q,y,A); forgetting A or other coordinates can strictly decrease TV.

On the shared mass choose a solution v_F of D_AF v_F=t_A, e.g. the first in a deterministic ordering. Translation x_F -> x_F+v_F bijects the affine fibres while leaving q and y unchanged. Hence a coupling of the two full expanded ensembles exists that preserves q and y with probability at least G/max(Z_0,Z_t). For any bounded real observable f determined by q and y,

    |E_0 f-E_t f| <= osc(f) max(P_0(bad),P_t(bad)).          (4)

The same applies to a whole measurable family of retained physical probes via data processing. No control of the size of beta or the volume is needed for these identities. When the twist has a global sign compensator supported in F, goodness holds identically and the corresponding retained marginals are exactly equal. The nontrivial target is a twist without such a compensator.

For a fixed physical block B_phys, choose B to include the signs on the support of the observed probes, and allow F only in the desired surrounding block region. A uniform estimate of the two bad probabilities would control sensitivity of all bounded retained observables to that twist, including adjoint and other center-blind observables. For an a-dependent renormalized observable the oscillation can grow; (4) alone does not give a uniform renormalized correlation estimate.

## 3. Free-energy equality is not overlap control

Even exact equality Z_0=Z_t gives no algebraic lower bound on G/Z_0. Here is a declared finite frustrated sign model (not a realization claim for SU(2) Wilson). Take one free bit, four identical rows D_p=1, equal J, b=(0,0,1,1), and b+t=(0,1,0,1), with no preserved signs. Each profile has two positive and two negative constraints, so Z_0=Z_t=1 with the normalized uniform sign reference. Good A are subsets on which t is constant (including empty); among these only the empty and singleton sets carry mass. Therefore

    G=exp(-4J)[1+2(exp(2J)-1)]
     =2 exp(-2J)-exp(-4J).

TV tends to one as J tends to infinity despite an identically zero twist free-energy difference. This excludes the inference from a scalar partition ratio alone in this representation, not a theorem using additional actual-Wilson structure. Indeed even in this control the original one-bit marginal is uniform under both profiles; the discrepancy concerns the auxiliary active-set marginal. Thus (3) is a strong sufficient coupling certificate for physical retained observables, not a necessary condition for their equality.

## 4. What this does and does not provide for the mass problem

Center twist disorder and center confinement are nonperturbative, but they are not automatically a gap in the entire physical color-neutral sector. Adjoint loop traces, and squared fundamental loop traces, are independent of all link signs at fixed q. A pure sign refresh therefore cannot relax them, even if it is perfectly mixing. Global center neutrality is weaker than being independent of every link sign; no identification of these two notions is made here.

Equations (1)–(4) give a precise relative-homology and source-sensitive coupling target in the true Wilson law. They do not prove that the target probabilities are small on any joint physical-scale sequence. The auxiliary measure is frustrated and its random magnitudes depend on the interacting SO(3) geometry; homogeneous ferromagnetic random-cluster results cannot simply be substituted. Even small twist sensitivity does not establish spatial/temporal mixing of neutral probes without an additional argument.

Next acceptance target: build a block-scale mechanism that actually randomizes noncentral relative holonomies (or controls the neutral quotient marginal), while preserving physical gauge invariance. A viable candidate is a conditional relative-frame mixing estimate for two based holonomy families, with genuinely noncommuting angular innovations at fixed physical scales. It must bound the neutral source channel, not only center characters or scalar twist partition ratios. Require an actual Wilson-law estimate and reject any conclusion that also follows for a massless Abelian or Gaussian control. No BP, IR, SSC or continuum gate closed.

## 5. Prior art, tests, handoff

The SO(3) x Z2 decomposition and vortex variables are standard: Alexandru–Haymaker, Center vortices on SU(2) lattices, https://arxiv.org/abs/hep-lat/0108004. Plaquette random-cluster/homological character formulas are established for discrete Potts lattice gauge models: Duncan–Schweinhart, https://arxiv.org/abs/2207.08339 and https://doi.org/10.1007/s00220-025-05322-5; also their source-correlation work https://mason.gmu.edu/~bschwei/PLGTCorrelation.pdf (indexed abstract). The positive activation identity, linear counting and TV overlap identity individually are standard. Candidate technical combination: the relative (frozen sign subset) affine compatibility criterion and exact source-preserving augmented twist-overlap formula for the original SU(2) measure with its interacting continuous quotient, together with the explicit scalar-ratio insufficiency control. Preliminary source search only; no novelty or independent correctness certification.

Auxiliary finite-algebra controls: 200 deterministic random mod-two constraint systems, positive weights, direct partition sums, affine ranks and fibre counts, exact TV identity, bounded retained probes and the frustrated four-row control. PASS, 163496 checks; maximum scaled numerical residual 5.33e-15 (rounded upward). These do not simulate the interacting Wilson vacuum, check a physical-scale probability, or certify the analytic proof independently. Full repository suite not run.

Changed files: this proof/handoff, qm71-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md dossier entry. Reproduce auxiliary controls: node yang-mills/qm71-test.mjs.
