# PROOF-41 — exact relative principal-ideal relations

## Scope

Continue PROOF-39–40. The earlier fixed divisor-support family
cannot provide the required obstruction rank. We now allow
additional finite primes in the individual factors, and cancel
their actual prime-ideal valuations modulo three by linear
algebra. This is a new way to build certified global classes
in E0. The bounded discovery run below does not improve the
obstruction rank, and is not an exhaustion of global units.

## 1. Relative norm formula and discovery

Let K,M,L,omega,s and delta be as in PROOF-25. Set
alpha=3*omega-1. For A,B in Z[omega] and d in Z, consider

  h=A+B*v+d*s,
  Q(v)=h*sigma(h)
      =(B^2-d^2*alpha)*v^2
       +(2*A*B-4*d^2*alpha)*v
       +(A^2-8*d^2*alpha).

Here sigma changes the sign of s. Write Q=C0+C1*v+C2*v^2.
The absolute norm of h from L to Q is the rational norm
from Q(omega) of Res(f,Q). This norm is nonzero for the
retained candidates. To avoid a degree-56 determinant in
discovery, when C2 is nonzero put z=C2*v. Compute the
remainder u+t*z of C2^14*f(z/C2) modulo
z^2+C1*z+C0*C2, in Z[omega][z]. Then

  Res(f,Q)=(u^2-C1*u*t+C0*C2*t^2)/C2^14.

The division is checked exact. Linear and constant Q
are handled by direct evaluation. Every accepted norm is
also independently recomputed as the absolute determinant
of multiplication by Q in M, using the degree-28 tower
basis of PROOF-32 and convert36.py.

The finite discovery scan takes all primitive coefficient
tuples (a,b,c,e,d) with A=a+b*omega, B=c+e*omega,
a,b,c,e in [-4,4], d in {1,2}. This is 12497 tuples per
model. It retains nonzero absolute norms fully supported
on rational primes <=100000. Smoothness is only a way
to find potential relations, not a proof of ordinary
support for the anti-norm h/sigma(h).

## 2. Exact support at good primes

Let p be a rational prime dividing the computed absolute
norm, outside {2,3,13}. The maximal order of K is
unramified at p, and the index of its polynomial order
has no prime factor outside {2,3,13} by PROOF-16.
Adjoining omega is also unramified. Work over each
residue field of Q(omega) at p, with degree one or two.
The gcd of the reduction of Q and of f detects exactly
the residue factors of v where h*sigma(h) vanishes,
unless Q is identically zero modulo that component.
The implementation rejects the latter case. Because
Q has degree at most two and f is squarefree at the
good primes, each gcd has degree at most two; it is
factored by exact field operations. The quadratic
square-root test uses finite-field exponentiation and
Tonelli-Shanks when needed.

For each resulting monic factor, choose its coefficient
lift to the unramified ring modulo p^(E+1), where E is
the rational norm exponent. Lift v to a root of f by
Newton-Hensel iteration. The derivative is a unit.
Thus evaluation of Q in this ring determines its exact
valuation when less than E+1; the code verifies this
bound. The coefficient lift only supplies a model of
the corresponding unramified field; f itself is solved
by Hensel. The factor and the residue of omega are used
as canonical labels of the M prime.

The retained candidates have d a unit at good primes.
The radicand alpha*delta is also a unit by PROOF-25.
If Q vanishes at such a residue root, then

  s = -(A+B*v)/d

is a nonzero residue square root of the radicand.
The relative prime therefore splits in L/M, and h and
sigma(h) cannot both vanish at the same prime, since
2*d*s is a unit. One prime has ord(h)=ord(Q), while
at the conjugate prime this valuation is zero.
Choose the lexicographically smaller of the two opposite
residue-root vectors as a common orientation. This gives
the signed valuation of h/sigma(h), with its negative
at the conjugate prime. For all candidates these
canonical labels identify the same prime pairs even if
the initial norm polynomials differ.

The residue-degree-weighted sum of these valuations
of Q is checked against the exact norm exponent in
every component and every rational prime. The norm is
fully factored into certified primes, and h is integral,
so no primes outside the recorded norm support can
contribute. At p=13 the nonsplit places of PROOF-25
make the signed valuations zero. At the nonsplit
dyadic places the same argument applies, and the two
split places are evaluated at both coefficient precisions
2^16 and 2^18 by the existing local arithmetic.
All triadic valuations are obtained from localize36.py,
with the higher-precision replay. The recorded Stage 39
class is appended as an additional possible relation
factor, even for c1 where it is not individually in E0.

## 3. Relation matrix and obstruction calculation

Write x_i=h_i/sigma(h_i), including the appended Stage
39 class, and use additive notation modulo cubes.
Let V have one row per x_i, containing its signed
prime-pair valuations modulo three at every possible
finite prime of nonzero valuation, including the bad
places. Let O be the matrix of the three local
obstruction residuals for the same rows.

A coefficient vector a satisfies a^T V=0 precisely
when all valuations of the corresponding compact
product are zero modulo three. Such a product has
relative norm one and belongs to E0. It need not
be an ordinary integral unit: principal ideal cubes
are sufficient. The coefficient kernel is not a
basis of the global space E0, since the x_i may
be dependent modulo cubes. The obstruction rank of
this collection of supported products is exactly

  rank([V | O]) - rank(V).

Indeed the image of the combined map projects onto
im(V), with kernel equal to the image of ker(V)
under O. The script computes this rank in two ways:
by applying O to a basis of the coefficient kernel,
and by the rank difference. It checks all kernel
vectors and the equality of the two ranks. This
certifies a lower bound for the full ordinary
obstruction rank without assuming that the class
group is generated by the primes considered or
that the compact products span E0.

## 4. Executed calculation

The full bounded discovery and verification ran
separately for each model in the Linux container.
The results are:

 model   retained    V rank   coefficient kernel   [V|O] rank   obstruction
 864a1      21          8             14                 9           1
 864b1      21          8             14                 9           1
 864c1      23         11             13                11           0

Each model has one additional row from Stage 39.
There were no rejected candidates among the retained
smooth norms. All 65 independent norm determinants,
prime-ideal support checks and local precision replays
passed. For each model the same matrices were also
computed using the saved candidate list, independently
of repeating discovery. The regenerated source has
Git blob hash 60e084e38764366be8858359bdcf992d6ee0f37e.
The full per-model JSONs are reproducible; their actual
SHA-256 hashes and compact results are in
results/relations41-summary.json.

There is NO new positive obstruction rank here:
the two rank-one obstructions are already known from
PROOF-39. In particular, even allowing cancellations
with the Stage 39 c1 candidate does not produce a
nonzero ordinary-supported obstruction in this sample.
This finite computation does not prove a global rank
limit for general linear forms or for the full field.
It is not a certified class group computation.

## 5. Next direction and limitations

The implemented procedure can certify relations from
better candidate families whose relative norm polynomial
has degree <=2; it can also guide a future extension
to higher-degree norm factors and lattice-generated
elements. The current finite candidate pool contains
too little independent information to reach the
sufficient threshold 9+c of PROOF-38.
A more promising input is actual relative units from
a completed BNF, or algebraic elements from an
improved integral embedding lattice. No new GP run,
class-group rank certificate, Selmer upper bound,
Mordell-Weil upper bound or global case exclusion
is obtained. The Mac BNF is not modified.
