# PROOF-67 — the j-1728 divisor adds no universal anti-norm direction

The branch already contains PROOF-65 and PROOF-66, which implemented
the residue-character and combined localization audits. We preserve
those commits and the parallel Fermat F-series. This stage considers
a specific additional divisor support suggested by PROOF-16.

Let k=Q(omega), alpha=3*omega-1, delta=(v+2)^2+4, and C the
conic s^2=alpha*delta over k as in PROOF-40. Write
 S=v^6+4v^5+11v^4+4v^3-11v^2-22v+12.
The identity P R^3-1728(v-1)=delta S^2 (PROOF-16) implies
in each specialized field delta(v) S(v)^2=(j0-1728)(v-1).
Here j0-1728 is -1944,-15552,-192, supported at 2,3.
If a prime outside 2,3 divides S(v), it must have v=1;
but S(1)=-1, a contradiction. Thus S(v) is a unit away
from 2,3. This makes its function-field fibre a natural
candidate for extra norm-one functions.

## 1. S is irreducible over k

At p=37, omega has roots 10 and 26; either defines a degree-one
prime of k. The monic reduction of S over F37 is irreducible.
The exact audit uses the standard Frobenius criterion:
 X^(37^6)=X mod S,
 gcd(S,X^(37^2)-X)=gcd(S,X^(37^3)-X)=1.
Since 2 and 3 are the prime divisors of 6, these conditions
prove irreducibility. Monic reduction then proves the assertion
over k. In particular S defines one closed point of degree six.

## 2. Its quadratic fibre is nonsplit

The integer remainder of S modulo delta is 36+54v.
The resultant Res(S,delta)=Res(delta,S) is therefore
 (36+54r1)(36+54r2)
 =36^2-4*36*54+8*54^2=16848=16*81*13,
where r1+r2=-4, r1*r2=8.

In the residue field F37[v]/(S) of degree six, the norm
of alpha*delta is alpha^6*16848 modulo 37. The factor
alpha^6 is a nonzero square, while 13 is nonsquare modulo 37.
In a finite field of odd characteristic an element is square
if and only if its norm to the base finite field is square
(the quadratic character is the same exponentiation).
Thus alpha*delta is nonsquare in that degree-six residue field
for either omega embedding. The audit also independently
computes its power (37^6-1)/2 directly and obtains -1.
The element is a unit at the prime in the number field
k[v]/(S), since its residue norm is nonzero. A square unit
would reduce to a square, so the radicand is not square in
k[v]/(S). Therefore the fibre over S on C is a single closed
point fixed by A, not an exchanged pair.

## 3. Exact consequence for the universal family

Enlarge the divisor support in PROOF-40 from P,R,delta,v-1,
infinity to include S. Its anti-invariant divisor lattice
is unchanged: a fixed closed point has coefficient zero in
every anti-invariant divisor. Hence every norm-one rational
function on the conic with divisors in this enlarged support
is still generated modulo cubes by the two previous functions
gP,gR, by the zero-divisor and constant argument of PROOF-40.
Their specialization is well-defined because S has degree 6,
below the degree 14 of v over k. Consequently this natural
extension of the universal construction cannot improve the
ordinary obstruction ranks (1,1,0).

This is a specific exhaustion of a function-field support
family, not a result about arbitrary number-field units or
relative class groups. The specialized number-field primes
dividing S(v) can split even though its generic closed fibre
is nonsplit; the argument does not eliminate methods using
their actual ideal arithmetic.

## 4. Verification

The exact JS audit was executed: Frobenius and gcd tests,
integer remainder/resultant, direct quadratic character
tests for both embeddings, and j0-1728 support checks.
Standalone Node was not separately run. No new ordinary
class, class-rank bound, obstruction or Selmer upper bound.
All four global target/twist pairs remain open. No changes
to the running Mac BNF. Next pursue actual independently
support-certified compact elements, not the exhausted
universal divisor family.
