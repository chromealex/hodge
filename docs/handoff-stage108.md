# HODGE — stages 107–108: atypical period domains and a quantitative bound for the remaining Hodge locus

Base: 846818db6705924bdb8d31dcb9372f14a1250ae2.

## Scope

We returned to the ordinary invariant Hodge problem after the finite audit at stage 106. We looked for a pointwise special-value or Hodge-theoretic theorem and did not find one that decides either specified fiber. Instead we can obtain a rigorous quantitative strengthening of stage 78 using a recent external theorem, with a precise description of why it cannot close the pointwise gap. This is not a new exclusion of either test parameter.

## 1. Stage 107: the invariant-vector condition is an atypical intersection

Let S be the smooth sextic Dwork parameter curve t^6 != 1. Write V for the rational primitive diagonal-invariant degree-four VHS, Tate-twisted by (2), and L for its full integral lattice obtained by intersecting the rational summand with integral primitive cohomology modulo torsion. Let Q be its integral cup-product polarization. Its five weight-zero Hodge components have indices -2,-1,0,1,2, each of dimension one. Hodge-Riemann gives real signature (3,2) and positivity on the middle Hodge line. The polarization and lattice are flat.

Use the earlier rank-five geometric monodromy proof and audit (stages 37–40, 100, 106) as input. Its connected group is SO(Q), hence the generic special Mumford–Tate group is also SO(Q), by the standard monodromy inclusion and the polarization. This group is absolutely simple of type B2. If necessary pass to the finite etale cover killing the determinant character of monodromy; the connected group and local period calculations are unchanged.

The compact dual of the period domain consists of isotropic flags F^2 subset F^1 with dimensions one and two in V_C. These determine the remaining filtration by orthogonality. The maximal isotropic Grassmannian of two-planes in a five-dimensional orthogonal space has dimension 3: its tangent space at a two-plane is cut out by three symmetric bilinear conditions in the six-dimensional ordinary Grassmannian tangent space. Choosing a line in the two-plane adds one dimension. Thus the period domain D has complex dimension 4 (an open orbit in that flag variety). Equivalently the centralizer of the Hodge circle in the complex group is a maximal torus of dimension 2, and the flag variety dimension is (10-2)/2.

Let 0 != v in L_t be of Hodge type (0,0) at some point. Its norm is positive, so U=v^perp is nondegenerate, of dimension four and real signature (2,2). Keeping v Hodge is exactly the condition that F^1 lie in U_C. Indeed a weight-zero rational vector in F^0 is also in the conjugate F^0; the polarization identifies F^0 with the orthogonal complement of F^1. Conversely if F^1 is orthogonal to v then v belongs to F^0 and is Hodge by rationality.

The subdomain D_v through the point is an orbit of M=Stab_SO(Q)(v)=SO(U), acting trivially on v. Its compact dual consists of isotropic flags (line, maximal isotropic two-plane) in U_C, in the component of the original flag. The maximal isotropic Grassmannian now has dimension 1 (the tangent space has dimension 4-3), and the line choice adds 1. Hence dim_C D_v=2 and codim_D D_v=2.

For the application below we need D_v to be an actual Mumford–Tate subdomain defined by the tensor v, not just a flag incidence set. Here is the verification. Over C the group SO(U) has Lie algebra sl2 + sl2. The Hodge cocharacter in the standard four-dimensional representation has weights 2,1,-1,-2 in the first-index convention (the circle weights are twice these). In an orthogonal weight basis these are plus/minus e1 and plus/minus e2 evaluated at the cocharacter. The two A1 root pairs are e1+e2 and e1-e2, and both evaluate nontrivially, with absolute values 3 and 1. Thus the cocharacter has nontrivial projection to both simple factors. The same holds for the Hodge circle. Its conjugates by the identity component of M(R) generate a Zariski-dense subgroup of M: the Zariski closure of the normal subgroup they generate has Lie algebra an ideal, containing a nonzero projection in both simple factors, hence the whole Lie algebra. Here M(R)^0 is Zariski dense in M. Every Hodge circle in the component of the domain lies in M, and a very general one has special Mumford–Tate group M: for any proper Q-subgroup the locus of circles contained in it is a proper closed real-analytic subset (by the normal-closure argument), and there are countably many Q-subgroups. The Baire theorem, or the usual very-general Hodge group construction, then proves the assertion. Consequently D_v is the period subdomain of a Hodge structure with special Mumford–Tate group exactly the stabilizer of v inside the generic group, as required by Urbanik's Definition 1.9. This argument does not assume the actual Hodge group at t is the whole stabilizer; it may be smaller.

The period map of S has one-dimensional image, because its first Gauss–Manin derivative of the top residue is nonzero modulo the top filtration (stage 78). The Hodge locus of this fixed nonzero tensor is locally isolated, by the double-zero residue criterion and nonzero second derivative in stage 78. In particular the inverse image of the subdomain has a point component. Its codimension in the base curve is 1, strictly less than 2. Thus it is atypical for D_v. It is also atypical for its own Hodge datum, whose domain is contained in D_v. On an irreducible curve every strict special subvariety is a point, so this point is both maximal strict special and maximal atypical, with period dimension zero. No strict positive-dimensional special subvariety can contain it.

This explains the obstacle in using the geometric Zilber–Pink theorem: Baldi–Klingler–Ullmo, On the distribution of the Hodge locus, Inventiones 235 (2024), 441–487, https://doi.org/10.1007/s00222-023-01226-0, explicitly leaves isolated atypical points of zero period dimension outside its positive-dimensional conclusion. The current problem is precisely of that kind. The dimension computation by itself does not make the intersection empty; Fermat provides an actual intersection.

## 2. Stage 108: subpolynomial growth of bounded-norm exceptional fibers

Let E(B) be the set of parameters t in S(C) admitting a nonzero integral invariant Hodge vector v with Q(v,v)<=B. Stage 78 established that E(B) is finite for every B by CDK. We now strengthen that finiteness quantitatively.

External input: D. Urbanik, On the Complexity of Atypical Special Points, arXiv:2512.04491, v1 (4 Dec 2025), Definition 1.8, Definition 1.9 and Theorem 1.10. The HTML primary source was inspected at https://arxiv.org/html/2512.04491v1, sections 1.1–1.3. The theorem bounds the sum of degrees of isolated maximal atypical special subvarieties defined atypically by a period subdomain whose generic stabilizer is cut out by an integral tensor of degree at most r and polarization norm at most B, by O(B^epsilon) for every epsilon>0, assuming the generic adjoint group is Q-simple. We use its statement, not an independent proof of its Ax-Schanuel/Pila-Wilkie arguments. This is an application conditional on the cited preprint theorem.

Apply it to the polarized integral weight-zero VHS L(2) on S, or to the finite cover described above. All hypotheses were checked in section 1: smooth quasi-projective base, Q-simple generic adjoint group, and an isolated maximal atypical point defined atypically by D_v. In the definition of tensor degree take r=1, with the defining tensor v itself. Its polarization norm is Q(v,v), the actual integral cup form, not the coordinate height of an arbitrary rational basis or the discriminant of a putative endomorphism field. Since points on a complex algebraic curve have degree one in the chosen compactification, counting their degrees is counting points. Every t in E(B) is included in the theorem's counting set. If a finite cover was used, each such t has at least one lift with the same integral norm, and counting lifts bounds the number downstairs.

Therefore, for every epsilon>0,

    #E(B) = O_epsilon(B^epsilon).

The implied constants may depend on the VHS and epsilon. This is a new application in this project, not a claim of a novel general counting theorem. It bounds all smooth complex parameters, including those approaching the deleted singular fibers. It is stronger than the old separate finite bounds and does not use a spin comparison or arithmetic potential Tate assumption.

For example, the number of parameters with an invariant integral Hodge vector of norm <=B grows more slowly than any prescribed positive power of B. If the locus is infinite, the ordered minimal positive norms must eventually grow faster than every fixed power of their index: if m_j is the j-th norm in nondecreasing order with parameters counted once, j<=C_epsilon m_j^epsilon. For any A>0 choose epsilon<1/A and conclude m_j/j^A tends to infinity. This is a rigorous consequence about the sequence if infinite, not a computation of any of its entries.

There is NO uniform upper bound for the minimal norm at a specified exceptional parameter here, and a subpolynomial count can still be unbounded. Neither the finite-height exclusion at stages 35–74 nor the Fermat integral norm 1944 can be combined with this count to prove either test point absent. The constant in the theorem is not a certified effective constant for this application.

## 3. Pointwise proof gap and decision

We also checked the current abstracts of Baldi–Binyamini–Urbanik, Algebraic Hodge generic points are dense (arXiv:2606.08882), and Kreutz, Absolutely special subvarieties and absolute Hodge cycles (arXiv:2111.00216). The former gives density and quantitative genericity, not a certificate for a prescribed parameter. The latter concerns a conjecture weaker than absoluteness and reduces the issue to special points; the abstract does not provide an unconditional theorem deciding these fibers. No claim is made to have audited those full proofs or all recent literature. No applicable special-value irrationality theorem for the two spin ratios was established.

The two parameters 1331/8 and 125/27 in the z=t^6 model still have unknown ordinary invariant Hodge rank (0 or 1). The previously verified arithmetic obstruction excludes algebraic invariant classes at both; the missing implication remains from ordinary rational Betti Hodge classes to geometric or arithmetic realizations. It would also suffice to establish a genuine pointwise transcendence statement. A new bound on the number of possible Hodge points is not such a theorem.

Accordingly no new numerical period search is justified as a proof step. A subsequent substantive attempt should concentrate on either a new pointwise period theorem or a geometric argument for absoluteness/algebraicity that does not assume the missing assertion. If neither can be established, the correct research status is open.

## Verification

The domain dimension and normal-closure argument were derived directly. No executable files changed, no numerical experiment or regression run performed. External source statements were checked as described; independent review remains necessary. The previous conditional noninvariant rank account is unchanged. No general Hodge conjecture proof, counterexample, or novelty claim.

Files: this handoff and README.
