# BSD — audit of the analytic-rank premise and a noncircular derived-height criterion

Continuation of theory-rank-two-hadamard-bound.md at bc661b33. We correct the scope of the earlier applications of the November 2026 preprint. We isolate the arithmetic inputs sufficient for the nonzero derived class, and give an exact valuation criterion which does not assume the complex order is two. We do not prove the missing real comparison.

## 1. Essential correction to the scope of the earlier notes

Actual source: Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1 . The HTML text at Hypotheses 5.1, Lemma 5.2, Theorems 5.4, 5.5, Proposition 5.6, section 5.6, Theorems 5.7 and 5.9, Corollary 6.5 and Remark 6.6 was retrieved and inspected in this session. H1 expressly assumes algebraic AND complex analytic rank two for E/Q, and complex rank one for the auxiliary twist. In particular Theorem 5.9, and the square-class consequence Corollary 6.5, are NOT as stated independent rank-two converses. Conjecture 3.8 remains an unproved comparison of q_p with q_infty.

This corrects the interpretation of theory-rank-two-derived-heegner-congruences.md, theory-rank-two-heegner-conductor-gaps.md and theory-rank-two-heegner-analytic-offset.md. Their elementary conditional results remain valid for systems satisfying their explicitly stated cohomological and Heegner hypotheses. However the cited Theorem 5.9 cannot be used as evidence that such a nonzero derived class exists in a hypothetical counterexample with complex rank >=4: that counterexample is outside H1. The abstract statement that the conductor-gap and offset formulas alone do not contradict such a counterexample is still correct, but it does not establish that the preprint applies to it. No correction to the separate exact cyclotomic or complex certificates is asserted here.

## 2. A dependency audit, not a new unconditional application of the preprint

Consider replacing H1 by the following weaker hypothesis: E/Q has algebraic rank two, positive root number, and the auxiliary twist has complex analytic rank one. Known rank-zero theory and the sign imply L(E,1)=L'(E,1)=0, without L''(E,1)!=0. Consequently the first derivative over F vanishes. This suffices for the use of classical Gross-Zagier in section 5.6 that makes the bottom Heegner point torsion. It is not necessary to know its exact order of vanishing over F.

The following explicit dependencies in the preprint were checked:

- Lemma 5.2(1)-(3) invokes rank-one theory for the auxiliary twist, the ordinary CM main conjecture and control using H5, and nondegenerate height results. The rank-two central coefficient of E there is p-adic, not complex.
- The displayed argument for the localized two-variable equality in Theorem 5.4 uses control, three-variable divisibility and equality on the cyclotomic line. It does not explicitly use a nonzero complex L''(E,1). Its external hypotheses, including the CM main-conjecture local conditions, would have to be checked independently before claiming a weakened theorem.
- Theorem 5.5 uses the Selmer-complex specialization of dimension three, and identifies the linear term with height pairings. The determinant computation is purely p-adic.
- Proposition 5.6 uses the interpolation comparison with Katz and a nonzero cyclotomic factor. Equations (5.5)-(5.6) use the ordinary p-adic quadratic coefficient of E and the rank-one comparison for the auxiliary twist.
- The division and height calculation in section 5.6 and Theorem 5.9 use bottom first-derivative vanishing and the p-adic coefficients, not a nonzero base complex second derivative in the displayed calculation.
- In contrast Theorem 6.3 explicitly identifies the third coefficient over F with a nonzero leading term; without H1 it may be zero, so that assertion cannot simply be copied.

Thus there is a concrete route to weakening H1 in the p-adic part, but this textual dependency audit is not a full verification of all external theorems under weaker hypotheses. Below we formulate a rigorous implication from precise separate inputs rather than silently dropping a published hypothesis.

## 3. Noncircular height-pencil criterion

Let E/Q have algebraic rank two, positive sign, and an imaginary quadratic F with the Heegner hypothesis and quadratic twist of complex rank one. Put W=E(F) tensor Q_p, of dimension three by rank-one theory and quadratic decomposition. Let its plus/minus dimensions be 2,1. Assume:

(A) An actual integral norm-compatible Heegner system admits the integral anticyclotomic augmentation division kappa=T_a*kappa', with D=kappa'(0) in the p-adic Mordell-Weil lattice, and its anticyclotomic height pairs D to zero with all of W.

(B) In a basis of plus points and one minus point, the cyclotomic and anticyclotomic symmetric height matrices have the forms
    H_c=[[H,0],[0,h]], H_a=[[0,v],[v^t,0]]
with H symmetric 2-by-2, det H !=0, h!=0. The sign symmetry is the reason for the block shapes. Assume v^t adj(H) v !=0.

(C) The two-variable p-adic L-function has leading homogeneous term a common nonzero multiple of det(X H_c+Y H_a), for coordinates X,Y normalized compatibly with the heights. This is the precise local main-conjecture/Bockstein input. It can equivalently be replaced for this implication by the nonzero mixed coefficient b=[X Y^2]L_f in a compatible normalization.

(D) The cyclotomic first-derivative identity for the Heegner system (Howard's Lambda-adic Gross-Zagier), in these coordinates, gives
    b = - C_H * h_c(D,D)
for a specified nonzero scalar C_H. The minus sign follows from the anticyclotomic involution T_a -> (1+T_a)^(-1)-1 in the sesquilinear height. A nonzero change of the height or the variable is included in C_H. We assume the stated coefficient comparison, not an archimedean formula.

These hypotheses are about actual p-adic classes and L-functions and do not assume nonzero L''(E,1). Their verification for a general hypothetical counterexample is separate work. In particular we do not cite Theorem 5.9 under these hypotheses as though it had been stated this way.

The determinant identity is
    det(X H_c+Y H_a)=h*det(H)*X^3 - (v^t adj(H) v)*X Y^2.
This follows by expansion or Schur complement as a polynomial identity, without dividing by X in the final expression. By (B),(C), b!=0, and by (D), D!=0. By (A), D lies in the radical of H_a. Since v!=0 this is exactly the plus line generated by q=(v_2,-v_1,0); direct substitution gives h_c(q,q)=v^t adj(H) v!=0. Thus D=zeta*q for a nonzero zeta and
    zeta^2 = -b/(C_H*h_c(q,q)).
This conclusion is independent of the complex order at the base. It is a streamlined sufficient criterion, not a novel Gross-Zagier formula; the preprint proves a more normalized identity under H1 and its other assumptions.

## 4. Integral valuation and a sharper practical gap certificate

Assume E(F)[p]=0 and write L=E(F) tensor Z_p. Because p is odd, the conjugation idempotents (1 +/- tau)/2 split L integrally into L^+ and L^-; they are free of ranks two and one. Choose a primitive generator q_0 of the saturated line ker(H_a) intersect L. It exists: in an integral basis of L^+ normalize the two coordinates of v by their common power of p and clear a nonzero scalar, so at least one coordinate of q_0 is a unit. Every integral D on that line is t*q_0 with t in Z_p; the largest exponent of p dividing D in L is exactly v_p(t), independent of the primitive generator.

When the compatible mixed coefficient and height are known, (D) implies the exact integer identity
    2*s = v_p(b)-v_p(C_H)-v_p(h_c(q_0,q_0)),   s=v_p(D).
Unlike the valuation in an arbitrary rational basis, this computes the intrinsic divisibility required by the conductor-gap bound. The right side must be a nonnegative even integer; if a purported certificate violates that condition, some normalization, input or arithmetic hypothesis is wrong. If it is zero, the derived class is primitive, so every nontrivial conductor level is present by the theorem in 8f868fe4. Under the additional primitive-character Gross-Zagier hypotheses, this gives complex simple zeros at every nontrivial anticyclotomic character as in 81398d52. It does not give the base second derivative. This is a finite-precision route if the nonzero valuations are all certified, not a claim that those arithmetic values have been computed.

For a real positive definite regulator, h_infty(q,q) is positive for any nonzero real q, but the vector q_0 above belongs to a p-adic lattice, not canonically to the real Mordell-Weil space. The ordinary real height and the p-adic anticyclotomic direction do not supply a mixed real coefficient corresponding to b. Even proving (A)-(D) under weakened H1 would not prove the remaining cross-realization zero transfer. It would only remove the circularity in the derived nonvanishing input.

## 5. Handoff

- Corrected the explicit H1 scope in the earlier notes; conditional algebraic arguments are not invalidated, but using the cited theorem to obtain their premises on a potential rank-discrepancy curve would be circular.
- Audited the displayed dependencies and isolated a conditional noncircular height-pencil criterion with an intrinsic integral valuation formula. Did not assert the preprint's external input theorems under weakened hypotheses.
- Companion JS checks the determinant, kernel and height identities over finite fields; those are illustrations of the elementary proof, not computations of actual heights or L-values. No actual auxiliary field, mixed coefficient, or derived class was computed. Full repository suite and formal proof audit not run.
- Next: verify (A)-(D) from original source theorems under weakened H1 if the anticyclotomic route is needed. Separately, a genuine archimedean zero-transfer theorem is still needed. Do not equate any nonzero p-adic coefficient, or a square-class identity already assuming H1, with a proof of complex rank two. No general BSD proof or priority claim.
