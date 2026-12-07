# Stages 05–06: type C and the limit of a complete-intersection ansatz

## Status

Stage 04 constructed families of cycles whose rational primitive classes
span 810 persistent directions in the smooth Dwork pencil. The remaining
360 form type C. This stage isolates all of type C **at the Fermat fiber** by
an explicit signed combination of known Aoki–Shioda surfaces. It proves an
obstruction to representing one such combination by a single projective
complete-intersection surface. It does NOT construct these missing cycles
on deformed fibers. The generic-fiber algebraic coverage stays 810/1170.

## 1. Starting cycle

Set r = cuberoot(2), i^2 = -1, and F_0 = sum(x_j^6).
The known Aoki–Shioda surface S is

    A1 = x0^2-r*x1*x2 = 0,
    A2 = x1^3+x2^3+i*x3^3 = 0,
    A3 = x4-i*x5 = 0.

The complementary polynomials are

    B1 = x0^4+r*x0^2*x1*x2+r^2*x1^2*x2^2,
    B2 = x1^3+x2^3-i*x3^3,
    B3 = sum_{j=0}^5 x4^(5-j)*(i*x5)^j.

Their three products sum to F_0. After eliminating A3, the irreducible
rank-three quadric A1 has a domain as coordinate ring; A2 does not vanish
identically on it (take x3=1 and x0=x1=x2=0). Thus the surface is a
complete intersection of degrees (2,3,1), of degree six.

The class polynomial P is det Jac(A1,B1,A2,B2,A3,B3) in the Fermat
Jacobian ring R=C[x0,...,x5]/(x_j^5), up to a common nonzero scalar
(Villaflor Loyola's complete-intersection formula).

The code computes its coefficients over Q(r,i), with no floating point.
Exactly 20 monomials survive. In character notation a=m+1 they are the
Cartesian product of four left characters

    (2,2,5,3), (2,5,2,3), (4,1,4,3), (4,4,1,3)

and five right characters (j,6-j), 1 <= j <= 5.
The first-order Dwork derivative constraints remove 12 of these 20
components; the surviving eight are exactly those with j=1 or j=5
and lie in pure restricted blocks. Thus the original cycle's class is
not flat of Hodge type even to first order along the Dwork pencil.
This excludes a deformation of this class, not merely a particular
choice of deformation equations.

## 2. A signed combination isolating type C

Let zeta be a primitive sixth root, and let g multiply x4 by zeta,
fixing the other coordinates. At t=0 it is an automorphism.
Write S_k = (g^k)^*S for the pullback cycle. On the residue character a
the pullback acts by zeta^(k*a4). The factor includes the action on the
projective volume form, so the character is exponent PLUS ONE.

Take the integral weights w=(1,1,0,-1,-1,0) and the signed cycle

    Z = S_0 + S_1 - S_3 - S_4.

Its total degree is zero, so its full class is primitive. Its Fourier
multiplier is W(j) = sum_k w_k*zeta^(k*j).
In Q[z]/(z^2-z+1) it vanishes at j=0,2,3,4, and is nonzero
at j=1,5. The code checks this exactly. It follows that [Z] has precisely
the eight desired components.

The two multisets represented in this support are (1,1,3,4,4,5)
and (1,2,2,3,5,5), each with 180 distinct ordered permutations.
The span of the full Fermat diagonal-group orbit separates individual
one-dimensional eigenspaces over C. Permuting coordinates then gives
all 360 type-C eigenspaces and no others. Since the cycle classes
themselves are rational, the dimension over Q equals the complex rank.
This certifies a spanning set of explicit rational flat Hodge germs
whose initial classes are algebraic. It is not a new proof of
algebraicity at the Fermat point, which was already known.

### Minimal signed weight support and the subset obstruction

A rational vector supported only at Fourier frequencies 1,5 has the
form (a,b,b-a,-a,-b,a-b). This follows from the recurrence
w_(k+2)=w_(k+1)-w_k, whose characteristic polynomial is z^2-z+1.
A nonzero such vector has at least four nonzero coordinates: at
least two of a,b,b-a are nonzero. The chosen integer weights attain
that bound.

If one allows frequency zero (which affects only the total degree
for this orbit), the weights have the form m+(a,b,b-a,-a,-b,a-b).
For binary weights 0/1, the opposite entries must have constant sum
2m. A nonconstant binary vector then requires m=1/2, but a,b would be
+/-1/2 and b-a could not be +/-1/2. Thus only the empty and full
subsets have purely persistent support. All 64 subsets were also
checked computationally. This obstructs selecting a proper reduced
union of these six fixed Aoki–Shioda surfaces as a persistent class.
It does not exclude other unions or nonreduced cycles.

## 3. Obstruction to representing Z by one complete intersection

This is a statement about the specific class of Z on X_0, even up to
a nonzero scalar and addition of an ambient class.

The determinant computation and Fourier filter give its primitive
residue polynomial, up to scale, as

    P = L(x0,x1,x2,x3) * (c*x4^4 + d*x5^4),

where L has degree eight and is nonzero in its four-variable truncated
Jacobian ring, and c,d are nonzero. The two endpoint binary coefficients
of the original determinant agree; the Fourier multipliers replace them
by nonzero scalars. This factorization is checked using exact coefficients.

Let I_P be the inverse image in the polynomial ring of the annihilator
of P in R. If H is homogeneous of degree at most three in I_P, its
restriction h to x0=x1=x2=x3=0 annihilates c*u^4+d*v^4 in
C[u,v]/(u^5,v^5), with u=x4 and v=x5. Indeed the ring is bigraded
by degree in the first four and last two variables. In H*P the
degree-eight part in the first four variables is just L*h*(c*u^4+d*v^4);
the tensor product and L != 0 imply the assertion.

In binary degrees 1,2,3 the pure monomials u^j and v^j have distinct
nonzero images d*u^j*v^4 and c*u^4*v^j. Every mixed monomial has zero
image. In degree zero the one column is nonzero. Thus any such H
vanishes on the u-axis (and v-axis). The program verifies these small
multiplication matrices, and the argument holds for every c,d != 0.

Now suppose a regular-sequence complete-intersection surface in P^5
inside X_0 had nonzero primitive class proportional to P. Write
F_0=sum A_j*B_j with homogeneous forms, deg(A_j)+deg(B_j)=6.
Let J=Jac(A1,B1,A2,B2,A3,B3). The chain rule gives
grad(F_0)=J^T*(B1,A1,B2,A2,B3,A3)^T. Multiplying by the adjugate shows
that every A_j and B_j annihilates det(J) modulo the partial derivatives
of F_0. By the cycle-class formula det(J) is a nonzero multiple of P,
so every A_j and B_j belongs to I_P.

In each product A_j*B_j at least one factor has degree <=3 and
therefore vanishes on the u-axis. The sum would vanish there too,
whereas F_0 restricted to the axis is u^6. Contradiction.

Consequently Z cannot be realized, even up to primitive-class scaling,
as a single such complete-intersection surface at t=0. This does not
exclude a sum/difference of complete intersections, a general algebraic
surface, or a family of complete intersections whose limit ceases to be
a complete intersection. It is not an obstruction to the Hodge conjecture.

## 4. Implications for the next stage

- Stop trying to deform individual Aoki–Shioda surfaces along this pencil:
  the original class fails the first-order Hodge condition.
- Search for algebraic correspondences, differences of families,
  reducible/nonreduced degenerations and surfaces not given by a single
  three-equation regular sequence. Do not equate transport as a flat
  Hodge class with transport as an algebraic cycle.
- A single family or rational cycle combination realizing the particular
  class Z near t=0 would suffice to span the remaining 360 directions,
  using the base-rotation and permutation argument of stage 04.
- For very general smooth t the rational primitive Hodge rank is 1170:
  on the universal cover each rational flat class outside the persistent
  subspace has a proper analytic Hodge locus (discrete in one parameter);
  the countably many such classes give at most countably many exceptional
  parameters. This is a consequence of the stage-02 flat-class
  classification, not a claim about all individual fibers.
  Algebraicity of all persistent classes would therefore settle the
  rational Hodge conjecture for very general members of this particular
  pencil, not for arbitrary hypersurfaces.

## 5. Reproduction and limits

Run python3 aoki.py and python3 -m unittest discover -s tests -v with
SymPy 1.14.0. The output separates the Fermat orbit rank (360) from
generic-fiber algebraicity (false/not established). The obstruction is
an ordinary mathematical argument with finite symbolic checks, not a
proof-assistant formalization. Independent review and a literature
priority check remain outstanding.

## References

- N. Aoki, Some new algebraic cycles on Fermat varieties (1987),
  https://doi.org/10.2969/jmsj/03930385.
- A. P. Braun et al., More on G-flux and General Hodge Cycles on the
  Fermat Sextic, JHEP 06 (2024) 046, especially equations (2.16), (3.2)
  and Theorem 1. https://doi.org/10.1007/JHEP06(2024)046.
- R. Villaflor Loyola, Periods of Complete Intersection Algebraic Cycles,
  https://arxiv.org/abs/1812.03964.
- Earlier project arguments: research.md and cycle-constructions.md.
