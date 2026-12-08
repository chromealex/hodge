# HODGE — stages 77–78: constructive invariant cycle and finite special-locus theorems

Base: c42ac5342ec853845fde9054790ffddac4e5ac17.
Finite intersection certificate: 529a1440075828885afc3452694fe76e8c28e237.

Proof-first policy: no numerical period integration, no fit, no height search. The results here concern the sextic Dwork pencil, not arbitrary varieties. We distinguish direct geometric arguments, applications of established theorems, and an application conditional on the correctness of a June 2026 preprint. The two special non-Fermat fibers are not resolved.

## 1. Explicit invariant algebraic cycle at Fermat

Let X_t be the sextic fourfold sum_(i=0)^5 x_i^6 = 6t product_i x_i on S=A^1 minus {t^6=1}. Let G be the product-one diagonal group modulo the diagonal (order 1296), and let h be the hyperplane class. At t=0 take the plane

    L: x0=eta*x1, x2=eta*x3, x4=eta*x5, eta^6=-1.

Its G-orbit consists of the planes obtained by replacing the three ratios eta by eta*zeta^i, eta*zeta^j, eta*zeta^k, where zeta is a primitive sixth root and i+j+k is even. Necessity follows because the sum of each pair of exponents has the same parity as their difference. Sufficiency follows because once the differences are fixed, varying a common phase in a pair changes the sum by any even residue, so the product-one constraint can be achieved. There are 108 distinct planes. The group acts transitively on them.

Let A=(1/108) sum_[L' in orbit] [L'] as a rational codimension-two Chow cycle. It is G-invariant and A.h^2=1. Since h^4=6, the rational cycle

    alpha=A-h^2/6

has primitive cohomology class. Its self-intersection is computed as follows.

For another orbit plane, let k be the number of its three ratios equal to those of L. The intersection is empty when k=0 and is P^(k-1) when k>0. These are clean intersections of linear planes in a smooth hypersurface: the tangent intersection equals the tangent space to the linear intersection. For k=1 the transverse intersection contributes 1. For k=2 the excess line bundle has first Chern class -4h: N_(L/X) has total Chern class (1+h)^3/(1+6h), and the excess line is the quotient of N_(L/X) restricted to the common line by its normal line bundle in L', of degree 1. For k=3 the self-intersection is the second Chern number of N_(L/X), namely 21. Thus the respective intersection numbers are (0,1,-4,21).

The exact counts by k are (62,39,6,1). Indeed for k=2 the nonzero exponent must be even (2 choices, times 3 positions); for k=1 the two nonzero exponents have equal parity (2^2+3^2 choices, times 3 positions); for k=3 there is one triple; k=0 accounts for the rest. Hence

    L . A = (39 - 4*6 + 21)/108 = 1/3.
    A^2 = L . A = 1/3   (by G-invariance).
    alpha^2 = 1/3 - 1/6 = 1/6.

In particular alpha is nonzero. The integral algebraic cycle beta=108*A-18*h^2 has norm 1944. This is the norm of this particular integral class, not a claim that it is the primitive generator of the integral lattice.

At Fermat the primitive invariant Hodge structure has one complex line of type (2,2), so alpha spans its entire rational Hodge subspace. This explicit construction proves that every invariant rational Hodge class at Fermat is algebraic. It recovers a known case: the rational Hodge conjecture for the Fermat sextic is already known; no priority claim. It does not imply alpha deforms as a Hodge or algebraic class to t != 0.

Independent finite computation in the JavaScript tool checked the full product-one phase enumeration (6^5 choices before dividing by the diagonal) against the parity description and returned orbit 108, intersection counts 62,39,6,1, sum 36, primitive norm 1/6, integral norm 1944. The committed Node entry point implements the same finite certificate:

    node fermat_invariant_cycle.mjs

The Node CLI itself was not executed from a checkout. The finite computation is an exact check of the discrete intersection sum, not a substitute for the excess-intersection argument.

## 2. A local theorem: no nonzero invariant Hodge class persists

We give a short direct argument independent of the spin, finite-field and high-precision work. Write P=product x_i, F_t=sum x_i^6-6tP. The Jacobian ring R_t of a smooth fiber satisfies x_i^6=tP by multiplying the partial derivative by x_i. The product-one invariant monomials have all six exponents equal modulo six. In degree 6k, 0<=k<=4, they reduce to scalar multiples of P^k (including zero at t=0 for some monomials).

The invariant graded dimension is one in each of these degrees. To justify constancy, the six partial derivatives form a homogeneous regular sequence (smoothness in projective space means their only common affine zero is the origin), and transform by fixed characters of G. The equivariant Koszul resolution gives a graded character formula independent of t; at Fermat the invariant degree-6k space is spanned by the nonzero monomial P^k. For this computation one can work with the product-one subgroup before dividing by projective scalar phases; on these degrees the scalar acts trivially. The residue form is invariant because the product of the coordinate phases is one.

By the Griffiths residue description the primitive invariant block V has Hodge numbers (1,1,1,1,1), and the k-th derivative of the holomorphic residue period section omega_t has associated graded component a nonzero constant times P^k. In particular omega_t and its first derivative span F^3 V_t, and the second derivative has nonzero image in F^2/F^3.

On a simply connected neighborhood choose a nonzero rational flat vector v of V. Put f_v(t)=<v,omega_t>, using primitive cup product. Rationality implies that v is of type (2,2) iff f_v=f'_v=0 (orthogonality to F^3 and its conjugate). At any such point f''_v is nonzero because the (2,2) line is one-dimensional and its restricted polarization is nondegenerate. In detail the projection of omega'' to (2,2) is nonzero, v spans that line, and the other Hodge components pair trivially with v. Thus f'_v has a simple zero there, and the local Hodge locus is an isolated reduced point. It follows that no nonzero flat invariant Hodge section exists on any open subset of S. This also supplies a direct justification of the earlier double-zero criterion in stage 34, using no numerical period approximations.

The same argument at t=0 shows that the explicit nonzero class alpha of section 1 cannot remain Hodge on the pencil in any neighborhood; a variational argument transporting that particular class along this pencil is therefore unavailable. This is not a statement about deforming it along other families.

A countable simply connected cover of S(C) and the countability of each rational local system fiber show that the set E of parameters with a nonzero rational invariant Hodge class is countable: on each chart and for each nonzero rational section its Hodge locus is discrete, hence countable. No assertion that these points are defined over Qbar follows just from this observation.

## 3. Global finiteness for each fixed polarization-norm bound

Use the primitive invariant integral local system V_Z, the intersection of V_Q with primitive integral cohomology modulo torsion. This is a saturated full lattice in V_Q preserved by parallel transport, because the rational averaging projector and the primitive condition are flat. On V_Z(2) the cup product polarization is integral, flat, and positive definite on its rational weight-zero Hodge vectors. Do not confuse this actual cup product polarization with the scaled matrix H used in the earlier rational period basis.

For each positive integer B, consider the set E_B of t for which there exists a nonzero vector v in V_Z,t of Hodge type (0,0) after the twist and with Q(v,v)<=B. Cattani–Deligne–Kaplan, On the locus of Hodge classes, Theorem 1.1, says that the space of pairs (t,v) of integral Hodge vectors with this norm bound is an algebraic variety finite over S. This applies to our polarized integral VHS over the smooth algebraic curve. The zero section is an open-and-closed analytic component: locally the vectors are flat lattice labels and the CDK space is locally a finite disjoint union of analytic subspaces. Every nonzero point is isolated by section 2. A finite-type algebraic variety has finitely many isolated points (each is a zero-dimensional component). Therefore E_B is a finite set.

This global statement includes points approaching the deleted degenerations; it is stronger than finiteness on a compact subset of S by elementary local estimates. Also the locus where a nonzero prescribed rational vector becomes Hodge in any determination on the universal cover is finite, by Corollary 1.3 and the norm bound after multiplying by an integer. It does NOT prove that the union over all B is finite, give a uniform bound B for a minimal generator, or classify E_B effectively. In particular the existence of beta of norm 1944 at Fermat does not bound the norm of the minimal generator on another fiber. The theorem concerns polarization norm, not the coordinate heights of stages 36 and 72.

Reference checked in primary preprint arXiv:alg-geom/9402009, Theorem 1.1 and Corollaries 1.2–1.3, PDF p.2 (page image inspected); published as J. Amer. Math. Soc. 8 (1995), 483–506.

## 4. A separate theorem on the actual algebraic-cycle locus

Let E_alg be the set of parameters with a nonzero primitive invariant algebraic class. Then E_alg is contained in Qbar, and for each fixed surface Hilbert polynomial there are only finitely many parameters where a surface with that polynomial has nonzero primitive invariant projection.

Proof: the family X/S is defined over Q, as are the hyperplane class and the diagonal averaging correspondence (over Qbar each graph is defined individually; the average is defined over Q). The corresponding rational cohomology projector is

    P_inv,prim(v) = e_G(v) - (v.h^2/6) h^2.

If a linear combination of surface cycle classes has nonzero projection, at least one of its irreducible surface components has nonzero projection. Take such a surface Z at t, with its Hilbert polynomial. The corresponding relative Hilbert scheme is of finite type and projective over S, defined over Q. Its geometric irreducible components are defined over Qbar. On each connected complex component the top-degree cycle classes of the flat universal subscheme form a locally constant section of the pulled-back rational cohomology local system (the standard invariance of cycle classes in flat families). One can restrict to curves in the component and use specialization compatibility of cycle classes, including at a singular parameter of the Hilbert scheme. Lower-dimensional embedded components of the subscheme do not affect its top cycle class. Applying the flat projector preserves this constancy.

Choose a geometric irreducible component containing [Z]. Its projected class is nonzero everywhere on that component. If its map to S were dominant, every point of a nonempty Zariski open subset of S would then have a nonzero invariant algebraic class, contrary to section 2. Thus its image is a single point defined over Qbar, since the base is a curve and the component is defined over Qbar. This is t. For a fixed Hilbert polynomial, the relative Hilbert scheme has finitely many irreducible components, so only finitely many such t. The countable union over polynomials gives the claimed locus. No Hodge conjecture is used in this argument.

This also gives a precise limitation on a possible constructive argument over the whole family: invariant algebraic cycles that project nontrivially occur only in vertical Hilbert components. In particular, a relative family of cycles dominating S cannot generate the invariant primitive Hodge line. The proof does not show that every ordinary Hodge point lies in E_alg, even if it is algebraic over Q. It distinguishes the two loci rather than identifying them.

## 5. A positive family-wide consequence without a finite-height search

Combine the stage-76 Chow projector argument (conditional on the stage-50/52 geometric Chow identities) with section 2. At every t in S(C) outside the countable set E, all rational degree-four Hodge classes consist of the ambient algebraic class plus the noninvariant classes, which are algebraic by that argument. In every other even cohomological degree of a smooth hypersurface fourfold, weak Lefschetz and Poincare duality give a one-dimensional rational space generated by a hyperplane power, so the rational Hodge conjecture holds in those degrees. Thus the full rational Hodge conjecture holds on every very general smooth fiber, conditional only on the earlier noninvariant geometric input; the Fermat fiber is separately covered by section 1 and the same input (and is already known in the literature).

There is a further possible strengthening from a recent result: Baldi, Binyamini and Urbanik, Algebraic Hodge generic points are dense, arXiv:2606.08882 (7 June 2026). Its abstract states analytic density of algebraic Hodge-generic points for a quasi-projective family defined over Qbar. Our smooth projective family over S is of that kind. A Hodge-generic point of its cohomological variation has no new rational Hodge vector in the primitive invariant block, because the generic Hodge group fixes no vector in that Tate-normalized summand by section 2, and the flat projector is a Hodge tensor. Therefore, subject to the preprint theorem and the earlier noninvariant proof, the rational Hodge conjecture holds for an analytically dense set of algebraic parameters of this pencil. This is not a claim of density among rational parameters, nor an explicit identification of either z=1331/8 or 125/27. The theorem's primary abstract was checked, but its full PDF and HTML were inaccessible in this session; the complete theorem and proof have not been independently reviewed. Treat this density application separately as conditional on that external result.

The 2023/2024 result of Baldi, Klingler and Ullmo, On the distribution of the Hodge locus, concerns finiteness of positive-period-dimensional loci at high level and explicitly leaves the zero-period-dimensional atypical case outside its conclusion. It does not establish finiteness of E. Likewise the known algebraicity of Hodge loci over C does not prove that the isolated ordinary Hodge points are defined over Qbar or that their classes are absolute. No use of these unsupported implications is made.

## 6. Status and next proof obligation

Direct constructive result: explicit nonzero invariant algebraic cycle at Fermat, with exact intersection norm. Direct Hodge-theoretic result: the invariant Hodge locus is discrete for each nonzero flat vector. Established-theorem consequence: globally finitely many invariant Hodge points for each fixed integral polarization-norm bound. Algebraic-cycle locus consequence: actual nonzero primitive invariant algebraic classes only at algebraic parameters. Conditional on the stage-76 geometric proof: the rational Hodge conjecture on all very general Dwork fibers. Conditional additionally on the cited 2026 preprint: analytic density of algebraic fibers satisfying it.

The remaining task is to prove E=E_alg, or prove an exact theorem ensuring absence of a rational invariant Hodge vector at a specified fiber where arithmetic excludes algebraic ones. The two selected special non-Fermat fibers and the general Hodge conjecture remain open. No new finite-height computation was performed. No full historical regression, checkout-based Node run, or complete independent review of the earlier proofs. Next, study special-locus geometry or construct correspondences at special points, and do not infer algebraicity of the ordinary classes from CDK finiteness or from the global motivated comparison.

References:
- E. Cattani, P. Deligne, A. Kaplan, On the locus of Hodge classes, JAMS 8 (1995), 483–506, https://arxiv.org/abs/alg-geom/9402009.
- C. Voisin, Hodge loci and absolute Hodge classes, Compos. Math. 143 (2007), 945–958, https://arxiv.org/abs/math/0605766 (abstract and accessible excerpts checked; not a theorem asserting isolated Hodge points are absolute).
- G. Baldi, G. Binyamini, D. Urbanik, Algebraic Hodge generic points are dense, https://arxiv.org/abs/2606.08882 (abstract only; conditional application).
- G. Baldi, B. Klingler, E. Ullmo, On the distribution of the Hodge locus, Invent. Math. 235 (2024), 441–487, https://doi.org/10.1007/s00222-023-01226-0.
- More on G-flux and general Hodge cycles on the Fermat sextic, JHEP 06 (2024) 046, https://doi.org/10.1007/JHEP06(2024)046 (existing Fermat result; no novelty claim).
