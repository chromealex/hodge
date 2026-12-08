# BSD — analytic rank-two audit: distinct Kato directions and the missing zero-transfer

Continuation of theory-rank-two-common-multiplier-genus.md at d8f35383. Return to the analytical problem rather than enlarging Selmer cubes. We audit the exact published generalized Rubin formula, distinguish its cyclotomic Kato derivative from the generalized Kato fine class in the earlier notes, and derive a basis-independent linear-algebra obstruction to identifying them. This is not a proof of complex rank equality.

## 1. Source scope and logical barrier

Source: D. Burns, M. Kurihara and T. Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069, https://kurihara.math.keio.ac.jp/bks4.pdf . Actual published PDF checked at Hypothesis 2.2 (p.866), Theorem 1.3, Conjecture 1.6 (p.859), Theorem 5.6 (p.888), Theorem 6.2 (p.896) and Corollary 6.7. The pages for Conjecture 1.6 and Theorem 6.2 were visually inspected.

Hypothesis 2.2 requires torsion-free H^1(Z_S,T), positive algebraic rank r, and finite p-primary Sha over Q. Under it the global rational cohomology used here identifies with E(Q) tensor Q_p. Theorem 1.3 for general finite real abelian extensions additionally requires image of the p-adic representation containing SL_2(Z_p), among other conditions. That condition is unavailable for our CM family: over the CM quadratic field the image commutes with the CM action and lies in the centralizer of the CM algebra, a commutative Cartan, so the full image is virtually abelian. It cannot contain SL_2(Z_p), which is not virtually abelian (every open subgroup contains noncommuting upper and lower unipotents). This is not an objection to the cyclotomic formula in Theorem 6.2, whose stated hypothesis is 2.2, not Theorem 1.3. Proposition 4.4 treats cyclotomic divisibility by a separate argument.

Critically, Conjecture 1.6 (Conjecture 4.8) states its cross-realization leading term identity with the explicit assumption that r equals the analytic rank. Corollary 6.7 derives the p-adic Beilinson comparison from that conjecture. Applying it to rule out analytic rank >=4 when algebraic rank=2 would use the conclusion as an assumption. The classical leading nonzero Taylor coefficient and the coefficient at the algebraic rank are different objects if ranks differ. We make no unconditional extension of this conjecture.

## 2. The two Kato constructions need not give the same line

Let E/Q have rank 2 and good ordinary reduction at p. Assume the BKS Hypothesis 2.2 and use their compatible normalization. Set W=E(Q) tensor Q_p, h the cyclotomic height pairing, lambda the elliptic logarithm; assume h is nondegenerate. Trivialize I/I^2 with one generator, so h and the logarithm have scalar values and the Iwasawa–Darmon derivative kappa_infty is represented by a vector k in W. Theorem 6.2 gives
    h(x,k)=c*lambda(x) for all x in W,
where c is the algebraic scalar obtained from the second p-adic Taylor coefficient in their augmentation coordinate and the nonzero Euler factors. The exact factors are (1-alpha^-1)^-1 (1-beta^-1), with alpha the unit root and beta=p/alpha. They are nonzero: a root equal to 1 would give a_p=p+1, forbidden by Hasse. This statement does not involve the complex derivative. The theorem is conditional here on its arithmetic hypotheses; in particular finite 13-primary Sha for the large earlier specialization is not established by this note.

By nondegeneracy let v=h^(-1)(lambda), the unique vector satisfying h(x,v)=lambda(x). Then k=c*v. In particular k is nonzero if and only if c is nonzero, and whenever it is nonzero it spans the height-orthogonal complement of the fine logarithm kernel K=ker(lambda). Theorem 5.6 likewise identifies the Bockstein regulator with a multiple of v, namely det(H)*v in an integral basis and the compatible coordinate convention.

This vector k is NOT the generalized Kato class of Castella's rank-two CM theorem discussed in theory-rank-two-converse-fine-line-determinant.md. The latter, under its own hypotheses, spans K itself. For any nonzero q in K:
    h(q,k)=0.
The two lines K and K^perp coincide exactly when h(q,q)=0 (an isotropic fine line); otherwise they are complementary. Consequently if the fine height is nonzero and c!=0, these two Kato constructions are linearly independent. In particular, a comparison ansatz identifying them up to a nonzero scalar cannot hold when both exist and the fine height is nonzero. This is an obstruction to an identification, not to the existing theorems, which concern different Euler-system constructions. No assertion is made that the BKS and Castella vectors have actually been computed for any example in this stage.

## 3. Exact determinant identity

Write H=[[a,b],[b,c0]] for the symmetric height matrix and lambda=(l,m) as a row covector in any chosen basis. Put q=(-m,l)^t and B=adj(H)*lambda^t=(c0*l-b*m,a*m-b*l)^t. Direct multiplication gives
    H*B=det(H)*lambda^t,
    lambda*q=0,
    h(q,B)=0,
    det(B,q)=lambda*B=h(q,q)=c0*l^2-2*b*l*m+a*m^2.
The last equality is an identity of coordinates for the chosen basis; geometrically q is contraction of the basis determinant by lambda, and the zero/nonzero property is independent of basis and any nonzero rescaling of the height or logarithm. It holds even when H is singular, but identifying B/det(H) with the height dual requires nondegeneracy.

Thus the wedge of a nonzero fine vector and the cyclotomic Kato derivative detects exactly two independent conditions: the second p-adic coefficient and nonisotropy of the fine line. For q as above and k=c*B/det(H),
    det(k,q)=c*h(q,q)/det(H).
A nonzero wedge is a p-adic nonvanishing criterion, not a complex one. Even knowledge of this wedge and a nonzero generalized Kato class does not connect it to L''(E,1).

For the earlier large specialization, the certified input residues of the normalized height and logarithm on the known lattice at p=13 are
    H=[[11,4],[4,4]], lambda=(1,12).
The earlier local certificates give det(H)=2 mod 13. Here q=(1,1), B=(8,11), v=B/det(H)=(4,12), h(q,q)=10, and det(q,v)=8 mod 13. Thus in those normalizations the height-dual and fine directions are complementary over Q_13. This is a linear-algebra consequence of earlier input residues, not a recomputation of full heights, a proof of Sha finiteness, or an Euler-system nonvanishing test. Rescaling to another nonzero compatible normalization preserves nonisotropy and transversality.

## 4. Precisely what could close the gap

For rank 2 and sign +1, known rank-zero theory gives central vanishing and the sign gives L'(1)=0. If a counterexample to rank equality existed, L''(1)=0. A sufficient new result would be
    L''(E,1)=0 => kappa_infty=0
under the arithmetic hypotheses of Section 2, without assuming analytic rank equality. By the generalized Rubin formula and the nonzero logarithm, this would force c=0. If c!=0 is separately established, e.g. through a justified ordinary main conjecture, finite p-primary Sha and nondegenerate height with the required normalizations, rank equality would follow. The zero implication is the missing assertion, not a consequence of the existing leading-term formula. Conversely under nondegenerate h, vanishing of c is equivalent to vanishing of kappa_infty, so replacing the missing scalar comparison by a vector comparison does not alone solve it.

The determinant identity shows that merely combining the two Kato constructions or proving their linear independence cannot establish zero transfer. One must obtain a cross-realization theorem that constrains the complex coefficient at algebraic order two even when it is zero, or a wholly different complex nonvanishing argument. No such theorem is established here. We have not proved c!=0 for the large curve and do not claim a generalized p-adic BSD formula without checking its hypotheses.

## 5. Handoff

- Audited exact hypotheses of the published BKS results; identified the rank-equality assumption that makes naive use of the complex leading-term comparison circular and the separate CM obstacle for Theorem 1.3.
- Deduced the height-dual line of the cyclotomic derivative and the determinant identity distinguishing it from the fine generalized Kato line. Conditional on the respective theorem hypotheses, nonisotropy and nonvanishing, the lines are transverse.
- Replayed previous normalized p=13 input residues and exhaustive finite-field linear-algebra identities. Companion JS executed in an isolate; no full repository suite, formal proof assistant or independent full literature proof audit.
- No new computation of Kato classes, p-primary Sha, p-adic L-functions or complex derivatives. No proof of the required zero transfer, rank-two converse or BSD.
- Next: study whether the complex rank-two coefficient can be realized by a genuinely unconditional higher-rank reciprocity law that does not assume rank equality. If none is available, mark this approach as a conditional reduction rather than repeatedly reformulating the same unknown implication. No originality claim.
