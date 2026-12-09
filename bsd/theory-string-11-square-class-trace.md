# BSD-STRING-11 — explicit common cover, vanishing trace and square-class criterion

Base 9a143fe7558171822ed4cca2bf3616e2c9158e35. This stage constructs an actual ramified common cover meeting the geometric filter of STRING-10, proves its action on the desired holomorphic volume form is zero, and establishes an exact function-field criterion for the entire class of multiquadratic pullback constructions. No successful CM correspondence or new BSD arithmetic result.

## 1. Setting

Let k be a characteristic-zero field of definition of a fine modular curve C and its elliptic family; one may work over a number field or over C. Write the generic family in Weierstrass form v²=m(x), with separable cubic m over k(C), so the generic Kuga–Sato function field is

    F0 = k(C)(x1,x2)
    F = F0(sqrt(m(x1)),sqrt(m(x2))).

If starting from a coarse level, first pass to a fine modular cover; a zero trace on that cover stays zero after pushforward to the original threefold. No converse descent of a nonzero trace is assumed. The CM curve is E34: y²=g(x)=x(x-34)(x+34), and A=E34³. The invariant volume form is omega=dx1/y1 ∧ dx2/y2 ∧ dx3/y3 (the harmless conventional factor 1/8 omitted).

## 2. A concrete common cover

Choose any nonconstant rational function t on C. Define the dominant generically finite rational map Y→(P¹)³ by

    (x1,x2,x3)=(x1,x2,x1+x2+t).

Dominance and generic finiteness follow because t is transcendental over k, k(C)/k(t) is finite, and x1,x2 are independent variables over k(C). Pull back the finite degree-eight coordinate map A→(P¹)³. The resulting extension of F is

    L=F(sqrt(g(x1)),sqrt(g(x2)),sqrt(g(x1+x2+t))).

We show its degree is exactly eight, even after extending the generic base to an algebraic closure of k(C). Nonisotriviality implies that at least one of the three distinct constants b in {0,34,-34} is not a root of m: otherwise m is a scalar times g and the geometric generic elliptic curve is isomorphic to E34. In the rational function field in x1,x2, use the three valuations along x1=b, x2=b, and x1+x2+t=b. Their parities on the three g-functions form the identity matrix and they have parity zero on both m-functions. Distinct linear prime divisors give these parity statements directly, with no numerical search. By elementary Kummer theory the kernel of F0*/F0*²→F*/F*² is the span of the two m-classes. The three g-classes are therefore independent modulo that kernel. Hence [L:F]=8; the same proof over the algebraic closure of k(C) proves geometric generic connectedness/integrality.

Take a smooth projective resolution Z of the main graph of this pullback, with maps p:Z→Y and r:Z→A. Resolution is available in characteristic zero; normalize first if desired. Both maps are generically finite dominant: p has degree eight; r is dominant since the inclusion of k(A) given by x3=x1+x2+t and the independent variables extends to L, and the dimensions agree. This is a genuine algebraic common cover, not a proposed analytic correspondence.

## 3. It satisfies the earlier geometric filter

Over the geometric generic base point, the image of the surface fiber in A is the closure of x3=x1+x2+t. In (P¹)³ this equation has multidegree (1,1,1); homogenizing introduces no boundary divisorial component because points with exactly one coordinate infinite do not satisfy the equation. Its preimage under the finite coordinate map of A is an effective ample divisor (pullback of O(1,1,1)). The square-class independence above, or just the corresponding independence of the three g-classes in the rational surface field, shows the preimage is generically irreducible. No further divisor component can lie over the boundary, by finiteness and the codimension-two boundary intersection. Thus its support is an irreducible ample surface. The image of the common cover's generic surface is dense in that surface, by the inclusion of function fields, and closed after projective resolution.

It cannot lie in a translate of a proper abelian subvariety of A: such a translate would have dimension at most two, and equality of surfaces would contradict ampleness (a translate of an abelian surface has zero top self-intersection, since a general distinct translate is disjoint). Consequently the differences of its points generate all A. By the disjoint Albanese-factor argument of STRING-10, q(S_generic)≥5. The finite normalization over the modular generic surface is ramified; in particular this example satisfies the necessary geometric conditions but they are not sufficient.

## 4. Why this explicit correspondence fails

The full deck group of L/F is (Z/2)^3. Flipping just the first square root fixes F, and acts by -1 on r*omega. In characteristic zero the trace of an anti-invariant vector is zero. On the smooth generically étale locus, the cohomological pushforward of a holomorphic top form is its field trace (sum over the sheets). Both forms extend holomorphically to the projective smooth models, so equality extends from that locus. Therefore

    p_* r*omega = 0.

The projected map on W is zero by Hodge type and conjugation. This is an exact vanishing theorem for this explicit candidate, not an inconclusive numerical test.

## 5. Exact trace criterion for arbitrary coordinate pullbacks

Let Y be any smooth projective threefold over a characteristic-zero field, F=k(Y), and let u1,u2,u3 be algebraically independent rational functions on Y defining a dominant generically finite rational map to (P¹)³. Put a_i=g(u_i), L=F(sqrt(a1),sqrt(a2),sqrt(a3)), choosing one field component of the pullback if it is disconnected. Let d=[L:F]. On a smooth projective resolution of that component the pullback of the CM volume form is

    (du1∧du2∧du3)/s,    s=sqrt(a1)sqrt(a2)sqrt(a3).

The numerator is a nonzero rational top form over F by separability and dominance. The denominator s transforms under the product sign character of Gal(L/F). Thus the trace on this component is exactly

    Tr(L/F)(r*omega) = 0                   if a1*a2*a3 is not a square in F;
    Tr(L/F)(r*omega) = d*(du1∧du2∧du3)/s   if a1*a2*a3 is a square in F.

Indeed s²=a1*a2*a3; s belongs to F exactly in the second case. If not, some automorphism changes its sign. If it does belong to F, the trace is multiplication by d. Different components can have opposite signs; this criterion is for a chosen integral component, not the sum of all components. Hence the total cycle of a disconnected pullback must not be used indiscriminately. The nonzero form in the second case automatically extends holomorphically on Y by proper pushforward; this is a geometric consistency constraint.

This criterion tests the actual holomorphic map to H^{3,0}(Y). On the original Q-defined Y of STRING-09, if a correspondence is defined over a number field, nonzero on W and its image in the intended f-isotypic realization are separate issues whenever several constituents occur. The latter must be checked, or proved via the appropriate Galois-isotypic identification and descent. We do not claim that a nonzero trace on an arbitrary fine cover necessarily survives pushforward to the original Y or the f-projector.

## 6. The reduced construction target

The square relation is precisely a rational lift of the three coordinate functions to the double cover

    w²=g(u1)g(u2)g(u3).

The function field of this cover is the invariant field of A under the even-sign subgroup (the kernel of the product sign character). This follows by degrees and the invariant generator w=y1*y2*y3. Therefore a dominant rational map from Y to this quotient would produce a chosen pullback component with nonzero volume trace. Conversely any successful pullback of the present type requires such a rational lift. The quotient is a familiar Kummer-type construction; it is not itself a newly constructed rational map from Y. The problem of finding the map is open here.

A necessary divisor-parity filter for a square relation is that the sum of the three valuations be even at every prime divisor of Y; it is not in general sufficient (unramified square classes and constants can remain). In particular independent coordinate matching, as in Section 2, fails before any arithmetic calculation. This identifies the type of correlation needed: the branch characters must cancel in product, not simply ramify horizontally or raise irregularity.

## 7. Exact checks, prior art, handoff

The accompanying script exhaustively verifies the sign-character trace criterion for every subspace H of (F2)^3, including disconnected-pullback component ranks, and tests the explicit parity witness on sample generic specializations via exact integer arithmetic. The computations check the finite sign model and valuation pattern, not the existence of a dominant rational lift. The proof uses elementary Kummer theory, trace and standard geometry. Cynk–Hulek, *Higher-dimensional modular Calabi–Yau manifolds* , indexed excerpt discusses product quotient constructions and refined Kummer constructions with CM automorphisms; Perissinotto–Perucca, *Kummer Theory for Multiquadratic or Quartic Cyclic Number Fields*, DOI 10.2478/udt-2022-0017, indexed abstract is general Kummer background. No PDF full text consulted. The explicit failed cover, its verified geometric filter, and the precise trace criterion in this application are specialized deductions; novelty unverified. No referee review, no nonzero CM cycle, no Sha closure or BSD proof. Next step: seek rational functions on Y with correlated branch divisors satisfying the exact square relation; verify nonzero f-projected trace separately, or pursue independent arithmetic if no construction emerges.
