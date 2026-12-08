# PROOF-47 — ramification support and vanishing defect at 13

Retain PROOF-44–46 notation, k=K', F/k cyclic cubic, M=E'[phi^kappa].
Use the certified local decompositions in PROOF-15 and the simple-root
Hensel residues in PROOF-25. All statements apply to the three models.

## 1. Ramification outside 3 and 13

Over k(omega), F(omega) is obtained by adjoining a cube root of
C/A=(3*omega-1)/(3*omega^2-1) * ((v-3*omega^2)/(v-3*omega))^2.
The two constant factors have norm 13; the product of the linear
factors is P. By PROOF-12 all are units outside 2,3,13.
At a place of residue characteristic !=3, a Kummer cubic with
valuation divisible by 3 is unramified: remove the uniformizer
cube and use the separable reduction of X^3-unit. This holds even
when the unit is not a cube.

At 2 the constant factors are units and the two linear factors
cannot both vanish modulo the prime: their difference is a unit.
If P is not a unit then v-1 is a unit, since P(1)=13. From
P R^3=j0(v-1) we obtain ord(P) = ord(j0)-3 ord(R).
The rational 2-adic valuations of j0 are 3,9,9, all multiples
of 3; extension multiplies valuations by the ramification index.
Thus the valuation of C/A is divisible by 3 at every prime over 2.
Consequently F(omega)/k(omega) is unramified there. Since adjoining
omega has degree at most two, a ramification index divisible by
three in F/k could not disappear after this base change. Hence F/k
is unramified outside 3 and 13, including at 2.

## 2. Ramification at 13

At 13 omega splits with residues 3 and 9. Choose omega=3. Then
3*omega-1 is a unit, 3*omega^2-1 has valuation e (the absolute
ramification index), and 3*omega^2 has residue 1. At the residue-1
prime P has valuation one in K: P R^3=j0(v-1), with R(1)=1,
j0 a 13-adic unit and ord(v-1)=1. Thus ord(C/A)=2-e.
At the other primes P is a unit, so ord(C/A)=-e.
For 864a1 this is -12, hence unramified. For 864b1 and 864c1
the two valuations are 1 and -13, so the extension is totally
ramified at both primes. Passing to k multiplies the valuations
by at most two and does not change divisibility by three.

## 3. Vanishing of local H^1(k_v,M) at 13

M has quadratic character of c'=delta*(-5+2*d), d^2=13.
Every completion at 13 contains mu_3. We show c' is nonsquare.

For 864a1 put pi=v-1, a uniformizer by PROOF-15. The translated
Eisenstein polynomial has constant term 13 and leading term pi^14;
dividing its equation by pi^14 gives 13/pi^14=-1 modulo pi,
because every intermediate coefficient is divisible by 13.
The residue field is F13, where -1 is a square. Hensel therefore
shows 13 is a square in K_v. The quadratic extension k/K splits
at this prime. In either completion c' has odd valuation one
(delta has valuation one and -5+2*d is a unit).

For 864b1 and 864c1, the absolute ramification indices in K are
1 and 13, both odd, so k/K is ramified quadratic at each prime,
with residue field F13 and d a square root of 13.
At the degree-one prime, write v=1+13*a mod 169, with a=9,4
respectively. Then delta/13 has residue 1+6*a. Divide c' by
d^2; its unit residue is 8*(1+6*a), respectively 11 and 5,
both nonsquares in F13. At the other prime delta has residue
1 or 4, so c' has residue 8 or 6, also nonsquares.
Thus M is a nontrivial local quadratic character everywhere at 13.

For a nontrivial quadratic character M of order three in residue
characteristic 13 with mu_3 present, local H^1 is zero. Indeed
over its quadratic splitting field the multiplicative group
modulo cubes has dimension two, as does that of the base.
Restriction is injective by norm (degree two), hence an
isomorphism; the anti-invariant subspace is zero.
Consequently the Stage 46 defect D_v vanishes at every v|13,
even in the ramified cubic cases.

## 4. Consequence and remaining work

The sum of local defects in Stage 46 reduces exactly to those
above 2 and 3. At 2 the cubic is unramified but E' can have bad
reduction, so no vanishing assertion is made there. At 3 neither
ramification nor local Kummer defects are computed here.
The sufficient rank criterion is unchanged except for this
reduction: 3*(s0+d2+d3)-b <=6.

The JS audit checks both Hensel residues, four nonsquare unit
residues, the square of -1 and the rational 2-adic valuations.
The mathematical ramification and cohomology arguments are
not replaced by this audit. No numerical Selmer rank, class
group result, new obstruction or global case exclusion.
