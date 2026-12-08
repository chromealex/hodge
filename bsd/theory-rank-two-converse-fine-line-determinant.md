# BSD — rank-two converse audit, the transcendental fine line, and the determinant comparison

Follow-up to theory-constructive-genus-three-cm-class-character.md at f8099b6e. This stage returns from the arithmetic of one large specialization to the rank-two converse problem. It proves a structural obstruction to a single-point comparison and gives a basis-independent determinant-line formulation of the missing comparison. It also checks the height on the fine line for the large specialization from the previous local certificates. No new complex nonvanishing, full Sha finiteness or general BSD proof is claimed.

## 1. Logical audit and the hypothetical counterexample

Let E/Q be a CM elliptic curve with rank two, positive root number, and a good ordinary split prime p>=5. In our congruent-number family E_D:y^2=x^3-D^2*x these hypotheses hold for each admissible exact-rank-two prime tuple at every good split prime (positive sign is part of the previous family certificate). The rank-zero theorem of Coates–Wiles, or the rank-zero/rank-one theorem of Gross–Zagier–Kolyvagin, gives L(E,1)=0. The sign of the completed functional equation then gives analytic rank at least two. A counterexample to rank equality in this setting would have
    rank E(Q)=2, ord_(s=1) L(E,s)>=4, L''(E,1)=0.
We do not assume the existence of such a counterexample.

The main arithmetic and analytic routes already explored in this repository have different scopes:
- Algebraic exact rank and Sha[2^infinity]=0 are earlier Monsky-descent certificates for individual admissible tuples; infinitude and fixed-prime limits still require the earlier external prime-value theorem and its region extension. They do not prove a complex rank-two converse.
- The positive smoothed mean model is a theorem about the defined model coefficients, not about the signed actual derivative mean. The transfer error estimate remains missing.
- The 13-class-group criterion for the large D is an arithmetic reduction. Its required eigenspace dimension is not computed. Even a successful computation would not establish complex rank equality by itself.
- The previous exact local p-adic height certificates establish properties of the large specialization; a class-group computation is not needed for those local results. No general assertion that the height is nondegenerate for every curve or prime is made here.
- Several recent preprints were used in earlier stages. A full independent audit of their proofs, all earlier handoff files, and the unexecuted GP drivers is NOT completed in this stage. We will not use those unverified drivers as evidence of a finished arithmetic computation.

Classical Gross–Zagier does not yield a complex converse by simply choosing a different auxiliary imaginary quadratic field M. The quadratic base-change L-function factors as L(E,s)L(E^chi_M,s). Its first central derivative vanishes because L(E,s) already has a zero of order at least two. Wherever the classical Heegner-point formula applies with nonzero comparison factor, its relevant height is zero. This argument concerns the ordinary first-derivative formula and does not rule out higher derived Heegner classes or more general higher-rank constructions.

## 2. What the generalized Kato class theorem actually gives

We checked F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, arXiv:2204.09608, https://arxiv.org/abs/2204.09608 , current text dated March 22, 2026, abstract and Theorem 6.3.2 and Remark 6.3.4. Its hypotheses and conclusion distinguish the p-adic Selmer dimension from complex analytic rank.

Write V=E(Q) tensor Q_p, and S=Sel(Q,V_p E). There is an exact sequence
    0 -> V -> S -> T_p Sha(E/Q) tensor Q_p -> 0.
For the remainder of this section suppose Sha(E/Q)[p^infinity] finite. This is an additional arithmetic hypothesis, NOT established for the large D at p=13. Then S=V has dimension two. The map loc_p on the Selmer group is identified with the local Kummer map and the p-adic completion of E(Q_p). Its image is one-dimensional, since a rational point of infinite order cannot have zero local formal logarithm. (Multiply it by the finite index of an open formal subgroup; the formal logarithm is injective on a sufficiently small subgroup.) Thus the fine Selmer group S0, the kernel of loc_p, is a line.

Castella's theorem supplies a nonzero generalized Kato class in S0 (with the auxiliary choices specified in that paper). The cited remark shows that these choices give the same line. This implication uses only the rank-two p-adic Selmer dimension and the already established central vanishing and sign; it does NOT assume that the complex zero has order two. Consequently in the hypothetical analytic-rank-at-least-four counterexample with finite p-primary Sha, the generalized Kato class would still be nonzero. Its nonvanishing by itself is not a contradiction. This is the exact limitation of treating that theorem as a rank-two complex converse.

## 3. A structural theorem: the fine line has transcendental slope

The following consequence of the p-adic analytic subgroup theorem applies uniformly to rational rank-two CM curves, not just to a large specialization.

Proposition. Let P1,P2 be independent in E(Q) modulo torsion, and fix any embedding of algebraic numbers into C_p. Choose a nonzero invariant differential defined over Q, and let lambda_j=log_E(P_j) be its p-adic elliptic logarithms (the additive logarithm extended from the formal subgroup by dividing by a suitable integer). Then both lambda_j are nonzero and lambda_1/lambda_2 is transcendental over Q. In particular the line
    K_lambda=ker(lambda: E(Q) tensor Q_p -> Q_p)
in their span contains no nonzero vector with algebraic coefficients in the basis P1,P2.

Proof. Nonzero logarithms follow from the finite kernel on E(Q_p) modulo torsion. The points are independent even over End^0(E_overlineQ): if (a+bi)P1+(c+di)P2=0 in E(overlineQ) tensor Q with rational a,b,c,d, complex conjugation fixes P1,P2 and sends i to -i. Adding and subtracting the relation and its conjugate, and using invertibility of [i], gives the two rational relations aP1+cP2=0 and bP1+dP2=0. Thus all coefficients vanish. The same proof works for a general imaginary quadratic CM field with a trace-zero generator. For a non-CM curve the endomorphism algebra is Q and no conjugation step is needed.

Now suppose lambda_1/lambda_2=beta is algebraic. Apply the p-adic analytic subgroup theorem to G=E x E over the algebraic closure of Q, the algebraic point (P1,P2), and the algebraic tangent line x-beta*y=0. The point belongs to the domain of the logarithm because suitable positive integer multiples tend to zero in the local formal group. Its logarithm is nonzero and belongs to that tangent line. The theorem supplies a positive-dimensional algebraic subgroup H of G with tangent space contained in the line and containing the point. In particular its identity component H0 is a proper abelian subvariety of dimension one. Some positive integer multiple of (P1,P2) belongs to H0. By complete reducibility of abelian varieties, G/H0 is isogenous to E: equivalently, a nonzero homomorphism G -> E kills H0. Such a homomorphism is of the form (X,Y)->aX+bY for a,b in End(E), not both zero. It gives an endomorphism-linear relation on P1,P2 modulo torsion, contrary to the preceding independence. Thus beta is not algebraic. Finally a nontrivial algebraic-coefficient relation a lambda_1+b lambda_2=0 would give an algebraic ratio (the cases a=0 or b=0 are impossible). This proves the proposition.

Source for the analytic subgroup theorem: Clemens Fuchs and Duc Hiep Pham, The p-adic analytic subgroup theorem revisited, arXiv:1502.00768, https://arxiv.org/abs/1502.00768 , Theorem 2.2 and Section 3.1 (actual text checked); the theorem is attributed there also to Matev. The proposition is a direct application of the established theorem; no claim of novelty in transcendence theory or algebraic independence of the logarithms is made. It asserts transcendence of the RATIO, or equivalently their linear independence over algebraic numbers, not polynomial algebraic independence of both numbers.

Under the arithmetic hypotheses of Section 2, every nonzero generalized Kato class spans precisely this line. Therefore in the coordinates P1,P2 its ratio is transcendental (and neither coordinate is zero). No nonzero rational point, nor an algebraic-coefficient combination of rational points, can realize that class in the Mordell–Weil tensor space. This only rules out comparison schemes requiring that particular class itself to come from such a single point; it does NOT rule out motivic constructions whose p-adic realization has period-dependent coefficients, or higher-rank formulas involving determinants.

## 4. Exterior-power formulation rather than a single rational point

The obstruction of Section 3 is compatible with a rational determinant object. Put W=E(Q) tensor Q of dimension two and W_p=W tensor Q_p. Contraction by the nonzero local logarithm lambda gives an isomorphism
    i_lambda : exterior^2 W_p -> ker(lambda),
    i_lambda(P1 wedge P2)=lambda_1 P2-lambda_2 P1.
It maps into the kernel by direct substitution, and is nonzero, hence an isomorphism between one-dimensional spaces. In particular the fine line can be obtained from a rational exterior generator by a period-dependent contraction, without any algebraic-coefficient vector in the fine line itself. This is basis independent: replacing the two vectors by a basis with determinant b multiplies both the wedge and its contraction by b.

A useful invariant way to formulate the complex/p-adic comparison is on the SQUARE of the determinant line. For a rational basis P1,P2 let Delta=P1 wedge P2 and let R_infty, R_p be determinants of the real Neron–Tate and cyclotomic p-adic height matrices in compatible specified normalizations. Assume R_p nonzero. With full Neron real period Omega_E, unit root alpha and ordinary cyclotomic p-adic coefficient c2 in the T-coordinate, define
    Z_infty = [L''(E,1)/(2 Omega_E R_infty)] * Delta^(tensor 2)
              in (exterior^2 W)^(tensor 2) tensor R,
    Z_p = [c2/((1-alpha^(-1))^2 R_p)] * Delta^(tensor 2)
              in (exterior^2 W)^(tensor 2) tensor Q_p.
The Euler factor is nonzero at good ordinary reduction: alpha=1 would imply a_p=1+p, contradicting Hasse for p>=5. Under any rational basis change of determinant b, each regulator is multiplied by b^2 and the squared wedge by b^2. Thus each tensor is independent of basis, without knowing an integral basis or the index of the known points. Z_infty=0 iff L''(E,1)=0 since the real regulator is nonzero by positive definiteness; Z_p=0 iff c2=0. The equality after descent of Z_infty to the rational determinant line is precisely the scalar comparison conjecture studied by Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1 , Conjecture 3.8, checked this session. We are reformulating it, not asserting a new theorem proving it.

The determinant-square language is useful because the normalization is genuinely basis-independent; a proposed invariant consisting of the scalar quotient times only one wedge would instead change by b^(-1). It also identifies the missing WEAKER statement for a rank-two converse: one only needs
    Z_infty=0 => Z_p=0
for primes where one can separately prove Z_p nonzero. Exact comparison, rationality and full leading-term BSD are stronger goals. This zero-transfer statement is NOT established. Nor does the contraction alone determine the scalar relating an actual generalized Kato class to a contracted determinant: both spaces are one-dimensional, so a line equality cannot determine that scalar or compare it to L''.

We checked Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069, https://www.jstage.jst.go.jp/article/jmath/76/3/76_855/_article/-char/en , published abstract. Their Generalized Perrin–Riou conjecture is a precise higher-derivative comparison; the abstract's proved order-of-vanishing part under technical hypotheses is not the full complex leading-term comparison. We have not yet audited the exact hypotheses for an application to these CM twists and do not infer the missing implication from this paper. Similarly, Calonge Fabregat's Theorem 4.2 (actual statement checked) includes extra hypotheses involving the two-variable height matrix and Delta; the current local certificates do not by themselves establish all of them. Further work should focus on a genuine regulator comparison, not repeatedly checking that the p-adic fine class exists.

## 5. A new small exact consequence for the large specialization

We can already verify that neither the cyclotomic pairing nor its restriction to the formal-log kernel is degenerate on our fixed large curve. This is independent of a computation of its 13-primary Sha.

Retain the two points and D of theory-constructive-genus-three-padic-regulator.md and theory-constructive-genus-three-cm-class-selmer.md. Those certificates give the normalized height matrix and the linear functional l=(20/13)*log_E on their Z_13-lattice:
    H mod 13 = [[11,4],[4,4]], l mod 13=(1,-1).
Here the formal parameter of 20P modulo 13^2 equals its formal logarithm modulo 13^2, so the computed t(20P)/13 residues are exactly the asserted normalized logarithm residues. Both the height and l are integral on this lattice by the earlier exact computations. Since det H=2 mod 13, H is invertible over Z_13. The exact vector q=(-l_2,l_1) spans the integral kernel (l_1 is a unit) and reduces to (1,1). Direct computation gives
    q^t H q = 10 mod 13.
Thus the height restricted to the one-dimensional formal-log kernel is nondegenerate, with a unit in the specified height normalization. It is the same kernel line as the contraction of the determinant by the elliptic logarithm, up to scale. Also v=H^(-1)*l^t is integral, with residue (4,12). Then
    l(v)=5 mod 13, v^t H v=5 mod 13, q^t H v=0 exactly.
The pair (q,v) is an integral basis of the known lattice, with determinant 8 mod 13. This gives an explicit orthogonal splitting into the fine direction and the complementary height-dual direction, without identifying a generalized Kato or derived elliptic-unit scalar. The elementary JS check included in this stage reproduces these residue identities from the earlier exact input matrices; it does not recompute the full heights or prove Sha finite.

If finite 13-primary Sha is later established, the fine Selmer group is exactly this line by Section 2. For the hypothetical counterexample even this strengthened height certificate would not contradict analytic rank >=4 without a complex comparison. This stage deliberately does not start another giant class-group calculation. The previously prepared GP scripts remain opt-in arithmetic tasks.

## 6. Handoff and next research test

- New general deduction: transcendental slope of the fine logarithm line for independent rational points, via the p-adic analytic subgroup theorem. This is a structural obstruction to a naive point-valued comparison, not a proof of BSD.
- New basis-independent determinant-square formulation and contraction identity; identifies the exact missing zero-transfer implication. These are reformulations of the comparison problem, not a new proof of any cross-realization equality.
- New exact specialization consequence: fine height 10 mod 13, orthogonal complement height 5 mod 13 and unit basis determinant 8. Arithmetic check executed; PASS.
- Sources audited for scope: Castella's current arXiv text, Fuchs–Pham Theorem 2.2, Calonge Fabregat Conjecture 3.8 and Theorem 4.2, Burns–Kurihara–Sano published abstract. Not a complete independent review of their proofs or the entire repository.
- Next: study the exact higher-rank derivative and regulator maps of Burns–Kurihara–Sano (including local hypotheses for CM and rank two), determine whether an established map compares these determinant-line elements or merely compares p-adic objects, and pursue a weaker zero-transfer lemma if possible. Avoid spending further stages on equivalent class-group formulations unless an actual certified bound is obtained.
- No proof of the required zero-transfer implication, complex rank-two converse, infinite rank-equality family, or general BSD. No repository-wide test suite or formal proof checker was run. No priority claim.
