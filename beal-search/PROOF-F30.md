# PROOF-F30 — cyclotomic descent closes the quintic profile

Continue F28/F29. We eliminate R_5={3} when 5 is a Beal
exponent and e=v2(XYZ)>=4, using an exact infinite descent,
not additional auxiliary-prime enumeration. We identify
the remaining characteristic-17 representation globally.
No entire Beal signature is proved.

## 1. The quintic equation

F29's only surviving coefficient profile for m=5 gives
 u^5+405*v^5=w^5, with nonzero signed integer bases and
pairwise coprime terms. Since 5 is odd, put x=w, y=-u,
z=v; then x^5+y^5=5*3^4*z^5. In particular x and y
are relatively prime and prime to 5.

Let K=Q(zeta), zeta a primitive fifth root of unity,
O=Z[zeta], lambda=1-zeta. Its class number is 1:
the discriminant is 125 and the Minkowski bound is
(4/pi)^2*(4!/4^4)*sqrt(125)<2, so every ideal class
has an integral ideal of norm 1. Alternatively see
Conrad, page 1. The prime 5 has ideal factorization
(5)=(lambda)^4, and 3 remains prime in O because
the order of 3 in (Z/5Z)^* is 4. The audit independently
checks that Phi_5 is irreducible modulo 3 by excluding
all monic linear and quadratic divisors.
Each difference of distinct fifth roots of unity is
a unit times lambda, and 1+zeta^i is a unit for i!=0.

## 2. Unit lemma for the descent

We need the fifth-power case of Kummer's unit lemma.
It also has a short direct proof in this field.
For a unit epsilon in O, epsilon/conjugate(epsilon)
is a root of unity by Kronecker's theorem, and the
roots of unity are +/-zeta^j. Reduction modulo lambda
shows the sign is positive, as conjugation acts
trivially on the residue field F5 and epsilon is
a unit. Since 2 is invertible modulo 5, multiplying
epsilon by a suitable power of zeta makes it real.
The real subfield is Q(sqrt(5)), and its units are
+/-phi^k, phi=(1+sqrt(5))/2=1+zeta+zeta^(-1).
For completeness phi is fundamental: take a positive
real unit, multiply by powers of phi to obtain a unit
whose real value t is in [1,phi). If its norm is +1,
the integral trace t+1/t lies in [2,sqrt(5)), hence
is 2 and t=1. If its norm is -1, its integral trace
t-1/t lies in [0,1), hence is zero and t=1, which
would have norm +1. Thus all units of O have the
form +/-zeta^j phi^k.

Modulo (5), O/(5)=F5[lambda]/(lambda^4), and
 zeta=1-lambda,
 phi=3+lambda^2+lambda^3.
If epsilon is congruent to a rational integer mod5,
its lambda coefficient forces j=0 mod5, and its
lambda^2 coefficient then forces k=0 mod5. The sign
is a fifth power too. Hence epsilon is a fifth power
of a unit. The audit also verifies this result on all
25 residue unit classes. The general Kummer lemma is
classical; see Conrad pp. 5–6 (reference below).

## 3. Infinite descent with one exceptional prime

We prove a stronger statement: no nonzero elements
a,b,c in O, all prime to lambda and with (a,b)=1,
can satisfy
 a^5+b^5 = epsilon*lambda^N*D*c^5,
 where epsilon is a unit, D is either 1 or 3^4,
 N>0 and N=4 mod5.
The initial quintic equation has this form: strip
the lambda part from z, use 5=unit*lambda^4, and take
D=3^4. The original signed bases give (a,b)=1.
Note that D is allowed to share primes with c.
No assumption that it is prime to c is needed.

Assume such a triple exists and choose one with the
least N among both allowed values of D. Factor
 a^5+b^5 = product_(j=0..4)(a+zeta^j*b).
Because lambda divides the product and all roots
reduce to 1 mod lambda, it divides all five factors.
Their pairwise differences have lambda valuation
exactly one since b is a lambda-unit. Exactly one
factor has valuation at least two: the five numbers
(a+zeta^j*b)/lambda modulo lambda are distinct, so
one is zero. All other factors have valuation one.
Rotate b by a fifth root of unity (leaves b^5
unchanged) so the high-valuation factor is a+b.
Then v_lambda(a+b)=N-4 >=2. Since N=4 mod5, N>=9.
Outside lambda the five factors are pairwise coprime:
a common prime would divide b from their difference,
and then a, contradicting (a,b)=1.

If D=3^4, its sole exceptional prime ideal (3)
can occur in at most one factor. Choose i=1 or 2
such that neither a+zeta^i*b nor a+zeta^(-i)*b
contains this exceptional prime. Such a choice
exists because the pairs {1,4} and {2,3} are disjoint.
If D=1 either pair is available. All ideal exponents
outside lambda in these two factors are multiples of
5, so class number one gives
 a+zeta^i*b = epsilon_+ * lambda * c_+^5,
 a+zeta^(-i)*b = epsilon_- * lambda * c_-^5,
with c_+,c_- lambda-units. The high-valuation factor
has the form
 a+b = epsilon_0 * lambda^(N-4) * D' * c_0^5,
where D'=3^4 if that exceptional prime lies in the
high factor and D'=1 otherwise. For D=1 take D'=1.
All three c_+,c_-,c_0 are lambda-units and pairwise
coprime by the outside-lambda disjointness. The
assertion about the high factor follows by removing
D' and lambda^(N-4) from its ideal, leaving an exact
fifth power of an ideal. It is not necessary to
extract a fifth root of D' itself.

Use the identity
 zeta^i*(a+zeta^(-i)*b)+(a+zeta^i*b)
       = (1+zeta^i)*(a+b).
After substituting and dividing by lambda and the
unit coefficient of c_-^5, obtain
 c_-^5 + eta*c_+^5
      = eta_0*lambda^(N-5)*D'*c_0^5,
where eta,eta_0 are units (1+zeta^i is a unit).
Since N>=9, the right side is divisible by lambda^4,
that is, by 5. All fifth powers in O reduce to
rational integers modulo 5, and c_+ is invertible
modulo 5. Therefore eta is congruent to a rational
integer modulo 5. By Section 2 it is a fifth power
of a unit, which can be absorbed into c_+.
We obtain another triple of the SAME stipulated
form with D' in {1,3^4}, all bases lambda-units,
the first two coprime, and N replaced by N-5.
The new N is still positive and 4 mod5. This
contradicts minimality. Equivalently, iteration
would reach N=4, whereas five factors divisible
by lambda already force valuation at least 5.

This proves no primitive nonzero signed integer
solution to the surviving quintic equation. The
argument is a modification of classical Case II
Kummer descent: the exceptional prime is avoided
by one of two pairs and can only remain on the
third term or disappear. We make no claim of
priority over existing generalized Fermat work.
The initial N need not be a multiple of 5.
In fact the same argument works for a regular
odd p>=5, replacing 5 by p and 4 by p-1, with
D supported on at most (p-3)/2 distinct principal
prime ideals different from lambda, with any
fixed nonnegative exponents less than p. At each
step choose one of the (p-1)/2 disjoint conjugate
index pairs avoiding these exceptional primes;
allow D' to be any subproduct of D. The class
group has no p-torsion so the residual ideal pth
powers are principal, and Kummer's unit lemma
applies because N-p>=p-1. This generalization is
not required for the concrete quintic exclusion.

## 4. Characteristic 17: actual reference and obstruction

F29's other surviving e>=5 coefficient profile gives
 u^17+288*v^17=289*w^17.
It has the rational point (1:1:1) and nonzero integer
solution u=v=w=1. This is NOT a Beal counterexample
because 288 and 289 are not perfect powers with
exponent >2. The whole diagonal equation cannot
be excluded by a proof of nonsolvability.

Consider E_*: y^2=x(x+1)(x-288), corresponding to the
normalized signed terms (-1,-288,-289).
The only bad primes are 2,3,17, and all are
multiplicative by F18. Their minimal discriminant
valuations are 2,4,4 respectively (term valuations
5,2,2 and the dyadic normalization). In particular
R17={3}; at 17 the valuation is nonzero modulo17.
The prime-to-17 conductor is 6, Serre weight 18
by F28. At 3 the double root is 0 and the tangent
coefficient is 1, so reduction is split. F28's
surviving common Hecke kernel at characteristic17
is a line. The audit recomputes its dimension and
matches reference traces at every saved test prime
different from 3, with U3=+1. Since E_* satisfies
the same modular hypotheses it occupies that line.
For any primitive additive triple with e>=4 and
R17={3}, the same common eigenline therefore fixes
all prime-to-6*17 Hecke eigenvalues over any
coefficient field. Chebotarev and Brauer–Nesbitt,
using absolute irreducibility as in F21, imply
 E[17] is isomorphic to E_*[17].
This is a global torsion identification, not an
isomorphism of elliptic curves or a classification
of rational points. It permits further global
tests, but E_* is a genuine additive example.

## 5. Two-prime support consequence

Combine Section 3 with F29. For e>=5 and a Beal
exponent m in {5,7,11,13,19,23,29,31}, R_m cannot
be {3}. For e>=4, the same holds excluding 7 from
that list. The surviving characteristic17
profile has e=5 mod17, so in particular it cannot
occur at e=4, but we do not claim its exclusion
when e>=5. In the e>=5 range only 17 remains
among the nine tested primes 5..31.

If a hypothetical Beal solution has three distinct
prime exponents all in the eight-element e>=5
excluded list, then e>=5 automatically and all
three residual supports are nonempty (F26/F27).
By F27, a union of size two with one prime 3
would force the support of the leg containing the
other prime to be precisely {3}. This is
impossible for every exponent in that list.
Consequently NO such union {3,L} exists for any
L, for any of the binomial(8,3)=56 unordered
signatures. The proof does not bound the bases
or L. Unions not containing 3, and unions with
three or more primes, are not excluded. If an
exponent 17 occurs with two other exponents from
this list, a union {3,L} would have to place L
on the exponent-17 leg and use the exact F29
characteristic17 coefficient profile. No exclusion
of this last configuration is asserted.

## 6. Audit and sources

verifyF30.mjs reads F28/F29, checks the exact two
remaining profiles, the cyclotomic identities,
irreducibility of Phi_5 mod3, fifth powers and
unit classes mod5, disjoint index-pair choices,
and the valuation step. The finite arithmetic
controls are not substitutes for the infinite
descent proof. It also recomputes the reference
kernel and point counts, and enumerates the 56
signature consequences. Exact JS audit executed
in the connector; standalone Node/Sage not run.
No modification of the Mac BNF, no new class
group data for (3,4,13), and no full Beal proof.

Reference: Keith Conrad, Fermat's Last Theorem for
Regular Primes, pp.1,5–6,
https://kconrad.math.uconn.edu/blurbs/gradnumthy/fltreg.pdf
(regularity, cyclotomic factors, Case II descent
and Kummer's lemma). The exceptional-prime
adaptation and remaining-profile application are
proved above. Prior results F13/F18/F21/F27/F28/F29
supply the modular reduction.
Next: investigate the degree-17 diagonal curve
with the known point, or seek a general uniform
obstruction for singleton supports {L} at unknown L.
Do not count 56 restricted configurations as
56 solved Beal signatures.
