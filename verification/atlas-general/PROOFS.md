# Possibly new proofs (thread "atlas-general", 2026-12-09), for the independent reviewer

## AG-1. Lemma C: the closure operator c(L) = <T1(P(L))> is monotone and extensive (README §1)
- **Check:** antitonicity of P and T1; the extensivity argument (a + m is a non-middle character of the coset a + L);
  that excluding x_i^d, x_i^{d-1}x_j from T1 does not break it (monomials of S are never of those types).

## AG-2. Completeness of the BFS for every (d, n) (README §1, components.py)
- **Statement:** monomial components through Fermat = closed L with P(L) ≠ ∅; all are reached by "add a monomial, close".
- **Check:** the chain argument; the implementation of L^⊥ over Z/d for composite d (perp()); agreement 123 = 123 at (6,6).

## AG-3. Generalized Fano quotient F for degree-d fourfolds (coverage_f.py)
- **Statement:** if Σ_j (r_j − 1) > d − n, H-invariant Hodge classes are algebraic on every smooth member.
- **Check:** Hurwitz with several reflection subgroups; klt Fano ⇒ rationally connected; Conte–Murre on a resolution.

## AG-4. Generalized join pieces J with Shioda instead of E^N (coverage_j.py)
- **Check:** the step "constant part algebraic at Fermat because the Fermat class a is algebraic (Shioda d < 21) and
  the inductive correspondences can be inverted up to a nonzero factor"; the (1,1)-surface piece contraction step.

## AG-5. Consequences
- HC for the very general member of all 3 smooth monomial (S = T1) components through Fermat of nonic fourfolds; none of this kind for d = 7, 11.
- J input made precise: Shioda's theorem 'HC for X_m^n for all n if m <= 20' (Math. Ann. 245, 1979; Thm 2.7 of arXiv 2101.04739), Aoki for m = p^2.

## AG-6. Generalized pair quotient for even d (coverage_pq.py)
- **Check:** invariants x_i x_j, x_i^k + x_j^k of the dihedral group of order 2k... (k = d/2), x_i^d + x_j^d = p² − 2w^k;
  the sign condition a_i ≠ a_j; single slots a_q = k; the αβ = R step is literally the d = 6 argument with weights (k, k, 2, 1...).

## AG-7. Theorem G1: binary joins, all d with Fermat HC, all even dimensions (README §3b)
- **Check:** that J's hypotheses hold automatically for binary blocks; the inversion of the Shioda–Katsura correspondence
  on the relevant isotypic part; the use of Ran/Shioda/Aoki for the Fermat input.

## AG-8. Lemma R and criterion FS: reflection quotients are Fano (TRANSPOSITION.md)  ← priority
- **Statement:** sextic fourfold families symmetric under x_i <-> x_j: every persistent character with a_i != a_j is in
  the span of algebraic classes (X/r_t is a smooth Fano fourfold). General d: FS.
- **Consequence:** atlas d=6 123/123, catalog 221/221, d=8 39/39, d=9 3/3; papers 1–2 get a one-paragraph proof.
