# PROOF-29 — full triadic image at the (3,2) completion of 864b1

## Scope

Continue the degree-nine isogeny descent of PROOF-25–28. The
local image dimensions for 864b1 rely on the relative local
decompositions of PROOF-26, which used the user's partial Mac
GP field-arithmetic record. This stage treats the completion
of K with e=3, f=2, hence absolute degree six. There is one
completion of M=K(omega) above it, with e=6, f=2, and the
quadratic extension L/M splits there. The exact local image
dimension from PROOF-26 is seven. The last completion of K
with e=6, f=1 remains untreated.

## 1. Construct the local fields

Write f(X) for the degree-14 polynomial of 864b1 from
PROOF-12, F=Q_3(w) with w^2+w+2=0, an unramified quadratic
extension (the reduction of the quadratic is irreducible).
Expand f(w+3+T) in O_F[T]. Modulo 3 the root T=0 has exact
multiplicity three. Its monic cubic factor G(T) is uniquely
Hensel-lifted, with the remaining factor coprime to T.
At a step modulo 3^n, divide the polynomial by the current
monic cubic. Divide the remainder by 3^n, multiply modulo
T^3 by the inverse of the residual quotient, and add 3^n
times the resulting correction to the cubic. This is the
usual coprime-factor Hensel lift; the script checks divisibility
of each remainder and the final factorization congruence.

For G(T)=T^3+a2*T^2+a1*T+a0, the exact coefficient valuations
(normalizing v_F(3)=1) are v_F(a0)=5, v_F(a1)=4,
v_F(a2)=2. The substitution pi=9/T gives the reciprocal
monic polynomial

 pi^3+(9*a1/a0)*pi^2+(81*a2/a0)*pi+729/a0.

Its nonleading coefficients are divisible by 3, and its
constant coefficient has valuation one. It is Eisenstein,
so the field k=F(pi) has e=3 and f=2. The element
v=w+3+9/pi is a root of f. Conversely its residue is w;
the simple-root Hensel lift of w^2+w+2 in Q_3(v) supplies
w itself, and then pi is in Q_3(v). Thus k=Q_3(v) is the
desired completion, rather than a larger auxiliary field.
The code derives the cubic to precision 3^(b+7), and its
reciprocal coefficients to 3^(b+2), for working precision b.

Let q=omega-1 with q^2+3*q+3=0. The ramified quadratic
Q_3(omega) cannot be contained in k, whose absolute
ramification index is odd. Over k the extension m=k(omega)
is ramified, since an unramified extension cannot contain
an element of 3-adic valuation 1/2. Hence m has e=6,f=2.
Normalize the valuation by v_m(3)=6. Then v_m(pi)=2,
v_m(q)=3 and rho=q/pi has valuation one.
The following six elements over F form a basis:

  1, pi, pi^2, q, pi*q, pi^2*q/3.

Their respective valuations are 0,2,4,3,5,1. These are all
distinct modulo six, so there is no cancellation between
the leading terms of a linear combination. The minimum
of coefficient valuations times six plus these weights
is its exact valuation. Since the weights are precisely
0,...,5, the basis is an integral basis over O_F.
Reduction of the two monic polynomials and scaling the
last basis vector gives its multiplication table.
The implementation checks all required divisions and
computes the table modulo 3^b with two extra ternary
digits in the input cubic, covering its denominators
(at most 9). It checks rho*pi=q and v_m(rho)=1.

## 2. Cube classes in the degree-twelve field

The residue field is F_9, and m contains mu_3. The standard
local multiplicative-group structure gives
dim_F3 m*/m*^3=[m:Q_3]+2=14.
For clarity, the residue-unit group of order eight
contributes no classes. The principal-unit group has
a free Z_3 part of rank twelve and its 3-power roots
of unity give one additional dimension; the uniformizer
gives one. Put U_j=1+rho^j O_m. The logarithm on U_4
is an isomorphism (4>e/(3-1)), and cubing takes U_4
onto U_10. Thus it suffices to do exact unit arithmetic
modulo rho^10. Each of the nine levels U_j/U_(j+1)
for 1<=j<=9 is the additive F_9.

The program constructs a triangular generating list with
two independent leading residues in each of these levels.
It first uses available cubes of 1+b*rho^k, with k=1,2,3
and b in {1,w}, and completes the leading-residue basis
with units 1+b*rho^j. The computed cube leading directions
(in the basis 1,w) are:

  level 3: (1,0),(2,2);
  level 6: (1,0),(2,2);
  level 9: (2,1).

The unit complement consists of the two directions (1,0)
and (0,1) at each of levels 1,2,4,5,7,8, and (1,0) at
level 9. The 18 directions give unique digit expressions
modulo rho^10 by successive leading-residue elimination.
The five cube directions give at least 3^5 distinct
products in the cube subgroup; the unit quotient dimension
thirteen proves its order is exactly 3^5 in U_1/U_10.
Therefore the thirteen complementary unit generators form
a basis modulo cubes. This argument establishes coordinates
for all units, not only the tested inputs. For a general
element, first record its valuation modulo 3 and remove
the uniformizer power. Raise the normalized unit to the
eighth power to kill its residue, then use triangular
elimination and multiply the thirteen resulting coordinates
by 2, the inverse of 8 modulo 3. This gives the full
14-dimensional multiplicative cube class.

The code checks 18 cubes of principal-unit generators and
20 product identities for selected elements (38 controls).
The elimination never relies on a floating-point embedding.

## 3. Seven witnesses and precision

Use the explicit descent function of PROOF-26 with
omega=1+q and s^2=delta*(3*omega-1), where delta=(v+2)^2+4.
A square root s in m is constructed, independently witnessing
the relative splitting. Select that root for the norm-kernel
coordinate; its other sign gives inverse cube classes.
The output coordinates are the valuation followed by the
thirteen unit coordinates of Section 2.

Evaluate on integral points of Y with x in k. The generator
uses modular square-root Newton iteration over m to discover
candidates, then projects the y approximation onto the
first three basis coordinates (the k-subspace). It recomputes
the square residual and checks the strict Hensel inequality
in that subspace. This last check is essential: a square
root over m alone would not give a k-rational divisor.
The normalized valuations used by the program are v_m;
dividing them by two for elements of k gives the same
strict Hensel inequality in k. Each verified point supplies
a local Jacobian class relative to the reference point of
PROOF-26, whose function value is one.

At b=30, thirteen x trials gave seven accepted square roots
and twelve usable evaluations before reaching rank seven.
The seven witnesses have x equal to pi (both signs of y),
(1+2*w)*pi, 2*pi, (2+w)*pi, w, and w+pi.
The seven rows are recorded in results/local29-summary.json
together with their row-reduced matrix and the coordinate
conventions. The exact unreduced numerator and denominator
valuations are both 6 for the first five rows, and both 5
for the last two. They are nonzero and far from the
precision boundary.

The square residual valuation for s is 175 at coefficient
modulus 3^30; the seven projected y residuals are 178,178,
176,176,176,176,176. The square-root checks use the strict
Hensel inequality v_m(residual)>2*v_m(derivative).
The code computes the resulting lower bounds on errors in
the numerator and denominator; their minimum is 166,
including a conservative bound from the coefficient
precision. Every coefficient in the function is integral.
Consequently the true valuations and the normalized units
modulo rho^10 agree with those calculated.

In particular the numerical divisions used to extract leading
residues do not consume the available precision: the
implementation uses the conservative loss of six valuation
digits per division by rho, and checks that after at most
max(numeratorVal,denominatorVal)+9 such divisions at least
ten digits remain. The full precision of ring operations is
v_m(3^30)=180. At most 6+9 divisions are needed for the
witnesses, far inside that bound. The exact identities
rho*pi=q and 3/rho=-pi*(q+3) give the division formula.
The computation is repeated at b=34 with the same seven
rows. This is a higher-precision replay, not an independently
implemented arithmetic engine.

The matrix rank is seven. A separate direct enumeration
of its 3^7 linear combinations in Python also produced
2187 distinct vectors, all with first coordinate zero.
By the local dimension theorem in PROOF-26 these seven
actual point evaluations therefore span the entire local
isogeny image, not just a subgroup found by bounded search.
In particular its valuation projection is zero.

## 4. Consequence for the support of 864b1

Previously PROOF-27 removed all places over 2. PROOF-28
computed the first place over 3, whose valuation projection
has rank one. The present place has zero valuation
projection, so its unique M place and both split L places
can also be removed from the global support. Define S_M
to consist of the three remaining M places over 3, and
S_L of the six remaining L places above them. In the
norm-kernel description the ambient dimension is now

  17 + dim Cl(O_(L,S_L))[3] - dim Cl(O_(M,S_M))[3],

by the same Dirichlet/Kummer exact sequence as PROOF-25.
The earlier dimension formula was 18 plus the relative
S-class rank with the larger support. These class ranks
may change when a place is removed, so we do not claim
that the numerical dimension necessarily decreases by one.
The global class arithmetic and local/global maps have
not yet been computed.

The certified local basis dimensions for 864b1 are now
2+4+7=13 of the required 20; the remaining degree-six
completion (e,f)=(6,1) at 3 requires a basis of dimension 7.
No sufficient Selmer dimension bound, rank bound,
global rational-point classification, or exclusion of
one of the four target/twist pairs is established here.

## 5. Executed tests and artifacts

derive29.py and proof-local29.py were run in Python in
the Linux container, with b=30 and b=34; the stored
summary records the exact results and SHA-256 of both
full generated outputs. The source and summary Git blob
hashes were checked against the executed/local files.
The separately named committed script was rerun and its
full output compared byte-for-byte to the original run.
A separate enumeration checked all 2187 linear combinations
of the seven returned rows. The primary arithmetic was
not reimplemented in a second language; the tests are
strict precision certificates, arithmetic controls,
precision replay and independent rank enumeration.
The full JSONs including root coordinates are generated
by the scripts and are not committed; their hashes are
in the compact summary. No Mac GP class-group output
was received in this turn, and no new GP run is claimed.
No search engine or checkpoint files are changed.
