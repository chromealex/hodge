# PROOF-F18 — global ramification forced by low-level Hecke operators

Continue F13/F15. Unlike the preceding good-prime trace-only sieve,
we use the assumption of a very small GLOBAL residual conductor.
We prove a necessary condition on primitive additive triples; no
entire Beal signature is excluded.

## 1. Semistable normalization

Let X,Y,Z be pairwise-coprime positive integers with X+Y=Z.
Assume the unique even term is divisible by 16. Permute the
signed terms of X+Y-Z=0 and negate all terms if necessary
to obtain signed integers a+b=c, b even, a=-1 mod 4.
This is not a change of exponents; use a,b,c here for signed
TERMS, not bases. The Frey curve E: y^2=x(x-a)(x+b)
has full rational 2-torsion. Its discriminant is 16(abc)^2
and c4=16(a^2+ab+b^2). At every odd prime dividing abc
the model is minimal multiplicative (F13); at other odd
primes it has good reduction. At 2 substitute x=4u,
y=8v+4u to obtain the integral model
 v^2+uv=u^3+((b-a-1)/4)u^2-(ab/16)u.
Its discriminant is (abc)^2/256 and c4=a^2+ab+b^2 is
odd. Thus it is minimal at 2; reduction is good if
ord_2(b)=4 and multiplicative if ord_2(b)>4. The curve
is semistable everywhere. Permuting and globally negating
the signed triple changes the original Frey curve at most
by a quadratic twist by -1 (translate/permutate the roots);
the twist is unramified at odd primes, so the odd
prime-to-characteristic inertia criterion is unchanged.
We may use the normalized curve throughout.

For a prime m>=5, E[m] is irreducible by Mazur's theorem
for full rational 2-torsion (Bennett–Mihailescu–Siksek,
Theorem 7(ii), cited below). Absolute irreducibility follows
also if irreducibility is stated over F_m: complex
conjugation has two distinct eigenvalues +1,-1 over F_m,
so an invariant line over the algebraic closure would
be one of its rational eigenspaces. The representation
is odd with cyclotomic determinant by the Weil pairing.

## 2. Global low-level hypothesis

Suppose E[m] is unramified at every odd prime l != m.
Its prime-to-m Artin conductor divides 2 by semistability.
The strong Serre modularity theorem of Khare–Wintenberger
and Kisin, with the Serre invariants for semistable
elliptic curves, gives a cuspidal eigenform of level 1
or 2, trivial character, and weight 2 or m+1.
The latter occurs at multiplicative reduction at m with
ord_m(Delta_min) nonzero modulo m; otherwise weight 2.
There is no weight-2 cusp form of level 1 or 2 (both
modular curves have genus zero). Level-one forms may
be viewed as oldforms at level 2, keeping all odd
Hecke eigenvalues. Hence a nonzero mod-m common
eigenvector must exist in the reduction of S_(m+1)(Gamma0(2)).

For each odd test prime l != m, the Frobenius trace
must lie in the following finite set modulo m:
  T_l={t in Z: t^2<=4l, t=l+1 mod 4} union {l+1,-(l+1)}.
At good reduction this follows from Hasse and full
rational 2-torsion; at multiplicative reduction, the
unramified residual Tate representation has trace
plus or minus (l+1), according to the splitting sign.
Both signs are allowed to avoid imposing an unjustified
reduction condition. This uses full residual inertia
and not just its semisimplification on inertia.

## 3. Complete explicit Hecke space, not sampled eigenforms

Put q=exp(2*pi*i*z) and define
 A=2 E2(2z)-E2(z), B=(E4(z)-A^2)/192,
 D=eta(z)^8 eta(2z)^8.
A and B are holomorphic modular forms of weights 2 and
4, and D is a cusp form of weight 8, all of level 2
and trivial character. These statements follow from
the transformation of E2, the usual E4 and the eta
quotient criterion (or the explicit identities cited
below). Their leading q coefficients are A=1+24q+...,
B=q+..., D=q+.... All coefficients are integral at
every m>=5 since 192 has prime factors only 2,3.

For even k>=8 the dimension formula for Gamma0(2)
(genus zero, two cusps, one order-two elliptic point
and no order-three elliptic points) gives
 d=dim S_k=floor(k/4)-1.
An explicit basis consists of the d forms
 F_j=D A^((k-8)/2-2j) B^j, 0<=j<d.
Their leading orders are j+1 with coefficient one;
thus they are independent, and dimension proves
completeness. The triangular first d coefficients
also show that they form a basis for the q-integral
lattice over the local coefficient ring at m: the
coordinates of any q-integral form are integral by
successive elimination. This holds after extending
the coefficient ring. In particular reduction of a
normalized eigenform cannot disappear. The level-2
space at k=6 is zero by the same dimension formula.

Compute each T_l on this basis using the standard
q-expansion formula
 (T_l f)_n=f_(ln)+l^(k-1) f_(n/l),
where the second term is zero unless l divides n.
The first d coefficients determine the matrix
exactly modulo m. The audit computes them via
finite modular convolutions of the exact series,
then verifies coefficient d+1 as a redundant check.
Integer operations remain exact: truncation index
is at most 575, divisor cubes and all intermediate
integer arithmetic are below 2^53. The algorithm
also verifies commutation of every pair of constructed
Hecke matrices and the known T3 coefficient at
weight 8 (12) and the weight-12 oldform scalar (252).
No approximation, numerical diagonalization, or
database completeness assumption is involved.

For each allowed trace a in T_l reduce it modulo m
and impose (T_l-a I)x=0 on the current eigenspace
by Gaussian elimination. Keep all nonzero common
kernels, for all choices of allowed traces. A system
of linear equations over F_m has the same rank over
its algebraic closure, so this also excludes eigenforms
with larger coefficient fields. Empty final list proves
impossibility under the low-conductor hypothesis.
A surviving kernel is only a necessary condition,
not a constructed elliptic curve.

## 4. Executed theorem for the tested characteristics

The audit covers every prime 5<=m<=101, with odd test
primes 3,5,7,11,13,17,19,23 excluding m. It terminates
early if no candidate remains. Actual excluded list:
 5, 7, 11, 13, 19, 23, 29, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101.
Not excluded by these tests: 17, 31.
The proof is therefore:

For every primitive positive triple X+Y=Z whose even
term is divisible by 16, and for each prime m in the
excluded list, there exists an odd prime l != m dividing
XYZ such that m does not divide ord_l(XYZ).

Indeed otherwise F13 implies the low-conductor
hypothesis, contradicting the complete modular space
calculation. This is a finite list of residual primes,
but applies to UNBOUNDED integer triples and exponents.
For a Beal signature containing m as an exponent,
the prime l must lie on a different leg (pairwise
coprimality). Consequently the hypothetical simultaneous
vanishing of odd residual supports from F15 is impossible
whenever the signature contains one of these m and
the even term is divisible by 16. This is an exclusion
of a RAMIFICATION CONFIGURATION, not of the signature.
The parity assumption holds automatically if the exponent
of the even leg is at least 4, or its base is divisible
by 4. The case even exponent 3 and even base of valuation
one is outside this proof. No conclusions for m=3 or
other untested primes.

The exception m=17 cannot be removed merely by assuming
a primitive additive triple and the present parity
condition: 1+16=17 gives normalized signed terms
a=-1,b=-16,c=-17, whose curve has minimal discriminant
17^2 and conductor 17, so E[17] is unramified at every
other prime. This is not a Beal counterexample. No claim
that m=31 corresponds to an actual curve is made.

## 5. Sources and verification

- Bennett, Mihailescu, Siksek, The Generalized Fermat Equation,
  Theorem 7(ii), https://personal.math.ubc.ca/~bennett/BeMuSi-Springer-2016.pdf
- Khare and Wintenberger, Serre's modularity conjecture (I),(II),
  Annals of Mathematics 169 (2009), plus Kisin for the
  even-conductor lifting ingredient. Preprint I:
  https://www.esi.ac.at/preprints/esi1891.pdf
  See also the standard Serre invariants for semistable curves,
  Ribet–Stein, Lectures on Serre's conjecture, in Arithmetic
  Algebraic Geometry (Park City 1999).
- W. Stein, Modular Forms: A Computational Approach,
  dimension formulas, https://wstein.org/books/modform/modform/dimension_formulas.html
- Level-2 forms A and D, explicit identities in
  On the zeros of certain modular functions, section Level 2,
  https://citeseerx.ist.psu.edu/document?doi=0210841cffb47afe10ec0a971c1fe1e20719249f&repid=rep1&type=pdf

verifyF18.mjs was executed in the connector JS environment.
All full matrices, allowed traces, kernel counts and remaining
trace profiles are retained in results/fermatF18.json.
Extra coefficient checks: 504.
Hecke commutation entry checks: 6565.
Standalone Node and Sage/PARI were not separately executed.
The result is a deduction from established theorems with
explicit finite modular arithmetic, not a claim of novelty
in the literature or a proof of Beal. It is independent of
the BNF for (3,4,13), which remains untouched.
