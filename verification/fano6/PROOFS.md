# Possibly new proofs (thread "fano6", 2026-12-09), for the independent reviewer

## F6-1. Reduction for diagonal quotients of monomial sixfold families (FANO6.md §3, level_test.py)
- **Statement:** H^6_prim(X_s/H_a) = span of e_b with b a character in <S, a>; Hodge numbers constant in s; condition
  "no b of type q ∈ {0,1,5,6}" is necessary for Laterveer's criterion on Y_a.
- **Check:** Pontryagin duality (H_a^⊥ = <S, a>), scalars act trivially (Σb ≡ 0), the Galois orbit of a lies in <S,a>.
- Not new mathematics; the counts (d=4: 47441/52419, d=5: 6352/9904) are new bookkeeping.

## F6-2. d = 3 sixfold atlas closed by the literature
- **Statement:** all smooth cubic sixfolds satisfy HC (Laterveer 1998 + CH_1 = Q for cubics of dim >= 5).
- **Check:** the exact form of Laterveer/Vial Thm 7.1 (niveau convention), and that it is unconditional over Ω.
- Not new; corrects atlas-general/README ("open in general").

## F6-3. Proposition QB: quadric-bundle quotients give HC for H^6(X)^K (FANO6.md §5, quadric_bundle.py)  ← priority
- **Statement:** even d, |J| ≥ 4 coordinates where all monomials of S have exponent 0 or d/2, rank Q0 ≥ 4 ⇒ every Hodge
  class of H^6(X_s)^{μ_{d/2}^J} is algebraic. Quartic sixfold atlas: 9114 classes, 2834 beyond J, 76/183 components full.
- **Check:** (i) the weighted blow-up model and that all closed fibres are quadrics of rank ≥ 4 (CH_0 = CH_1 = Q);
  (ii) Vial Thm 6.10 hypotheses (projective surjective morphism, all closed fibres, quasi-projective base);
  (iii) motivic form of Laterveer/Vial Thm 7.1 for (X, π_K) — the step I am least sure is stated in the literature;
  (iv) CH(X/K)_Q = CH(X)^K_Q and transfer of supports; (v) the counting code.
