# BSD — distinguish the two Kato lines and audit the rank-sensitive comparison

Follow-up to theory-rank-two-converse-fine-line-determinant.md at ff5671ec. We audit the actual published Burns–Kurihara–Sano (BKS) formulas and deduce a rank-two transversality criterion from the generalized Rubin formula. The criterion distinguishes the cyclotomic Iwasawa–Darmon derivative from Castella's generalized Kato class. It does not establish a complex nonvanishing theorem. We also identify the precise integral cohomological obstruction for the large specialization.

## 1. Source audit: an essential distinction between the Taylor coefficient and the leading term

D. Burns, M. Kurihara and T. Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069, https://kurihara.math.keio.ac.jp/bks4.pdf . We examined the actual published PDF, including screenshots of printed pp.857,859–861,863,865,867,878–881,895–897,909–910.

- Theorem 1.3, a finite-level order-of-vanishing result, requires a Galois image containing SL2(Z_p). This does not hold for our CM curves, whose image is in a Cartan normalizer. We cannot apply that theorem to them. However Proposition 4.4 treats the cyclotomic tower separately, via Kato's Iwasawa-theoretic result. It supplies the divisibility needed to define the Iwasawa–Darmon derivative in Definition 4.5, without imposing the large-image hypothesis of Theorem 1.3.
- Hypothesis 2.2 includes positive algebraic rank and finiteness of the p-primary Sha, as well as a torsion-free H^1 lattice. Remark 2.3 supplies the latter if E[p] is irreducible. The large specialization has no such proven finiteness at p=13 yet. The rank-two cohomological comparison in the following sections retains this hypothesis.
- Definition 2.4 uses the actual first nonzero Taylor coefficient L_S^*(E,1). This is nonzero even if the analytic rank exceeds the algebraic rank. Conjecture 4.8 equates the derivative with the Bockstein image of the resulting BSD element. The formula displayed as Conjecture 1.6 explicitly assumes equality of ranks. One cannot extend that displayed formula to a hypothetical rank mismatch by replacing L_S^* with the zero second coefficient.
- Theorem 6.2 (generalized Rubin formula) compares a cyclotomic derivative class with a p-adic L-function coefficient, not directly with a complex derivative. It assumes Hypothesis 2.2, not equality of analytic and algebraic ranks. Corollary 6.7 derives a comparison with the actual complex leading coefficient assuming Conjecture 4.8.
- Theorem 7.6 proves an equality of leading-term lattices under additional conjectural hypotheses. It is not an unconditional rank-two complex converse. In particular a relation involving the actual nonzero leading term at an unspecified analytic order is not the rank-sensitive zero-transfer implication formulated in the preceding handoff.

Thus the generalization sought here must distinguish the complex order of vanishing, not merely compare two nonzero leading-term scalars after choosing their orders. This is a scope audit of the published statements, not an independent verification of every proof in the paper.

## 2. Two different classes, two different lines

Let E/Q have algebraic rank two, positive root number, L(E,1)=0, good ordinary reduction at p>=5, finite p-primary Sha, and satisfy BKS Hypothesis 2.2. Put W=E(Q) tensor Q_p, let h denote the cyclotomic height pairing in a fixed scalar coordinate for I/I^2, and let ell denote the formal logarithm as a nonzero functional on W. Assume det h is nonzero. Assume also the hypotheses for Castella's generalized Kato class (CM case), as in his abstract and the preceding handoff; the finite Sha and rank hypotheses identify its fine Selmer line with ker ell. Source: F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608. The class provided by that theorem is not the Iwasawa–Darmon derivative in BKS.

Choose a generator of I/I^2, write k for the vector corresponding to BKS's normalized derivative kappa_infty, and let C_p be the coefficient of order two of their S-truncated p-adic L-function in the induced coordinate on I^2/I^3. Here C_p is a scalar, not the field of completed algebraic numbers. Theorem 6.2(i) reads
    h(x,k)=b*C_p*ell(x),
    b=(1-alpha^(-1))^(-1)*(1-beta^(-1)), beta=p/alpha.
Both factors are nonzero: beta has positive p-adic valuation, and alpha=1 would give trace p+1, impossible by Hasse. With H the symmetric height matrix and l the column of logarithms, the identity gives exactly
    k=b*C_p*H^(-1)*l.
In particular k=0 iff C_p=0. When nonzero it spans (ker ell)^(perp_h), the height-orthogonal line. Castella's class spans ker ell itself. These are statements about different constructions. No identification of their normalizations or Euler systems is asserted.

## 3. Transversality lemma and an explicit obstruction to conflating the classes

For H=[[a,b0],[b0,d]], l=(x,y)^t, q=(-y,x)^t, put
    R=adj(H)*l=(d*x-b0*y, a*y-b0*x)^t.
Here q spans ker ell. Direct algebra gives
    H*R=det(H)*l,
    q^t*H*R=0,
    ell(R)=q^t*H*q,
    det(q,R)=-q^t*H*q.
These polynomial identities hold even for singular H, though the line interpretations require invertibility. Thus the Bockstein regulator vector (up to the fixed normalization of Remark 1.8(ii)) is R, NOT q. The rank-two nondegeneracy of H alone does not ensure the fine line is nonisotropic.

Proposition. Under the hypotheses of section 2, if h restricted to ker ell is nondegenerate, the two Kato classes are linearly independent precisely when C_p is nonzero. If C_p is nonzero and the fine line is isotropic, the two classes instead span the same line. Proof: Castella's class is nonzero by his theorem, since the rank-two Selmer space has nonzero localization. The generalized Rubin formula determines k as above; the determinant identity is the necessary and sufficient transversality test. In the isotropic case ker ell is its own orthogonal line. In particular a comparison claiming that the two nonzero classes are scalar multiples without checking the fine height would contradict the formula in the transverse case.

A stronger coordinate-free description is that the two projectors are
    P_dual(v)=H^(-1)l * ell(v)/ell(H^(-1)l),
    P_fine(v)=v-P_dual(v),
when ell(H^(-1)l) is nonzero. These are well-defined over Q_p, independent of the scale of ell and H, and h-self-adjoint. This provides a concrete check for any proposed higher-rank reciprocity construction identifying a fine class with a cyclotomic derivative: it must explain the change of line, not merely equate two nonzero vectors.

This consequence is elementary linear algebra applied to published theorems, not a claim of new reciprocity laws. In particular it establishes no nonvanishing of the complex second derivative. With the main conjecture and nondegenerate height and finite p-primary Sha, the standard p-adic BSD result up to a unit (BKS Corollary 7.4 and Remark 7.5) gives the p-adic order equal to the algebraic rank. That result too does not identify the complex order. We do not need to invoke or reprove the CM main conjecture in this stage.

## 4. Exact specialization of the transversality condition

Use the previous local certificates for the 51-digit D. In the integral height/logarithm normalizations used in this repository,
    H=[[11,4],[4,4]] mod 13,
    l=(1,12)^t mod 13.
Then det H=2, q=(1,1)^t, R=(8,11)^t,
    ell(R)=10, det(q,R)=3 mod 13.
The fine-height restriction is a unit. The matrix and line directions are insensitive to the nonzero scalar normalizations connecting the height and logarithm to the BKS coordinate. Therefore IF finite 13-primary Sha and the nonzero BKS coefficient are established, the two Kato classes for this curve necessarily span distinct lines and give a basis of W. No computation of either actual class or coefficient is claimed.

There is also a useful exact identification of the integral obstruction in BKS Remark 4.3. In its notation, choose S to consist of infinity, 13 and the bad primes. The residual representation is irreducible: the two CM eigenspaces are distinct, inertia at a prime over 13 acts nontrivially on one and trivially on the other, and conjugation interchanges them. Thus use T=T_13(E) in that remark. The global-duality sequence stated there has the form
    E(Q) tensor Z_13 -> direct sum_(v finite in S) lim_n E(Q_v)/13^n
       -> (H^2(Z_S,T)_tors)^vee -> Sha(E/Q)[13^infinity] -> 0.
At a bad prime l distinct from 13 the curve has additive reduction (integral j and nonzero minimal discriminant); the connected nonsingular special-fiber group has l-power order, the component group has order <=4, and the formal group is pro-l. Multiplication by 13 is bijective, so these completions vanish. At 13, #E(F_13)=20 is prime to 13, so its completion is the rank-one formal group. The previous exact calculation t(20P1)/13=1 mod 13 proves surjectivity of the first map onto this completion: the normalized formal logarithm of P1 is a unit. Consequently, in the setting of that exact sequence, the middle torsion obstruction is precisely the dual of the 13-primary Sha. In particular whenever the finiteness hypothesis needed in the BKS context is imposed, its torsion order equals the order of the 13-primary Sha. There is no separate local index in this case. This is a simplification of the integral arithmetic obstruction, not its elimination and not a proof of finiteness.

## 5. Next research target and stopping rule

A rank-sensitive reciprocity statement still needed for a complex converse would say: if L''(E,1)=0 at algebraic rank two and positive sign, the order-two p-adic Taylor coefficient vanishes (or equivalently the cyclotomic derivative k vanishes under the nondegeneracy assumptions). This is stronger in scope than using Conjecture 1.6 only where rank equality has already been assumed. We have not proved it. Neither transversality nor the main conjecture alone supplies it. We should not spend further stages computing equivalent matrices merely to restate it. A useful next test is to examine whether a higher-rank Beilinson regulator realization carries an independent grading that detects the complex order, as opposed to using its actual leading value with the order already forgotten. If no such rank-sensitive comparison can be constructed, report the obstruction rather than claim a proof.

## 6. Verification and handoff

The accompanying script exhaustively checks the four polynomial identities of section 3 over F_13 for all symmetric two-by-two matrices and nonzero functionals: 369096 instances, of which 340704 have invertible height, 26208 have isotropic fine line and 314496 transverse lines. Also verifies the actual specialization residue identities. These are exact checks of the elementary algebra, not tests of BKS, Castella, or complex analytic nonvanishing. No repository-wide test suite or proof assistant was run. No large class group computed, no new rank equality or Sha finiteness proved, no general BSD proof or priority claim.
