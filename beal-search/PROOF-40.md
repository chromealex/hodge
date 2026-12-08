# PROOF-40 — exact limit of the fixed universal norm family

## Scope

Continue PROOF-39. We analyze the particular family of rational
functions on the auxiliary conic whose zeros and poles lie above
the known polynomials P(v), R(v), delta(v), v-1 and infinity.
This gives a finite-dimensional obstruction to continuing the
same polynomial-norm construction. It does NOT bound the full
number-field unit group, its class group or its Selmer group.

## 1. Function-field setup

Let k=Q(omega), omega^2+omega+1=0, let v be transcendental,
and write alpha=3*omega-1, delta=(v+2)^2+4. Consider the
smooth projective conic C with affine equation

  s^2=alpha*delta(v).

The involution A sends s to -s and fixes v. The degree-two
map C -> P^1_v has branch divisor delta(v)=0. Its constant
field is k: C is geometrically integral, and in particular
it has the rational point (3*omega,alpha).

Let B be the set of closed places of k(v) defined by the
irreducible factors of
  P(v) R(v) delta(v) (v-1)
and by infinity, with P=v^2+3*v+9 and
R=v^4+3*v^3+5*v^2-4*v-4. Let S be all the closed points
of C above B. Consider the norm-one group

  U = {g in k(C)^* : div(g) supported on S, g*A(g)=1}.

This group includes h/A(h) whenever h is a nonzero polynomial
in v,s with norm supported on the specified finite places.
Indeed a polynomial in v,s has no finite poles, so outside S
an integral factor and its conjugate cannot have zeros if
their norm does not. It also includes rational functions
whose own divisors satisfy the support condition. A general
rational function with a norm of restricted support but
unrestricted zeros and poles need NOT belong to this family:
cancellation at split primes can hide support. The restriction
on divisors, not just on the norm of an arbitrary rational
function, is essential.

## 2. Exactly two split places

The quadratic P factors as (v-3*omega)(v-3*omega^2).
At its first root, delta=alpha and alpha*delta=alpha^2,
so the fibre consists of two distinct rational points.
At its other root, delta=3*omega^2-1 and
alpha*delta=13. The latter is not square in k: a square
root of the positive rational 13 would have to be real,
whereas the real elements of Q(omega) are rational.

The quartic R is irreducible over k. Reduce at the prime
above 7 with omega=2 mod 7. The monic reduction of R has
no linear or monic quadratic factor over F_7, as verified
by all 7+49 possibilities in verify40.mjs. This proves
irreducibility over F_7 and hence over k by monic reduction
of integral factors. Its residue field is degree four over k.
Put

 A_R=omega*v^2+2*(omega+1)*v+4*(omega+1).

The identity of PROOF-39 gives
 A_R^2 - v^2*alpha*delta = -4*omega*R(v).
At a root of R, v is nonzero (R(0)=-4), and delta is nonzero
because R is irreducible of degree four and delta has degree
two. Hence alpha*delta=(A_R/v)^2 is a nonzero square in
the residue field. The R-fibre consists of exactly two
closed points, each of degree four over k.

At v=1 the radicand is 13*alpha. Its rational norm from k
is 13^3, which is not a rational square; thus the fibre
is nonsplit. At each zero of delta the cover is ramified
because delta is squarefree; the involution fixes the
single point above that place. At infinity, use 1/v
and s/v; the limiting square equation is (s/v)^2=alpha.
The rational norm of alpha is 13, so the infinity fibre
is nonsplit. All the indicated base places are distinct.
Consequently there are exactly two exchanged pairs of
closed points in S, one over v=3*omega and one over R.
Every other point of S is fixed as a closed point by A.

Let D_P and D_R be the differences of these two pairs,
with orientations chosen below. Each has degree zero.
An anti-invariant divisor supported on S is necessarily

  m*D_P+n*D_R,  m,n in Z.

In particular the anti-invariant divisor lattice has rank
two. This is a geometric support calculation, not a search
over bounded coefficients.

## 3. Two explicit functions span modulo cubes

Let
 A_P=8+2*v+6*omega+3*v*omega,
 g_P=(A_P-s)/(A_P+s),
 g_R=(A_R+v*s)/(A_R-v*s).

Both have norm one. The norm identity
 A_P^2-alpha*delta = -4*(v-3*omega)^2
is checked by exact expansion. At v=3*omega, A_P=alpha.
Thus A_P-s vanishes at one rational point of the split
fibre, and A_P+s is nonzero there, since 2*alpha is nonzero.
The norm has a double zero, so this zero has order two.
The conjugate factor vanishes at the other point to order
two. There are no other finite zeros or poles; at infinity
the order of the quotient is zero, either directly by
the nonsplit fibre or by anti-invariance. Consequently
div(g_P)=2*D_P, with D_P oriented by that zero.

The norm of A_R+v*s has a simple zero at R. At one of
the two distinct points the factor vanishes, and at the
other the conjugate factor vanishes; their sum 2*A_R
is nonzero in the residue field. Thus the quotient has
divisor D_R, choosing its orientation by that zero.
There is no other finite support and the nonsplit infinity
point has order zero.

For every g in U the norm-one condition gives
A(div g)=-div g. Write div(g)=m*D_P+n*D_R. Then

  div(g^2/(g_P^m*g_R^(2*n)))=0.

A rational function on a smooth projective geometrically
integral curve with zero divisor is constant in k.
The displayed quotient also has norm one, and A fixes k,
so the constant is +1 or -1. Both are cubes. Therefore

  2[g]=m[g_P]+2*n[g_R] in k(C)^*/k(C)^*3.

Since 2 is invertible modulo three, every such class is
in the span of g_P and g_R. These two classes are themselves
independent in the function field by their disjoint
divisor coefficients, which are nonzero modulo three.
The span has dimension exactly two.

Specialization to any of our fields L uses the root v of
its degree-fourteen polynomial f_j0 and the chosen s.
The polynomial f_j0 is irreducible over Q and K has a real
embedding, so v has degree fourteen also over Q(omega).
No point in the specified finite support can be its
specialization, as every base polynomial has degree at
most four over Q(omega). Thus g, g_P and g_R are regular
and nonzero there. The exact squared-function relation
specializes, so their two classes span every specialized
class from U as well. This does not claim that arbitrary
number-field units are specializations of U.

## 4. Consequences for the actual obstruction rank

The specialization of g_P is the global reference class
of PROOF-31,36. It is an actual Kummer class and its
obstruction residual is zero. The specialization of g_R
is the candidate of PROOF-39. Using the previously
certified triadic coordinates, the valuation vectors in
the four physical coordinates are:

 model   g_P         g_R
 864a1   (0,0,0,0)   (0,0,0,0)
 864b1   (0,0,0,0)   (0,0,0,0)
 864c1   (1,1,0,0)   (0,0,0,1)

For a1 and b1 both classes are ordinary-supported: this
is known for g_P from its Kummer class and zero valuation
line, and for g_R by PROOF-39. Their obstruction image
is exactly one-dimensional, since g_R has nonzero
obstruction and g_P has zero obstruction. The classes
are independent in each specialized field: a dependency
would first force the coefficient of g_R to vanish by
the obstruction, and then the coefficient of g_P to
vanish by its nonzero localization.

For c1 the two valuation vectors are independent, so
the only linear combination having zero valuations
at every finite place is the zero combination. This
also proves independence of the specialized classes.
The ordinary-supported obstruction rank contributed
by the entire family is therefore zero.

Hence no further choice of functions with this fixed
universal divisor support can increase the ranks of
ordinary obstructions beyond (1,1,0). In particular
this family alone cannot attain the sufficient rank
9+c of PROOF-38, even if the relative ordinary class
3-rank vanishes. New global input is required: additional
divisor support whose specialization has controlled
valuations, actual global units or principal ideal cubes,
or an independent argument sharpening the rank bound.

## 5. Executed finite audit and limits

verify40.mjs contains the exact integer arithmetic in
Z[omega] for both norm identities, the P-fibre evaluations,
and the nonsquare rational norm tests. It checks the
56 monic linear/quadratic factor tests modulo 7.
It also enumerates the nine coefficient combinations
for each of the three models (27 total), checks the
ordinary valuation condition, and measures the rank of
the recorded obstruction image on those combinations.
The audit function was executed in the connector tool
environment on fetched committed data; its output is
results/universal40.json. The Node CLI wrapper is
reproducible but was not separately executed there.
The divisor argument establishes the universal bound;
the finite checks do not replace that argument.

The local-field computations themselves were not
independently reimplemented here. PROOF-39 was rerun
against the existing engines in the current continuation.
No new positive obstruction beyond PROOF-39, class-rank
upper bound, or numerical Selmer target is obtained.
All four target/twist pairs remain open. No Mac process
or counterexample-search checkpoint has been changed.
