# Possibly new proofs (thread "Проверить разложение диагонали", 2026-12-09), for the independent reviewer

## DD-1. Lemma Δ2: for diagonal groups the decomposition of the diagonal gives exactly criterion F (DIAGONAL.md §1)
- **Statement:** for the abelian group of diagonal automorphisms of X_s, a Hodge class e_a is reached by
  "π kills CH_0 + Bloch–Srinivas" with unconditional CH_0 input (RC quotients, Hu-type compositions) iff it is fixed by
  a subgroup K with X_s/K RC; the maximal such K among pseudo-reflection groups fixing e_a is ∏ μ_{r_j}, i.e. criterion F.
- **Check:** isotypic decomposition of V = CH_0(X_Ω)_hom ⊗ C under an abelian group; Hurwitz only sees
  pseudo-reflections; that a non-reflection part of K cannot make X/K more Fano.
- **Novelty:** elementary. Value: explains why no new fourfold classes come from this route.

## DD-2. Proposition QB: two quadric slots reduce a sixfold quotient to a fourfold D; D Fano ⇒ HC (DIAGONAL.md §2)
- **Statement:** X_s ⊂ P^7 of even degree d = 2k with two disjoint slots (pair or single, as in coverage_pq.py), G the
  slot group (optionally × μ_{r_j} on base coordinates × extra pair slots). Y = X_s/G = {αβ = R}, H_6(Y) ≅ H_4(D) through
  cones, D = {R = 0}. If d < sum of base weights, D is (for very general s) a quasi-smooth klt Fano fourfold, hence RC, and
  all Hodge classes of D are algebraic; hence all G-invariant Hodge classes of X_s are algebraic.
- **Check:** (i) the cone isomorphism in dimension 6 (same as PAIR-QUOTIENT.md steps 1–3 with C^6/μ_k);
  (ii) quasi-smoothness of D for very general s (R(0) of Fermat type) and that adjunction K_D = O(d − Σw) holds
  (well-formedness of P(w) and of D; for non-well-formed cases re-normalize the weights);
  (iii) klt Fano ⇒ RC (Zhang 2006) ⇒ CH_0(D̃) = Q ⇒ HC for H^4(D̃) (Bloch–Srinivas); lifting Hodge classes from D to D̃;
  (iv) separation by twisted groups and the exact certificate (same code path as coverage_pq.py).
- **Novelty:** each ingredient is classical; the reduction "sixfold → Fano fourfold by two quadric slots" not found in
  the literature in a quick search. Results below are new bookkeeping.

## DD-3. Quartic sixfold atlas: J ∪ QB covers 50583/52419 classes, 162/183 components (coverage_d4_n8.txt)
- **Statement:** HC holds for the very general member of 162 of the 183 monomial Hodge-locus components through the
  Fermat quartic sixfold (S = T1 framework, ATL-1, PERSISTENCE), and for 50583 of 52419 persistent classes overall.
- **Check:** rerun `python3 coverage_qb.py 4 8` (≈4 min); DD-2; J as reviewed for atlas-general.
- **Before:** J alone gave 61/183 components (atlas-general/README); fano6 level test showed the Laterveer route is
  not obstructed for most classes, but its CH_1 step was not done. QB avoids CH_1 entirely.

## DD-4. Sextic sixfold atlas (d = 6, 771 components)
- Pending (Mac run). Same criterion; configurations with D a sextic fourfold (K_D = 0) are counted separately (`rec`).
