# HODGE — stages 83–84: bounded divisor complexity and a uniform arithmetic coniveau obstruction

Base: 21944802e378af2fcebb0aef5398c6a751e4d428 (stage 82; descendant of the requested stage-80 commit).

Proof-first. The following arguments use the relative Gysin vanishing proved in stage 82 and standard characteristic-zero resolution and spreading. No search over period coefficients, divisor equations or lattice heights is performed. The ordinary invariant Hodge rank at the two arithmetic test fibers is still unknown.

## 1. Stage 83: finite support of bounded-degree geometric coniveau

Let S be the smooth parameter line t^6 != 1 of the sextic Dwork family X/S, h the hyperplane class, and V the primitive diagonal-invariant weight-four rational variation. For an integral normal divisor D in |O_Xt(k)|, let f:T -> X_t be the composite of a projective resolution of D and its inclusion. Define

    N(D) = image(P_inv,prim f_* : H^2(T,Q)(-1) -> V_t).

The definition is independent of the chosen resolution: a common projective smooth resolution R dominates two resolutions. For a proper birational map g:R->T between smooth projective threefolds, g_*g^*=id on H^2 by degree-one push-pull. Thus the image of f_* equals the image of (f g)_*. Apply this to both resolutions. The projector is the rational algebraic primitive projector followed by diagonal averaging; it is self-adjoint.

Theorem. For every integer k>=1, the set F_k of complex parameters for which some integral normal D in |O_Xt(k)| has N(D) != 0 is finite and contained in Qbar. This concerns the full projected Gysin image, not just its rational (2,2) classes.

Proof. Work first over K=Qbar, with its fixed embedding in C. The degree-k section spaces form a vector bundle E_k over S: the ambient hypersurface exact sequence identifies them with degree-k homogeneous polynomials modulo multiples of the defining sextic, and the rank of this quotient is constant. The projective bundle B_k of lines in E_k parameterizes the nonzero sections up to scalar. Its universal zero divisor W -> B_k is projective and flat, since its equation restricts to a nonzero divisor on each integral smooth X fiber (the relative effective Cartier divisor criterion). Each fiber has dimension three. The geometrically integral, geometrically normal fiber locus is constructible by the standard constructibility theorems for geometric fiber properties in finite presentation; equivalently stratify first by flatness and use openness of geometric integrality and normality in the proper flat setting. Denote the resulting finite-type constructible locus by B^n_k. All of these constructions are over K, and the geometric fiber conditions commute with algebraically closed field extension.

We claim that B^n_k admits a finite disjoint stratification by smooth irreducible locally closed K-varieties U_j such that over each U_j the universal divisor admits a projective map T_j -> W_Uj with T_j -> U_j smooth projective of relative dimension three and every geometric fiber a projective birational resolution. Here this means a proper birational map from a smooth variety; no fixed choice of exceptional configuration is required.

To see this, start with an irreducible locally closed piece of B^n_k, replace it by its reduced structure, and resolve the geometrically integral generic fiber W_eta over the characteristic-zero function field. Hironaka resolution can be taken projective over W_eta; it has a smooth geometrically integral source and is an isomorphism over a dense open of W_eta. Spread the projective embedding, the morphism and the inverse over that open to some nonempty open of the piece, by finite presentation. Shrink the base so that the source is smooth (its nonsmooth locus has closed image by properness), with geometrically integral fibers of dimension three, and so that the source and target opens over which the morphism is an isomorphism are nonempty in every geometric fiber. The latter follows by constructibility of the images of these opens and their containing the generic point. Since the fibers are integral, the opens are dense; each fiber map is therefore birational. Shrink once more to a smooth base. All the removed loci have lower dimension; repeat on their finitely many irreducible locally closed pieces. Noetherian induction, or induction on dimension with finitely many components at each step, terminates. This argument does not assert a global simultaneous resolution or that a resolution of the total space automatically resolves every fiber.

Base change to C. Each U_j remains smooth and irreducible, hence analytically connected. The family of maps f_j:T_j -> X_Uj gives a morphism of rational variations

    P_inv,prim f_{j,*}: R^2(T_j/U_j)_* Q(-1) -> V|_Uj,

where the notation denotes degree-two fiber cohomology. Its rank is constant on U_j(C), since it is a morphism of local systems. If U_j -> S is nonconstant, stage 82, section 2 proves the whole image is zero by cyclicity of the five invariant Gauss-Manin derivatives. If U_j -> S is constant, its image is a single K-valued point, because the morphism is defined over the algebraically closed K. Only finitely many such strata exist. Every D in the theorem belongs to one of these strata after base change to C, so its image is zero except possibly at this finite set. This proves the theorem. More precisely F_k is the union of the images of exactly those constant strata on which the projected map has positive rank. This last assertion is independent of the chosen stratification by resolution independence.

For a fixed stratification one could identify the nonzero-rank vertical strata by computing the rank of the corresponding algebraic de Rham Gysin map at one K-point of each stratum, using comparison. We do not implement resolution, stratification, or de Rham rank computations here and do not claim an explicit list or quantitative bound on F_k.

The stage-80 containment theorem and strict transforms give a useful exhaustion. Let E_alg denote the parameters where the primitive invariant algebraic subspace is nonzero. Let E_geom be the parameters where some N(D) is nonzero. Then

    E_alg subset E_geom = union_(k>=1) F_k subset Qbar.

For any k, the parameters with a detecting normal divisor of degree at most k belong to the finite union F_1 union ... union F_k. If E_alg is infinite, the minimum such degree needed to detect an invariant algebraic class is unbounded on E_alg (where it is finite by stage 80). This is an existence theorem for a degree bound on the number of possible parameters, not a bound for the degree needed at an individual parameter. Unlike the stage-78 Hilbert-polynomial statement for surfaces, the present bound fixes only the degree of the containing divisor and allows arbitrary Weil divisor complexity and arbitrary singularities of that containing divisor. It also excludes non-Hodge Gysin contributions on the complement.

## 2. Stage 84: consequences for nodal sections and arithmetic fibers

### A. A uniform lower bound for nodal detectors

For k>=1, a set of n<=k+1 distinct points in projective space imposes independent conditions on degree-k homogeneous polynomials: for each point q choose n-1 linear forms, one vanishing at each other point but not at q, and multiply them by a power of an additional linear form nonzero at q to reach degree k. This yields a section zero at all other points and nonzero at q. Restricting these sections to X_t gives surjective evaluation onto the direct sum of the line fibers at the points.

Apply the node-dependence necessity in stage 82. In fact its argument proves N(D)=0 whenever evaluation is surjective, not merely failure to detect a rational Hodge vector: the equisingular deformation and relative Gysin vanishing apply to the entire image. Thus any integral nodal divisor of degree k with N(D) !=0 has at least k+2 distinct nodes. No sufficiency claim is made for larger or dependent node sets.

### B. A conditional arithmetic strengthening: exclusion of all projected geometric coniveau

Fix a smooth parameter t0 in Qbar. Suppose the connected l-adic algebraic monodromy group on the five-dimensional normalized invariant primitive representation is SO(5) in its standard representation, as asserted by the arithmetic certificates in stages 37–40 for the two test parameters. Here the group means the identity component of the Zariski closure of the arithmetic Galois representation, not the geometric monodromy group of the family. We use this as a hypothesis and do not reverify those certificates in this stage.

Claim. Under this hypothesis, N(D)=0 for every complex integral normal ample divisor D on X_t0, in every degree, even if D and its resolution are not originally defined over Qbar.

Proof. If a complex divisor D gave a positive-rank image, use the stratification argument of section 1 restricted to the fixed fiber t0. In the smooth irreducible stratum containing D there is a Qbar-point (nonempty varieties of finite type over an algebraically closed field have closed rational points). The projected Betti map has constant rank on that stratum, so this algebraic point has a positive-rank projected image as well. The corresponding divisor, resolution and map descend to a number field L containing t0, the relevant roots of unity and the finitely many coefficients of the objects. The projector is defined over such a field by its explicit diagonal averaging and hyperplane projection formula. Betti-etale comparison, compatible with the Gysin map and the projector, identifies the rank with that of the l-adic Galois-equivariant map after extension of coefficients. Its image is a nonzero invariant subspace for Gal(Qbar/L). Finite extension of a number field leaves the identity component of the Zariski closure unchanged (the new subgroup has finite index). The standard representation of connected SO(5) in characteristic zero is absolutely irreducible, so the image must have rank five.

This is impossible by Hodge types: H^2(T)(-1) has only types (3,1), (2,2), (1,3), whereas V has additionally nonzero (4,0) and (0,4) components. A morphism of pure rational Hodge structures has image of rank at most three here, since each invariant middle Hodge component has dimension one. This contradicts rank five and establishes the claim.

The hypothesis therefore excludes the entire projected lower-dimensional geometric contribution, not merely projected algebraic surface classes. It makes no assumption that arbitrary rational Betti Hodge classes are absolute or Galois-invariant. In particular it cannot be applied directly to a hypothetical ordinary rational Hodge vector to derive that the vector is zero. Such a step would require an algebraic support or a comparison theorem not established here.

By the detection criterion of stage 82, if such a t0 nevertheless has a nonzero ordinary invariant Hodge vector, that vector cannot have nonzero pullback to any resolved integral normal ample divisor. It would be a counterexample to the Hodge conjecture on that fiber. The conditional implication does not show that such a vector exists; the ordinary invariant Hodge rank remains unknown.

## 3. Status and next proof obligation

The finite support theorem depends on the stage-82 relative vanishing and the standard resolution/spreading theorems. The node bound is elementary once that vanishing is accepted. The fixed-fiber arithmetic strengthening explicitly depends on the earlier connected arithmetic SO(5) certificates, which were not independently checked. No additional Hodge rank, effective list of parameters, or general conjecture proof is obtained. The bounded-degree results alone cannot cover all k by a finite bound. Independent mathematical review is required; no priority claim.

Next proof-first goal: find a genuinely new implication from the ordinary rational Hodge condition to geometric coniveau (or a direct proof that the special invariant Betti Hodge line has no rational vector). Finiteness of every bounded geometric complexity stratum does not imply equality of the ordinary Hodge and algebraic loci. Do not turn this reduction into an unbounded enumeration or assume absolute Hodge classes without proof.

References used: Hironaka's characteristic-zero projective resolution theorem; standard constructibility of geometric fiber properties, generic smoothness and finite-presentation spreading; Stacks Project, Limits and morphisms of finite presentation (https://stacks.math.columbia.edu/tag/01ZB), Generic flatness stratification (https://stacks.math.columbia.edu/tag/0H3Y). The linked Stacks sections were consulted for the general finite-presentation and stratification framework, not as statements of the new Gysin theorem. The rank comparison uses standard Betti-etale comparison and proper pushforward compatibility.

Files: this handoff and README summary only. No executable code or data changed. No numerical experiment, regression or CI run was performed or claimed.
