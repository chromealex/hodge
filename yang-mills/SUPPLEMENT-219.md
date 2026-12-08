# Supplement to Stage 219 — gauge-invariant separation of the retained boundary law from Haar

Baseline: 5f5f21e8b828641fc432f8ccc2ed70636aa62693. This supplement preserves the concurrent Stage219 result and does not create another numbered stage. Its result is distinct from the stronger worst-exterior stiffness and raw-coordinate Dobrushin lower bounds already proved in PROOF-219.md. It shows a discrepancy of the actual retained law on an invariant event, not only a problem caused by raw gauge redundancy.

## Scope and actual marginal

Use the Stage218 nested stepped skeleton I_B in the actual finite periodic four-dimensional SU(2) Wilson law. Fine extents divisible by four, beta>=8, even base b>=4, B multiple of b, at least two compatible spatial superblocks per axis and compatible temporal circumference. Let nu_B be the exact marginal on I_B and m_B normalized product Haar on the same retained fine links. The original gauge symmetry acts on the retained graph. Write nu_B^orb and m_B^orb for the orbit pushforwards. Total variation is the supremum of probability differences over measurable events, so it lies in [0,1].

At a spatial supercube interface z=0, take xy elementary plaquettes at one fine time. All their four edges are retained: each belongs to original closed base cells in two different spatial supercubes, independent of the staggered temporal grouping. For every such p the sign event {s_p<=0}, with s_p=Re U_p, is physical, and its nu_B probability is exactly that in the full original Wilson law.

With V4 the fine spacetime vertex count and L_mu the fine periods, the inherited Stage18 entropy upper is
    C_ent=1+12(3V4+1)/(6V4) log 2+(1/4) sum_mu (1/L_mu) log(beta/8).
Stage53's one-face upper orthant bound gives
    Pr_nu_B(s_p<=0)<=exp[-(7 beta/32-24 C_ent)_+].
Independently, without the Stage53 chessboard step, the Stage18 mean-defect bound and translation symmetry within each of the six face orientations give
    E_nu_B(1-s_p)<=48 C_ent/(7 beta).
Markov gives an upper for the same sign event by this mean. Therefore take
    p_*=min(1, exp[-(7 beta/32-24 C_ent)_+], 48 C_ent/(7 beta)).
All assumptions of Stages18 and 53 remain attached, and their paper derivations require independent review. C_ent=O(1+log beta) uniformly in the compatible fine extents. Thus p_* tends to zero as beta tends to infinity, without assuming the mass gap or a physical scale relation. The mean fallback alone suffices for the limiting conclusion below.

## Invariant many-face event

On one B-by-B patch of the z=0 interface choose the xy faces with base x,y=0,2,...,B-2. They are vertex-disjoint, including across the periodic seams under the stated geometry, and their number is m=B²/4. The retained-graph product Haar m_B makes these disjoint face signs independent: conditioning on the other three edges in a face, its holonomy is Haar by invariance under fixed multiplication and inversion of the fourth edge. The probability of a nonpositive scalar part is one half (the equator has zero Haar measure). No such independence is asserted for nu_B.

Let N be the number of these faces with nonpositive scalar trace, and A={N<=m/4}. Under nu_B linearity gives E N<=m p_*, and Markov's inequality yields nu_B(A)>=1-4p_*.
Under m_B the independent fair signs give
    m_B(A)<=2^(m/4) E_(m_B) 2^(-N)
          =2^(m/4)(3/4)^m
          <=(15/16)^m,
since 2^(1/4)<=5/4.

The event A is invariant under every vertex gauge and therefore descends to the orbit space. Testing that same event gives the actual bounds
    TV(nu_B,m_B) >= [1-4p_*-(15/16)^(B²/4)]_+,
    TV(nu_B^orb,m_B^orb) >= [1-4p_*-(15/16)^(B²/4)]_+.
In any joint beta->infinity, B->infinity regime with this compatible geometry, both distances tend to one. No uniformity assumption on an unknown vacuum or interchange of continuum limits enters. For the stationary physical path, the same finite selected spatial-face estimates pass to the fixed-spatial-volume zero-temperature limit as in Stage53; use the corresponding limiting entropy and the reference Haar on the selected retained window. The finite periodic result alone suffices for the obstruction.

## Decision

The Stage218 observation retains physical spectral information with relative error <=6(I-P^b) in the path-channel comparison. The present obstruction establishes that the SAME retained boundary marginal is far from Haar even after passing to gauge orbits, complementing rather than replacing PROOF-219.md. It does not bound its time-separated maximal correlation: strong local microscopic constraints and temporal mixing are distinct. A non-Haar ultraviolet reference absorbing those constraints, a genuinely new observability-preserving reduction, or a separately controlled nonperturbative physical-scale investigation is needed. No independent retained contraction, lattice mass gap, continuum theorem or all-group extension is obtained. All six gates remain open. No further local stiffness refinement is justified as the primary research direction.

## Diagnostics

continuum-rg-boundary-orbit-tv.mjs evaluates safe exact rational versions of the lower bound with a caller-supplied entropy upper and conservative materialization caps. The new tests check disjoint face packing, a finite fair-binomial estimate, conservative rational budgets and explicit false certification flags. 10/10 diagnostics evaluated in JS isolate. Full Node runner not executed. No actual Wilson partition integral, sampling, spectral computation or independent verification.
