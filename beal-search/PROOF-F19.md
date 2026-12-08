# PROOF-F19 — level eight and genuine low-conductor survivors

Continue F18. Extend the global residual-conductor obstruction
to the missing parity case v_2(XYZ)=3. The theorem concerns
primitive additive triples, not a complete exclusion of Beal signatures.

## 1. Conductor at 2 and Serre weight

Let X+Y=Z be a positive pairwise-coprime triple. Normalize
the signed terms a+b=c with b even, a=-1 mod 4, and set
E:y^2=x(x-a)(x+b), as in F18. For v_2(b)=3 its conductor
at 2 has exponent 3. This is the standard Frey curve
conductor recipe (Soto Ballesteros, Proposition 4.3.1,
apply with coefficient triple (a,b,-c), bases 1,1,1 and
any auxiliary prime larger than all coefficient valuations).
The same recipe gives exponent at most 1 when v_2(b)>=4.
Thus for any v_2(b)>=3 the normalized curve conductor
at 2 divides 8. Reduction mod m cannot increase the Artin
conductor at 2 for m>=5 (tame invariants can only grow;
wild inertia has 2-power order, prime to m).
At odd primes the curve is semistable by F13.

Suppose E[m] is unramified at every odd l != m.
It is absolutely irreducible by Mazur's theorem for
full rational 2-torsion (F18), odd with cyclotomic
determinant, and has Serre conductor dividing 8.
The Serre weight is 2 or m+1 by the same local
semistable-at-m argument in F18. Strong Serre modularity
gives a cuspidal eigenform with trivial character,
level dividing 8, of one of these weights. The weight
2 space at level 8 is zero (genus zero), and forms
of all lower dividing levels embed by the usual
inclusion into level 8, preserving odd Hecke traces.
Thus we need only S_(m+1)(Gamma0(8)).
At each odd l!=m the same necessary trace set from
F18 applies, including the two multiplicative signs.

Reference: Eduardo Soto Ballesteros, New results on
modular forms and Fermat-type equations (2019), p.74,
Proposition 4.3.1:
https://diposit.ub.edu/server/api/core/bitstreams/9da65f62-6f7a-4c5d-bf4a-387015c0fda5/content
Bennett–Mihailescu–Siksek, The Generalized Fermat Equation,
Theorem 7(ii):
https://samirsiksek.github.io/siksek.github.io/papers/bealconj.pdf
For modularity and weight see F18's references.

## 2. A complete triangular level-eight basis

Write A(z)=2E2(2z)-E2(z), as in F18. On Gamma0(8) the
weight-two forms
 P=A(4z), Q=(A(z)-A(2z))/24, R=(A(2z)-A(4z))/24
have respective leading orders 0,1,2 with coefficient one.
Let D8=eta(2z)^4 eta(4z)^4. This is a weight-four cusp
form of trivial character and level 8: the two eta quotient
congruence sums are both 24, the product of the arguments
to their powers is a square, and each cusp order is positive
by the eta quotient cusp formula. It begins q+O(q^3).
The modular curve X0(8) has genus 0, four cusps, no elliptic
points. The dimension formula therefore gives dim S_k=k-3
for even k>=4. Put h=(k-4)/2. For j=0,...,2h define
 b=j mod 2, c=floor(j/2), a=h-b-c.
All are nonnegative, and the forms
 D8*P^a*Q^b*R^c
have weight k and leading term q^(j+1). Thus the k-3
forms are a basis, also of the q-integral lattice over
any coefficient ring at m>=5 by triangular elimination.
No database enumeration of newforms is required.

The same exact q-expansion and common eigenspace
algorithm as F18 is applied to this basis. We compute
one additional coefficient of each Hecke image and
check pairwise commutativity. All integer arithmetic
stays inside the exact JavaScript integer range for
the stated bounds (truncation index at most 1291).
A nonzero common kernel is necessary only; an empty
list rules out every eigenform, including those defined
over larger residue fields.

## 3. Executed calculation and resulting theorem

Characteristics tested: 5,7,11,13,17,19,23,29,31.
Test primes: 3,5,7,11,13,17,19,23,29,31,37,41,43,
excluding the residual characteristic. Actual exclusions
at level 8: 11, 13, 19, 23, 29.
Survivors: 5, 7, 17, 31.

For EVERY positive primitive additive triple with
v_2(XYZ)>=3 and every m in the excluded list, there
exists an odd l != m with m not dividing v_l(XYZ).
This follows from the same exact tame inertia
criterion F13 and the low-level contradiction.
For a Beal signature containing m as exponent,
the prime l must occur on another leg.
All Beal triples have v_2(XYZ)>=3. Thus for signatures
containing one of these five primes the empty odd
residual support configuration is ruled out without
the earlier restriction v_2(XYZ)>=4. This is not a
proof of any full signature, and does not bound
nonempty residual conductors.

## 4. Genuine limitations of the low-level sieve

The exceptions 17 and 31 from F18 are genuine for
the general additive-triple problem. The triples
1+16=17 and 1+31=32 have normalized signed terms
(-1,-16,-17) and (-1,32,31). Their odd conductor support
is exactly {17} and {31}, respectively. Hence E[17]
and E[31] have no odd ramification away from the
residual characteristic, and the 2-adic exponents
are respectively 0 and 1 by the F18 minimal model.
Also 1+7=8 gives signed terms (-1,8,7) and is a
genuine level-dividing-eight example for m=7.
The point-counted traces of these curves agree with
the surviving profiles at every tested prime (the
residual characteristic is not tested). The two
F18 exceptions cannot be excluded by a universal
claim about all primitive additive triples; the
Beal power restrictions must actually enter any
further argument. None of these triples is a Beal
counterexample. No actual example or impossibility
is asserted for the m=5 survivor.

## 5. Audit and scope

The JS function executed successfully in the connector.
Extra Hecke coefficient checks 752;
commutation entry checks 73404.
Full matrices and examples saved in results/fermatF19.json.
The independent point-count check uses the committed F18
results as well as the new level-eight results.
Standalone Node and Sage/PARI not separately executed.
No new full signature exclusion, no new data for the
degree-56 BNF, which is untouched. Next investigate
nonempty residual conductor support or add genuine
power constraints to the surviving profiles; merely
extending prime trace tests cannot remove the exhibited
additive examples.
