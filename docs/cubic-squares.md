# Stages 13–14: cubic squares and special-fiber type-C classes

## 1. Scope

This stage completely solves the cubic-square ansatz from stage 12 for
nonzero a,b. It also constructs explicit complete-intersection surfaces
with nonzero type-C projection on two special smooth fibers of the sextic
Dwork pencil. On each special fiber the rational algebraic span inside
the 360-dimensional type-C subspace has rank at least 180.

These are results on special fibers, not a generic algebraic family.
The previously constructed persistent algebraic rank remains 810/1170.

## 2. Exhaustive coefficient calculation

In the three-coordinate hyperplane x2=a*x0+b*x1, put
X=a*x0, Y=b*x1, alpha=a^(-6), beta=b^(-6),
gamma=3*q/(a^2*b^2), q=omega*t^2 with omega^3=1.
The binary cubic-square equation is

    alpha*X^6 + beta*Y^6 + (X+Y)^6
      - gamma*X^2*Y^2*(X+Y)^2 = (u*X^3+v*X^2*Y+w*X*Y^2+z*Y^3)^2.

The end and adjacent coefficients imply

    u^2=1+alpha, z^2=1+beta, uv=wz=3.

Thus u,z are nonzero. Put h=uz and r=u/z. The middle coefficient
gives gamma=10-h-9/h. Comparing the X^4Y^2 and X^2Y^4 coefficients
gives

    (u^2-z^2)*(6*h-9)=0,

after multiplication by the nonzero factor h^2. The remaining equation is

    9/(h*r)+6*r=5+h+9/h.

If u=z, then r=1, h=1, alpha=beta=0, excluded by finite nonzero a,b.
If u=-z, r=-1, then h^2+11*h+18=0, giving h=-2,-9.
If h=3/2, then r+1/r=25/12, giving r=4/3 or 3/4.
These possibilities exhaust all cases. Substitution verifies every row:

| alpha | beta | gamma | u^2 | h | t^6 |
|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 33/2 | 2 | -2 | 1331/8 |
| 8 | 8 | 20 | 9 | -9 | 125/27 |
| 1 | 1/8 | 5/2 | 2 | 3/2 | 125/27 |
| 1/8 | 1 | 5/2 | 9/8 | 3/2 | 125/27 |

Here t^6=q^3=(gamma/3)^3/(alpha*beta).
A normalized cubic is u*(X^3+3/u^2*X^2Y+3/h*XY^2+h/u^2*Y^3);
the code checks its square using rational coefficients. Both t^6
values are different from 1. Conversely suitable sixth roots a,b
and square roots u,z reconstruct the solutions. The last three
rows have the same unordered projective hyperplane coefficient
sixth-power pattern up to rescaling and permutation. This
classification concerns this ansatz only; other hyperplanes and
non-complete-intersection cycles are not excluded.

## 3. Explicit surfaces in characteristic zero

Write x=x0, y=x1, w=x2, z=(x3,x4,x5), L=a*x+b*y,
A=xyL, P=product(z_i). Define

    U=sum(z_i^2)
    V=sum(z_i^4)-sum_{i<j}(z_i^2*z_j^2).

Then U*V=sum(z_i^6)-3P^2. On w=L the Dwork equation is

    U*V + (B-3t^2*A^2) + 3(P-t*A)^2.

Take q=t^2 in two representatives:

* t^2=11/2, L=-x-y,
  B-3t^2*A^2=C^2/2 with C=(x-y)(x+2y)(2x+y).
  Choose d^2=-6. The last two complementary cubic factors are
  C+d(P-t*A) and (C-d(P-t*A))/2.
* t^2=5/3, a=b with a^2=1/2, L=a(x+y),
  B-3t^2*A^2=C^2 with C=a^3(x-y)(3x^2+4xy+3y^2).
  Choose d^2=-3. The last factors are C+d(P-t*A) and C-d(P-t*A).

In either case set A1=w-L and
B1=sum_{j=0}^5 w^(5-j)*L^j-6txyP.
With A2=U, B2=V and the indicated A3,B3 we have F=sum A_i B_i.
The three equations A1=A2=A3=0 define a projective surface:
after eliminating w, U is an irreducible rank-three quadric, and
A3 does not vanish identically on it (take x=1,y=0,z=0). This is
a regular sequence of degrees (1,2,3) and degree six. The cycle
uses its fundamental class with scheme multiplicities. It need
not be smooth or irreducible.

## 4. Exact characteristic-zero nonvanishing via reduction

The complete-intersection class formula (Villaflor Loyola,
Periods of Complete Intersection Algebraic Cycles,
https://arxiv.org/abs/1812.03964) identifies its primitive class,
up to nonzero scalar, with the Jacobian determinant of the six
interleaved factors, in degree 12 of the Jacobian ring.

The product-one diagonal group G acts fiberwise. Its characters
are exponent vectors modulo common shifts, encoded by
(m_i-m_5) mod 6 for i<5. For the projective residue the additional
volume-form factor is trivial on G; equivalently adding 1 to all
entries leaves this character unchanged. The type-C block keys
are the 180 distinct restrictions of the permutations of
(1,1,3,4,4,5); the second multiset is obtained by a common shift.
They are closed under Galois conjugation.

Use the following reductions of the characteristic-zero square
roots (the quadratic square classes are independent, and these
assignments determine reductions at primes over the listed primes):

| case | p | t | a | d |
|---|---:|---:|---:|---:|
| 1 | 79 | 19 | -1 | 28 |
| 2 | 103 | 6 | 19 | 10 |

All denominators are units and t^6 != 1 modulo p. Over a field of
characteristic different from 2 and 3, smoothness follows from
the same gradient equations as in characteristic zero. Therefore
the six degree-five partials form a regular sequence in both
fibers. The Hilbert series of the Jacobian ring is
(1+z+z^2+z^3+z^4)^6, with degree-12 dimension 1751 in both
characteristic zero and characteristic p.

The code computes the full degree-12 quotient over F_p by a
weighted graph. Its vertices are the degree-12 monomials; the
edges are all relations x^e*(x_i^5-t*product_{j!=i}(x_j)),
where degree(e)=7. A relation M=t*N makes the corresponding
monomials proportional; a cycle with inconsistent weights kills
the component. Each consistent connected component contributes
one basis vector. This is ordinary linear algebra for binomial
relations, not a numerical approximation.

Reduce the determinant using this graph and keep the terms with
type-C block keys. At each prime the resulting vector has 36
nonzero coordinates in 18 blocks. For the representative
monomial (0,0,3,1,3,5) the coefficient in the graph basis is
24 modulo 79 and 34 modulo 103, respectively.

The lifting argument is important: the matrix of all Jacobian
relations has the same rank over the characteristic-zero number
field and after reduction, by the Hilbert-series calculation.
If a projected determinant belonged to the relation span in
characteristic zero, every minor of the augmented matrix of size
one larger than this rank would vanish, and hence vanish modulo
the prime. A nonzero projected determinant in the reduced quotient
contradicts this. Projection to a block simply keeps its monomials
and commutes with reduction (relations preserve the character).
Thus every block certified nonzero modulo p is nonzero over C.
The number of nonzero coordinates modulo p is a computational
witness, not a claim about exact coordinate support over C.

Permutations of the six coordinates act transitively on the 180
type-C block keys, and complex group-character projectors isolate
these blocks in the span of algebraic translates. Therefore each
surface's orbit has projected rank at least 180. The projector
onto the *entire* type-C subspace is rational (sum over the
Galois-stable character set) and is realized by a rational linear
combination of diagonal automorphisms. Its image of rational cycle
classes is algebraic; its dimension over Q equals the complexified
rank. Consequently the special-fiber lower bound concerns actual
rational algebraic classes inside type C. Diagonal base rotations
transport the statements to every sixth root of each t^6 value.

No exact upper bound of 180 on the orbit rank is claimed. No
extension of these special cycles to a generic fiber is asserted.
The classification in section 2 prevents this particular ansatz
from directly giving a family dominating the parameter line.

## 5. Next steps and limitations

Investigate additional special-fiber constructions and full orbit
rank, or use nonlinear equations/correspondences over the type-C
monodromy cover to seek cycles on generic fibers. A special-fiber
algebraic cycle of persistent Hodge type alone does not imply
variational algebraicity. Independent mathematical review and
literature priority verification are still required.
