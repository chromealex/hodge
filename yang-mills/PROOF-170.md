# Stage 170 — exact two-replica plaquette exchange representation and the collective correlation target

Scope: actual finite periodic four-dimensional SU(2) Wilson probability, all extents >=4, beta>=0; unconditioned retained windows of Stages168–169 on compatible spatial tori and even temporal circumferences. A direct, gauge-unfixed two-replica cluster coupling gives a sufficient all-function window correlation bound in terms of ACTUAL conditioned replica connectivity. Prove a volume-independent elementary subcritical bound and a sharp gauge-orbit obstruction to its uniform weak-coupling extrapolation. This is NOT a new weak-coupling mass gap, a claim of novelty for replica cluster methods, or a continuum construction. Independent analytic review required.

## 1. Positive replica expansion, with the original conditional laws

Let I be the raw positive links of a finite cyclic Wilson lattice. Write mu for density proportional to product_p exp(beta s_p(U)) relative to product Haar, with s_p the real half trace. Fix an arbitrary subset B of raw links and two prescribed boundary assignments y,y' on B. In the main comparison they differ at only one coordinate j in B. Sample independent replicas U,V with the actual conditional Gibbs laws given y,y', respectively. The joint density on the remaining pairs of unit quaternions is proportional to product_p W_p(U,V), where
    W_p=exp(beta(s_p(U)+s_p(V))).
Both fixed boundary assignments are included in these weights. The one-variable conditional laws exist at every assignment via the original strictly positive finite Wilson density.

For a face p with four distinct raw links, let R_p be the minimum of W_p over the sixteen choices of independently interchanging the U,V entries on each of its four links, including fixed boundary entries for the purpose of calculating this minimum. This is an auxiliary algebraic minimum, not a resampling of the fixed boundary. Then R_p is invariant under ANY swaps of pairs on that face, and W_p itself is invariant under simultaneously swapping all four. Also
    exp(-2 beta)<=R_p<=W_p<=exp(2 beta).
Introduce an active-face variable omega_p in {0,1}, expanding each W_p=R_p+(W_p-R_p). Give the replicated fields and active set the positive joint density proportional to the product of R_p for inactive faces and W_p-R_p for active faces. Its field marginal is exactly the original two independent conditional replicas. Given the fields, the face indicators are independent and
    Pr(omega_p=1|U,V)=1-R_p/W_p <= p_beta=1-exp(-4 beta).      (1)
At beta=0 no face is active. The graph has raw links as vertices, and an active plaquette joins all four of its raw links as one hyperedge. All raw variables may be used in the graph even if some boundary entries agree.

The augmented joint density is invariant under simultaneous interchange of the two replicas at all raw links belonging to any union of connected components that does not contain a boundary site with different fixed values. Inactive factors are invariant under arbitrary partial swaps by their definition. Each active factor is invariant under swapping its entire support or leaving it unchanged. Haar measure on free pairs is invariant, and boundary pairs with equal fixed entries are unchanged. This transformation is an involution for fixed active set. This exact representation uses positive weights even for noncommuting SU(2) factors; it neither assumes independent plaquette values nor a sign-free spin-foam expansion.

## 2. A direct collective comparison from actual connectivity

Let A be another subset of links disjoint from B. For bounded measurable f of A define osc_i(f) as the supremum of its absolute changes when only coordinate i changes. For any fixed y,y' differing at j alone, swap the replicas on ALL graph components not containing j. By the invariance above, the resulting first replica U' has exactly the same marginal law as U. On every link i outside the component of j, U'_i=V_i. Telescoping f coordinate by coordinate gives
    |E_mu[f|B=y]-E_mu[f|B=y']|
      <= sum_(i in A) osc_i(f) Pr_(y,y')(i connected to j).   (2)
Here the probabilities are in the actual augmented two-conditional-replica law of section1. No independence of the fields or of the connections is used. Gauge invariance of f is not necessary for this bound.

Define c^B_ij as the supremum of this connection probability over boundary pairs differing only at j. Define c^A_ji in the reverse construction, fixing A with different assignments at i alone. These are deterministic comparison matrices (not necessarily symmetric). Then the conditional mean channel T:f(A)->E[f(A)|B] obeys
    sum_(j in B) osc_j(Tf) <= alpha_AB sum_(i in A) osc_i(f),
    alpha_AB=max_(i in A) sum_(j in B) c^B_ij.
The adjoint is the reverse conditional mean and has the analogous constant alpha_BA. Let K=T* T, a positive selfadjoint Markov operator on L2 of the A marginal. On bounded centered f its powers have summed oscillation at most (alpha_AB alpha_BA)^n times the initial summed oscillation. The sup norm of a centered function is at most its summed oscillation, by coordinate telescoping and integration over its marginal. Thus the positive spectral theorem bounds the centered spectrum of K by alpha_AB alpha_BA whenever the latter is <1; use bounded functions dense in L2 to extend the conclusion. If either constant is zero the same conclusion follows from the one-step contraction. Consequently the maximal correlation between A and B under the actual original Wilson probability satisfies
    corr_max(A,B) <= min(1,sqrt(alpha_AB alpha_BA)).          (3)
This is an all-function criterion on ACTUAL conditioned replica connectivity, not a bound for one selected loop and not a union bound over the spatial volume. A useful weak-coupling estimate for the row sums in (3) has not been obtained.

## 3. Explicit volume-independent path bound in a strong-coupling regime

A raw link belongs to six plaquettes, each giving at most three other raw links. Whenever i is connected to j choose a shortest hypergraph path. Its consecutive vertices are distinct, and its plaquettes can be chosen distinct: if a face repeats, replace the intervening segment by a single passage through that face, contradicting minimality. For a fixed sequence of n distinct face steps, the conditional probability of all being active is <=p_beta^n by (1), and the same bound holds after integrating over the conditioned replicas. Starting from a single link, the number of oriented choices of n steps is <=18^n. Each step changes the base time coordinate by at most one in cyclic distance (also for temporal-link bases). Thus for sets A,B with minimum cyclic base-time separation d>=1,
    alpha_AB,alpha_BA <= sum_(n>=d) (18 p_beta)^n
                    = (18 p_beta)^d/(1-18 p_beta)
when 18 p_beta<1. For a fixed i the row sum over j is bounded by counting paths to all endpoints, each path with its endpoint counted once, not multiplying by the number of B links. The supremum over boundary assignments is harmless because each path estimate is uniform before taking it. This argument bounds the conditional channels for arbitrary retained subsets; all variables outside the conditioning set, including the staggered deleted links, are integrated under the actual law.

For Stage169 use A on fine times [-4,0] and B on [2k,2k+4], retaining the specified spatial and temporal links in each. For sufficiently large even cyclic time circumference N (e.g. N>=4k+8), the minimum cyclic distance between their base times is at least 2k. The finite bound applies to invariant functions in particular. At fixed finite spatial lattice and beta take the original stationary time limit along even circumferences for fixed windows and k. Bounded continuous invariant cylinder moments and squared norms converge by the restored physical path construction (Stages27,35,168). Extend by L2 density in each stationary window. This gives
    q_k=||T_k on centered invariant windows||
       <= min(1,(18 p_beta)^(2k)/(1-18 p_beta))              (4)
if 18 p_beta<1. This is an independent direct bound on the actual collective T_k of Stage169 in a restricted strong-coupling regime, not an assumption of that norm. For example beta<=1/144 implies p_beta<=4 beta and 18 p_beta<=1/2, so q_k<=2^(1-2k). The exact constant is conservative. The interval is weaker than previously established strong-coupling results (Stages42–43); no improved coupling interval or novelty claim is made. The time limit is first at fixed spatial lattice and coupling, not a simultaneous limit with the cutoff.

## 4. Sharp flat-field obstruction to the uniform activation comparison

On compatible even four-dimensional periods, choose U_e=I for every raw link, V_e=-I for every raw link. Both replicas have ALL plaquettes equal to I, so their Wilson actions are zero. Moreover V is a periodic vertex gauge transform of U, with the central gauge sign (-1)^(x0+x1+x2+x3) at each vertex; they are the same physical configuration. At every face W_p=exp(2 beta). Swap only one pair on that face, keeping the others, and both resulting plaquettes are -I. Thus R_p=exp(-2 beta) exactly, and
    Pr(omega_p=1|U,V)=1-exp(-4 beta)
on every face. The upper in (1) is sharp, even on a pair with exactly zero curvature and zero difference of gauge-invariant fields. The weights and finite minima are continuous in the fields, and the positive finite-volume Wilson law has full support, so the supremum is also an essential supremum in the unconditioned replica law at every finite beta. This is a deterministic statement about the conditional activation weights, not a claim that the full random cluster law concentrates near this pair.

Thus replacing the uniform activation bound by a smaller one based ONLY on small individual plaquette defects cannot repair the path-counting argument at weak coupling. Raw-link exchanges may introduce defects that are absent in both replicas. As beta->infinity the certified branching upper 18 p_beta tends to 18, so (4) is vacuous along the intended weak-coupling cutoff sequence. This does not establish percolation of the ACTUAL augmented law, failure of (3) with sharper actual connection estimates, or a vanishing mass gap. In particular gauge-aligned or gauge-invariant exchanges may have different probabilities, but would require a separately proved invariance and locality argument; choosing independent nonlocal gauge representatives without such an argument would invalidate the comparison.

## 5. Research decision

The new exact representation makes the missing collective estimate a precise probabilistic target: row-summed connectivity in the two conditioned replica laws at physical separation, or an alternative exchange mechanism controlling these rows. It avoids relying on the Hessian, rare raw blocks, or a presumed independent coarse measure. It produces only a known-regime strong-coupling bound, and establishes a sharp limitation of its naive uniform extrapolation. No independent weak-coupling upper q_k<=q_*<1 at 2ak of order one is proved. All six Stage153 continuum gates remain open globally. The physical scale and continuum reconstruction are separate.

A further stage must exploit actual gauge-invariant conditional correlations or a genuine change of mechanism, rather than improve the uniform factor p_beta or the already vanishing Stage169 spectral error. No weak-coupling full physical gap, continuum construction, all-group extension, novelty claim or formal proof verification. Independent analytic review required.

## 6. Implementation

continuum-replica-connectivity.mjs checks the conservative rational path budget using p_beta<=min(1,4 beta), and central-sign face and cluster-swap invariance diagnostics on two overlapping hyperedges with exact integer weights. The central-sign diagnostics verify the exchange algebra, not the SU(2) Wilson integrals or an actual connectivity probability at weak coupling. The calculator reports a trivial bound when the subcritical criterion fails, and does not compute the continuum mass. No independent analytic verification.
