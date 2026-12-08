# PROOF-19 — complete global unit classes modulo seventh powers

## Scope and dependencies

Continue the ideal descent of PROOF-15–18 for a hypothetical primitive
signed solution U^4+V^3=W^13. The three number fields K of degree 14
and their maximal-order certificates are those of PROOF-12 and
PROOF-16. Write alpha=W(u-1)/(v-1)=lambda^7 gamma^2 and
(gamma)=(a/b)^7, with lambda=2 for 864a1 and lambda=1 otherwise;
b^2=(lambda). Stage 16 proved that gamma belongs to
V_7= {z in K*: ord_P(z)=0 mod 7 at every finite prime}/K*^7.
The exact sequence
1 -> O_K^*/O_K^{*7} -> V_7 -> Cl(K)[7] -> 1
remains the global framework.

This stage computes the ENTIRE ordinary unit group modulo seventh
powers, and intersects its local image with the necessary character
sets of Stages 17 and 18. It does not compute Cl(K)[7], and it does not
claim a full basis of the ordinary unit group as an integral lattice
or a complete proof of the signature.

## 1. Discovery of explicit units

The fields have signature (2,6) and thus unit rank seven, with roots
of unity +/-1. Consequently O_K^*/O_K^{*7} has dimension seven over
F7, irrespective of the class group or the regulator. Direct searches
of short elements and ratios with matching absolute norm did not
find nontrivial units. Instead, use relations between principal ideals.

Candidate integral elements are obtained by LLL reduction of the
maximal-order embedding lattice, with three choices of positive
embedding weights and signed sums of up to three reduced basis
vectors (up to two in the third trial). Numerical embedding
approximations are used only for discovery; the arithmetic
verification is wholly exact. Retain elements of nonzero absolute
norm prime to 7, with complete principal ideal factorizations over
prime ideals of norm at most 127. The rational elements used as
relations have the usual ramification exponents. At unramified
primes, retain a norm-divisibility relation when only one residue
factor vanishes. At ramified primes, compute local norm valuations
using lifted primitive idempotents of the maximal-order algebra.

The resulting relation matrices have the following dimensions
(rows = factor-base prime ideals; columns = principal relations):
864a1: 38 x 199, rational rank 38, 3285 candidates tested.
864b1: 36 x 166, rational rank 36, 3195 candidates tested.
864c1: 44 x 187, rational rank 42, 3202 candidates tested.
The factor base is not certified to generate the class group; none of
these ranks gives an upper bound on the actual class-group 7-rank.

A vector in the integral kernel of the relation matrix defines an
explicit product of integral elements, with integer exponents of either
sign, having zero valuation at every finite prime. Hence it is a unit.
Convert rational nullspace vectors to primitive integral vectors and
retain seven with independent local seventh-power characters. The
committed compact certificate contains the 74 elements used by the
21 chosen products, their full ideal factorizations, and every exponent
and character vector. Coordinates c are in the Stage 16 integral
basis, not the original polynomial basis. There is no need to expand
the products with large exponents.

## 2. Independent exact certification

The verifier does not repeat the approximate lattice search or trust
its valuation method. It reconstructs the maximal-order multiplication
matrices from the Stage 16 certificate. At each good rational prime,
the residue map for a prime ideal is reduction modulo the appropriate
irreducible factor of the defining polynomial, applied to the integral
basis (the basis denominator is prime to these primes). At 2,3,13,
primitive idempotents and the stable Frobenius image of O_K/pO_K
identify the residue maps, as in PROOF-16. A prime ideal lattice is
the inverse image of the corresponding residue-map kernel. Hermite
normal form gives an integral basis whose index is the residue-field
cardinality. Labels [p,k,f,e] are the rational prime, the index in
the sorted list of local factors, the residue degree, and ramification
index. At good primes the factors are sorted by ascending coefficient
tuples modulo p; at ramified primes the idempotents are sorted in the
integral basis.

For each claimed prime factor P with exponent k of an element a, form
P^k and P^(k+1) by exact multiplication of ideal lattices and Hermite
normal form. Check their expected indices, and check a is in P^k
but not in P^(k+1). The product of the norms of the claimed factors,
with these multiplicities, must equal the exact absolute norm of a
(the determinant of its integer multiplication matrix). Thus there
are no unaccounted prime factors. For each of the 21 products,
all valuations cancel exactly, proving that the product is a unit.
This verifies the claimed relations independently of the discovery
method. The 74 element norms and 604 ideal-power membership tests
all passed.

For any element a with norm prime to 7 compute its character in
O_K/7O_K from ((a^E - 1)/7) mod 7, with E=7^14-1 in the two inert
fields and E=7^4-1 in 864c1. The latter is valid simultaneously on
the linear and quartic factors, since E/(7-1) is 1 mod 7.
All computations can be performed modulo 49, since the order is
unramified at 7. The verifier powers in the maximal-order
multiplication matrices modulo 49, rather than the discovery
implementation's convolution in the polynomial basis, and converts
the resulting character to the polynomial basis modulo 7. Sum the
characters with the exact exponents of each product and compare the
21 vectors. All matrices of seven vectors have rank exactly seven
over F7.

The local character vanishes on seventh powers. Therefore no
nontrivial linear combination of these seven units is a seventh
power in K, and they are independent in O_K^*/O_K^{*7}. By Dirichlet's
unit theorem this is a full basis of that seven-dimensional space,
with no GRH, no analytic class number formula, no approximation
of a regulator and no unproved assertion about a fundamental-unit
index. In particular localization at 7 is injective on the ordinary
unit classes of all three fields. This is not a claim that the
seven units generate the full integral group O_K^*.

## 3. Exhaustive intersection on the unit branch

Let the chosen units be epsilon_1,...,epsilon_7 in the order of the
certificate. For every hypothetical solution with the ideal a/b
principal, gamma has the form epsilon_1^c1 ... epsilon_7^c7 * eta^7
for eta in K* and c_i in F7. Conversely, if Cl(K)[7] is trivial,
this is an exhaustive representation for gamma for this model.
It is not currently exhaustive if Cl(K)[7] is nontrivial.

For 864a1 and 864b1 the necessary sets of PROOF-17 are expanded
to their 686 full character vectors. For 864c1 use the regular and
singular character sets of PROOF-18, restoring all seven scalar
characters in the two linear and three quartic factors. The unit
vectors for this model are evaluated at the reference residue roots
in the F_(7^4) presentation of Stage 18. The two sets have cardinalities
18816 and 5824 and are disjoint.

We solve the linear system expressing each allowed local vector
in the certified unit basis. Independently enumerate the 7^3 and
7^4 half-sums, and check all 7^7 pairwise sums for membership in
the local sets. The two methods agree exactly on every accepted
class; the independent method also recovers the actual coordinates
of each accepted vector. This is an exhaustive finite unit-class
calculation (2470629 combinations across the three fields), not
a bounded search over integer values of the original equation.

The exact results are:
- 864a1: seven of 823543 classes. Only epsilon_1 can occur with a
  nonzero exponent. All allowed characters are scalar. In Stage 17
  coordinates the only accepted branches have i=0 and t=0, with
  all s allowed. Hence, on the principal branch, j=-216 mod 49,
  and alpha=2^7 * epsilon_1^(2c) * eta^14 for some c=0,...,6.
- 864b1: one class, the identity. Its unique Stage 17 branch is
  i=t=s=0. Hence on the principal branch gamma is a seventh power,
  alpha a fourteenth power, j=-13824 mod 49 and W=1 mod 49.
- 864c1: one class, the identity, in the regular branch with j=17
  mod 49 (j0=1536). There are no unit classes in the singular branch.
  Thus on the principal branch gamma is a seventh power and alpha a
  fourteenth power; 7 does not divide V.

An unconditional implication relative to the preceding modular
reduction is that any hypothetical primitive solution with 7 dividing
V must come from 864c1 and its ideal a must have a nontrivial class
killed by seven. Indeed the other two models exclude r=0 modulo 7
by Stage 09, and this calculation excludes the principal branch of
the remaining model. In particular such a solution would imply
7 divides the class number of K_864c1. This implication does not
prove that this class number is prime to 7.

## 4. Remaining obligations

No field class number or class-group 7-torsion has been computed.
PARI/GP, Sage and cypari2 are absent and package download attempts
were blocked by unavailable network/DNS in the computation environment.
The Stage 16 GP driver is still available for an external certified
class-group calculation. If bnfcertify(B,1)=1 and the provisional
class number is prime to seven, the quotient certificate suffices
to prove Cl(K)[7]=0; if not, exact 7-primary representatives must be
computed. See the official PARI documentation for bnfcertify:
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html .
The full fundamental-unit certification via PARI is no longer
needed for this particular mod-seven unit calculation.

Even if all three groups have no 7-torsion, the remaining unit
branches still require a global rational-point or descent argument.
The four target/twist pairs have not been globally eliminated.
No claim of a complete signature proof, research priority, external
peer review or formal verification in Lean is made.
