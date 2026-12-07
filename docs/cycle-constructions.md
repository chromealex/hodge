# Stage 03–04: explicit complete-intersection surfaces

## Result and scope

The two families below give an algebraic-cycle span of rank 810 inside the
1170-dimensional persistent primitive rational Hodge subspace of the smooth
sextic Dwork pencil. Type C (360 directions) is not covered. The construction
does not settle even all persistent classes of this pencil, and does not
address additional classes on special fibers. No priority/novelty claim
or independent mathematical review is made.

Use F = sum x_j^6 - 6t product x_j, with t^6 != 1. Put
Q(a,b,c) = a^2+b^2+c^2-ab-bc-ca. Then
(a+b+c) Q(a,b,c) = a^3+b^3+c^3-3abc.
The code verifies both decompositions exactly, over a polynomial ring
modulo the indicated monic parameter relation.

## Family I: two triples, degrees (2,2,3)

Write a,b,c = x0^2,x1^2,x2^2, d,e,f = x3^2,x4^2,x5^2,
U = x0*x1*x2, V = x3*x4*x5.
Choose lambda with lambda^2 - 2t lambda + 1 = 0. Take the interleaved pairs:

- A1 = a+b+c, B1 = Q(a,b,c).
- A2 = d+e+f, B2 = Q(d,e,f).
- A3 = U-lambda V, B3 = 3(U-(2t-lambda)V).

Their sum A_i B_i equals F, by the cubic identity and the parameter
relation. Each smooth fiber has two choices of lambda.

The two quadrics are irreducible in disjoint sets of variables, so their
affine zero scheme is the product of two integral quadric cones over C
and is integral. A3 is not identically zero there: for example choose
the first triple (1,1,sqrt(-2)) and the second triple (1,i,0).
Thus the three equations are a regular sequence in the polynomial ring;
their projective zero scheme has dimension two and degree 12.

## Family II: one linear equation, degrees (1,3,2)

Let a=x2*x3, b=x4*x5, c=x1^2, p=x2^3+x3^3, q=x4^3+x5^3.
Choose alpha with alpha^6 - 2t^3 alpha^3 + 1 = 0, and put k=-t alpha.
Take:

- A1 = x0-alpha*x1.
- B1 = sum_{j=0}^5 x0^(5-j)*(alpha*x1)^j - 6t*x1*a*b.
- A2 = p+i*q, B2 = p-i*q.
- A3 = a+b+k*c, B3 = -2 Q(a,b,k*c).

The sum equals F modulo the relation. Indeed the middle pair gives
x2^6+x3^6+x4^6+x5^6+2(a^3+b^3); the last pair gives
-2(a^3+b^3+k^3*c^3-3abkc). Together with the first pair and the parameter
relation the result is F.

After A1 eliminates x0, A3 is a quadratic form of rank at least four
(the two disjoint products a,b); it is irreducible over C.
A2 does not vanish identically on A3=0, as seen at x2=1 and all other
remaining variables zero. The order A1,A3,A2 is a regular sequence.
The projective zero scheme is again a surface, of degree 6.

Both parameter covers are finite etale over t^6 != 1: the first polynomial
has a repeated root only at t^2=1, and the second only at t^6=1.
The equations give fiberwise regular sequences of fixed degrees,
hence flat projective complete-intersection families (e.g. by the
fiberwise Koszul resolutions and the flatness criterion).
The fundamental classes, with scheme multiplicities, are therefore
locally constant in the pullback of the cohomology local system.

## Exact cohomological rank certificate at t=0

By Villaflor Loyola's complete-intersection cycle formula, the primitive
class of such a surface is represented, up to a nonzero scalar, by the
degree-12 polynomial

    det Jac(A1,B1,A2,B2,A3,B3)

in the Jacobian ring, via the Griffiths residue identification.
At the Fermat point this ring is C[x0,...,x5]/(x0^5,...,x5^5).
Each surviving monomial of exponent m indexes the diagonal character
a=m+1. The computation chooses lambda=i and alpha=i at t=0. It uses
exact coefficients in Q(i), not numerical periods.

Family I has 36 nonzero terms, all permutations of (1,1,3,3,5,5).
Family II has 40 terms: 8 with multiset (1,2,3,3,4,5), 16 with multiset
(1,1,2,4,5,5), and 16 with multiset (1,2,2,4,4,5).

The full Fermat diagonal group D=mu_6^6/diagonal mu_6 acts on primitive
cohomology, with one-dimensional distinct eigenspaces. Include all
coordinate permutations and all D-translates of the two cycles.
Over C the span of each diagonal orbit equals the direct sum of its
nonzero character eigenspaces, by finite-group character projectors.
The rational span of the actual algebraic-cycle classes has the same
dimension as this complex span; no claim that a single complex
character projector is itself rational is required.

Crucial point: D does not act fiberwise on a general Dwork fiber.
Nevertheless every Fermat translate above extends as an algebraic
surface family, using the base rotation. If g=diag(z0,...,z5), with
z_j^6=1 and delta=product z_j, then g maps X_(delta*t) isomorphically
onto X_t. Consequently g applied to the surface family at delta*t
gives a surface family in X_t, and the necessary root branches exist
near t=0 and extend along any path on the smooth base. Permutations act
fiberwise. Thus all cycle classes used in the rank certificate are
flat classes of actual algebraic families, not merely classes on the
special Fermat fiber. Their rational span transports with constant rank,
and its classes are algebraic at every smooth fiber after choosing a
path/branches. The span is the three indicated families of persistent
character blocks, by the pure-block classification at the Fermat point.

| Type | Covered | Persistent rank |
|---|---:|---:|
| A | 360 | 360 |
| B | 360 | 360 |
| C | 0 | 360 |
| D | 90 | 90 |
| Total | 810 | 1170 |

The 810 is a span dimension, not the number of explicitly listed surfaces.
The missing type has representative (1,1,3,4,4,5) and rank two per
restricted character block, with 180 such blocks. Both representative
Fermat character multisets (1,1,3,4,4,5) and (1,2,2,3,5,5) are missing.
Their algebraicity is not disproved. The ambient h^2 class is algebraic
and is excluded here.

## Reproduce

Install the pinned SymPy dependency and run:
```sh
python3 -m pip install -r requirements.txt
python3 cycles.py
python3 -m unittest discover -s tests -v
```

The program verifies the polynomial identities and finite support census.
The complete-intersection and flatness arguments are supplied above,
not formalized by the test suite. No independent proof assistant or
external mathematical reviewer has verified the full argument.

## References

- R. Villaflor Loyola, Periods of Complete Intersection Algebraic Cycles,
  https://arxiv.org/abs/1812.03964 (cycle-class formula).
- A. P. Braun et al., More on G-flux and General Hodge Cycles on the Fermat
  Sextic, JHEP 06 (2024) 046, https://doi.org/10.1007/JHEP06(2024)046
  (known algebraic cycles on the Fermat fiber).
- Stage 02 notes: [research.md](research.md).

## Next target

Investigate deformations of Aoki–Shioda surfaces and non-complete-intersection
families that yield type C. A new family with nonzero coefficients in both
missing multisets, or one in each, would provide a route to the remaining
360 persistent dimensions by the same orbit argument. This would still
require mathematical review and would not solve the general Hodge conjecture.
