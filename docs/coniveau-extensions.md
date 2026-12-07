# Stages 47–48 — extension of the geometric coniveau method

## Result and scope

This stage takes a different route from further numerical or tangent-cone searches. It independently checks the character and quotient part of stage 32, adds the single-coordinate rotation on the two-pair K3 quotient, and formulates a geometric extension to four linear families of symmetric sextic fourfolds.

On the Dwork pencil the four routes, with coordinate permutations, cover 935 character blocks of total cohomological dimension 2240 and Hodge-(2,2) capacity 1390. This includes all 545 noninvariant mixed blocks (580 possible middle directions) and 390 pure blocks (810 middle directions). The 810 pure directions were already accounted for by earlier cycle constructions; the new route supplies an independent existence argument rather than increasing the previously claimed rank. The omitted blocks are the pure 360-block orbit (1,2,3,3,4,5), addressed by the earlier constructions, and the invariant rank-five block.

For a general member of each of the four symmetry families we specify a rational projector summand on which every rational Hodge class is algebraic, using geometric coniveau at least one and the Lefschetz (1,1) theorem. The proof below also explains specialization to any smooth member. This is a proposed geometric proof subject to expert review. It does NOT prove the whole Hodge conjecture on an arbitrary member of any of the larger families. No new rational-rank assertion for the last invariant block and no novelty claim.

## 1. Four exact families and factor maps

Let zeta be a primitive sixth root, and write diagonal actions by their six exponents modulo six, with total sum zero. Put

    h1=(1,-1,0,0,0,0), h2=(1,0,-1,0,0,0),
    h3=(0,0,1,-1,0,0), h4=(0,0,0,0,1,-1),
    gP=(1,1,-1,-1,0,0), gS=(0,0,0,1,-1,0).

All groups below are effective projective groups (common scalar phases are divided out). For each row consider the entire vector space of degree-six polynomials fixed by H and g. A fixed monomial has exponent dot product zero modulo six against all listed generators.

| Family | H generators | g | Coefficients | Independent Fermat tangent directions |
|---|---|---|---:|---:|
| Triple K3 | h1,h2 | gS | 12 | 6 |
| Two-pair K3, pair rotation | h1,h3 | gP | 16 | 8 |
| Two-pair K3, singles rotation | h1,h3 | h4 | 16 | 10 |
| Hesse cubic | h1,h3,h4 | gP | 10 | 4 |

The coefficient counts include the six pure powers. The tangent counts are the monomials with all exponents <=4, so their independent images in the Fermat Jacobian ring follow directly. They are counts of independent first-order deformation directions at Fermat, not claims about global parameter identifications. In particular these are genuinely larger deformation spaces than the one-dimensional Dwork direction. Each contains the Fermat polynomial and the Dwork polynomial.

The projective torus maps are as follows. In the triple case take u=x0*x1*x2, r_i=x_i^6/u^2 (i=0,1), and singles y,z,w=x3,x4,x5. In the two-pair cases put u=x0*x1, v=x2*x3, r=(x0/x1)^3, s=(x2/x3)^3, and singles y=x4,z=x5. In the Hesse case use the three pair products u,v,w and the cubes of the three coordinate ratios. The base is the two-dimensional torus of ratios in the K3 cases and the three-dimensional torus in the elliptic case.

The exponent matrices in the original chart x5=1 are

    N = [[4,-2,-2,0,0],[-2,4,-2,0,0],[1,1,1,0,0],
         [0,0,0,1,0],[0,0,0,0,1]]
    L = [[3,-3,0,0,0],[0,0,3,-3,0],[1,1,0,0,0],
         [0,0,1,1,0],[0,0,0,0,1]]
    M = [[3,-3,0,0,0],[0,0,3,-3,0],[0,0,0,0,3],
         [1,1,0,0,-1],[0,0,1,1,-1]].

The rows are base coordinates followed by affine fiber coordinates (the last weighted fiber coordinate is one). Their absolute determinants are 36,36,108, respectively. Their effective kernels are exactly the indicated groups H. In particular these are finite etale torus isogenies, not merely maps with a generic cardinality estimate. The two-pair singles route uses L again; the extra symmetry, not the quotient map, changes.

The executable enumerates every invariant degree-six monomial, transforms its exponents by the inverse transpose of the corresponding matrix (subtracting the exponent of w^3 in the Hesse chart), and homogenizes the fiber equation. Every result has integral Laurent exponents in the base and nonnegative fiber exponents. The tests independently substitute the explicit rational torus coordinates back into every monomial.

The resulting general fiber equations, with coefficients regular Laurent functions of the base, have the following forms.

### Triple K3

In P(3,1,1,1):

    A u^2 + u C_3(y,z,w) + S_6(y,z,w)=0.

Here C_3 lies in the span of w^3 and yzw; S_6 lies in the span of y^6,z^6,w^6,(yz)w^4,(yz)^2w^2,(yz)^3. Only the coefficient A contains the three pure powers of the first triple as Laurent functions. Require A nonzero and the branch sextic C_3^2-4 A S_6 smooth. Completing the square gives a smooth double cover of P^2, hence a K3 surface (the double-cover canonical bundle formula and the decomposition of the pushforward of O give K=0 and H^1(O)=0). The fiber automorphism fixes u,w and acts on y,z by inverse sixth-root phases. It preserves both defining equation and residue two-form, hence is symplectic.

### Two-pair K3, pair rotation

In P(2,2,1,1):

    A u^3 + B v^3 + uv C_2(y,z) + S_6(y,z)=0,

with arbitrary binary forms C_2 and S_6 of the indicated degrees. The automorphism multiplies u and v by inverse cube-root phases and fixes y,z.

### Two-pair K3, singles rotation (new route)

In the same weighted projective space:

    C_3(u,v,yz) + a y^6 + b z^6=0,

where C_3 is a general homogeneous cubic in its three arguments (u,v,yz all have weight two). The fiber automorphism fixes u,v and multiplies y,z by inverse sixth-root phases. It preserves yz and both sixth powers. The whole invariant polynomial space upstairs has the 16 monomials counted above.

For both two-pair models assume the weighted homogeneous affine cone is smooth off its origin and the binary cubic on the line y=z=0 has three distinct roots. These are open conditions. Use the second Veronese presentation with coordinates [u:v:Y:W:Z]=[u:v:y^2:yz:z^2] to obtain a (2,3) complete intersection in P^4:

    W^2=YZ,   C(u,v,Y,W,Z)=0.

An even binary monomial can be expressed in Y,W,Z, and any two such expressions differ modulo the quadric. Away from the singular line of the ambient quadric the cone smoothness condition gives smoothness of the surface (the weight-one coordinate charts are ordinary smooth charts). On the singular line there are three distinct points cut out by the cubic. Its derivative in the line direction is nonzero at each point. Etale locally the surface has an ordinary double point W^2=YZ, also relatively over the base. Blowing up the relative singular locus gives a smooth projective family; the three points form a finite etale relative subscheme. The resolution is crepant and is an isomorphism on the original coordinate torus. By adjunction and the complete intersection Koszul resolution, the resolved surfaces have trivial canonical bundle and H^1(O)=0, since the singularities are rational double points.

The two automorphisms preserve both equations in ordinary projective coordinates: their respective phase vectors are (2,-2,0,0,0) and (0,0,2,0,-2) on [u:v:Y:W:Z]. Both have zero sum, so the complete-intersection residue form is fixed. The actions lift to the resolution since the centers are invariant. Thus the new singles rotation is also symplectic on the K3 family. In particular it acts nontrivially on the orbit represented by (1,1,3,4,4,5), where the pair rotation alone acts trivially: pair the equal entries 1 and 4 and place 3,5 in the singles. The singles character is 3-5=-2 mod 6.

### Hesse cubic

In P^2 the quotient equation is

    A u^3+B v^3+C w^3+D uvw=0.

Require a smooth cubic with A B C nonzero. The fiber automorphism [u:v:w] -> [omega u:omega^-1 v:w], omega=zeta^2, has no fixed point, since its three projective eigenlines are coordinate vertices and none lies on the cubic. On a genus-one curve this automorphism is a translation: a nontrivial linear part would make the difference from the identity an isogeny, forcing a fixed point. Hence it acts trivially on every fiber cohomology group.

### Nonempty good base and smoothness

For any of the four families the displayed conditions hold at the all-one base ratios for the Fermat polynomial. The fiber equations there are diagonal (coefficients 3 for the triple product square, 2 for each pair product cube, and 1 for each remaining sixth power). Their gradients have no common nonzero zero, the double-plane branch is smooth, and the binary cubic for the two-pair cases has three simple roots. These open conditions therefore define a nonempty Zariski open of each coefficient space, and for each such coefficient choice a nonempty open of the torus of ratios. The ambient sextic smoothness condition is also open and holds at Fermat. For fixed good base the quotient of the dense projective torus part of X is the corresponding dense coordinate-torus open of the smooth model (or its resolution). Fiber maps and symmetries agree on those opens. The conditions concern generic quotient fibers; they do not require that the full weighted quotient compactification be everywhere smooth before resolution.

## 2. Support lemma, independently audited

For a smooth projective fourfold X, let alpha in H^4(X,Q) be rational of type (2,2) and vanish on the complement of a proper closed algebraic subset. Enlarge the subset to a divisor. The support description of Deligne and the Gysin map from a disjoint union of smooth projective resolutions of its components show that alpha is in the image of their H^2(-1). See C. Voisin, The Hodge conjecture, Theorem 3 and Lemma 6, pp. 15–16 (checked directly against the source); https://webusers.imj-prg.fr/~claire.voisin/Articlesweb/voisinhodge.pdf. Semisimplicity of polarizable rational Hodge structures gives a rational (1,1) lift. The Lefschetz (1,1) theorem realizes that lift by divisors on the resolutions, whose pushforwards are algebraic surface cycles on X. This argument uses known theorems, not a conjectural converse about Hodge coniveau.

Here is the relative support step, restated to make the uniformity and weight filtration explicit.

Let Y -> B be a smooth projective K3 family over a smooth connected quasi-projective base with a finite-order fiberwise symplectic g. Write E=1-avg(g), a rational idempotent on cohomology. On each K3 fiber E kills H^0,H^4,H^{2,0},H^{0,2}, and the odd cohomologies are zero. Thus E R^2 f_* Q is a local system N of type (1,1). Its integral lattice (intersection with R^2 f_* Z) lies in the orthogonal complement of a g-invariant relatively ample class, obtained by averaging an ample class. By the Hodge index theorem the pairing on that lattice is negative definite; the integral isometry group of a definite lattice is finite. Thus the local system has finite monodromy. This is an extra check on the relative divisor argument, not a claim that every flat Hodge class in general has an algebraic realization.

We need actual global divisor classes, not merely invariant lattice sections. One can choose them after finite etale base change and shrinking as follows. Descend the family, base and automorphism to a countable algebraically closed subfield k of C containing their defining coefficients. Embed an algebraic closure of k(B) into C over k, yielding a transcendence-generic complex point. The Lefschetz (1,1) theorem on the resulting geometric generic K3 fiber gives finitely many line bundles whose projected classes span N. These bundles can be taken over the algebraic closure of k(B): the Picard scheme of a K3 over an algebraically closed field of characteristic zero is locally of finite type, with trivial identity component since H^1(O)=0, so no new points in its zero-dimensional components appear under algebraically closed field extension. Equivalently one can spread representatives in the appropriate divisor loci of the Hilbert schemes. The chosen bundles descend to a finite extension of k(B). Normalize a base open in that extension and shrink to a finite etale cover B' -> B. After extending to C the connectedness follows from geometric integrality over k. Divisor representatives on the generic fiber have Cartier closures in the smooth total space Y' (shrink further if needed). Project their classes by E to obtain d_i, represented by rational combinations of actual translates of divisors. Their restrictions are global flat sections of N; they form a basis at the transcendence-generic point and therefore on all fibers of the connected cover. We do not assume a universal line bundle exists on the original base.

On the E summand of the Leray spectral sequence of Y' -> B', only relative degree two survives. The classes d_i provide a global basis of this row, so

    H^(k-2)(B',Q)^r -> E H^k(Y',Q),
    (b_i) -> sum f'^*b_i cup d_i

is an isomorphism, where r is the rank of N. This follows directly by functoriality and cup product on the single surviving row; no degeneration conjecture is needed. Removing the supports of the d_i kills all of E H^k(Y'). For the Hesse family all rows of E Leray vanish and E H^k(Y)=0 already.

Let U be the corresponding dense open of X and V=U/H the open in Y. Put P=avg(H) E, with E now also the projector of the original diagonal action. Its image is rational and compatible with the Hodge structures. For alpha in P H^4(X,Q), the restriction to U is H-invariant and descends via the finite etale cover to beta in W_4 H^4(V,Q). Transfer identifies the invariants and respects weights. For smooth quasi-projective Y and dense smooth V, the correct lowest-weight identity is

    W_4 H^4(V,Q) = image(W_4 H^4(Y,Q) -> H^4(V,Q)).

It follows by taking a common smooth projective compactification and using Deligne's lowest-weight theorem. This is the corrected formulation of stage 34, not equality with the image of all of H^4(Y). The same holds after B' base change. Thus the pullback of beta lifts to H^4(Y'), and applying E gives a lift in E H^4(Y'). It vanishes after deleting the relative divisors above. Because Y' -> Y is finite, the image of their support is a proper closed subset; remove this image (and the base-shrinking loci) from V. On the resulting open, the pullback of beta is zero, so transfer gives beta=0. Its pullback to X is zero on a dense open. For Hesse omit the base change and use E H^4(Y)=0.

This proves geometric coniveau at least one for the entire P summand, not only for a class assumed algebraic on the fibers. Applying the first paragraph proves algebraicity of all rational (2,2) classes in this summand. The support is independent of the chosen alpha.

## 3. Specialization to every smooth member of the four families

The previous argument directly applies on a nonempty open of each coefficient family. The following extension uses the *whole projector summand* and a uniform support, not the general variational Hodge conjecture.

Fix any smooth polynomial F in one of the four invariant spaces and take the coefficient line F_lambda=(1-lambda)F+lambda F_Fermat. Restrict its parameter curve C to smooth members, retaining lambda=0 and 1. It is an irreducible open curve. The diagonal automorphisms and P act on the entire smooth proper family X -> C, so P H^4 is a sublocal system. For generic lambda the good-base conditions of section 1 hold (they hold at lambda=1). Apply the quotient construction over the smooth open of C times the base torus. The relative K3 divisor-spread argument of section 2 may be performed on this combined base, with the coefficients of F included in k. It yields one finite etale base change over a smaller dense open of the combined base and finitely many relative divisors; their projected classes span N on every K3 fiber there.

For each lambda in a dense open of C, the remaining base slice is a nonempty open of the ratio torus, and the relative covers restrict to finite etale covers of that slice. The basis of projected classes restricts to a basis on all connected components. Restrict the divisor supports as well, discarding parameter values if needed for any component that contains an entire slice. Properness of the finite cover makes the images closed and dimension ensures the complement is dense on generic slices. Applying section 2 fiberwise shows that there is a uniform closed algebraic support D in X over a dense open C0, of positive codimension in its fibers, on whose complement the entire P H^4(X_lambda,Q) restricts to zero for every lambda in C0. This argument does not require that the classes extend as global flat sections over C0.

Take the algebraic closure of D in X over C. Its intersection D0 with the smooth irreducible fiber X_0 is proper: the total space over a curve has dimension five and every component of the closure has dimension at most four, with no component equal to X_0 (the closure is taken from fibers over C0; if 0 is not in C0 no component is supported over 0). If 0 is in C0 we already have the result. For 0 outside C0, each irreducible closed component meeting X_0 in dimension four would have to equal X_0, which is impossible.

Take alpha in P H^4(X_0,Q). By a smooth local topological trivialization of the proper smooth family over a small complex disk at 0, transport alpha and any singular rational 4-cycle gamma in X_0 minus D0. The image of gamma is compact (a singular chain has finitely many compact simplices). Since the total support is closed and the transported compact image varies continuously, for all sufficiently small parameters gamma_lambda lies outside D_lambda. Choose such a lambda in C0. The pairing of alpha_lambda with gamma_lambda vanishes by the uniform support statement and is the same as the original pairing. Thus alpha pairs to zero with every singular 4-cycle on X_0 minus D0; the universal coefficient theorem over Q gives zero restriction there. Enlarge D0 to a divisor if necessary. This establishes coniveau of the projector summand at the given smooth member, including coefficient choices where the original generic-quotient description is less convenient. It requires the uniform divisor support in section 2, not merely knowledge that some Hodge classes on nearby fibers are algebraic.

The extension to all smooth members is a mathematical specialization argument, not a result of unit tests. Independent review is necessary.

## 4. Hodge capacities and independent Dwork coverage

The rational projector P is computed by averaging H and removing the g-invariant part. At Fermat the primitive basis consists of residue characters a_i in {1,...,5}, sum a_i=0 mod 6. The character is trivial on H and nontrivial on g precisely when all generator dot products for H vanish and the dot product for g does not. The Hodge type is (5-q,q-1) for q=sum a_i/6. This is the residue description, and the Hodge numbers of the projector summand are constant along each connected smooth coefficient space: the projector acts on the Hodge bundles and is idempotent, so each rank is locally constant. The smooth polynomial space is a nonempty irreducible open in the linear space, hence connected.

| Family | h(4,0) | h(3,1) | h(2,2) | h(1,3) | h(0,4) |
|---|---:|---:|---:|---:|---:|
| Triple K3 | 0 | 24 | 32 | 24 | 0 |
| Two-pair K3, pair rotation | 0 | 18 | 36 | 18 | 0 |
| Two-pair K3, singles rotation | 0 | 16 | 36 | 16 | 0 |
| Hesse cubic | 0 | 6 | 12 | 6 | 0 |

These are complex Hodge dimensions of the specified rational summands, not assertions that every mixed (2,2) direction is rational. The capacities cannot be added for different families or overlapping projector summands.

On the Dwork pencil, the full diagonal product-one group has order 1296 and all coordinate permutations act. A restricted character is determined by the six exponents modulo a common shift. Enumerate the orbits under permutations and conjugation, then test each route after permutation. The four routes cover ten of the twelve orbits. Besides all 545 noninvariant mixed blocks, they now cover the three pure orbits

| Pure representative | Blocks | Capacity |
|---|---:|---:|
| (1,1,3,4,4,5) | 180 | 360 |
| (1,1,2,4,5,5) | 180 | 360 |
| (1,1,3,3,5,5) | 30 | 90 |

The first of these is reached by the new singles rotation only. The other two already admit variants of the stage-32 geometry, but stage 32 did not apply that census to the pure blocks. The combined dimensions are 935 blocks, total cohomological dimension 2240, middle capacity 1390. The remaining pure orbit is the 360-block representative (1,2,3,3,4,5), still supplied by the earlier explicit cycle family II. The only omitted mixed orbit is the trivial character, dimension five, capacity one.

The rational sum of the covered blocks is contained in the finite sum of the rational projector images after permutations; the latter has geometric support by taking the finite union of the supports. Therefore every rational Hodge class in the covered sum is algebraic by the support lemma. Pure orbits have rational Hodge dimension equal to their cohomological dimension. No assertion about a complex character vector being itself rational is needed.

This is an independent geometric route for 810 of the previously constructed pure directions and all the earlier mixed directions. Combining with the previous construction for the remaining 360 pure directions gives the same candidate conclusion as stage 32 for the Dwork pencil, namely algebraicity of every noninvariant rational Hodge class. It reduces dependence on the more elaborate explicit pure-cycle calculations, but does not address the trivial character at special parameters. No new exact total rational rank on the two special fibers, and no new proof of the general Hodge conjecture.

## 5. Verification and references

    python3 coniveau_extensions.py
    python3 -m unittest discover -s tests -p test_coniveau_extensions.py -v

The six tests independently check full effective subgroup character enumeration, every quotient monomial by direct back-substitution, the four Hodge vectors, Fermat-model gradient ideals, residue phases on the complete intersections, complete orbit coverage and negative controls. They do not prove the relative support or specialization arguments. See Voisin's reference in section 2 and Garbagnati–Sarti, Symplectic automorphisms of prime order on K3 surfaces, J. Algebra 318 (2007), 323–350, arXiv:math/0603742, for related background on symplectic K3 actions. The proof here uses the elementary Hodge-theoretic coinvariant argument, not a classification of symplectic automorphisms. Independent expert review and a literature priority check are outstanding.
