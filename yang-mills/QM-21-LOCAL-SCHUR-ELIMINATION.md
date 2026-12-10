# QM-21 — locality-controlled Schur elimination for Wilson heat baths

Baseline 39c86e8db0147864dbd61b0210b433f3963814ce, 2026-12-10. Follow the adjoint holonomy limitation of QM-18 and the conditional angle programme. This is an actual finite-volume Wilson heat-bath form comparison, NOT a Wilson physical transfer-Hamiltonian estimate. The locality mechanism is group-independent, so no mass-gap gate is closed.

## Theorem

Let mu be the finite periodic four-dimensional SU(2) Wilson law at any finite beta, with distinct links and elementary plaquettes (take side lengths >=4). Write E_e for conditional expectation given every link except e, h_e=I-E_e, and H=sum_e h_e (unscaled continuous-time heat-bath operator). Let S be a nonempty independent set in the interaction graph of links: no plaquette contains two distinct S links. Write R for its complement, P=product_{s in S} E_s, Q=I-P, H_S=sum_{s in S}h_s, H_R=sum_{t in R}h_t. Let d=max_{s in S} number of R neighbours of s, where two distinct links are neighbours if they share a plaquette. Thus d<=18. The case R empty is trivial. On P L2 and Q L2 let A=PHP, B=PHQ, D=QHQ.

Then D>=I on Q L2, and
    A/(1+d) <= A-B D^{-1} B* <= A,
    B D^{-1} B* <= d A/(1+d).
In particular the relative Schur remainder is at least A/19, uniformly in volume and beta. The same inequalities hold after restriction to the physical gauge-invariant L2 subspace, or its vacuum/constant orthogonal complement. There is also the full form comparison
    H >= (P H P)/(2(1+d)) + Q/2.
Consequently if A has a gap alpha on mean-zero P L2, the H gap is at least min(alpha/(2(1+d)),1/2); conversely the H gap is at most alpha by testing on P L2 (when the latter contains nonconstant states).

## Proof

A strictly positive finite Wilson density is a product of plaquette factors. Given the other links, any pair not sharing a plaquette is conditionally independent, hence their two single-coordinate conditional expectations commute. In particular S conditional projections commute, their product P is the exterior-S conditional expectation, and the commuting projection expansion gives H_S>=Q. Each E_e preserves gauge-invariant functions by equivariance of conditioning and invariance of mu. Everything below restricts to that closed invariant subspace.

For t in R let N_t be its neighbours in S, and define F_t=product_{s in S minus N_t} E_s. This commutes with h_t, and F_t u=u whenever Pu=u. For v in Q L2, put v_t=F_t v. Expand the identity using the commuting E_s and h_s into mutually orthogonal projections
    Pi_J=product_{s in J} h_s product_{s in S minus J} E_s
for J subset S. Pi_empty=P and Pi_J v=0 for J empty. F_t retains precisely Pi_J with J subset N_t. Every nonempty J is contained in at most d different N_t (fix any s in J). Orthogonality therefore proves
    sum_{t in R} ||v_t||^2 <= d ||v||^2.
This bound applies to all functions, including arbitrary exterior-dependent weights.

Since h_t is a projection and F_t is an orthogonal contraction commuting with it,
    ||h_t(u+v)|| >= ||h_t(u+v_t)||.
The direct-sum triangle inequality gives
    sqrt(<u,A u>) <= sqrt(<u+v,H_R(u+v)>) + sqrt(d)||v||.
Cauchy-Schwarz, and <u+v,H_S(u+v)>=<v,H_S v>>=||v||^2, yield
    <u,A u> <= (1+d)<u+v,H(u+v)>.
The bounded positive operator D>=I is invertible on Q L2. Minimization over v gives the exact Schur complement at v=-D^{-1}B*u, establishing the main claim. Independently H>=Q; averaging this bound with H>=PHP/(1+d) proves the stated full comparison and gap implication. For mean-zero functions P preserves the mean, so the gap hypothesis applies to u. Q functions automatically have mean zero. No finite-dimensional approximation is required.

## Limits and next step

A is the compression of the original microscopic form onto exterior-S observables, not the marginal Gibbs generator with all hidden neighbours refreshed. In fact for each t in R and u=Pu, E_{S union {t}} has range contained in that of E_t, so
    ||u-E_t u||^2 <= ||u-E_{S union {t}}u||^2.
The right side equals the marginal single-site variance term. Thus a gap for the marginal heat bath alone does NOT give the required lower bound on A. The missing comparison is in the opposite direction. Iterating independent-set elimination with a fixed factor per stage may also lose the scale-uniform budget. This theorem uses locality rather than non-Abelian structure, holds for U(1) and general factor-graph Gibbs laws, and cannot by itself distinguish the massless control. It does not show a positive alpha uniformly along a physical trajectory. No claim for BP-03 or any of the six continuum gates. Next target: a quantitative hidden-neighbour conditional variance comparison for the actual Wilson measure, exploiting non-Abelian structure if possible; then establish a cumulative scale budget and bridge to physical transfer. The single-step Schur reserve is not itself a mass bound.

## Prior art / review

Schur complements, commuting projection resolutions, and degree-based locality arguments are classical. Related prior art inspected: Anshu, Arad and Vidick, Simple proof of the detectability lemma and spectral gap amplification, Phys. Rev. B 93, 205142 (2016), DOI 10.1103/PhysRevB.93.205142 (abstract); Chlebicka, Latuszynski and Miasojedow, Solidarity of Gibbs samplers: the spectral gap, Ann. Appl. Probab. 35 (2025), 142–157, DOI 10.1214/24-AAP2111 (indexed abstract). No claim that this specific Schur comparison is novel; no exhaustive specialist review. Archive as a candidate technical locality comparison only.

## Diagnostics

The companion qm21-test.py checks exact finite-state conditional projection matrices in the orthonormal weighted-coordinate representation of random positive Ising factor-graph laws. The deterministic seed 20261210 run in a Python/NumPy environment passed all 45 nontrivial models out of 48 attempted (3 empty-R cases skipped). Minimum eigenvalue of Schur minus A/(1+d) over the run was -2.221343687813378e-16, consistent with numerical roundoff. Checks include D>=I, the Schur comparison, and the full form lower. This is a finite-dimensional algebraic control, not a simulation of Wilson SU(2) or independent proof verification. Full repository suite not run.
