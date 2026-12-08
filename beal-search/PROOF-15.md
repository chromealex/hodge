# PROOF-15 — degree-14 ideal descent at the thirteenth-power denominator

## Scope and dependencies

Continue PROOF-07–14 for a nonzero primitive signed solution
U^4+V^3=W^13, U>0, with gcd(U,V)=gcd(U,W)=gcd(V,W)=1.
Use the four surviving target/twist pairs of PROOF-08, the restrictions
gcd(W,6*13)=1 and the target-specific j mod 13 in PROOF-08/09, and the
degree-14 fields and polynomial parametrization of PROOF-12.
The argument is a new necessary-condition step within this project; it does not
claim research priority, a class-group computation, or a full proof of Beal.

Write P(t)=t^2+3t+9, R(t)=t^4+3t^3+5t^2-4t-4,
J(t)=P(t)R(t)^3/(t-1), f_j(t)=P(t)R(t)^3-j(t-1).
The three targets F have j0=-216,-13824,1536 respectively and
K=Q(v), f_j0(v)=0. The associated Frey curve E has
j=1728 V^3/W^13, with j not 0 or 1728.
References for the modular reduction and the X0(13) parameter are given in
PROOF-12 (Freitas–Naskrecki–Stoll, §9 and X1_13_opt.magma).

## 1. Transport of the degree-14 field

The 14 points of the fiber of X0(13) over a non-special j correspond to the
14 lines in the 13-torsion space. A Galois-equivariant isomorphism of the
13-torsion modules induces an isomorphism of these Galois sets; a quadratic
twist changes the action only by scalars and hence does not change the lines.
The stabilizer of the chosen line is thus the same for E and F. Since f_j0
is irreducible by Stage 12, the target Galois set is transitive. The parameter
u of the transported line lies in K and generates K, with monic minimal
polynomial f_j of degree 14. This argument uses the full module congruence,
not just a coincidence of traces at finitely many primes.

As f_j(1)=13 and the degree is even,
N_K/Q(u-1)=13, independently of j. Also N_K/Q(v-1)=13.

## 2. Prime ideals dividing W

Let p divide W, k=ord_p(W)>0. Then p is not 2,3,13 and
ord_p(j)=-13k. The field K is unramified at p by PROOF-12.
Use normalized valuations ord_q at primes q over p, so ord_q(p)=1.

If u is integral at q, the equation P(u)R(u)^3=j(u-1)
implies ord_q(u-1)>=13k. Hence u is 1 modulo q; P(1)=13 and
R(1)=1 are units there. In fact ord_q(u-1)=13k.
If u is not integral, the unique lowest-valuation terms in P and R
are their leading terms. Thus
14 ord_q(u) = -13k+ord_q(u-1) = -13k+ord_q(u),
and ord_q(u-1)=ord_q(u)=-k.

The norm of u-1 is 13, so its p-valuation is zero. Let s be the sum of
the residue degrees of the primes at which u is integral. As K has
degree 14 and is unramified at p, the norm formula gives
0=13k*s-k*(14-s)=14k(s-1).
Therefore s=1: there is exactly one integral prime q_p, of residue
degree 1, and all other primes have the negative valuation -k.
Multiplication by W gives
ord_q(W(u-1))=14k at q_p, and 0 at all other primes over p.

For p not dividing W, j is p-integral, f_j is monic integral over Z_p,
and u is integral at every prime over p. For p not 13, the norm identity
then implies ord_q(u-1)=0 at all these primes.

## 3. Identification of the prime above 13

For each target, the following exact polynomial reductions hold:
864a1: f_j0(t)=(t-1)^14 mod 13, f_j0(1)=13;
864b1: f_j0(t)=(t-1)(t-4)^13 mod 13, ord_13(f_j0(4))=1;
864c1: f_j0(t)=(t-1)(t+2)^13 mod 13, ord_13(f_j0(-2))=1.

For 864a1, translation by 1 yields an Eisenstein polynomial at 13,
so K has a unique prime over 13, of e=14 and f=1.
For the other two, Hensel factorization lifts the coprime linear and
degree-13 factors modulo 13. The linear factor is a unit at the
repeated residue a (4 or -2); thus the degree-13 factor, shifted by a,
is Eisenstein since its constant term has valuation 1. In both fields,
there are exactly two primes over 13, with (e,f)=(1,1),(13,1).

The algebraic integer v-1 has norm 13. In the first field its ideal is
the unique prime q_13. In the latter two fields its ideal is the
unique unramified prime q_13 because the residue 1 is the simple root
of f_j0. For the hypothesized u, Stage 09 gives j congruent to j0
modulo 13. Since W is prime to 13, u is integral there. In the first
field its norm again forces (u-1) at 13 to be q_13. In the other two,
the simple root 1 of f_j lifts to a degree-one factor over Q_13;
the polynomial f_j defines the same K, so this is the unique
degree-one local component. Thus (u-1) at 13 is again q_13=(v-1).
This identification does not assume that the displayed polynomial
order is maximal at 13; the argument uses local irreducible factors.

## 4. Global ideal equation and finite descent

Put a = product over p|W of q_p^ord_p(W).
The preceding calculations establish, at every finite prime,
(W(u-1)) = (v-1) a^14. Therefore for
alpha = W(u-1)/(v-1), one has (alpha)=a^14,
N_K/Q(alpha)=W^14 and N(a)=|W|. The ideal is integral
and its ideal class satisfies [a]^14=1.

Define K(empty,14)={alpha in K* : ord_q(alpha) divisible by 14 for
every finite q}/K*^14. There is an exact sequence
1 -> O_K*/O_K*^14 -> K(empty,14) -> Cl(K)[14] -> 1,
obtained by taking the fourteenth root of the principal fractional ideal.
In particular the remaining candidate square/7th-power classes of alpha
can be enumerated from ordinary units and only the 2- and 7-torsion of
the degree-14 field class group. No S-unit generators or class-group
calculations in the degree-84 field are needed for THIS condition.
Since the signature of K is (2,6) from Stage 13, the unit rank is 7,
and its roots of unity are +/-1 (K has a real embedding). Thus
|O_K*/O_K*^14|=2*14^7=210827008.
The norm condition and local conditions may reduce the candidate set.
This cardinality is not asserted to be the size of the Selmer set.

If Cl(K)[14] is trivial (NOT established here), then a=(gamma)
for an integral gamma and alpha=epsilon gamma^14 for a unit epsilon
of norm +1. More generally one needs class representatives and
generators of their fourteenth powers. This gives a concrete descent
problem in degree 14, not a proof of rational-point completeness.
No assertion is made that the degree-84 fake 2-descent can be
discarded. A further global argument still has to impose the actual
modular-curve, rational j and fourth-power constraints.

## 5. Splitting-type obstruction for p|W

Write j=p^(-13k)*c with c a p-adic unit.
The element t=p^k*u has monic local polynomial
p^(14k)*f_j(t/p^k), integral at p, with reduction
t*(t^13-c) mod p. It is squarefree because p != 13 and c is nonzero
mod p. Consequently its factor degrees give the actual residue degrees
in K at p, equivalently those of the target f_j0 (whose discriminant
is supported on 2,3,13).

If p != 1 mod 13, the 13th-power map on F_p* is bijective;
the factorization of t^13-c then has one linear factor and
12/o factors of degree o=ord_13(p). Including t=0, the
only allowed degree multiset is [1,1,o,...,o].
If p=1 mod 13, the only possibilities are 14 linear factors
when c is a thirteenth power, or [1,13] otherwise.
In fact c=1728*V^3/(W/p^k)^13 and 1728=12^3, so at such primes
the first alternative requires 12V to be a thirteenth power
mod p, and the second requires it not to be a thirteenth power.

The generator enumerates each rational prime 5<=p<=5000, p!=13,
and computes the residue-degree multiset using Frobenius powers and
gcds. There are 666 primes for each model and 1998 model-prime
factorizations. The independent SymPy check factors every polynomial
directly; the canonical [p,degrees,condition] sequences have matching
SHA-256 digests. Universal forbidden primes are the intersection of
the three sets classified FORBIDDEN; there are 349, including 242 above
1153. These restrictions apply to W, not all bases. Conditional residue
power/nonpower cases are recorded separately. They do not exclude an
entire model: the candidate W might avoid every forbidden prime.
No full class group, S-unit or Selmer computation has been run.

## Remaining proof obligations

Compute certified Cl(K)[14] and ordinary unit generators for the three
degree-14 fields, impose the norm constraint and remaining local
conditions on the ideal descent, and derive an exhaustive global
argument or combine with the existing genus-2/degree-84 approach.
All four original global pairs remain. The conclusions depend on
PROOF-07–12 and their published modular reduction. No GRH assumption
is introduced; no external review or formal proof is claimed.
