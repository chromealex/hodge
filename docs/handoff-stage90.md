# HODGE — stages 89–90: functional transcendence of the middle line and a period-field threshold

Base: 175c16f294454951c832d624b0066f7d73eee968.

Proof-first. The functional statement below uses the previously asserted connected geometric monodromy SO(5). The fixed-fiber statement is independent of arithmetic monodromy. Neither statement establishes transcendence of the coordinates at either of the two algebraic test parameters. In particular analytic continuation and differential Galois arguments must not be specialized at a point without a specialization theorem.

## 1. Stage 89: algebraic independence of the moving middle line

Let S be the smooth parameter curve of the sextic Dwork fourfolds and V its normalized rank-five primitive invariant variation, of weight zero and Hodge types (p,-p) for p=-2,-1,0,1,2. Let E be its algebraic de Rham bundle with Gauss–Manin connection and nondegenerate symmetric pairing q, and write F=F^0 E for the rank-three algebraic Hodge subbundle. The normalization is the Tate twist (2). In the untwisted convention F is F^2 of degree-four cohomology. The restriction of q to F has rank one and its radical is F^1 E of rank two: this follows from the Hodge bilinear relations and the five one-dimensional Hodge components. In particular F has nonisotropic lines.

Hypothesis (G): the identity component of the Zariski closure of geometric monodromy on V is SO(q), as asserted by the explicit hypergeometric calculations of stages 37–40. We do not recheck those matrices in this stage. This is a geometric hypothesis about loops in S(C), not the separate fixed-fiber arithmetic hypothesis (A).

Fix an open interval I of real smooth parameters and a real t_* in it. The family has a real model, and complex conjugation on the fibers gives a flat involution J of the Betti local system along I. It preserves the primitive invariant block because it sends diagonal automorphisms to their inverses, and it preserves q because complex conjugation has degree +1 in complex dimension four (the Tate twist is even). Under the Hodge decomposition it interchanges the components indexed by p and -p. Its action on the one-dimensional middle component has eigenvalue s=+1 or -1. Thus the eigenspace U=ker(J-s) has dimension three: each pair of nonmiddle components contributes one dimension to it, and the middle component contributes one. The other eigenspace has dimension two. Both are nondegenerate for q by orthogonality. The sign is locally constant along the interval, by continuity of the Hodge decomposition.

In the de Rham fiber at a real parameter the actual middle Hodge line is

    L(t)=F_t intersect U_dR(t),

where U_dR is the comparison image of the flat complexification of U. Indeed, a vector of F in the s-eigenspace has no components of strictly positive Hodge index, because J would exchange them with negative components, which are absent from F. Conversely the middle component is contained in the intersection. Its q-norm is nonzero by the Hodge-Riemann relations. This use of J is linear on the complexified Betti space; it is not coefficientwise complex conjugation in an algebraic de Rham frame.

On the analytic universal cover of S, extend U as a flat subbundle starting with U at t_*. In the de Rham bundle it is a holomorphic subbundle. Its intersection with F is generically a line, since it is a line at the original real point and the intersection dimension is upper semicontinuous. Equivalently, the composite U_dR -> E/F has generic rank two. Its kernel is represented by minors, so it defines a meromorphic projective section L of P(F) on the cover (a holomorphic section away from the rank-drop locus, with the usual meromorphic continuation). This is a holomorphic continuation of the real middle line germ, not a claim that the middle Hodge line on all complex parameters is holomorphic or flat.

Theorem. Under (G), in any rational algebraic frame of F on a nonempty Zariski open, the two affine projective coordinate ratios of this germ, in a chart where they are defined, are algebraically independent over C(t). In particular the germ is not an algebraic section even after a finite algebraic base change.

Proof. Suppose there is a nonzero polynomial relation in the two ratios over C(t). Homogenize it to a nonzero homogeneous polynomial relation R(t;z0,z1,z2) on projective coordinates in the chosen frame. Clear denominators. Choose a real t_0 in the interval, avoiding poles, zeros of all the coefficient functions, and frame degeneracies. Such a choice is possible because a nonzero rational function has finitely many zeros and poles. The identity on the germ continues on the universal cover, so every continuation around a loop based at t_0 for which the intersection is a line satisfies R(t_0;L)=0. One can state the identity directly with the minors representing the intersection; this avoids any division by the coordinate defining the initial affine chart.

At t_0 the branches of the continued germ include the lines

    F_0 intersect g U_0

for monodromy elements g, where the subspaces are transferred to E_t0 by the comparison isomorphism. The direction of g versus its inverse depends on the convention for continuation and has no effect on the set. Restrict to monodromy elements lying in the connected SO(q) group. They are Zariski dense there by (G): the intersection of a dense group with the identity component of its Zariski closure is dense in that component.

The rational map SO(q) -> P(F_0), g -> F_0 intersect g U_0, defined where this intersection is one-dimensional, is dominant. Here is an explicit proof. Let L0 be any nonisotropic line of F_0. Then E_t0=L0 direct_sum L0^perp and F_0=L0 direct_sum R0, where R0 is the two-dimensional radical of q restricted to F_0. Inside the four-dimensional nondegenerate L0^perp choose a nondegenerate two-plane B disjoint from R0. This is possible: in the irreducible Grassmannian of two-planes, nondegeneracy and being complementary to R0 are nonempty open conditions, so their intersection is nonempty. The three-plane E0=L0 direct_sum B is nondegenerate and F_0 intersect E0=L0. Over C the group SO(q) acts transitively on nondegenerate three-planes: Witt isometry extension gives an O(q) element, and a reflection preserving the target plane changes its determinant if necessary. Thus E0=g U_0 for some g in SO(q). Every nonisotropic line of F_0 is in the image, and those lines form a dense open in P(F_0). This proves dominance.

The image of the Zariski-dense monodromy elements in the domain of this map is consequently dense in P(F_0). The homogeneous polynomial R(t_0;-) would vanish on a dense subset, so it is zero as a polynomial, contrary to the choice of t_0. This contradiction proves the theorem.

The field generated by the two coordinate ratios over C(t) therefore has transcendence degree exactly two. This is the maximum possible for a point of the projective rank-three filtration. The conclusion also holds for the ratios after changing the algebraic frame, since such changes act by invertible projective transformations over the function field. The argument does not assert algebraic independence of all entries of the whole period matrix as numbers.

### Limitation of functional transcendence

An algebraically independent family of analytic functions over C(t) can still have algebraic values at a specified algebraic t. The above monodromy orbit argument uses different analytic branches at a fixed fiber to rule out an identity along the entire germ. It does NOT prove that the branch selected by the real Hodge decomposition has transcendental coordinates at that fiber. The Fermat fiber, with an explicit algebraic invariant Hodge vector, is a concrete reminder that exceptional values do occur. We do not claim a specialization theorem for the period functions or use a finite-height numerical search as such a theorem.

## 2. Stage 90: a fixed-fiber period transcendence threshold

Fix an algebraic smooth parameter t0 and define the normalized period field as follows. In V_B choose a rational basis; in V_dR choose a Qbar basis. Include the Tate twist in the comparison so that the Betti and de Rham bilinear forms q_B and q_dR are defined over Q and Qbar respectively and the comparison preserves them. Write P for the matrix of the comparison from V_B tensor C to V_dR tensor C in these bases. Set

    K_per = Qbar(P_ij : 1<=i,j<=5),   delta=trdeg_Qbar K_per.

This delta is independent of the rational and algebraic choices of bases, since any change acts by invertible matrices over Qbar; using the inverse comparison also gives the same field. This is not the field of unnormalized integrals in arbitrary periods or a field enlarged by independently adjoining 2*pi*i. The normalization is essential.

The comparison satisfies the algebraic matrix equation

    P^T q_dR P = q_B.

The variety of isometries of these two forms over Qbar is an O(5)-torsor of dimension ten (two components of equal dimension). In particular delta<=10, unconditionally.

Claim A. If there is a nonzero rational ordinary Hodge vector v in V_B, then delta<=8. Consequently delta>=9 is sufficient for absence of every nonzero rational invariant Hodge vector.

Proof. The vector v has nonzero norm d=q_B(v,v), by the primitive middle Hodge-Riemann relations. The comparison image P v belongs to the algebraic subspace F=F^0 V_dR. The map from the isometry torsor to the affine quadric

    Q_d={w : q_dR(w,w)=d},       P -> P v

is surjective over Qbar by isometry extension. The quadric has dimension four and the fibers are torsors for O(4), of dimension six. The intersection F intersect Q_d has dimension two: q_dR on F has rank one, so in suitable algebraic coordinates on F the equation is a nonzero coefficient times the square of one coordinate equal to d. It is the union of two affine two-planes over Qbar. Hence the inverse image of F intersect Q_d in the isometry torsor has dimension eight. It is an algebraic locus over Qbar because v is rational and F is algebraic. The actual period matrix is a complex point of this locus, giving the asserted upper bound on the transcendence degree. No algebraicity of the de Rham coordinates of v was assumed.

In fact for a rational v, membership P v in F is equivalent to being a Hodge vector: rationality places v in both the filtration and its complex conjugate once it lies in F. This identifies the codimension-two locus for a fixed rational v exactly, rather than only a necessary vanishing equation. No finite union over all rational v is asserted; the transcendence-degree argument excludes every one of them separately if the threshold holds.

Claim B. If there is a nonzero rational Betti vector v with nonzero norm whose comparison image is defined over Qbar, then delta<=6. Indeed the additional condition P v=w for a fixed algebraic w of norm d confines P to a single O(4)-torsor of dimension six. In particular delta>=7 excludes every rational Hodge vector whose de Rham coordinates are algebraic, and, by the norm argument in stage 88, excludes algebraicity of its de Rham line if such a vector exists. This assertion applies to nonisotropic de Rham–Betti classes and does not require the Hodge condition for the dimension estimate itself.

The stages 89 and 90 use different base fields and different notions of independence. Functional transcendence degree two for the projective line does not imply any of the thresholds delta>=7 or delta>=9 at an individual algebraic parameter. Conversely, an individual bound on the period field need not be deduced from the Gauss–Manin connection alone.

### Relation to the period conjecture and the remaining task

A rational vector with algebraic de Rham realization is a de Rham–Betti class (in this normalized Tate convention). Its predicted algebraicity or motivatedness is a known open part of the Grothendieck period conjecture framework. Kreutz–Shen–Vial, Around the de Rham–Betti conjecture, arXiv:2206.08618, prove strong results for products of elliptic curves and certain hyper-Kahler settings; their abstract does not furnish a theorem covering this weight-four invariant summand of a sextic fourfold. The earlier spin/elliptic parabolic variation is not an established identification with a tensor subcategory generated by H^1 of fixed elliptic curves, so that theorem cannot simply be applied to it. In particular a generic period calculation or a comparison of l-adic traces is not proof of the required lower bound on delta.

The threshold delta>=9 is a precise sufficient condition for the ordinary rational Hodge-vector problem at an individual test fiber. It is weaker as a numerical requirement than the maximal value ten, and avoids the separate hypothesis of weak absoluteness. We have no proof of either required lower bound for either test fiber. Nor does delta<=8 conversely imply that a rational Hodge vector exists: other period relations may lower the transcendence degree.

## 3. Status and next proof obligation

Stage 89 is conditional on the earlier full geometric monodromy calculation, with an explicit orbit-dominance proof for the functional result. Stage 90 is a fixed-fiber dimension theorem; the desired transcendence-degree lower bound remains entirely unproved here. Neither uses the fixed-fiber arithmetic SO(5) certificate, although it would complement those earlier results. No new ordinary Hodge-rank estimate at the two arithmetic test fibers, no algebraicity or nonalgebraicity claim for their individual de Rham lines, and no solution of the general Hodge conjecture.

Next: investigate whether an existing period-transcendence theorem applies to this specific normalized rank-five comparison, or to the previously constructed spin model with an independently established motivic comparison. Establish its hypotheses before invoking it. If no theorem supplies the required special-value result, record that limitation rather than replace it with more finite-height computations.

References: earlier project stages 37–40 for geometric monodromy, stage 82 for the invariant filtration and residue description, stage 88 for the rank-one norm argument; standard Witt isometry extension and Grassmannian dimension facts. T. Kreutz, M. Shen, C. Vial, Around the de Rham–Betti conjecture, https://arxiv.org/abs/2206.08618 (abstract checked; no claim to have audited the full paper or to have extended its theorems).

Files: this handoff and README summary. No executable code or data changed; no numerical experiments, regression tests or CI run performed. Independent mathematical review remains necessary; no priority claim.
