# BSD-STRING-12 — rank-two square classes, modular parity and addition-law obstruction

Base f860dbb1acb6ec63f09b6bad2ce30ebc5f26be32. We tried to solve the square relation of STRING-11 using elliptic addition and separated coordinates. The result is a rigorous obstruction and a narrower degree-four construction target, not a solution of that relation or BSD.

## 1. Setting

Work over C first (necessary conditions therefore also apply over number fields). Let Y be a smooth projective model of the fiber square of the universal elliptic family over a fine modular curve C, with function field F=C(Y), B=C(C). The smooth generic fiber is M×M, M a nonisotrivial elliptic curve over B. The base is geometrically integral and the generic fiber geometrically connected. Let E=E34, g(x)=x³−1156x. Assume u1,u2,u3 in F are algebraically independent over C and

    g(u1)g(u2)g(u3)=w²,  w in F*.

This is precisely the square criterion for a nonzero top-form trace on a chosen pullback component in STRING-11. No claim that all correspondences are of this pullback type.

## 2. A coordinate cannot factor through the modular base

Suppose u3 belongs to B (permutations give the other cases). Independence implies u3 nonconstant, and u1,u2 algebraically independent over B: otherwise, since B is finite over C(u3), their combined transcendence degree over C is at most two.

Pass to the finite base extension B'=B(sqrt(g(u3))), allowing the trivial extension, and take its smooth projective curve D. The equation gives

    (w/sqrt(g(u3)))²=g(u1)g(u2).

It defines a rational map from the base-changed threefold to the fixed smooth Kummer K3 surface K=Km(E×E), birational to v²=g(x)g(y). This map is dominant on the generic surface fiber by independence. The Kummer has a nonzero holomorphic 2-form, descending the product of the invariant 1-forms from E×E. Indeed simultaneous inversion preserves that form, and it extends over the minimal resolution of the sixteen ordinary double points.

Resolve the rational map and source to get a smooth projective threefold mapping to K and over D. The pullback of its holomorphic 2-form is a global holomorphic 2-form. Birational invariance of holomorphic forms gives a global holomorphic 2-form on any smooth projective model of the base-changed modular threefold. On general smooth modular surface fibers its restriction is nonzero: a dominant generically finite rational map between surfaces in characteristic zero pulls a nonzero top form back nontrivially; this can be checked on the open étale locus. Blow-ups used to resolve the map do not affect that nonzero form on the smooth original surface.

But the restrictions of any global 2-form to smooth fibers give a monodromy-invariant section of R² of the fiber-square family. Its Hodge type is (2,0). The modular monodromy, including after any finite base change, is Zariski dense in SL2, as proved in STRING-10. By Künneth, R² consists of two determinant lines and V⊗V, V the standard two-dimensional local system. All three invariant lines have type (1,1); the Sym²V part has no invariants. Hence the restriction of the global holomorphic 2-form to each smooth fiber must be zero. Contradiction.

Thus none of u1,u2,u3 belongs to B. The same proof works after an arbitrary finite modular base change. It does not exclude arbitrary non-fiber-preserving dominant maps to the threefold quotient.

## 3. No individual square class can vanish

Suppose g(ui)=s² in F. Then (ui,s) defines a rational map Y→E. On the geometric generic fiber M² this is a rational map to an abelian variety, hence extends to a morphism, which after translation is a homomorphism of abelian varieties. Since M is nonisotrivial it is not isogenous to the constant E, and Hom(M²,E)=0. Thus the rational map is constant on the geometric generic fiber. Geometric integrality implies B is algebraically closed in F; therefore ui belongs to B. Section 2 excludes it.

Write ai=[g(ui)] in the F2-vector space F*/F*². We have a1+a2+a3=0 with all three nonzero. Any equality between two would force the third to be zero. Consequently the three are distinct and span exactly a two-dimensional subspace. By Kummer theory the associated pullback field has degree exactly four:

    [F(sqrt(g(u1)),sqrt(g(u2)),sqrt(g(u3))):F]=4.

Its Galois group is the full even-sign subgroup of (Z/2)^3. This is a necessary condition on the coordinate-pullback strategy, not on all possible correspondences. The preceding degree-eight failed construction cannot be repaired merely by forcing a single factor to be square, or by pairing two equal square classes.

## 4. More precise modular parity for functions of the two x-coordinates

Use F0=B(x1,x2) and F=F0(v1,v2), vi²=m(xi) for the modular Weierstrass cubic m. Suppose ui all lie in F0. The independent square classes [m(x1)], [m(x2)] follow from their distinct simple horizontal/vertical prime divisors (or over an algebraic closure of B). The kernel of restriction F0*/F0*²→F*/F*² is their span. Thus

    g(u1)g(u2)g(u3)=m(x1)^e1 m(x2)^e2 h², h in F0*, ei in {0,1}.

In fact e1=e2=1. Let sigma_i be inversion on the ith modular elliptic factor. All global holomorphic 3-forms on Y are anti-invariant under each sigma_i: its quotient is birational to P¹ times the modular elliptic surface, which has no holomorphic 3-forms. To justify the invariant statement, an invariant holomorphic top form descends through a generically finite involution to the smooth quotient model: resolve equivariantly and use the normalized trace of holomorphic forms under the proper generically finite morphism. The trace is holomorphic, and pullback of its half recovers the invariant form on the dense étale open. Birational invariance then applies to the ruled quotient.

By STRING-11, the assumed square relation and independence imply that du1∧du2∧du3/w is a nonzero global holomorphic 3-form, since it is a scalar multiple of the trace from a resolved smooth projective common cover. The numerator is invariant under both sigma_i, and w=±h v1^e1 v2^e2 transforms by (-1)^ei. Both exponents must be one. We have obtained the stricter identity

    g(u1)g(u2)g(u3)=m(x1)m(x2) h²     in B(x1,x2).

This is necessary; with independence it is also sufficient for the nonzero unprojected top-form trace on this fine-level Y. The f-projection and possible descent remain separate tasks.

## 5. Exclude separated-coordinate and elliptic addition recipes

Separated recipe: assume every ui lies in B(x1) or B(x2) (including B). Section 2 excludes base-only coordinates; independence requires both variables occur. One variable occurs exactly once among three functions, say x2 in u3. The preceding identity becomes

    (g(u1)g(u2)/m(x1)) · (g(u3)/m(x2)) = h².

Extend constants to the algebraic closure of B(x1). The first factor becomes a nonzero square, so the second is a square in that constant field's rational function field in x2. Equivalently all valuations of g(u3)/m(x2) are even over the algebraic closure of B; this implies it is a square there because a rational function on P¹ over an algebraically closed field with even divisor is a square. Thus over the geometric generic base, x=u3(x2), y=v2 sqrt(g(u3)/m(x2)) gives a nonconstant rational map M→E, impossible by nonisogeny. Hence at least one of the ui must mix both modular fiber coordinates, in the x-only ansatz.

Addition recipe: in a common multiquadratic extension, choose P1,P2 with x(Pi)=ui and y(Pi)=sqrt(g(ui)). Assume u3=x(P1+P2) in F and all three are algebraically independent. Since a1,a2 are distinct nonzero classes, an automorphism fixes P1 and negates P2. It must preserve u3, so x(P1+P2)=x(P1−P2). Equality of x-coordinates implies P1+P2=±(P1−P2), hence either 2P1=0 or 2P2=0, contradicting nonconstant coordinates. The same argument applies to x(P1−P2). Even without this obstruction, an addition recipe has differential rank at most two, because the third coordinate is algebraic over the first two, by the elliptic addition formula. No such recipe can produce a dominant map. This does not exclude more elaborate constructions with extra independent parameters and correlated branch divisors.

## 6. Handoff and priority

Next constructive target: solve the boxed identity of section 4 with at least one genuinely mixed rational coordinate, with the three target square classes nonzero and distinct in F. One may use the Legendre model after a finite level base change, but must check any transfer back to the original level and intended weight-four f constituent. No assumption of existence of a dominant rational map from Y to the rigid Kummer threefold.

Prior art actually consulted: Kumar–Kuwata, *Elliptic K3 surfaces associated with the product of two elliptic curves: Mordell–Weil lattices and their fields of definition*, Nagoya Math. J., HTML section 2.1, https://www.cambridge.org/core/journals/nagoya-mathematical-journal/article/elliptic-k3-surfaces-associated-with-the-product-of-two-elliptic-curves-mordellweil-lattices-and-their-fields-of-definition/A5C4A0F2BA2DD613BBA2A5B83181DB86 , gives the standard Kummer model (equivalent by v=t2*g(x)). Other ingredients are standard abelian variety rigidity, monodromy, trace of top forms, and Kummer theory. Novelty of the specialized combined obstruction is unverified; no comprehensive priority audit or external review. No numerical experiment required for the theorem. No new Sha closure, nonzero algebraic CM correspondence or BSD proof.
