# BSD-STRING-04 — integral Brauer support splitting and labelled orbifold sectors

Base 0cdb088f10726d916617ec0054e30ce709810241. Strengthen STRING-03: 8, not merely 64, annihilates the normalized cohomological Brauer group of the even-sign quotient and its quotient stack. Nonidentity inertia components have the same bound. Odd classes can nonetheless be retained in an orbit-labelled degree-two cover, which has a retraction to E. That construction does not bound the order of the retained classes. No universal arithmetic tadpole constraint, no new primary Sha closure or BSD proof.

## 1. Integral involution identity

Let k=Q, E=E34 with rational origin O, A=E^3. Everything in the support argument also works for three possibly different elliptic curves with origins over a characteristic-zero field. Write Br for the torsion subgroup of H^2_et(G_m). Let s_i be pullback by negation on coordinate i, and e_i pullback by the map replacing that coordinate with O. The e_i are commuting idempotents, and commute with every s_j.

Claim on Br(A), integrally, without dividing by two:

    1+s_i = 2 e_i.                                      (1)

Proof: write B for the other two factors, K=k(B). Restrict to the generic elliptic curve over K. The quotient by negation is P^1_K, and the degree-two extension of function fields is Galois. For alpha in Br(E_K) its corestriction to K(P^1) is unramified at every closed point of P^1: the residue of corestriction is the sum of corestrictions of residues at the points above it, including ramified points. All those residues vanish. By purity on the regular curve and Br(P^1_K)=Br(K), the corestriction is constant. Restricting it back gives alpha+s_i alpha, by the field norm identity and injection of Br(E_K) into its function field. Evaluation at O identifies the constant as 2 alpha(O). Therefore (1) holds over K, and holds on A by restriction to the common function field and the injectivity of Br(A) there. No use of an etale quotient at the branch points or division by 2 is necessary.

## 2. Support decomposition and the improved bound

For each subset S of {1,2,3}, define the integral idempotent

    P_S = product_(i in S)(1-e_i) product_(i notin S)e_i.

They are pairwise orthogonal and sum to the identity, so Br(A) is the direct sum of their images, regardless of torsion. P_empty is the projection onto constants, which inject because A has the rational origin. Equation (1) gives s_i=+1 on image P_S if i notin S and -1 if i in S. These are exact scalar actions on the summands, not an assertion of semisimplicity of an arbitrary 2-primary representation.

Claim P_{123}=0. Over the algebraic closure, the Kummer sequence and integral finite-coefficient Kunneth decomposition of H^2(A_bar,mu_n) from STRING-03 show that every geometric Brauer class is the image of classes supported on at most two factors. The operator P_{123} kills all those cohomology classes, and hence all geometric Brauer classes. An element x in image P_{123} therefore belongs to Br_1(A). On Pic(A_bar), the pointed product splitting into three individual Picard groups and three pairwise Hom groups (normalized Poincare line bundles) is compatible with every reset map e_i. Consequently P_{123} kills Pic(A_bar) and its H^1 over k. The natural Hochschild–Serre injection of Br_1(A)/Br_0(A) into that H^1 is functorial. So P_{123} kills this algebraic quotient. Since x=P_{123}x, it is constant, and P_{123} kills constants. Thus x=0. This proves the claim without requiring a splitting of the algebraic and transcendental Brauer sequences.

For G consisting of the four even sign changes, the character on every nonempty support of size at most two is nontrivial. Indeed a sign change negating exactly one member of the support and one coordinate outside it belongs to G. Each G-invariant element of that summand equals its own negative, so is killed by 2. Because the constant projection splits G-equivariantly, we obtain the stronger exact identity of subgroups

    (Br(A)/Br_0(A))^G = (Br(A)/Br_0(A))[2].

The converse holds because the action on each summand is by signs, which agree on 2-torsion. In particular 2, rather than 16 as used in STRING-03, kills the invariant quotient.

Let X be any smooth projective model of A/G. Pullback sends Br(X) into Br(A) by resolving the rational map or unramified functoriality and lands in the invariants. For alpha in Br(X), 2 res(alpha) equals a constant c on A. Corestriction on the degree-four function field extension yields 8 alpha=4c on X by injectivity into its function field.

Let mathcal X=[A/G]. The canonical map A->mathcal X is a representable finite etale G-torsor of degree four even at points where the action on A has stabilizers. The norm on G_m defines corestriction in H^2_et, since finite etale pushforward is exact; etale locally it is the product over four sheets. Its composite with pullback is multiplication by four, and it sends constants to four times the same constants. Pullback of any alpha to A is G-invariant. Apply the previous bound upstairs to 2 res(alpha) and corestrict. It gives

    8 Br(X)/Br_0(X)=0,    8 Br(mathcal X)/Br_0(mathcal X)=0.

This is an improved upper bound, not sharpness or a computed Brauer group. Br_0 always means the image of Br(k). The stack has the trivial-torsor origin point, so constants inject there too. No claim that Br(X) and Br(mathcal X) coincide.

## 3. Inertia sectors do not restore the odd classes

For a constant abelian finite group, the inertia stack I(mathcal X) is the disjoint union of [A^g/G] over g in G. For every nonidentity g, exactly two coordinates are negated. Their fixed loci are E[2], all four points rational here, since the roots are 0,34,-34 and O. Thus A^g consists of sixteen copies of E on the remaining coordinate. G fixes each of the sixteen labels and acts on the remaining E by its sign character, which is surjective onto {+1,-1}. There are 48 such connected nonidentity inertia components (16 for each of the three nonidentity elements), alongside the identity sector mathcal X.

For each component [E/G], the same finite etale degree-four transfer applies. Negation acts by -1 on Br(E)/Br_0(E), either by (1) or by its identification with H^1(k,E). Thus invariant normalized classes are killed by 2, so 8 kills the normalized Brauer group of each component. This is a statement about each component modulo its own constants; modding out only the diagonal constant subgroup on the disjoint union would leave unrelated differences of constants, and we do NOT assert the same bound for that quotient. Neither the usual equivariant stack nor its fixed-point sectors supply a realization of arbitrary odd Sha classes by a scalar Brauer twist. This concerns Brauer twists, not a classification of all possible actions on derived categories.

## 4. Retaining the labels instead of averaging the two twists

Let xi in Sha(E/k) have odd order n>1, beta its normalized Brauer class as in STRING-01. Pullback beta_A from the first factor has order n because that projection admits an origin section. Its G-orbit is {beta_A,-beta_A}, with stabilizer H={g in G:s_1(g)=+1} of order two. In particular beta_A is not invariant and does not descend as one scalar class on [A/G]. Do not identify beta and -beta just because their numerical charge lattices coincide.

There is nonetheless an honest construction preserving them: retain a two-element label set G/H and form

    mathcal Y=[(A x G/H)/G] ~= [A/H],

where G acts diagonally and transitively on the labels. The equivalence is the standard induced-space quotient identity, given by taking the H-reduction of a G-torsor selected by its map to G/H. The map mathcal Y->mathcal X is representable finite etale of degree two (after pullback along A it is A x G/H -> A). The projection of [A/H] to the first E is defined because H fixes that coordinate. It has a section E->[A/H] given by the trivial H-torsor and the inclusion with the other coordinates at O, which is H-fixed. Thus

    Br(E) -> Br(mathcal Y) -> Br(E)

is the identity. The pullback of beta has exact order n and is locally trivial for every completion because beta is. On the two sheets of the pullback of mathcal Y to A its classes are beta_A and -beta_A: choose representatives 1 and a sign with first entry -1, using the induced-space equivalence. This is an explicit labelled gerbe/category construction: the pullback of the gerbe from E to mathcal Y yields the corresponding G-equivariant gerbe on A x G/H. Its category of twisted perfect complexes is a genuine arithmetic category on this cover, not a claim that the direct sum of two different Brauer twists is a single scalar-twisted category on mathcal X.

The minimum positive rank of an actual twisted vector bundle on mathcal Y is exactly n. The section restricts such a bundle to the original twist on E, whose minimum rank is n by STRING-01. Pullback of a rank-n bundle on E realizes equality. Hence this finite etale cover, with fixed geometric definition independent of n, preserves the arithmetic order without bounding it. The two labels transform into each other and the same ordinary complex untwisting loses beta. Forgetting the labels by norm adds beta_A to -beta_A, yielding zero upstairs; no inference that the class itself is zero.

This is the tradeoff: scalar equivariant Brauer classes on the original quotient are bounded by 8, but the explicit category retaining the nontrivial orbit data has a retraction to the original elliptic curve and therefore inherits the unresolved arithmetic. It gives no universal bound on all possible n. We have not proved existence of any hypothetical nonzero odd xi for E34.

## 5. Checks and prior art

Replay node bsd/string-orbifold-support-check.mjs. The exact JS model checks the signs on all eight supports, existence of a negative sign for each nonempty proper support, the identity (1) on the support-module model, the invariant/2-torsion equality modulo each n=1..64, and the two-label action and stabilizers. It counts 50219 assertions, executed in the connector JavaScript runtime. These are algebraic sign and orbit checks, not a computation of any Brauer group, proof-assistant verification, or computation of a Sha class. No repository-wide suite or expert review.

Sources actually retrieved in this turn:
- Colliot-Thélène–Skorobogatov, The Brauer–Grothendieck group, section 3.8 pp.98–99 (finite locally free norm and transfer), chapter 5 (unramified Brauer groups and birational invariance), indexed excerpts at https://www.imo.universite-paris-saclay.fr/~jean-louis.colliot-thelene/BGgroup_book.pdf#page=99 and https://wwwf.imperial.ac.uk/~anskor/brauer.pdf#page=127 . Standard residue compatibility with corestriction on regular curves is used. T. Uematsu, Brauer group of projective spaces, Theorem 1.1, indexed excerpt https://ccmath.meijo-u.ac.jp/~uematsu/paper/Brauer_group_of_projective_spaces.pdf#page=1 confirms the field case Br(P^1_K)=Br(K).
- Stacks Project, Etale Cohomology section 66 (tag 03SE), indexed trace construction for finite etale maps; the same construction applies to the representable finite etale stack map by etale descent. Stacks Project https://stacks.math.columbia.edu/tag/0373, Example 95.17.1, directly retrieved inertia formula for an abelian quotient group.
- Skorobogatov–Zarhin, The Brauer group and the Brauer–Manin set of products of varieties, JEMS 16 (2014), DOI 10.4171/JEMS/445, publisher abstract and indexed Kunneth/product sections. A correction exists; only standard product cohomology and pointed Picard decomposition are used, not their product finiteness theorem. No external PDF opened as a document. The subgroup identity, quotient stack bound and labelled cover are elementary specialized deductions from these classical tools, with novelty unverified, not a claim of unprecedented theorem.

The direct cohomological obstruction survives passing to orbifolds, while labelled categories can preserve the classes but inherit their unknown orders. Further orbifold changes without a new arithmetic upper bound are not evidence of progress toward BSD. No new primary vanishing. A distinct possible next step is to investigate the arithmetic content of the attractor/period correspondence for the analytic leading coefficient (STRING-05), with explicit normalization and without assuming a string duality proves BSD.
