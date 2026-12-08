# PROOF-56 — explicit principal divisors and distinguished 3-torsion

Continue PROOF-55. Write L/M for the original quadratic
tower, A for its involution, and D0 for the signed divisor
over the degree-two K place at 3 defined in PROOF-55.
Write [D0] for its actual ideal class, not its reduction
modulo 3; D in PROOF-55 is the image in Cminus.

We determine an exact principal-divisor relation, valid
in the full ideal class group, for all three models.
This does not decide the remaining two D values.

## 1. A norm-minus-one element

Use alpha=3*omega-1, s^2=alpha*delta, and
 A_P=8+2*v+6*omega+3*v*omega.
The polynomial identity of PROOF-40 is
 A_P^2-s^2=-4*(v-3*omega)^2.
Put
 h=(A_P-s)/(2*(v-3*omega)).
All factors and denominators are nonzero by the field
degrees and the identity. Then h*A(h)=-1 and
 g_P=(A_P-s)/(A_P+s)=-h^2,
where g_P is the rational-divisor reference of PROOF-36.
The principal divisor of h is exactly anti-invariant.
At every nonsplit place it has zero valuation, regardless
of the valuations of the individual numerator factors.

A second exact identity is
 R(v)=(v^2-4)*P(v)+8*(v+4).
Both identities are checked symbolically below.

## 2. Exact dyadic support

By PROOF-27,34,35, the only split M places at 2 are the
two copies above the degree-eight K completion with
absolute (e,f)=(4,2). Their radicands are units, so v is
a unit since delta reduces to v^2. The reduction of f
at 2 is v^6*(v^2+v+1)^4, forcing its residue to be one
of the two primitive cube roots in F4. Exactly one
of the two M embeddings matches omega to this residue.
At that place set t=ord(v-3*omega)=ord(P(v))>0.
The other factor v-3*omega^2 is a unit.

Normalize ord(2)=4 and put r=ord(R(v)). Since v and
v-1 are units in the matching residue field, the
defining relation gives
 t+3*r=4*ord_2(j0).
In the identity of Section 1 both v^2-4 and v+4 are
units. Hence r=min(t,12) if t!=12, and r>=12 if t=12.
For a1 the right hand side is 12; for b1,c1 it is 36.
The case t>=12 would force t+3*r>=48, impossible.
Thus t=r, and the unique values are 3,9,9 respectively.
This reasoning is exact and does not divide a congruence
in a truncated dyadic ring.

At either split M place put t=ord(v-3*omega); t=0
in the nonmatching copy. The two integral factors
A_P-s and A_P+s have sum of valuations 8+2*t
by the norm identity, and their difference has
valuation 4 since s is a unit. If t=0 both valuations
are 4: unequal valuations would force their minimum
to be 4 and contradict the sum. If t>0 the valuations
are unequal (otherwise their difference would have
valuation >=4+t), with minimum 4 and maximum 4+2*t.
Subtracting the denominator valuation 4+t gives
valuations -t,+t for h in the matching split pair
and 0,0 in the other pair.

Define Q0 to be the difference of the matching dyadic
L prime where h has positive valuation and its conjugate.
This orientation is intrinsic to h, not an arbitrary
choice of square root. There is only one such pair.
The contribution to div(h) at 2 is exactly k2*Q0,
where k2=3,9,9.

## 3. Exact triadic support

At every v-unit place at 3, v-3*omega is a unit.
Both integral factors in the norm identity are then
units, and h has zero valuation.

In the degree-two K completion, Stage 50 proves
ord_3(v-12)=5/2 for a1,b1 and ord_3(v)=1/2 for c1,
with ord_3(3)=1. Its M completions all have absolute
ramification index 2 (PROOF-28,33,35). For a1,b1,
v-3=9+(v-12) has valuation 2, whereas
3*(omega-1) has valuation 3/2. Their difference
v-3*omega therefore has valuation 3/2.
For c1 it has valuation 1/2, by the distinct valuations
of v and 3*omega. In normalized integer valuations
this gives k3=3,3,1 respectively.

In the selected L-prime embeddings from PROOF-28,33,35,
s has residue 1. For a1 the square-root routine enumerates
the residue pairs (a,b) in lexicographic order and chooses
(1,0) before (2,0), the two roots of 1 in F9. The b1,c1
routines start the lift at 1. Thus the chosen orientation
of D0 in PROOF-55 uses precisely s=1 in the residue field.
At these primes A_P reduces to 2, so A_P-s is a unit
and h has valuation -k3. At the conjugate primes its
valuation is +k3, by the norm-minus-one identity.
Consequently the contribution to div(h) at 3 is -k3*D0.
For a1 D0 consists of one pair; for the other models it
is the sum of the two pairs with the indicated orientations.

## 4. No other support, and exact class relations

At 13 all M places are nonsplit in L by PROOF-25,
so their valuations vanish by anti-invariance.
Away from 2,3,13 the element P(v) is a unit: otherwise
P(v)*R(v)^3=j0*(v-1), with j0 a unit, gives v=1 in
the residue field, contrary to P(1)=13. Both v-3*omega
and its conjugate are integral, so each is a unit.
The norm identity and the unit denominator show that h
is a unit there too.

We have thus proved the exact principal divisor equation
 div(h)=k2*Q0-k3*D0
with the following coefficients:

  model   k2   k3
  864a1    3    3
  864b1    9    3
  864c1    9    1

In the actual anti-invariant ideal class subgroup
(whose elements change sign under A), write Q=[Q0].
Then

  a1: 3*([D0]-Q)=0,
  b1: 3*([D0]-3*Q)=0,
  c1: [D0]=9*Q.

For a1,b1, define the explicitly given fractional ideal
 I with divisor D0-(k2/3)*Q0. The principal ideal (h)
 equals I^(-3). This certifies a particular class of
order dividing three without computing a class group.
It is NOT a certificate that the class is nonprincipal,
and division of the class relation by 3 is invalid.

For c1 the stronger actual ideal-class relation says
[D0] is divisible by 9, hence D=0 modulo 3, in agreement
with the independent rational-divisor witness of PROOF-55.

For b1 put T=[I]. Then D is the image of T in Cminus,
because [D0]=T+3Q and 3T=0. Thus D belongs to the image
of the anti-invariant class-group 3-torsion in its
quotient modulo 3. It cannot be detected by the
higher-order cyclic 3-primary factors alone: in a cyclic
factor of order 3^a with a>=2, every element killed by 3
is divisible by 3. Consequently, if the actual relative
3-primary group has no cyclic direct factor of exact
order 3, then D=0. More generally a nonzero D requires
a nonzero order-three component of T in that quotient.
For a1, the analogous statement concerns D minus the
image of Q, rather than D itself.

These are restrictions on the actual class group.
A merely provisional BNF, or an upper-bound certificate
that only asserts the actual group is a quotient, does
not in general certify absence of order-three direct
factors: a quotient of Z/9 may be Z/3. Do not infer
D=0 for b1 from that information alone.

A useful future target is to decide the ideal I modulo
cubes in the actual class group, or exhibit a principal
relation for D0 modulo cubes. The explicit expression for
h already supplies its principal-cube witness and avoids
an unrestricted search for a generator of I^3.

## 5. Executed audit and limits

verify56.mjs verifies both symbolic identities over
Z[omega], reconstructs the relevant exact integer Taylor
coefficient valuations from the three defining
polynomials, checks uniqueness of the dyadic valuation
pairs, and checks the elementary b1 group implication on
finite cyclic 3-primary examples. It ran in the connector.
The field and prime-decomposition inputs are from the
previous stages; no new local-field engine or actual
ideal-class calculation was executed. Standalone Node
was not separately run. No numerical upper bound on
c_rel or new ordinary obstruction rank is obtained.
The Stage 55 values D for a1,b1 remain unknown; c1 is zero.
All four global target/twist pairs remain open.

Next: use the explicit ideal I in a class-group or
unramified-character computation, or obtain additional
certified global ordinary classes. No restart or change
to the user's running Mac BNF.
