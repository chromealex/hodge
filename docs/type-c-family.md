# Stages 19–20: a relative degree-12 surface realizing type C

## Result and scope

The missing type-C directions of the persistent primitive rational Hodge subspace of the smooth sextic Dwork pencil admit a new explicit relative complete-intersection construction. Its orbit spans 360 directions. Combined with the preceding 810 directions, the constructed rank is 1170, the full persistent primitive rank calculated earlier. This is a candidate proof for that persistent subspace, subject to independent review of the mathematical arguments and the earlier stages. It is not a proof of the general Hodge conjecture, nor of algebraicity of all extra Hodge classes on exceptional fibers.

## 1. The relative family

Write X_t in P^5 as F_t=x^6+y^6+z^6+a^6+b^6+c^6-6t xyzabc=0, with t^6 != 1. Work over C and fix d^2=-3. Choose r with

    r^3-3t^2 r-2=0.

The discriminant in r is 108(t^6-1). This gives a degree-three finite etale cover of the finite smooth parameter locus, including t=0. Define U=xyz, V=abc, P=y^3+z^3 and Q=a^4+b^4+c^4-a^2b^2-a^2c^2-b^2c^2. The surface S_(r,t) is the common zero locus of the three forms

    A1 = x^2-r yz,
    A2 = a^2+b^2+c^2,
    A3 = P+d(V-tU).

The complementary forms are

    B1 = x^4+r x^2 yz+(r^2-3t^2)y^2z^2,
    B2 = Q,
    B3 = P-d(V-tU).

Direct expansion gives

    F_t - (A1 B1+A2 B2+A3 B3)
      = (r^3-3t^2r-2)(yz)^3+(d^2+3)(V-tU)^2.

Thus S is contained in X_t. Both quadrics have rank three because r != 0. Their affine cones are integral, and their product, over C, is integral. A3 is not identically zero on their product: at (x,y,z,a,b,c)=(0,1,0,0,0,0) it equals 1. Hence A1,A2,A3 form a homogeneous regular sequence on every fiber. S is a projective surface of degree 2*2*3=12. Its fibers have the common Koszul resolution, giving flatness by the fiberwise regular-sequence criterion. Their fundamental cycle classes (with scheme multiplicities) are locally constant in the pulled-back cohomology local system.

This construction differs from the earlier cubic-square special-fiber ansatz: the parameter r varies over an etale cover of the whole smooth locus.

## 2. Exact Fermat rank

Use the complete-intersection residue formula of R. Villaflor Loyola (Periods of complete intersection algebraic cycles, arXiv:1812.03964). Up to a common nonzero scalar, the primitive class is the degree-12 determinant of the Jacobian of (A1,B1,A2,B2,A3,B3), taken modulo the Jacobian ideal.

At t=0 choose r^3=2. With the indicated row order, its reduction modulo (x^5,y^5,z^5,a^5,b^5,c^5) is

    432 d [r x^3(z^3-y^3)+r^2 x(yz^4-y^4z)]
          [a^4b^2-a^4c^2-a^2b^4+a^2c^4+b^4c^2-b^2c^4].

The 24 distinct terms are nonzero. After adding one to each exponent to obtain the Fermat character, 12 have multiset (1,1,3,4,4,5), and 12 have multiset (1,2,2,3,5,5). Each has 180 distinct ordered permutations. The full Fermat diagonal group separates the one-dimensional eigenspaces; coordinate permutations therefore give an orbit span of exactly 360 complex dimensions, and hence rational dimensions, since the original cycle classes are rational.

Every such translate extends as an algebraic family. For g=diag(zeta_i) with zeta_i^6=1, put delta=product zeta_i. Then F_t(g x)=F_(delta*t)(x), so g S_(r,delta*t) lies on X_t over the corresponding pullback cover. Coordinate permutations act on each fiber. Choosing branches and transporting along any path from t=0 to a smooth parameter yields 360 independent rational cycle classes by flatness. This supplies all of type C, not merely the rank of a special fiber.

## 3. Second exact rank certificate at nonzero parameters

For t != 0 and t^6 != 1 the degree-12 Jacobian quotient has dimension 1751. Each relation x_i^5=t product_(j!=i) x_j gives a weighted edge between monomials. In the generic Laurent-parameter quotient, consistent connected components have one root each; inconsistent weight cycles kill their components. The program finds 1751 surviving roots. Every generically consistent component remains consistent at any nonzero specialization. The smooth complete-intersection Jacobian ideal has the same Hilbert function at all smooth parameters, so there can be no extra surviving component.

In the restricted character of (1,1,3,4,4,5), the two chosen monomial roots are

    (0,0,2,3,3,4), (3,3,5,0,0,1).

Transport the determinant exponents by the permutation (1,3,4,0,2,5) (zero-based). The sign of the volume form is irrelevant for the rank. The exact coordinates in this block are

    v(r)=(-432 d r, 432 d (r^2-2t^2)/t).

For two distinct roots r,s of the cover cubic, the determinant of their two vectors is

    186624 d^2 (r-s)(rs+2t^2)/t.

This cannot vanish at a nonzero smooth parameter: if rs=-2t^2, the third root q=-r-s satisfies rs-q^2=-3t^2 by Vieta, so q^2=t^2. Its cubic then gives q^3=-1, which implies t^6=1, a contradiction. Consequently any two distinct cover branches give rank two in this representative block. Diagonal product-one symmetries separate the blocks and coordinate permutations act transitively on the 180 type-C blocks. The rank lower bound is 360 at each nonzero smooth parameter as well. This is an independent rank calculation, in addition to the flat-family Fermat argument.

The finite-field checks are cross-checks, not the basis for the characteristic-zero conclusion: the representative minors at (p,t)=(37,3),(43,10),(103,6) are respectively 29, 1 and 34 modulo p.

## 4. Consequence and limits

Earlier families realize the other persistent types A, B and D, rank 810. The new family realizes type C, rank 360, disjoint at t=0 and after transport. Thus the rational span of the constructed persistent primitive cycle classes has rank 1170. Adding the algebraic ambient class h^2 gives 1171 persistent rational Hodge directions including the nonprimitive part.

If the preceding classification of all persistent Hodge classes is correct, this proves their algebraicity on every finite smooth fiber. Moreover, on the universal cover of the parameter locus, the countable set of rational flat classes outside the persistent subspace has proper analytic Hodge loci. In a one-dimensional base each is discrete, so outside a countable exceptional set every rational Hodge class is persistent. Subject to review of the prior census and the arguments here, the construction therefore gives the rational Hodge conjecture for very general members of this particular sextic pencil. It does not settle extra classes at exceptional parameters or arbitrary fourfolds. The known Fermat case itself is not a novelty claim.

Next: independently audit every step of the preceding classification and cycle-class formula, and investigate exceptional Hodge loci. Conduct a literature comparison before any priority or publication claim. No independent review or formal proof-assistant verification has yet been obtained.

## Reproduce

    python3 type_c_family.py
    python3 -m unittest discover -s tests -p 'test_type_c_family.py' -v

See also docs/cycle-constructions.md, docs/research.md, docs/type-c-periods.md, docs/projectors-elliptic-quotient.md and earlier handoffs.
