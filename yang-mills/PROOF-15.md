# Stage 15 — local stability of coarse effective measures

Scope: pure SU(2) finite periodic lattice and exact blocked reference measures of Stage 14, inside its certified small-beta disk. This stage establishes a volume-independent Dobrushin comparison for full vs. truncated effective measures, not merely their conditionals at identical exterior. It also establishes a conditional propagation rule for local marginal errors under exact blocking. It does NOT prove that arbitrary iterated approximate effective actions stay inside a contracting renormalization class. No new physical mass-gap or continuum theorem, novelty or Lean verification claim.

## 1. Interaction norm and conditional discrepancy

For a finite product of compact link spaces, a real bounded log density is represented as a sum of interactions Phi_j supported on finite sets S_j. Constants may be ignored. Assume absolute uniform convergence in the finite volume and the local weighted sums below finite. Write osc(Phi_j)=sup Phi_j-inf Phi_j. If two exterior configurations differ only at link f, the difference between the unnormalized single-link log densities at e has oscillation in e at most 2 sum_{j: e,f in S_j} osc(Phi_j). By the likelihood oscillation bound (Stage 02), its conditional probability TV is at most one quarter of this oscillation. Thus the Dobrushin coefficient is bounded by
    C_ef <= (1/2) sum_{j: e,f in S_j} osc(Phi_j), e != f.
The row sum is at most
    alpha = sup_e (1/2) sum_{j: e in S_j} (|S_j|-1) osc(Phi_j).
This bound depends on the specified interaction decomposition, not just the oscillation of the total log density. In particular a bound on total single-link oscillation alone does not control this row when interactions can have very large support. The finite interactionBudget routine verifies the displayed quantities using exact rationals.

Let mu be a reference measure with row bound alpha<1, and nu any other positive measure with single-link conditional discrepancies at the same exterior uniformly bounded by eta in probability TV. No Dobrushin condition on nu is required. Classical Dobrushin comparison gives for a function f on a set A of links
    |mu(f)-nu(f)| <= sum_{e in A} osc_e(f) eta/(1-alpha).
For clarity, start coupled random-scan heat baths from arbitrary joint law with stationary marginals mu and nu; use the same site update and measurable maximal couplings. The updated mismatch probability is bounded by eta plus sum of reference C_ef times old mismatch probabilities. The expected mismatch vector is bounded by the geometric series of the random-scan contraction matrix plus a decaying initial vector. Its limiting maximum is <=eta/(1-alpha), uniformly in the finite volume. Telescoping f over mismatches gives the inequality; take the limit without assuming convergence of the coupling itself. For any event supported on A, all individual oscillations are <=1. Therefore the joint marginal probability TV on A is at most min(1, |A| eta/(1-alpha)). This is a local bound, not a global-volume TV bound.

## 2. Dobrushin row bound for the exact marked-path reference

Use the convergent marked-path cluster representation of log Xi_b from Stage 14, with b>=2 and coarse extents>=5. Each connected cluster term h_C(V) has support contained in its distinct marked coarse links S_C; only marked factors depend on V. Let m_C be its total fine-face count including repetitions and l_C its total path-mark count including repetitions. The term is uniformly bounded in absolute value by the product of activity majorants times the absolute Mayer coefficient (including the expansion combinatorial coefficient). Denote this bound by H_C. It does not depend on V, and osc(h_C)<=2 H_C for real beta. In the Stage 14 KP proof the rooted weighted sums were bounded using exactly these uniform majorants, rather than evaluating weights at a fixed V. In particular for every mark e,
    sum_{C: e in S_C} H_C w^(m_C) <= ap b.
Here the pinned zero-activity singleton of that mark is incompatible with every such cluster. The sum is over nonzero-candidate terms only; all identically zero activities may be discarded. The normalizer of the reference measure is a constant and has no influence.

For each constituent marked polymer, Stage 14 established m>=(b-1)l, and m>=4(b-1) for at least one mark. Thus for any cluster containing e,
    |S_C| <= l_C <= m_C/(b-1),   m_C>=4(b-1).
The norm bound of section 1 implies
    alpha_b <= ap b sup_{m>=4(b-1)} (m/(b-1)-1) w^-m.
The supremum is over integer m. Put k=b-1, r=1/w. The ratio of successive terms is r (m+1-k)/(m-k), decreasing in m. If r(3k+1)/(3k)<=1, the supremum is 3 r^(4k). Otherwise the entire positive series bounds the supremum, and summing it yields
    r^(4k) [3/(1-r) + r/(k (1-r)^2)].
Both are explicit rational bounds. With ap=1/8,w=2 the first formula always applies and gives alpha_b <= (3b/8) 2^(-4(b-1)), which decreases rapidly with b. These are row bounds for exact coarse reference measures; they do not depend on truncation or volume. This addresses the support-size issue left open in Stage 14.

## 3. Unconditional local errors caused by truncation

For real beta, keep only the original-fine-face cluster terms of size <M in the exact reference log density, where M is a nonnegative integer. The sum is real and finite in finite volume and defines a positive normalized probability. Stage 14 bounds the oscillation of the deleted interaction at one link by
    epsilon_(b,M) <= 2 ap b w^(-max(M,4(b-1))).
The same-exterior conditional TV discrepancy eta is <=min(1,epsilon/4) by Stage 02. If alpha_b<1, section 1 therefore gives an unconditional TV bound for every k-link marginal,
    TV(mu_b|A, mu_(b,M)|A) <= min(1, k eta/(1-alpha_b)).
Unlike Stage 14's same-boundary estimate, this accounts for the changed distribution of the exterior. It is still a local marginal error, not a bound for the entire density independently of volume, nor for the transfer spectrum. It also applies to any real perturbation of the log interaction with the same uniform single-site conditional discrepancy budget, regardless of the resulting measure's own Dobrushin norm.

## 4. Propagation under exact blocking; conditional recurrence

Define a local marginal distance d(mu,nu)=sup_{nonempty A} TV(mu|A,nu|A)/|A| for all finite link subsets A in a fixed finite volume. It obeys the triangle inequality. If B_b is straight-path blocking, k distinct coarse links are deterministic functions of at most bk fine links. Total variation cannot increase under a measurable pushforward, so
    d(B_b mu,B_b nu) <= b d(mu,nu).
In particular exact twofold blocking amplifies this error by at most two, not the fine volume. Suppose a sequence of approximate measures satisfies nu_0=mu_0 and, at step j, the actual perturbation satisfies
    d(nu_j,B_2 nu_(j-1)) <= delta_j.
For exact reference mu_j=B_2 mu_(j-1), the triangle inequality gives
    d(nu_j,mu_j) <= 2 d(nu_(j-1),mu_(j-1))+delta_j
                 <= sum_{i=1}^j 2^(j-i) delta_i.
This is a conditional recurrence: every delta_j must be justified for the actual perturbation of the actual approximate input. The reference truncation comparison of section 3 gives such a delta for a direct truncation of the EXACT blocked measure, not automatically for truncation after blocking an already perturbed input. In the schedule calculator we evaluate the recurrence under explicit assumptions that each actual step perturbation has discrepancy no greater than the corresponding exact-reference truncation budget. Those assumptions are not proved by the calculator. Its output must not be presented as a verified error bound for arbitrary repeated approximate Wilson blocking. Exact-reference per-scale estimates can be used unconditionally for independently approximated exact marginals. No contraction of d under blocking is asserted: the factor two can amplify an early fixed error indefinitely. Controlling an indefinitely iterated approximation requires a stronger norm or actual scale-dependent perturbation stability.

## 5. Implementation and limits

All comparisons use exact BigInt rational arithmetic and replay the Stage 14 disk certificate. The row estimate uses either the decreasing sequence supremum or a geometric series upper bound, and the truncation budget is calculated from Stage 14's symbolic formula. Materialized scale computations are restricted to levels 1..10 and rational tail powers <=4096; those budgets are not mathematical restrictions. Tests are arithmetic and algebraic checks, not formal proofs. The comparison proof does not make an assertion about arbitrary approximate RG interactions beyond the hypotheses stated. Weak coupling (beta tending to infinity along the continuum trajectory) is not controlled by the small-beta disk. Stage 09's global physical gap interval and Stage 11's strong-coupling bound remain unchanged. No new continuum result.

Next: prove a stable interaction-norm bound for actual perturbations through successive blocking, or identify an obstruction; independently audit and formalize the results before any claim of a continuum proof.

References: PROOF-02.md (TV likelihood lemma); PROOF-03.md (conditional comparison); PROOF-13.md (exact blocking); PROOF-14.md (uniform marked-polymer majorants and cluster tails).
