# HODGE — stages 63–64: relative boundary audit and special Hodge groups

Base: 7e2fd2ef8f9445ebe0b627529fcffe1d5a2a75e8.
Finite checks: ecc58fe8dc726dcb378907f1178120ae7b38efe6.

## 1. Scope

This continues the candidate geometric motivated comparison in stage 62, and classifies ordinary special Hodge groups under the hypothesis that a nonzero invariant Hodge vector exists. The classification is abstract rational Hodge theory, independent of arithmetic compatibility or motivatedness. It does not exclude either remaining possibility at the two special fibers and yields no improved Hodge rank. The geometric arguments and earlier stage-58 period/VHS identification still require independent review.

## 2. Uniform smooth projective model over the special-parameter locus

Work over C. Put S=P^1 minus {0,1,-1,infinity}. Let E1 and E2 be relatively minimal smooth projective elliptic surfaces for the equations in stage 58 over their q-lines. Their cubic discriminants are respectively -432q(q-1) and -q^3(q-1)/314928, and their Weierstrass c4 invariants are 144 and 1-8q/9. In characteristic zero, the finite bad fibers are therefore multiplicative, with types I1,I1 and I3,I1 at q=0,1 respectively. At q=infinity resolve the reduced bad-fiber divisor on the fixed surface, without touching q=0,1. Embedded resolution of a divisor on a smooth surface, in characteristic zero, can be chosen equivariant for the elliptic inversion. No specific Kodaira type at infinity is required below.

On P^1_v x S use the two morphisms q1=v/(v-1), q2=r/(r-v), interpreted as projective coordinates. Each is a relative automorphism of the projective line (r is nonzero and finite on S). Pull back the two modified projective elliptic surfaces. Their fiber product Z is projective over S; its open over B_r is the smooth product M_r of stage 60. The bad sections v=0,1,r,infinity are disjoint.

The only common singular fibers are over v=0,infinity. At v=0 the types are I1,I1 (q1=0,q2=1); at infinity they are I1,I3 (q1=1,q2=0). At v=1 and r only one factor has its resolved infinity fiber; the other is a smooth elliptic scheme there. At a point where at least one of the two elliptic-surface maps is smooth, the fiber product is smooth relative to S by base change. Over a common bad fiber, a nodal point in just one factor gives a reduced normal-crossing boundary locally. At pairs of nodes the analytic local model is xy=ab over S: each semistable surface map has local form xy or ab, and the change of relative base parameter is an analytic unit times the local coordinate, so this unit can be absorbed into a branch coordinate. More formally this follows from the semistable node model after local analytic base changes; smoothness of the resulting complex algebraic morphisms can be checked in these analytic charts.

The pairs of nodes form disjoint smooth sections (or finite etale loci before labeling) over S, invariant under the involutions. Blow up their union in Z. There are four charts indexed by the nonzero homogeneous coordinate of the exceptional projective space. For example in the x-chart set y=x*y1, a=x*a1, b=x*b1. The strict transform is y1=a1*b1, hence smooth relative to S with coordinates x,a1,b1. The common base coordinate xy becomes x^2*a1*b1. Its reduced zero divisor is x*a1*b1=0. The other three charts give exactly the same model up to relabeling; these four identities are checked symbolically. Thus the blowup Y is smooth and projective over S, and its reduced boundary is relatively normal crossing in the analytic local sense. Over the disjoint bad sections the assertion follows from the resolved fixed-surface divisor and the smooth other factor. The involutions lift by functoriality of the blowup.

The relative boundary need not be *simple* normal crossing globally: an I1 fiber is irreducible and nodal. Instead use the normalizations of the irreducible boundary components. Locally the normalization of a reduced normal-crossing divisor separates its coordinate-hyperplane branches. In the analytic charts just described each branch is smooth over S. Hence the normalization of the whole reduced boundary is smooth over S and finite over the boundary, thus projective over S. The possible permutation of branches does not affect the sum of their Gysin maps. Alternatively a finite etale labeling cover can be used when necessary. In particular this argument does not require deleting the two special r fibers. It supplies the uniform geometric construction proposed, but not justified fully, in stage 62. The finite chart identities are not a formal verification of global resolution or the analytic local model.

## 3. Recovering the parabolic pure object using only projective motives

Let D be the reduced boundary in a fiber Y_r and N its smooth projective normalization (a disjoint union of smooth projective surfaces). Write K=ker[H^3(Y_r)->H^3(M_r)]. Then
    K = im[H^1(N)(-1) -> H^3(Y_r)].
Here the map is proper Gysin along the normalization map.

For justification, delete the locus where D is not smooth. This has codimension at least two in the smooth threefold Y_r. Cohomology with supports in this locus vanishes in degrees below four by stratification into smooth locally closed subvarieties and purity. Localization therefore identifies the image defining K with the Gysin image on the complement, or equivalently with the image of H^3_D(Y_r) into H^3(Y_r). The support restriction to the smooth divisor locus injects H^3_D(Y_r) into H^1(D_smooth)(-1), not necessarily surjectively (there can be a degree-four obstruction). To avoid requiring surjectivity, use strictness for the weight filtration: the weight-three part of H^1(D_smooth)(-1) is the image of H^1(N)(-1). Every element of K is the image of the weight-three part of H^3_D(Y_r) by strictness, so its support restriction is in that weight-three image. The proper Gysin from N factors through cohomology with supports in D and agrees on restriction with Gysin for D_smooth by functoriality. The injectivity of support restriction then shows the claimed equality. One may instead use the standard weight spectral sequence of a simple-normal-crossing refinement. This argument uses mixed Hodge structures and purity, not just ordinary topology.

By Poincare duality with compact supports,
    im[H_c^3(M_r)->H^3(Y_r)] = K^perp.
Thus the parabolic image is canonically K^perp/(K^perp intersect K) with the induced perfect alternating pairing. All kernels, images, quotients and Gysin maps here exist in the semisimple motivated category on projective smooth varieties; the forget-supports comparison identifies their rational Betti realization. Applying the joint negative inversion projector gives W by the Leray argument of stage 60.

Over S, Y and N are smooth projective families, the normalization morphism is relative, and the Gysin maps are morphisms of local systems and Hodge structures with constant ranks. Relative ample classes give flat motivated polarizations. The orthogonal projection to a Hodge substructure for a polarization is well-defined because its restriction is nondegenerate. In the motivated category it is a motivated operation on an already motivated subobject; it does not assert that every Hodge substructure is motivated. This yields flat splittings of the subquotients, including the quotient by K^perp intersect K, by using auxiliary polarizations rather than the possibly degenerate induced alternating form on K^perp. Therefore the W construction can be used as a relative motivated summand of H^3(Y/S) with the pairing and involution projector. The primitive exterior-square construction is relative as well.

Conditional on stage 58's geometric comparison and the preceding geometric audit, stage 62's odd-determinant lemma now applies at every r in S, including the two pairs of special r parameters. The Fermat transport of the determinant does not require Y to extend at the missing parameters. This removes the previously specified *relative compactification locus* gap in the candidate proof. It does not construct an algebraic cycle or establish ordinary Hodge-endomorphism absoluteness. Independent review of the analytic normal-crossing model, support/weight argument, and stage-58 period map remains necessary.

## 4. General setup for the ordinary special Hodge group

Let W be a polarized rational weight-three Hodge structure with each of types (3,0),(2,1),(1,2),(0,3) of dimension one. Let H=Hg(W), the smallest Q-algebraic subgroup of Sp(W) containing the Hodge circle. It is connected and reductive by polarizability. In a complex eigenbasis the circle cocharacter has weights 3,1,-1,-3 (changing the overall sign convention makes no difference).

Every Hodge endomorphism preserves all four distinct complex Hodge lines. Thus End_HS(W) is commutative; by polarizable semisimplicity it is a product of number fields, and a field when W is simple. A nonzero rational trace-free symplectically self-adjoint Hodge endomorphism T, corresponding to the last Dwork invariant (2,2) vector by stage 54, satisfies T^2=d I with d positive rational. The two eigenspaces over R consist of the conjugate pairs with weights +/-3 and +/-1, and are orthogonal symplectic planes.

We classify H *assuming* this T exists. This classification does not assume equality of Betti and motivated groups. The latter is precisely the missing theorem at the special fibers.

## 5. Split case: d a rational square

W=A direct sum B, with A the rank-two (3,0)+(0,3) plane and B the rank-two (2,1)+(1,2) plane. Both are simple rational Hodge structures because neither has a rational rank-one Hodge summand (odd weight). Their Hodge groups are each either SL2 or a norm-one torus for an imaginary quadratic field. Indeed a connected proper reductive subgroup of SL2 with nontrivial Hodge circle is a one-dimensional torus, and compactness of the real circle makes it nonsplit over R. Its commutant in the rational standard representation is the corresponding imaginary quadratic field. Conversely that field action places the group in this torus. No identification of A as a weight-one structure is assumed; B(1) alone is weight one.

The Hodge group of A direct sum B projects onto the two individual Hodge groups. Over C apply the subdirect-product argument (or its Lie algebra version).
- If both are SL2, a proper connected subdirect product would be a graph of an isomorphism at Lie algebra level. This cannot identify the Hodge circle in the two factors: the adjoint nonzero weights are +/-6 and +/-2, not equal. Hence H=SL2 x SL2.
- If exactly one is SL2, there is no nontrivial common connected quotient of that semisimple group and a torus, so H is the full product.
- If both are tori and their imaginary quadratic fields differ, their rational character lines have independent quadratic Galois characters. A Galois element reversing one but not the other turns (3,1) into (3,-1) up to signs, giving a nonzero determinant of absolute value 6. The smallest rational torus containing the circle is the product of dimension two.
- If both are tori for the same imaginary quadratic field, conjugation reverses both weights simultaneously. The rational subtorus is one-dimensional, with projections of degrees 3 and 1 up to choices of conjugate embeddings. It is not the ordinary diagonal, which would have equal absolute weights.

The endomorphism algebra is End(A) x End(B), with each factor Q or its imaginary quadratic CM field; there are no cross Hodge morphisms because their Hodge types differ. This gives five group possibilities (both SL2, two mixed cases, two toric cases), up to the field data and the indicated labels.

## 6. Real quadratic case: d not a rational square

F=Q(sqrt(d)) acts faithfully and self-adjointly. W is of dimension two over F. The action and the rational symplectic form define a nondegenerate alternating F-bilinear form: using the trace pairing, define psi_F(x,y) by Tr_F/Q(a psi_F(x,y))=psi(ax,y) for every a in F. Self-adjointness gives F-bilinearity and alternation. The centralizer of F in Sp(W) is therefore Res_F/Q SL2, with its standard F-plane representation.

First W is rationally simple. If it has a proper nonzero Hodge substructure, its complexification is a sum of distinct Hodge lines closed under conjugation, necessarily one of the two planes. It is F-stable since every element of F preserves each Hodge line. On the real plane sqrt(d) acts by a scalar +/-sqrt(d) (same sign on conjugate lines), which cannot be the scalar of a rational matrix: its trace on a rational two-plane would be +/-2sqrt(d), not rational. Contradiction.

Now H is a connected reductive subgroup of Res_F/Q SL2. Over an algebraic closure, its two projections to SL2 are nontrivial because the Hodge weights in both embeddings are nonzero. They are connected reductive subgroups, hence each either SL2 or a torus. Galois transitivity on the two embeddings of F forces both projections to have the same type.

If both are SL2, the graph case is again impossible because the adjoint Hodge weights differ, +/-6 versus +/-2. The group is the full restriction of scalars. Its rational commutant is F, so End_HS(W)=F.

If both are tori, H is contained in their product and is a torus. A one-dimensional subtorus projecting onto both cannot be rational: Galois conjugacy exchanges the two projected character lattices, and on the rank-one lattice of H it acts by +/-1. Consequently the two restrictions of primitive factor characters would have the same absolute degree, and their evaluations on the circle would have equal absolute weights, contradicting 3 versus 1. Equivalently a Galois conjugate of (3,1) exchanges the two coordinates with possible sign changes, and its determinant with (3,1) has absolute value 8 or 10, never zero. Thus H has dimension two and is the full product over the algebraic closure.

In this toric case the centralizer over C consists of four scalar diagonal entries on the four independent eigencharacters. Descent gives a commutative rational algebra K of dimension four, necessarily a field by simplicity. The symplectic adjoint is an involution whose fixed subspace consists over C of scalars equal on each conjugate pair. Hence its fixed field is precisely F. On the real representation its complex embeddings occur in conjugate pairs and the adjoint is conjugation: a Hodge endomorphism acts by conjugate complex scalars on conjugate Hodge lines, and adjointness swaps the lines paired by the polarization. Since H(C) is the full product torus, all four characters are distinct; the action of K identifies K tensor R with C x C rather than a real split algebra. Thus K is a quartic CM field, quadratic over F, and H=Res_F/Q U(1) for the corresponding extension K/F, i.e. the norm-one torus for K/F viewed over Q.

There are exactly two possible group types conditional on the real quadratic endomorphism. In particular mixed SL2/torus and diagonal SL2 are impossible, and a one-dimensional CM Hodge group is impossible in this case. This is a refinement of stage 54, not a proof that either type actually occurs at the specified r values.

## 7. A period-plane criterion for the remaining question

Let Omega be a generator of H^(3,0) in W_C. Define A_R to be the real plane whose complexification is span(Omega, conjugate Omega), and B_R its symplectic orthogonal complement. The plane is nondegenerate by the polarization. Its Pluecker point in P(Lambda^2 W_R) is represented by Omega wedge conjugate Omega (up to a complex scalar); ratios of its nonzero Pluecker coordinates in a rational basis are real.

A nonzero invariant rational Hodge vector exists if and only if either:
1. A_R is defined over Q (then B_R is too and the difference of the two orthogonal projectors is the required rational self-adjoint operator); or
2. A_R is defined over some real quadratic F, and its nontrivial F-conjugate plane is B_R (then the orthogonal projector P onto A over F has conjugate I-P, so sqrt(d)*(2P-I) descends to a rational trace-free self-adjoint endomorphism, with square d I for F=Q(sqrt(d))).

The converse follows from the eigenspaces of T. In (2), A is not rational because the two complementary planes are distinct. These tests are intrinsic to the plane, independent of Omega's normalization, and reduce the unrestricted special-fiber question to a rationality or quadratic-field condition plus the indicated conjugacy. The relevant F is an endomorphism field, not the quadratic parameter field of r; there is no reason to identify them. Finite-height searches of period coordinates cannot rule out every real quadratic field or rational point. No such exclusion is claimed.

The stage-60 full connected arithmetic GSp4 is inconsistent with any of the listed special ordinary Hodge groups **if** their Hodge endomorphisms are potentially Galois invariant. Without this unproved implication, the classification alone does not produce a contradiction. Even the strengthened global motivated comparison in section 3 does not prove that implication for a new nonflat special-fiber tensor.

## 8. Verification and next steps

The three new tests were executed in an isolated Python interpreter with SymPy, not from a repository checkout. All three passed: discriminants and c4, the four blowup charts, and exact weight/determinant obstructions. Reproduce in the repository:
    python3 -m unittest discover -s tests -p test_spin_special.py -v

No previous historical suite or remote CI was run. No numerical period evaluation, arithmetic group recomputation, or claim of novelty. The mathematical arguments involving support mixed Hodge structures, analytic local models and reductive Hodge groups are proofs to be reviewed, not results of the unit tests.

Next: construct explicit spin-period coordinates compatible with a rational Betti basis and compare the Pluecker criterion with the earlier certified Dwork period line. A second route is to study the actual special Hodge loci of the rank-four variation or prove a theorem on ordinary Hodge endomorphisms of its fibers; the existence of the global motivated isomorphism alone cannot provide this. Existing conditional Hodge rank bounds remain 1200..1201 and 1290..1291, with algebraic ranks 1200 and 1290 conditional on the earlier geometric inputs.

Background: Milne, Classification of the Mumford–Tate Groups of Rational Polarizable Hodge Structures, v2.1 (2023), https://jmilne.org/math/articles/CMT.pdf; Deligne's Hodge group definition and subdirect-product observation in https://publications.ias.edu/sites/default/files/Trieste.pdf; previous stage-60 and stage-62 references for purity, motivated motives and comparison. The classification above is a direct elementary argument with these general definitions, not an assertion of priority.
