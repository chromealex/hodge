# Possibly new proofs (thread "atlas", 2026-12-09), for the independent reviewer

## ATL-1. Monomial families that are whole Hodge-locus components (ATLAS.md)
- **Statement.** Suppose S = T1(P(S)), where T1 is the set of monomials x^m with x^m x^{a-1} in J for all a in P. Then the component through Fermat of the locus where P stays Hodge is GL.Phi_S near Fermat, and it is smooth.
- **Proof.** The tangent space of the Hodge locus is span(T1) + J_6. dim GL.Phi_S >= rank at Fermat = dim T >= dim HL. Moreover GL.Phi_S lies in HL, because P is persistent by the Taylor criterion.
- **Check.** That T(HL(P)) is monomial-spanned; that excluding x_i^6 and x_i^5 x_j is correct; and lower semicontinuity of rank.

## ATL-2. Completeness of the 123 monomial components (ATLAS.md, completeness.py)
- **Statement.** Up to S6 there are exactly 123 smooth monomial components through Fermat.
- **Proof.** Reduction to subgroups L = L2 + L3 of (Z/6)^6 and exhaustive enumeration.
- **Check.** The reduction step "P depends only on <S>"; the CRT split; and that the enumeration covers all subspaces of the sum-zero hyperplanes.

## ATL-3. HC for the very general member of 118 special subvarieties
- **Statement.** This combines ATL-1 with the coverage census (STRUCTURE-C recount: pair criterion, hl_smooth roles, join_blocks, fano-quotients). It relies on the reviews of e16a1ff and of hl_smooth (CIHL in ci-hodge-locus).
- **Check.** The transfer step: HC on the very general member of Phi_S implies HC on the very general member of Z, because Z = GL.Phi_S near Fermat. Also check the two components with S != M (ATLAS.md update).

## ATL-4. Second-order test detects obstructions (second_order.py)
- **Status.** Numerical tool, not a proof. It is used only as a heuristic for the T1 > S families.

## ATL-5. Role-covered P: HC on every Hodge-locus component through Fermat (ATLAS.md)
- **Statement and proof.** See ATLAS.md. Ingredients: smooth HL of each CI type (hl_smooth / Kloosterman Thm 4.14), torus action on HL(P), and the persistent classes of Z being equal to P.
- **What to check.**
  - Step 3: the classes persistent on Z equal P(M) for a component Z that contains Phi_M. For any other component only span(P) is claimed.
  - The torus-image step on a non-monomial Z.
- **Count.** 20 families.
