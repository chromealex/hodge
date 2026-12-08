# HODGE — stages 175–176: dominance of the second-jet orbit of the real Hodge coefficient curve

Base: 6dfcec122cbdb74040f44604ae0da5bb8c508b6b (stage 174).

Scope. Return from the algebraic-cycle search to the ordinary rational Hodge line itself. Prove a functional algebraic-independence statement stronger than the nonalgebraicity of its coefficient curve in stage 162: its two normalized coefficients and their first and second derivatives are six algebraically independent meromorphic functions over C(x). The argument uses the earlier connected geometric SO5 monodromy, rational-cycle period identification, and the fixed nondegenerate three-dimensional coefficient subspace of stages 160–166. It does NOT use the candidate geometric spin comparison, arithmetic Frobenius compatibility of ordinary Hodge vectors, or any special-value theorem. In particular it does not prove algebraic independence of the six values at a specified x.

## 1. Stage 175: the four period jets and the kernel map

Let V be the rank-five complexified primitive invariant Betti space, identified with its dual by the nondegenerate constant symmetric polarization B. Retain the fixed rational three-dimensional candidate subspace S of stage 160, now complexified, with coefficient coordinates (c4,c2,c0). Its restricted form is nondegenerate by stage 164 (equivalently the diagonal expression 12 A^2+6 b^2-162 c^2), and S^perp has dimension two. We use the geometric monodromy computation of stages 37–40 and 128 as input: the Zariski closure of monodromy contains SO(V,B). Passing to the finite cover necessary to use the reciprocal coordinate x=T^(-6) does not change this connected closure. These earlier computations and the residue and period comparisons are dependencies, not re-established here.

On a simply connected analytic chart of the smooth parameter curve, write p0(x) for the holomorphic residue period vector, as a vector in V via the polarization and a fixed flat trivialization. Write p_i=d^i p0/dx^i for i=1,2,3. We use ordinary x derivatives throughout, not theta derivatives. At x in (0,1) this is a valid local coordinate on the positive T-sheet. The earlier invariant Jacobian-ring calculation (stages 34,78,160) implies that p0,p1,p2 span F^2, with p0,p1 spanning the maximal isotropic plane F^3. The projection of p2 into the one-dimensional nondegenerate quotient F^2/F^3 is nonzero. Thus, pointwise,

    B(p0,p0)=B(p0,p1)=B(p1,p1)=0,
    B(p0,p2)=B(p1,p2)=0,
    kappa=B(p2,p2)!=0.

These identities hold for the complex bilinear form, not a Hermitian norm. They follow from the bilinear relations on the holomorphic filtration and the successive nonzero residue derivatives. Differentiating the zero pairings gives

    B(p0,p3)=0, B(p1,p3)=-kappa.

Set eta=B(p2,p3)=kappa'/2 and gamma=B(p3,p3). At a fixed parameter x0, the Gram matrix of the four jets is therefore

    [ 0   0       0       0     ]
    [ 0   0       0      -kappa ]
    [ 0   0       kappa   eta   ]
    [ 0  -kappa   eta     gamma ].

The last three-by-three block has determinant -kappa^3 !=0. The four vectors are independent: the first is nonzero and orthogonal to the nondegenerate last-three span. Thus their span has a one-dimensional radical. The exact numerical values of kappa, eta and gamma are not required.

At real x on the sheet of stages 136–164, the ordinary real Hodge line is in S. The two equations B(q,p0)=B(q,p1)=0 cut it out uniquely there, where q=(1,alpha,beta), alpha=c2/c4, beta=c0/c4. Indeed the three-period expression of stage 160 identifies the restricted equations with the double-zero equations for the even moments; their rank is two by positivity and strict monotonicity of T_2. The normalization is valid since c4!=0 there. The same equations, now over C, define a unique meromorphic germ q in the affine chart c4=1, by solving the two-by-two linear system. It is the analytic continuation of the real coefficient functions, rather than a new choice of a real Hodge vector at a complex parameter. The fixed subspace S is held fixed in this construction when taking monodromy translates of the period vector.

Differentiating the two equations with the coordinates of q normalized gives

    B(q',p0)=0,
    B(q',p1)=-B(q,p2),

    B(q'',p0)=-B(q',p1)=B(q,p2),
    B(q'',p1)=-2 B(q',p2)-B(q,p3).

The simplification in the first second-derivative equation uses the first derivative of the second original equation. These are exact complex bilinear identities. They express (q,q',q'') by rational functions of the four period jets on the chart where the restricted kernel is a line and c4!=0. The derivatives q',q'' have first coordinate zero. In particular analytic continuation of all six scalar coefficient jets is compatible with the same rational map on the monodromy orbit. Multiplying all four period jets by a common nonzero constant leaves this rational map unchanged.

## 2. Stage 176: an explicit dominant orbit construction

We prove a linear algebra lemma valid for any complex nondegenerate symmetric space V of dimension five with a nondegenerate three-space S. Fix nonzero kappa and arbitrary eta,gamma in C as above. Consider ordered independent quadruples of vectors with the displayed Gram matrix. Their image under the normalized kernel and derivative map contains a nonempty Zariski-open subset of the six-dimensional affine space of candidate coefficient jets.

Take ANY prescribed q,u,w in S with first coordinates 1,0,0 respectively. Impose only

    nu=B(q,q)!=0,
    q,u,w linearly independent.

These are Zariski-open conditions, and are nonempty because S is nondegenerate and the affine normalization chart is open in its projective space. Choose a complex number s with s^2 nu=kappa; s!=0. Put S0=S intersect q^perp, a nondegenerate two-space. The projections of u,w to S0 along q are independent, since q,u,w are independent. There are unique vectors a0,a1 in S0 satisfying

    B(a0,u)=0,         B(a0,w)=s nu,
    B(a1,u)=-s nu,     B(a1,w)=0.

These prescriptions define a basis of S0, because s nu!=0 and the pairing on S0 is nondegenerate. Over C there is an anti-isometry i:S0 -> S^perp, i.e. B(i(a),i(b))=-B(a,b). Existence follows by diagonalizing the two nondegenerate symmetric forms and rescaling basis vectors by square roots of their nonzero diagonal coefficients, including the factor -1. Define

    P0=a0+i(a0),
    P1=a1+i(a1).

Their span is totally isotropic, and their pairing restrictions to S are exactly the independent linear forms given by a0,a1. The normalized joint kernel is q. Next put

    P2=s q+mu P1,
    mu=(B(a1,w)+2s B(q,u)+eta/s)/(s nu).

This P2 has norm kappa and is orthogonal to P0,P1. In particular B(q,P2)=s nu.

Choose P3 by the three linear conditions

    B(P3,P0)=0,
    B(P3,P1)=-kappa,
    B(P3,q)=(eta+mu kappa)/s.

They are simultaneously solvable since P0,P1,q are independent and B on V is nondegenerate. They imply B(P3,P2)=eta. Add a suitable multiple of P1 to P3 so that its norm becomes gamma: this preserves all three conditions and changes its norm by -2 kappa times the added multiple. As kappa!=0 this is always possible. The resulting P0,P1,P2,P3 have exactly the desired Gram matrix and are independent by the same rank-three-block argument of section 1.

We verify the prescribed derivatives without any existence assumption about actual Hodge vectors. The normalized joint kernel is q since the restrictions to S span the annihilator of q. The differentiated first equations have unique solution u in the first-coordinate-zero space, because u has the required pairings 0 and -s nu. For the second derivative the first pairing of w is s nu, as required. For the other,

    -2 B(u,P2)-B(q,P3)
       = -2s B(q,u)+2 mu s nu-(eta+mu kappa)/s
       = -2s B(q,u)+mu s nu-eta/s
       = B(a1,w) = B(w,P1).

Here we used kappa=s^2 nu and the definition of mu. Thus w is the unique second derivative determined by the four jets. This proves that the rational map realizes every prescribed point of the stated open set. It is a surjectivity-on-an-open argument over C, not a fit to a finite list of numeric solutions.

At any chosen ordinary parameter x0, take kappa,eta,gamma from its true period jets. The four-vector construction has the same Gram matrix as that of the true jets and is independent. By Witt's extension theorem the isometry of their four-dimensional spans extends to the ambient orthogonal group O(V,B). The version of Witt extension for arbitrary subspaces of a nondegenerate ambient quadratic space is needed, because the four-dimensional span here is degenerate; see Encyclopedia of Mathematics, Witt theorem, https://encyclopediaofmath.org/wiki/Witt_theorem (statement checked). If the extending isometry has determinant -1, compose with -I, which has determinant -1 in odd dimension five. The four jets are then all multiplied by -1, leaving the normalized kernel and derivative map unchanged. Therefore the SO(V,B) orbit alone has the full open-set image just constructed. Its rational-map image is Zariski dense in the six-dimensional affine space.

## 3. Functional independence over the parameter field

Assume a polynomial relation in alpha,beta,alpha',beta',alpha'',beta'' over C(x). Clear denominators of the coefficient functions so that its coefficients are polynomials in x and not all zero. Choose an ordinary real basepoint x0 where at least one of these coefficients is nonzero; such a point exists because a nonzero polynomial has only finitely many roots. The original germ is defined there by section 1.

Analytic continuation along loops on the finite parameter cover preserves the assumed relation, since its coefficients are single-valued functions of x. The four period jets are transformed by the same constant monodromy operator in the flat trivialization; differentiation with respect to the local coordinate x commutes with this continuation. The continued coefficient jets are given by the rational kernel map wherever its denominators are nonzero. Meromorphic continuation allows isolated poles of that map along a path; one can avoid them locally or use identities of meromorphic germs.

The specialized nonzero polynomial at x0 therefore vanishes on the image of the geometric monodromy orbit at points in the domain of the kernel map. The monodromy group is Zariski dense in the connected SO5 group, as used in section 1 (if the full group has extra components, restrict to its determinant-one subgroup). Substituting the rational map into the specialized relation and clearing its denominators gives a regular algebraic identity on that dense subset, hence throughout the group on the domain of the map. Section 2 proves that its image contains a Zariski-open subset of affine six-space. A nonzero polynomial cannot vanish on that subset. This contradiction proves

    trdeg_(C(x)) C(x)(alpha,beta,alpha',beta',alpha'',beta'')=6.

This result includes, as a consequence, the functional nonalgebraicity of the coefficient curve over C and C(x), and strengthens stage 162 to exclude any nontrivial algebraic differential equation of order at most two relating the two normalized functions with coefficients in C(x). This is a result for the specified normalized germs; the earlier real convexity statements continue to concern the principal real sheet. No assertion about all higher-order jets is made.

One further consequence is the absence of a polynomial relation of this order even with arbitrary fixed complex constants chosen using a marked fiber. Such constants do not transform under analytic continuation of a functional identity. This must not be confused with a polynomial relation holding only at the marked fiber, where continuation of the equation is not justified.

## 4. Limits and research direction

The monodromy orbit of analytic continuations at a fixed ordinary x0 is Zariski dense in the six-dimensional space of coefficient two-jets, but consists of complex branches of the analytic kernel construction, not arithmetic Galois conjugates of the principal real pair. The fixed subspace S was deliberately kept fixed while moving the period jets. This orbit is not a claim that the actual real Hodge line has many values on one real sheet, and is consistent with the earlier injectivity and strict convexity. Most branches need not encode any real Hodge line. Even Zariski density of these branches cannot establish that the specified branch at either rational x is irrational.

The two-jet argument supplies a sharper functional obstruction and identifies a concrete higher-dimensional period-value target without the candidate spin comparison. It does not supply a specialization theorem for the relevant algebraic-coefficient period expressions. In particular, rationality of the two coordinates at one point neither implies that their derivatives are rational there nor yields a polynomial functional identity. It would be invalid to combine functional independence with rationality of x alone to contradict the ordinary Hodge condition.

The actual unresolved question remains whether (alpha,beta) on the principal real branch is rational at x=8/1331 or 27/125. A pointwise arithmetic result is necessary, rather than further functional independence or finite interval exclusions. Neither invariant ordinary rank is determined (0 or 1). The previously established geometric and arithmetic results remain subject to their stated dependencies and review. No general Hodge conjecture proof, counterexample, or novelty claim.

## 5. Verification

Run node audit/stage176-coefficient-jets.mjs from the repository root. The exact rational audit constructs four test quadruples in the illustrative split real model diag(1,1,1,-1,-1), with S the first three coordinates and prescribed q of rational Euclidean length. A rational reflection realizes the anti-isometry on q^perp within S. It checks all sixteen Gram entries, six differentiated kernel equations, the nonzero normalization determinant, and reconstruction of both prescribed derivatives for each fixture. Executed in the JS tool runtime: PASS, 100 counted comparisons. These finite rational fixtures check signs and normalizations in the construction; the all-complex open-set argument and Witt extension in section 2, not the fixtures, prove dominance. No period values are numerically evaluated, no candidate-height search or new arithmetic point counts are performed. No historical full regression, CI run or independent expert review. Earlier monodromy and period identifications were not independently rebuilt.

Files: this handoff, the exact jet-construction audit and README summary.
