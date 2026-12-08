# PROOF-16 — fixed squareclass and certified maximal orders

## Scope

Continue the degree-14 ideal descent of PROOF-15 for a primitive signed
solution U^4+V^3=W^13, with U>0, V,W nonzero, and the four surviving
target/twist pairs of PROOF-08. This uses the genus-2 projection of
PROOF-12 and does not replace the degree-84 fake 2-descent if that
additional route is needed. No class group, complete signature,
or global rational-point classification has been computed.

## 1. The squareclass is fixed by the genus-2 projection

Write
P(t)=t^2+3t+9,
R(t)=t^4+3t^3+5t^2-4t-4,
delta(t)=(t+2)^2+4,
S(t)=t^6+4t^5+11t^4+4t^3-11t^2-22t+12.
Direct multiplication gives the universal identity
P(t) R(t)^3 - 1728(t-1) = delta(t) S(t)^2.
(The source code checks the full polynomial identity over Z.)

For J(t)=P(t)R(t)^3/(t-1), this gives
J(t)-1728 = delta(t) S(t)^2/(t-1).

The notation v, u=N(x)/D(x), H:y^2=delta(v)*((N+2D)^2+4D^2)
is that of PROOF-12. For a finite u on this projection,
delta(u)/delta(v) is a square in K: explicitly
delta(u)/delta(v)=(y/(delta(v)D(x)))^2 for finite x and D(x)!=0.
The two projective points at infinity have u=v, so the same square
relation holds there. If D vanishes at a finite x, u is a cusp,
incompatible with the finite j of a nonzero solution. All denominators
and S(u),S(v) are nonzero in the cases under consideration because
j,j0 are finite and neither equals 1728. Also delta(v) is nonzero
by PROOF-12. Let z in K* be a square root of delta(u)/delta(v).

From the equation and the Frey formula,
J(u)-1728 = -1728 U^4/W^13, while J(v)=j0.
Thus, using alpha=W(u-1)/(v-1) from PROOF-15,
alpha = ((1728-j0)/1728) *
        (W^7 z S(u)/(U^2 S(v)))^2.

For the three target curves the rational prefactor is
9/8=2*(3/4)^2 (864a1), 9=3^2 (864b1),
and 1/9=(1/3)^2 (864c1).
Consequently alpha=lambda*beta^2 with lambda=2,1,1 respectively.
This assertion is an equality of squareclasses in K*/K*^2;
it does not assert that 2 must be nonsquare in K.

A second universal identity, verified for the Stage 12 polynomials N,D,
is N^2+3ND+9D^2=P(v)(x^2+x+1)^3. It records the
degree-three component of the cover; no additional exclusion is inferred
from it in this stage.

## 2. Remove the unknown 2-primary part from this descent

PROOF-15 established (alpha)=a^14 for an integral ideal a of K.
For lambda=2, the certificate in Section 3 verifies that every
prime over 2 has even ramification index. Thus every finite
valuation of lambda is even; this is automatic for lambda=1.
Hence lambda^7 itself belongs to the group of elements with
all finite valuations multiples of 14.

Putting gamma=beta/lambda^3, we get
alpha=lambda^7*gamma^2, with every finite valuation of gamma
a multiple of 7. Equivalently, if b is the integral ideal
satisfying b^2=(lambda), then (gamma)=(a/b)^7.
The class of a/b is therefore killed by 7. For lambda=2 we do
not assume that b is principal: this is important, because
the 2-primary component of [a] may be the known class [b].

Let V_l = {x in K*: ord_q(x)=0 mod l for all finite q}/K*^l.
The allowable classes of alpha in V_14 lie in the explicitly
known coset lambda^7 * image(V_7 -> V_14, gamma -> gamma^2).
Indeed the map is well-defined and injective: if a quotient of
two squares is a fourteenth power, the corresponding quotient
of their square roots is plus or minus a seventh power, and
minus one is itself a seventh power. Conversely any such
coset element has the fixed squareclass and the required
valuations. This characterizes these two necessary conditions,
not the full set of possible Beal solutions.

The usual exact sequence
1 -> O_K^*/O_K^{*7} -> V_7 -> Cl(K)[7] -> 1
shows that its cardinality is 7^7 * |Cl(K)[7]|, since K has
signature (2,6), unit rank 7, and only the roots of unity +/-1.
The unit contribution is 823543 instead of 2*14^7=210827008,
a factor of 256. The number of allowable ideal-descent classes
has additionally lost the factor |Cl(K)[2]|. No calculation of
Cl(K)[7] or of actual fundamental units is implicit here.
This new route needs only ordinary units and 7-torsion, not
unknown 2-torsion. Further global constraints must still be imposed.

## 3. Exact maximal orders and local decomposition

The three field polynomials of Stage 12 are irreducible.
SymPy Round Two generates candidate integral bases. The committed
certificate stores each basis as columns of a rational matrix B
in the power basis (common denominator and integer numerator matrix).

The verifier, without invoking Round Two, performs these checks:
- B^-1 is integral, so Z[v] is contained in the candidate lattice.
- Construct the rational companion matrix for multiplication by v.
  For every column b_i of B, form the multiplication matrix M_i in
  the candidate basis. All matrices have integer entries. Hence the
  full-rank lattice is a unital order.
- Compute the trace-pairing matrix from traces of M_i M_j and its
  determinant. Check the index-discriminant identity.
- For each p dividing this determinant (2,3,13), calculate the
  nilradical of the finite algebra O/pO as the kernel of an iterated
  Frobenius whose exponent is p^k >= 14. Its preimage is the p-radical I.
  A lattice basis H is obtained by Hermite normal form.
  For alpha in the multiplier ring (I:I), the fact p belongs to I
  implies p*alpha belongs to O. Express alpha as z/p with z in O.
  The condition alpha*I subset I is the linear congruence system
  obtained from the matrices H^-1 M_i H[:,j], modulo p.
  These matrices are integral because I is an O-ideal.
  The computed rank is 14 in each case, so z lies in pO and
  (I:I)=O. The p-radical multiplier criterion (Round Two)
  proves p-maximality. See Magma handbook, Example
  'Implementing the Round 2 Algorithm':
  https://docs.magma-maths.org/GlobalFields/NumberFieldsAndOrders/creation.html
  and SymPy number field documentation:
  https://docs.sympy.org/latest/modules/polys/numberfields.html .
  No prime outside the discriminant can divide an overorder index.
  Together these checks certify the maximal order.
- Independently of the prime_decomp routine, enumerate primitive
  idempotents in the Frobenius-fixed subalgebra, which is a product
  of copies of F_p. They identify the local factors of O/pO.
  The dimension of a local factor is e*f, and its dimension after
  the iterated Frobenius is f; this gives the residue degree and
  ramification index.

All nine p-maximality checks have rank 14, with all matrix entries
and rank calculations exact. The three fields have the same
positive discriminant 2^18*3^14*13^13 =
379752872857420887269572608; equality of discriminants is NOT a
claim that the fields are isomorphic. The prime types (e,f)
are (2,1),(2,2),(4,2) at 2; (2,1),(3,2),(6,1) at 3;
and (14,1) at 13 for 864a1 versus (1,1),(13,1) for
864b1 and 864c1. These verify the even-valuation assertion of Section 2.

## 4. Class-group computation remains outstanding

The runtime has SymPy, but no PARI/GP, Sage or Magma, and a
network attempt to obtain a package failed. The degree-14
class groups have NOT been computed. The new proof_class16.gp
script is supplied for optional external execution, not as a
completed calculation. It uses bnfinit(f,1) for provisional
class-group and unit data. The PARI/GP documentation states that
bnfinit data may depend on GRH, and bnfcertify(B,1) certifies
that the actual class group is a quotient of the computed group.
In particular, if the provisional class number is prime to 7
and that certification succeeds, Cl(K)[7]=0 unconditionally.
If the provisional group has 7-torsion, this quotient certificate
gives only an upper bound on the size of Cl(K)[7]. Full
bnfcertify(B) must succeed before claiming exact class-group
invariants and full fundamental unit generators. Reference:
https://pari.math.u-bordeaux1.fr/dochtml/html/General_number_fields.html .

The squareclass refinement and maximal-order certificates
are unconditional relative to the published modular reduction
used in previous stages. No GRH-dependent result is counted
as established. The four global cases still survive. Next:
certify the 7-torsion information, enumerate the actual unit
and ideal representatives, and derive additional global
constraints on the rational j. No claim of research priority
or formal proof in Lean.
