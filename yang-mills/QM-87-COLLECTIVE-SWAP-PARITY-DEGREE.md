# QM-87 — Exact collective aligned-swap parity projection and its degree barrier

Baseline 6f258fc27e729e0708cf817d9d8b8f3e84a7e669 (QM-86).
Result: an exact biased-product sign projection for all the plaquette-separated aligned exchanges, and a uniform exponential estimate in the number of odd swap coordinates for bounded insertions, conditional on the inherited defect moment. A two-point source does not acquire high parity degree by placing more swaps between its endpoints. This is a genuine signed estimate on the actual finite-volume Wilson pair, not a physical distance estimate or a mass-gap proof.

## 1. Conditional orbit law without a new independence assumption

Use the rooted tree coordinates, anchored E, and extended independent replica Wilson law P=mu tensor mu tensor Haar(h) of QM-86. Keep all tree frames and the same h fixed. For e in E let S_e exchange just the e chord with conjugations by h and h^-1 as in QM-86. These maps preserve the product Haar reference, commute, and square to identity. For I subset E write S_I for their composition. Let O be the invariant sigma-field for this finite group of swaps (equivalently the data of the orbit of the extended configuration w). Stabilizers do not cause a problem: group averages count each orbit point with the same multiplicity.

Write A(w) for the total two-replica plaquette defect sum, and Delta_e(w)=A(S_e w)-A(w). Because every plaquette contains at most one element of E, its contribution changes with at most one swap bit, even when the fields have nontrivial holonomy. Thus exactly
    A(S_I w)-A(w)=sum_{e in I} Delta_e(w),
    Delta_e(S_I w)=(-1)^{1_{e in I}} Delta_e(w).
The second identity follows by toggling e in the first. The orbit-conditional expectation of an integrable function K is
    Pi K(w) = [sum_I exp(-beta sum_{e in I} Delta_e(w)) K(S_I w)]
              / prod_{e in E}(1+exp(-beta Delta_e(w))).       (1)
To see this, the uniform finite-group average is the reference-Haar conditional projection onto the invariant sigma-field; the density of P relative to the reference is proportional to exp(-beta A(w)). Divide the group average of the density times K by the group average of the density. This also proves (1) without a measurable choice of representative. The distribution of the swap mask in this orbit-average formula is a product of Bernoulli factors with probabilities exp(-beta Delta_e)/(1+exp(-beta Delta_e)), relative to w. It is not a statement that the orbit data or Wilson plaquettes are independent.

If K has parity J subset E, namely
    K(S_I w)=(-1)^{|I intersection J|} K(w)
for every I, (1) gives the exact signed identity
    Pi K(w)=K(w) prod_{e in J} tanh(beta Delta_e(w)/2).        (2)
In particular if K is bounded and odd in J, its conditional amplitude obeys the corresponding product of absolute tanh factors. The right side is invariant: the sign changes in K cancel those in the tanh factors. For a stabilizing flip with odd parity, K vanishes there, so the formula still holds. Pi is the orthogonal projection in L2(P) onto invariant functions; repeatedly applying it cannot further reduce Pi K.

## 2. Actual Wilson-law high-degree suppression

Let k=|J|>=1 and t_e=beta |Delta_e|. Use the fixed-field estimate of QM-86 for each selected e:
    |Delta_e| <= 30 D_e + 2 sum_{p incident to e, p != anchor} D_p,
where D_e is the sum of the two replica anchor defects, D_p the sum of the two defects at p. The six incident faces for distinct selected edges are disjoint. Let K_J be the set of all 6k such faces. Therefore
    sum_{e in J} t_e <= 30 beta sum_{p in K_J} D_p.

Use the inherited QM-82 / PROOF-53 defect estimate (not independently reverified here), on the ordinary periodic lattice with N divisible by four, beta>=8:
    E_mu exp(alpha beta sum_{p in K} d_p) <= exp(b0 |K|),
    alpha=7/64,
    b0=12[1+(6+2/N^4) log 2+log(beta/8)/N]+1.
Set s=alpha/30. The two replicas are independent under P before the exchange, and the defect bound is uniform in h. Hence
    E_P exp(s sum_{e in J} t_e) <= exp(12 b0 k).           (3)
This applies to deterministic J, not arbitrary adaptively selected paths or random sets.

Set L=(12 b0+1)/s. Markov's inequality gives
    P(sum t_e > k L) <= exp(-k).                          (4)
On the complement, log tanh(x/2) is concave on x>0: its derivative is 1/sinh x and is decreasing. Equivalently use the derivative calculation and Jensen; if any x is zero the product vanishes. Thus
    prod_{e in J} |tanh(beta Delta_e/2)| <= tanh(L/2)^k
                                        <= exp(-k exp(-L)),
where 1-tanh(L/2)=2/(exp L+1)>=exp(-L). Combining (2)-(4),
    E_P |Pi K| <= ||K||_infinity [exp(-k exp(-L))+exp(-k)]. (5)
In particular |E_P K| has the same upper bound. On the trajectory beta->infinity, beta=O(log N), b0 is bounded by a constant and L is bounded by some L_*. With c=exp(-L_*)>0, the bound is <=2 ||K||_infinity exp(-c k). The constants are extremely conservative and the result is only in parity degree k. No useful numerical physical mass estimate is claimed. A uniform L2 version follows from the same argument because the square of a product of factors in [0,1] is no larger than the product. This is a collective signed estimate for the actual normalized measure, not a product of marginal acceptance probabilities and not conditional on a flat reference field.

## 3. Why the degree does not equal physical distance

For a gauge-invariant local anchor observable F_e, define X_e=F_e(U)-F_e(V). It is odd under S_e and even under S_f for f!=e. Thus K=prod_{e in J} X_e satisfies (2) and (5). More generally an invariant bounded coefficient times this product satisfies the same parity identity. For two distinct anchors e,f,
    2 Cov_mu(F_e,F_f)=E_P X_e X_f
                       =E_P[X_e X_f tanh(beta Delta_e/2)
                                         tanh(beta Delta_f/2)].
Only TWO factors occur, no matter how many additional anchor exchanges are performed or how far apart the two sources are. If G depends only on the complementary chords, X_e(G(U)-G(V)) has degree ONE. Adding intermediate independent swap coordinates to the projection cannot alter either formula. This is an exact algebraic obstruction to turning (5) into spatial attenuation merely by placing intermediate swaps on a corridor. One can neither multiply the factors again after Pi nor identify their number with a transport distance without a separate identity that converts the original insertion to high-degree insertions with controlled error and norm. In particular no physical gap follows from a conditional sign mixing gap on a finite orbit. The orbit invariant variables are not mixed by these swaps.

The argument (1)-(5) uses no quaternion commutators or non-Abelian character identities. With a compact U(1) analogue of the defect bound, it has the same form: circle-valued links satisfy the same Euclidean norm identity and the two-staple inner product calculation. This does not claim the inherited SU(2) moment theorem for U(1), or any assertion about the compact U(1) continuum limit. It identifies exactly where non-Abelian input is absent.

## 4. Explicit long-range countermodel to the inference

An abstract counterexample (not a Wilson gauge law) shows that even uniformly bounded individual log likelihood ratios and exact product orbit signs do not imply any distance decay of source correlations.

On n leaf spins x_i in {-1,1} and a latent spin z in {-1,1}, define the probability with weight
    exp(J0 z sum_i x_i), J0>0.
The normalizer is 2(2 cosh J0)^n. The central spin is uniform and the leaves are independent conditional on it with E[x_i|z]=z tanh J0. For i!=j,
    E x_i=0, Cov(x_i,x_j)=tanh(J0)^2 >0,
independent of n or the labels of the leaves. Take two independent replicas (z,x),(z',x'), and exchange individual leaf spins, holding both central spins fixed. The reference counting measure is preserved, the swaps commute, and their total log weight loss is additive with single log losses
    d_i=J0(z-z')(x_i-x'_i), |d_i|<=4 J0.
The orbit-conditional law factorizes as in (1). Every pure parity-J insertion satisfies the stronger pointwise estimate
    |Pi K| <= ||K||_infinity tanh(2 J0)^|J|.
In particular local swap acceptance is bounded below by exp(-4 J0). Nevertheless the two-leaf correlations are constant. The latent common spin is part of the unexchanged invariant data. Directly, the original signed two-point source has only degree two, and its orbit projection reproduces the nondecaying covariance. The leaves may be assigned arbitrary separated labels; this example is not asserted to be a local Euclidean lattice theory. Its purpose is to disprove an implication from the sign projection and moment/acceptance estimates ALONE, not to rule out additional Wilson locality information.

## 5. Decision, provenance, tests

QM-87 turns the QM-86 local overlap into an exact collective parity projection and a high-degree signed expectation estimate, with actual Wilson averaging under the inherited periodic moment bound. It also shows precisely why this family does not propagate an ordinary two-source insertion. To continue, one needs an independently proved distance-to-parity conversion with controlled norm/error or a genuine contraction of the retained orbit-invariant variables, using specifically non-Abelian dynamics and passing a massless Abelian control. Overlapping swaps with non-additive face energies are not covered by (1); simply multiplying conditional sign factors there is invalid. No BP, IR, SSC or continuum gate closed.

Prior art: replica overlap/cluster exchanges are standard (Houdayer, A cluster Monte Carlo algorithm for 2-dimensional spin glasses, Eur. Phys. J. B 22, 479-484 (2001); discussion in Spin glasses and percolation, Front. Phys. 2024, https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2024.1448175/full, indexed section 4 inspected). Finite group conditional averaging, product Bernoulli character averages, exponential Markov bounds, and the latent-spin countermodel mechanism are elementary. Candidate incremental result: their combination with the actual QM-86 Wilson local cost and inherited joint defect bound to produce (5), together with the precise parity-degree barrier for this aligned exchange family. Preliminary nonexhaustive prior-art search; no claim of novelty or independent review.

Tests: qm87-test.mjs, 596644 deterministic auxiliary checks PASS in isolated JS runtime; max scaled residual 1.160e-13. Random unit quaternion staple pairs check the QM-86 cost and all-mask additivity; exact finite orbit enumeration tests normalization, every Walsh parity, and product inequality. Full latent-spin pair enumeration verifies the two-source identity and constant covariance. These tests are not Wilson Gibbs simulations or independent verification of the inherited joint defect bound. Full repository suite not run. Reproduce: node yang-mills/qm87-test.mjs.

Changed files: this proof/handoff, qm87-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
