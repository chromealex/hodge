# BSD — parity and simultaneous-primary obstruction: feasibility addendum

This is a follow-up to theory-stage30.md and theory-stage30-higher-rank-audit.md, not a new numbered proof milestone. No new rank certificate or proof of BSD is claimed. No numerical computations or proof-assistant tests were performed.

## Verified distinction in the literature

Y. Kezuka and D. Zagier, *A Birch–Swinnerton-Dyer dichotomy*, https://people.mpim-bonn.mpg.de/zagier/files/preprints/BSD_Dichotomy.pdf . Read the introductory definitions and inspected PDF pages 4 and 8 (indices 3 and 7) visually. Conjecture 1 proposes prime-independence of the divisible Sha corank, a rank-defect formula, and finiteness of the reduced part. These are explicitly conjectures. Even the proposed weakened BSD does not assert that the common defect vanishes. The established p-parity theorem, recalled on page 8, supplies prime-independence of the *parity* of the defect, not prime-independence of its value or its vanishing.

The survey *Root numbers and parity phenomena*, DOI 10.1112/blms.12931, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.12931 , section 1.3, distinguishes Mordell–Weil parity from Selmer parity. The paper *p-infinity-Selmer ranks of CM abelian varieties*, DOI 10.1112/blms.13094, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.13094 , Theorem 1 and Corollary 2, establishes evenness for CM defined over the ground field. It does not imply evenness of the algebraic rank of a quadratic twist over Q.

The preprint *The Selmer converse for elliptic curves at every prime*, dated October 7, 2026, https://github.com/openai/math/tree/main/preprints/The-Selmer-converse-for-elliptic-curves-at-every-prime-October-7-2026 , claims the converse for full p-power Selmer corank 0 or 1. We checked the public abstract and the HTML transcription of its statement and introduction at https://wcook04.github.io/plectis-atlas/papers/The-Selmer-converse-for-elliptic-curves-at-every-prime-October-7-2026.html . We have not independently verified its proof or the supporting preprints. It is not a rank-two converse and is not used as a proved input in the argument below. Even granting its theorem, no prime with Selmer corank at most one can exist on an even-sign curve with one known nontorsion rational point: this follows already from p-parity and the Kummer injection. Applying that theorem to a rank-one *Mordell–Weil* bound would be a category error.

## An all-prime obstruction and its persistence under every fixed finite extension

Let E/Q have root number +1, at least one known nontorsion rational point, and Selmer corank two at some prime p. Write r for its Mordell–Weil rank, s_l for its full l-power Selmer corank and d_l for the corank of Sha(E/Q)[l^infinity], for an arbitrary prime l.

The Kummer exact sequence gives s_l=r+d_l. The established p-parity theorem gives s_l even at every l. In particular 1<=r<=2, by the known point and s_p=2.

If r=1, then d_l is odd and positive for every prime l, with d_p=1. The cofinitely generated primary Sha decomposition implies that Sha(E/Q)[l^infinity] contains a direct summand Q_l/Z_l. Choose one such summand for each l; the direct sum of these choices is isomorphic to Q/Z. Thus a rank-one exception in this setting would exhibit a copy of Q/Z in Sha(E/Q), not just an isolated l-primary failure.

This implication does not need the prime-independence conjecture of Kezuka–Zagier.

Moreover, for every fixed finite extension L/Q, the same lower bound on each divisible primary corank persists in Sha(E/L). Indeed restriction maps Sha into Sha. Corestriction composed with restriction is multiplication by n=[L:Q]. On any chosen Q_l/Z_l summand the restriction kernel is contained in the subgroup killed by n, which is finite. The image is therefore a quotient of Q_l/Z_l by a finite subgroup, again isomorphic to Q_l/Z_l. Images for distinct primes form a direct sum since their primary orders are coprime. Consequently Sha(E/L) also contains a copy of Q/Z, and its l-primary part is infinite at every prime l. No fixed finite auxiliary extension can turn the hypothetical rank-one exception into a curve with finite primary Sha. This does not exclude using a different curve, or constructing new rational points by a genuinely independent argument.

Conversely, if the full l-primary Sha is finite over even one finite extension L/Q, for even one prime l, the preceding argument excludes r=1 and proves r=2 under the original hypotheses. If the analytic rank has been independently proved to equal two, this establishes the rank equality. This sufficient condition is not established by the current work. It also follows directly by restriction/corestriction and p-parity; we make no originality claim.

The conclusion over L is deliberately a statement about persistence of divisible corank, not pointwise injectivity on Sha, not equality of Selmer ranks, and not a uniform bound when the field varies.

## Consequence for the research strategy

The earlier project already isolated the simultaneous-primary obstruction for the CM ordinary primes. The all-prime formulation and fixed-extension persistence explain why choosing another prime or a larger auxiliary field cannot remove the obstruction merely by formal operations. The 2026 literature checked here provides no independent theorem ruling out this defect for the rank-two targets. No reason has been established to believe a finite collection of these parity or isogeny arguments can do so.

We retain the stop rule of stage 30: this is a source-based feasibility note and elementary consequence of established results, not progress through the missing rank-two implication. The next viable proof attempt would require genuinely new arithmetic input (for example independently established finite primary Sha for one applicable prime or an actual global point construction). We have not found such an input. General BSD remains open.
