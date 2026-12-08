# Independent check of the constructed rank (1170) and of type C at t != 0

Status: independent recomputation. Not externally reviewed.

    cd verification
    python3 cycle_span.py
    python3 -m unittest test_cycle_span -v

`cycle_span.py` rewrites the three surface families from their equations in
docs/cycle-constructions.md and docs/type-c-family.md. It imports only
`persistent_census.py` from this directory.

## 1. Equations

The script checks F_t = A1B1 + A2B2 + A3B3 for families I, II and C. It does this modulo each family's parameter relation, both at t = 0 and with t symbolic:

- I: lambda^2 - 2t lambda + 1;
- II: alpha^6 - 2t^3 alpha^3 + 1, i^2 + 1;
- C: r^3 - 3t^2 r - 2, d^2 + 3.

## 2. Rank at the Fermat point

At t = 0 the Jacobian ring is C[x]/(x_i^5), and the monomial x^e is the Fermat character a = e + 1. By Villaflor Loyola's formula (arXiv:1812.03964), the primitive class of each surface is a fixed nonzero multiple of det Jac(A1,B1,A2,B2,A3,B3). The script expands these determinants exactly. It then evaluates them at every branch of the parameters modulo a prime ideal over p = 109, where all the parameter polynomials split into distinct roots.

**Symmetries used.** The script uses every coordinate permutation. It also uses every g in mu_6^6. If g has product delta, it maps the family member over delta*t into X_t, so g.S is again a flat family of surfaces on the pencil. At t = 0, g acts on e_a by the character a. Distinct Fermat characters are distinct torus characters. So the C-span of the orbit of a class contains every e_a on which the class has a nonzero coefficient. A coefficient that is nonzero mod p is nonzero in characteristic 0.

| family | Fermat characters reached |
| --- | --- |
| I (degrees 2,2,3) | 90 |
| II (degrees 1,3,2) | 720 |
| C (degree 12, cubic cover) | 360 |
| union | **1170** |

All 1170 reached characters lie in the pure (2,2) blocks of PERSISTENT-CENSUS.md. **No** character outside them is reached, which is a nontrivial consistency check, because persistent classes cannot have such components. So the constructed classes span exactly the persistent subspace: rank at least 1170 from the support, and at most 1170 from the census. Rank is constant along the flat families, so it is 1170 on every smooth fiber.

Note: with only W and the permutations (no torus elements of product != 1), the rank would be 1110. The torus elements are part of the construction, as in docs/type-c-family.md, section 2.

## 3. Type C at t != 0, over Q(t)

In the W-block of e0 = (3,3,0,4,2,0), the degree-12 Jacobian ring of F_t has exactly 3 monomials and exactly one relation: b^5 = t*xyzac, that is x^(0,0,3,1,5,3) = t x^(1,1,4,2,0,4). So the quotient is 2-dimensional, with basis u = x^e0 and w = x^(1,1,4,2,0,4). The class of S_r has coordinates

    (-432 d r,  432 d (r^2 - 2t^2)).

For two roots r, s, the determinant is 186624 d^2 (r-s)(rs+2t^2). The script computes

    Res_r( Res_s(s^2+rs+r^2-3t^2, rs+2t^2), r^3-3t^2 r-2 ) = 16 (t^6-1)^2,

so rs + 2t^2 = 0 forces t^6 = 1. This gives rank 2 in this block on every smooth fiber, t = 0 included. The repository's v(r) differs by a basis rescaling by t, which explains its 1/t. Coordinate permutations act transitively on the 180 type-C blocks. This is a second proof of the type-C rank, independent of transport from t = 0.

## Remaining assumptions

- Villaflor Loyola's formula: the class is a nonzero constant times the determinant. It is used as published, and its hypotheses (smooth X, complete intersection surface) were checked for these families in the docs.
- Flatness and transport of the families (docs/cycle-constructions.md, docs/type-c-family.md). These were not re-derived here.
