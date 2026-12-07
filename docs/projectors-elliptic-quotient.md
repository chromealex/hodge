# Stages 17–18: rational projectors, a one-seed criterion, and an elliptic quotient

## Status

The generic constructive coverage remains 810/1170. This stage gives
an explicit rational algebraic projector, a conditional reduction from
360 directions to one relative algebraic cycle, and an explicit
four-dimensional quotient with an elliptic fibration for one rational
character pair. The last reduction excludes surfaces lying over curves
in that particular fibration. No new generic algebraic class is claimed.

All mathematical arguments below rely on the earlier character,
monodromy and pair-section results; those arguments remain subject to
independent review.

## 1. Rational projectors

Let G be the product-one diagonal group mu_6^6 modulo diagonal mu_6,
acting fiberwise. Choose representatives

    g=(g0,g1,g2,g3,-g0-g1-g2-g3,0) modulo 6.

Thus G is (Z/6)^4 and has order 1296. A Fermat character a of sum zero
modulo 6 has restricted key

    k=(a0-a4,a1-a4,a2-a4,a3-a4) modulo 6.

These keys identify restricted characters, since a common shift is
invisible and the sum constraint determines the remaining entry.
The target a=(1,1,3,4,4,5) has key (3,3,5,0).
The type-C set C consists of the 180 distinct keys of its coordinate
permutations. Each has a two-dimensional complex block. There are
90 conjugate pairs k,-k, none self-conjugate.

For a Galois-stable subset T of characters, its rational projector is

    e_T = (1/1296) sum_g (sum_{k in T} zeta^(-dot(k,g))) [g],

where zeta is a primitive sixth root. The action convention is pullback.
A graph correspondence (with the orientation inducing pullback)
realizes each [g] algebraically, so e_T is an explicit rational
algebraic correspondence over the entire smooth base. Orthogonality
of characters proves e_T^2=e_T in the group algebra.

The integer weights are computed using
Tr(zeta^j)=(2,1,-1,-2,-1,1) for j=0,...,5. The program independently
checks the Fourier value at every one of the 1296 characters in
Z[zeta], represented by a+b*zeta with zeta^2-zeta+1=0.
For T=C the common denominator reduces to 216 and 936 terms survive.
The exact numerator histogram is

    numerator : count
    -6:30, -5:30, -2:255, -1:180, 0:360,
     1:120, 2:90, 3:230, 30:1.

The target rational pair T={k,-k} has rank four over Q (two complex
blocks of rank two). Its denominator is 1296 and all 1296 coefficients
are nonzero. Its projector also factors as the kernel average times
the primitive-sixth-character projector of the cyclic quotient.
The kernel of k has order 216, since k has order six.

These formulas act on actual cycles as signed rational linear
combinations of automorphic translates. They do not give a new
cycle class unless applied to a suitable input cycle. In particular
the stage-16 projected special-fiber classes are not thereby extended.

## 2. Conditional one-seed criterion

By stage 08, the two-dimensional type-C complex block has monodromy
isomorphic to the standard irreducible representation of S3. In an
appropriate complex basis a rotation acts by diag(omega,omega^-1),
where omega has order three, and a reflection exchanges the two
eigenlines (a common sign does not change irreducibility). No line
can be invariant under both matrices.

Suppose a relative rational algebraic codimension-two cycle on the
Dwork family over a connected algebraic curve mapping dominantly to
the parameter line has nonzero type-C projection. Shrink the base
to a nonempty open subset where the parameter map is finite etale
and the cycles are flat. The class of this relative cycle is locally
constant. A loop in the open base lifts to a path ending at another
point above the same parameter, and the transported class is again
the class of an algebraic cycle (the other branch). Removing finitely
many smooth parameter values does not remove any element of the
monodromy image of the original smooth base. Thus the rational span
of these algebraic classes and all their coordinate/diagonal
translates is stable under monodromy, G and coordinate permutations.

Apply the rational projector e_C. Complexify the algebraic span and
use character orthogonality to isolate a nonzero vector in one block.
Irreducibility gives both directions of that block; coordinate
permutations give every one of the 180 blocks. The dimension of a
rational span equals that of its complexification. Therefore one
relative cycle with a nonzero type-C projection would suffice to
establish algebraicity of all 360 persistent type-C directions over
this nonempty open base. One may then investigate specialization at
omitted smooth fibers; no specialization claim is required for the
very general fiber conclusion.

The criterion also applies to a cycle on the geometric generic fiber:
its defining equations and rational coefficients descend to a finite
extension of the function field, and spreading out gives a relative
cycle after shrinking. This is a sufficient condition, not a proof
that such a cycle exists. An isolated special-fiber class is not a
seed of this kind. Given stages 02 and 04, a successful seed would
settle the rational Hodge conjecture for very general members of this
pencil (not for arbitrary fourfolds).

## 3. A quotient for the target rational pair

Fix a nonzero smooth parameter t. Let X^o be the open subset with
M=product(x_i) nonzero and let H=(6t)^(-6). Introduce

    y_i=x_i^6/(6t*M), sum(y_i)=1, product(y_i)=H.

The map to this torus hypersurface pair is a G-torsor: in the
projective chart x5=1 choose four sixth roots of y_i/y5, and
the fifth root is forced by product(x_i)=1/(6t*y5).
The sixth-power identity verifies the last choice. These choices
are finite etale on the torus. The group has 6^4 elements.

With a=(1,1,3,4,4,5) set w=x^a/(6t*M)^3, v=6t*w.
Then w^6=product(y_i^a_i), and w transforms by the target
character of G. The quotient by its kernel K is the degree-six
cyclic cover of the y-torus pair with this equation: the six
choices of w are exactly the six K-orbits above a y-point.
Writing b=y2, c=y5, q=y3*y4 and p=y0*y1 gives

    p*q*b*c=H, v^6=b^2*q^3*c^4.

The degree-six cover splits into simultaneous square and cube roots:

    r=v^3/(b*c^2*q), k=v/r,
    r^2=q, k^3=b*c^2, v=r*k.

These identities give an inverse isomorphism of the torus models.
In particular b=k^3/c^2, q=r^2, p=H*c/(k^3*r^2).
All r,k,c are nonzero. A generator of G/K acts by
(r,k,c)->(-r,zeta^(-2)*k,c). It fixes all y_i.

Let sigma0=(01) and sigma1=(34). At the Fermat point each of
these transpositions fixes both exponents of the representative
block, and acts by -1 on the residue form due to the sign of
the projective volume form. The conjugate block has the same
property. As these automorphisms commute with transport, sigma0
and sigma1 act by -1 on the rational target pair throughout the
smooth family. Their product tau=sigma0*sigma1 acts by +1.
They normalize K. Hence we can take the further quotient by tau,
without removing the target pair from invariant cohomology.
The finite quotient of X^o has generic degree 432.

## 4. Explicit elliptic fibration

Put

    B=k^3/c^2, P=H*c/(k^3*r^2), Q=r^2, L=1-B-c,
    s=y3+y4, d0=y0-y1, d1=y3-y4.

Then

    y0+y1=L-s, y3+y4=s,
    d0^2=D0=(L-s)^2-4P,
    d1^2=D1=s^2-4Q.

The two pairs are recovered by taking half their sums plus/minus
their differences; both products are nonzero. The involution tau
negates d0,d1. Its invariant ring is generated by s and d=d0*d1
over the Laurent ring of r,k,c, subject to the single equation

    d^2 = ((L-s)^2-4P)*(s^2-4Q).

Indeed the successive monic quadratic equations give a free basis
1,d0,d1,d0*d1 over that ring with s adjoined. Taking simultaneous
sign invariants retains 1 and d. This proves the quotient
description, including points where a difference vanishes.

Over the function field of the three-dimensional torus (r,k,c),
the quartic in s has four distinct roots generically: each
quadratic has distinct roots, and their resultant is not the
zero rational function. The smooth projective double cover of
the s-line has genus one by Riemann-Hurwitz, and the branch
point s=2r,d=0 is rational. Thus the quotient is birational to
an elliptic fibration. The involution induced by sigma0 is
(s,d)->(s,-d), with -1 action on the desired character pair.
Consequently cycles invariant under this involution cannot
contribute to the target pair after lifting.

No conclusion is drawn from the fact that the generic fiber
is an elliptic curve alone. The total space still has dimension
four, and its codimension-two cycles are not covered by the
Lefschetz (1,1) theorem.

## 5. Exclusion of surfaces over curves in this quotient

At any point of the torus base P,Q are nonzero, so each of D0,D1
is squarefree. Over the algebraic closure of a residue field the
quartic D0*D1 is a square if and only if the two monic quadratics
have exactly the same roots, i.e. D0=D1. Comparing coefficients
gives the precise split locus

    L=0, P=Q.

An irreducible surface T in the quotient whose image in the base
has dimension at most one must dominate a curve (the fibers
have dimension one). At the generic point of that curve the
surface is a one-dimensional component of the fiber.

If the quartic is not a square over the algebraic closure of the
curve's function field, the fiber is geometrically irreducible.
The unique dominating component is invariant under the involution
d->-d. If the quartic is a square, the curve lies in the split
locus above. There

    (y0+y3)*(y0+y4)=Q-P+L*y0=0.

Hence an irreducible lifted surface lies in y0=-y3 or y0=-y4.
In the original projective coordinates each of those equations
factors into two-coordinate hyperplanes x0^6=-xj^6. Stage 10
excludes type C for every surface in these hyperplanes for
nonzero smooth t.

For the nonsplit case the following argument avoids using
a flat pullback of cycles through a ramified quotient. Let Z
be an irreducible surface in X^o with image T. Irreducible
components of the inverse image of T under the finite group
quotient are permuted transitively by the quotient group
generated by K and tau. If T is invariant under the induced
sigma0, then sigma0(Z) is a group translate of Z. On the
rational target pair every member of that group acts as +1,
while sigma0 acts as -1. Applying the rational pair projector
to the classes of the projective closures therefore gives zero.
The same reasoning applies to rational sums of irreducible
surfaces. A surface contained in the complement of X^o is in
a coordinate hyperplane; its class is ambient by Lefschetz
for the smooth Fermat threefold section.

Thus for the fixed target rational pair, any irreducible surface
in the original X_t with nonzero projected class must meet the
torus and have two-dimensional image under the indicated map
to (r,k,c). This assertion depends on the stage-10 exclusion
for the split locus and is not an exclusion of surfaces
with two-dimensional image. It points toward multisections
over divisors of the three-dimensional base.

## 6. Literature route and next work

Terasoma's theorem 4 in Hodge and Tate conjectures for
hypergeometric sheaves (arXiv:alg-geom/9705023) constructs
correspondences for isomorphic hypergeometric variations
up to a Hodge cycle of a Fermat motive. This is a promising
alternative to a direct cycle search, but the theorem requires
its specific hypergeometric-sheaf hypotheses. The reduced
scalar ODE alone does not establish that our geometric
summand and an Artin realization meet those hypotheses or that
the required Fermat factor is algebraic. No application of
the theorem is claimed here.

Deligne's Principle B does imply that a flat Hodge class
which is absolute Hodge at the Fermat point stays absolute
Hodge after trivializing its monodromy (assuming the earlier
algebraicity at the Fermat point). That conclusion is weaker
than algebraicity; it does not fill the missing geometric step.

Next: seek a surface with two-dimensional image in the elliptic
quotient, e.g. a multisection over a divisor, and certify a
nonzero target-pair projection on the geometric generic fiber.
If successful, use the one-seed criterion. Alternatively,
verify the full motivic hypotheses of an algebraic
hypergeometric correspondence.

References:
- N. M. Katz, Another Look at the Dwork Family (2009).
- T. Terasoma, Hodge and Tate conjectures for hypergeometric
  sheaves, https://arxiv.org/abs/alg-geom/9705023, Theorem 4.
- P. Deligne, Hodge Cycles on Abelian Varieties, in Hodge Cycles,
  Motives, and Shimura Varieties (1982), Theorem 2.12,
  https://jmilne.org/math/Documents/Deligne82.pdf.
- Earlier project notes: research.md, type-c-periods.md,
  pair-sections.md, special-orbits.md.

The exact finite calculations and Laurent-polynomial identities
are checked in projectors.py. The monodromy, transfer and
geometric arguments are mathematical arguments, not proof-assistant
certificates. Independent review and novelty verification remain
outstanding. No general Hodge conjecture proof is claimed.
