# QM-85 — Arbitrary replica cuts: overlap collapse and the exact signed rejection term

Baseline 5dab060377d1ad6e0082e0158a6c05ac0a3e8785 (QM-84).
Result: an actual finite-volume Wilson two-replica overlap estimate for arbitrary deterministic raw-link cuts, conditional only on the inherited joint defect estimate. The signed covariance lies entirely in the rejected part of the cut swap. The estimate is an obstruction, not mass-gap progress.

## 1. Cut geometry and one-switch integration

Use the ordinary periodic four-dimensional SU(2) Wilson law mu at beta, N>=4, with independent replicas U,V and product Haar reference. Let E be ANY deterministic subset of positive lattice links. Let S be the involution exchanging U_e,V_e exactly on E (with inverse orientation respected). Let B be the set of partial plaquettes: those containing at least one but not all four selected links, m=|B|. A fully swapped plaquette simply exchanges its two traces, and a fully unswapped one preserves them. Define

    P = mu tensor mu, Q = S_* P,
    R(U,V) = dQ/dP = exp[beta sum_{p in B}(H'_p-H_p)],
    H_p = Re U_p + Re V_p,
    H'_p = Re (SU)_p + Re (SV)_p.

This follows from Haar preservation of S, S^2=1 and the unchanged global normalization. In particular E_P R=1 and R(Sw)=1/R(w).

Gauge rotate V by independent Haar g_x, leaving U fixed, before applying S. This does not change the distribution under P. For fixed original U,V let D_p=2-H_p (gauge invariant, nonnegative), and put H'_p(g) for the corresponding swapped trace sum after this preliminary gauge rotation. At each partial face p, the cyclic sequence of four selected/unselected bits has a transition at a vertex x. Orient the four edges cyclically; the transformed oriented V-link is g_x V_xy g_y^-1, also valid for an inverse edge. At the transition, precisely one incident edge in the first swapped loop carries a g_x or g_x^-1, and precisely one incident edge in the second swapped loop carries the other. The four plaquette vertices are distinct, so there is no further occurrence of g_x in either loop. Thus, holding all other g fixed, H'_p(g) is a real-linear functional of the unit quaternion g_x, with Euclidean coefficient norm <=2: each of the two trace terms is the real part of a product of unit quaternions and a single g_x or its conjugate, hence has coefficient norm one. This argument includes alternating swaps, three-link swaps, and arbitrary nontrivial holonomies; it makes no assumption on staple alignment or weak fields.

Write Z(s)=int exp(s Re g) dg and z(s)=exp(-s) Z(s) for Haar SU(2). By spherical symmetry and monotonicity of Z on nonnegative s, for t>=0 the one-vertex integral of exp(t H'_p) is <= Z(2t).

Choose a deterministic maximal vertex-disjoint subset J of B by greedy deletion, with k=|J|. Every vertex belongs to 24 positive plaquettes (six planes, four corner positions); deleting all faces intersecting one selected face removes at most 96 faces. Hence k>=m/96, with k=0 for m=0. Bound exp(t H'_p)<=exp(2t) for all p outside J; now the g variables of the remaining faces are disjoint. Integrate their chosen transition vertices and then the others. Exactly,

    int exp[t sum_{p in B}(H'_p(g)-H_p)] dg
       <= z(2t)^k exp[t sum_{p in B}D_p].                 (1)

This is a fixed-field inequality. No independence of adjacent Wilson plaquettes, no assumption of trivial holonomy, and no counting of a shared gauge variable twice. It sacrifices the other partial-face factors before the integrations. In contrast with QM-84, E need not be plaquette-separated, acyclic, connected or a union of winding lines.

## 2. Actual Wilson overlap and weak-coupling bound

Use the inherited QM-82 / PROOF-53 defect estimate, not independently reverified here: N divisible by four, beta>=8, alpha=7/64,
    E_mu exp[alpha beta sum_{p in K}(1-Re U_p)] <= exp(b0 |K|)
for arbitrary distinct face sets K, where
    b0=12[1+(6+2/N^4) log 2+log(beta/8)/N]+1.

Set t=alpha beta. By gauge invariance under the inserted Haar rotations, averaging (1) against P bounds the fractional moment of the UNAVERAGED likelihood ratio:
    M(alpha)=E_P R^alpha <= z(2 alpha beta)^k exp(2 b0 m).
The two replica defect sums are independent before gauge averaging. Since z(s)<=1 for s>=0, k>=m/96 gives
    M(alpha) <= exp[-m q_beta],
    q_beta = -log z(2 alpha beta)/96 - 2 b0.               (2)
Also M(alpha)<=1 by concavity. There is no claim that q_beta is positive at practical beta.

The Haar radial coordinate x=1-Re g has density (2/pi)sqrt(x(2-x)) on [0,2]. Therefore for s>0,
    z(s) <= (2 sqrt(2)/pi) int_0^infty exp(-s x) sqrt(x) dx
          = sqrt(2/pi) s^(-3/2).
Consequently q_beta >= (3/192) log(2 alpha beta) - log(sqrt(2/pi))/96 - 2 b0. On beta->infty with beta=O(log N), b0 is bounded and q_beta->infty, although with extremely poor constants. This is a joint periodic asymptotic, not a proof of the physical beta-to-lattice-spacing relation.

Define the Hellinger affinity B_H = int sqrt(dP dQ) = M(1/2), and the common mass A = int min(dP,dQ) = E_P min(1,R) = 1-TV(P,Q) with TV normalized in [0,1]. Pointwise min(1,R)<=sqrt(R). The Haar-preserving involution gives M(s)=M(1-s) by change of variables, and Cauchy-Schwarz gives
    M(1/2)<=sqrt(M(alpha) M(1-alpha))=M(alpha).
Thus
    A <= B_H <= min(1,exp[-m q_beta]),
    TV(P,Q) >= 1-min(1,exp[-m q_beta]).                  (3)

This bounds overlap of the actual normalized raw-link replica measures, including arbitrary region boundaries and branching. It also bounds the stationary mean Metropolis acceptance for the deterministic raw swap S. Even for a fixed nonempty partial boundary the upper tends to zero on the stated trajectory. For any growing boundary it is exponentially small in its number of partial faces once q_beta>0. This does NOT describe a gauge-aligned proposal, an orbit-space marginal, or the physical vacuum transfer operator. In particular projecting to gauge-invariant variables can increase overlap; the bound on raw measures must not be transferred to that projection.

## 3. Exact signed insertion: the small overlap is the wrong term

For bounded real F supported in E and G supported in its complement (arbitrary local gauge-invariant loop sources are allowed if their link supports fit), define H=(F(U)-F(V))(G(U)-G(V)). Then H(Sw)=-H(w). The usual independent-replica identity gives E_P H=2 Cov_mu(F,G).
The measure with density min(1,R) relative to P is S-invariant, since it is the pointwise minimum of P and Q and S exchanges them. Therefore

    E_P[min(1,R) H]=0,
    2 Cov_mu(F,G)=E_P[(1-R)_+ H]
                  =(1/2) E_P[(1-R) H].                 (4)

The first equality subtracts the exactly cancelling accepted part; the second uses E_P[R H]=E_Q H=-E_P H. This is an exact signed-source identity at full beta, with the original normalized measure, not an auxiliary flat-reference result. It immediately yields only
    |Cov_mu(F,G)| <= (osc F)(osc G) (1-A)/2.
Equation (3) makes the rejected mass 1-A tend to one, rather than to zero. A lower bound on TV is NOT a covariance lower bound. Signed cancellation within that rejected measure could still be complete. Nor does small Hellinger affinity imply decay of physical correlations. The argument does not rule out specially constructed gauge-invariant or gauge-aligned swaps.

For example, E can be a slab of positive links based at time coordinates in a fixed proper interval. For temporal-spatial faces that cross either slab boundary, the two spatial edges belong to opposite sides and each such face is partial; there are 3 N^3 such faces per boundary when the slab and complement both have width >=2. F and G can then be local spatial plaquette traces wholly inside opposite slabs. Equations (1)-(4) apply even to distant sources with fixed link support. The overlap suppression is governed by cut size, not their separation, and discarding the signed rejection term does not prove a pressure bound.

## 4. Decision, provenance, tests

Stop the unaligned raw-link replica-swap route as a candidate for an unsigned weak-coupling covariance estimate. QM-82 showed the active graph percolates; QM-83/84 exposed shared-frame and normalization obstructions; QM-85 now gives an actual normalized measure-overlap obstruction for arbitrary deterministic cuts, with the signed insertion explicitly isolated. The only possible continuation along this family would require a genuinely different gauge-aligned/orbit-space construction or a signed cancellation theorem for the rejected part. Neither follows here. A gauge-aligned map would need its exact proposal Jacobian and detailed balance, and a strict interacting physical contraction, not another auxiliary-frame mixing estimate.

Prior art: the Metropolis accepted-flux minimum and reversibility are standard (e.g. Kadane, Principles of Uncertainty, Lemma 10.3.2, https://www.stat.cmu.edu/~kadane/principles.pdf; indexed excerpt inspected). Hellinger affinity, total variation and change of measure are classical. Principal chiral character expansion and relative-frame averaging have prior art as recorded in QM-83/84. Candidate incremental contribution: arbitrary partial-cut transition-vertex bound (1), its actual Wilson joint-defect consequence (2)-(3), and its explicit relation to the signed rejection identity (4). Search was preliminary, not exhaustive; no claim of priority or independent correctness review.

Tests: qm85-test.mjs, 241759 deterministic auxiliary checks PASS in isolated JS runtime; maximum scaled residual 7.216e-16. All 14 nontrivial face swap patterns and every transition checked with random unit quaternions, plus trivial/full swaps, exact incidence/greedy packing on N=4,8 and finite weighted involution identities. No Wilson Gibbs simulation, no full suite, no independent verification of the inherited joint defect estimate. Reproduce: node yang-mills/qm85-test.mjs.

No BP, IR, SSC or continuum gate closed. Changed files: this proof/handoff, qm85-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
