# PROOF-F31 — uniform closure of the remaining {3,L} configuration in the tested nine-prime range

## 1. Statement

Let X+Y=Z be a primitive positive Beal triple with three
distinct prime exponents in [5,101]. Use the normalized
Frey curve and the odd prime-to-characteristic residual
supports of F13/F18. Assume the union of the three supports
is {3,L}, with L an odd prime different from 3.

We exclude every such configuration in which L lies on
the exponent-17 leg. In particular, combined with F30,
we exclude all unions {3,L} for all 84 unordered triples
of distinct primes in {5,7,11,13,17,19,23,29,31}.
There is no bound on L or on the integer bases.
No complete Beal signature is proved.

## 2. Global reference and two exact q-th powers

By F26 all three residual supports are nonempty in the
stated exponent range. By F27, the primes 3 and L must
lie on different legs, and the support of the exponent
of the L-leg is exactly {3}. If that exponent is 17,
R17={3}. Also e=v2(XYZ)>=5 since all exponents >=5.

F29 leaves precisely the coefficient profile
 u^17+288*v^17=289*w^17
with signed nonzero integer bases, where the exponent-17
leg is u^17. The even term and the term divisible by 3
are the same leg, 288*v^17. The term divisible by 17
is 289*w^17. All three terms are pairwise coprime;
signs have been absorbed into bases. Let q be the
original prime exponent of the even leg, and r the
remaining exponent. The three primes are distinct,
so q!=17. The letter q here is a prime exponent,
not a Tate parameter or Fourier variable.

The L-prime is on the u^17 leg by assumption. Since 3
is on the exponent-q leg, R_q cannot contain 3 (F13).
Its nonemptiness implies R_q={L}.

By F30 the global representation E[17] is isomorphic
to E_*[17], where E_*: y^2=x(x+1)(x-288). Its bad
primes are 2,3,17. At any odd prime l outside {3,17},
if its reference trace is not congruent to either
+(l+1) or -(l+1) modulo 17, then E must have good
reduction there: if it were multiplicative, its
17-torsion would be unramified because R17={3},
and the residual trace would be one of those two
multiplicative residues. At odd primes no other
bad reduction occurs by F13.

The audit checks this condition at q for ALL 23
prime exponents 5<=q<=101, q!=17. Consequently
q does not divide XYZ. Since R_q={L} and the two
other legs are prime to L, every odd prime valuation
in both of these legs is divisible by q, including
the only potential exception q, whose valuation is
zero. At 2, the even leg is itself an original
q-th power and the other leg is odd. Thus BOTH
signed integers 288*v^17 and 289*w^17 are exact
signed q-th powers. This uses the global support
information and the original power condition, not
just the degree-17 diagonal equation.

## 3. Complete auxiliary prime obstruction

Take an auxiliary prime l=1 mod q, distinct from
2,3,17, and forced good by the reference trace
criterion above. All three terms are then units.
Set
 t=-288*v^17/(289*w^17) in F_l.
Because q is odd and both terms are q-th powers,
t belongs to H=(F_l^*)^q. Also t!=-1 by
 1+t=u^17/(289*w^17).
The Frey curve of the signed pair
 (-288*v^17,289*w^17) has roots 0,-288*v^17,-289*w^17.
Permuting the three signed additive terms changes the
normalized curve at most by a quadratic twist (as
in F26); scaling roots by the second signed term
gives y^2=x(x-t)(x+1), also up to quadratic twist.
Hence a necessary condition is
 a_l(y^2=x(x-t)(x+1)) = +/- a_l(E_*) mod17.
We permit both signs. This is conservative and does
not require a specific ordering of the original
positive terms.

For q=13 and q=47 use additionally l=1 mod17.
Then chi(x)=x^((l-1)/17) is the power character with
kernel the nonzero 17-th powers, and the exact
coefficient equation implies
 chi(t)=chi(-288/289),
 chi(1+t)=chi(1/289).
These identities hold independently of L and
the other exponent r. Neither requires guessing
residues of the integer bases.

For every q the audit exhausts the ENTIRE subgroup H,
not bounded integer candidates. It records a prime l
where no t satisfies the necessary conditions.
Witnesses (q,l,reference trace,subgroup size):
5,11,-4,2
7,43,12,6
11,67,-12,6
13,443,-4,34 (both 17th-power characters also imposed)
19,419,4,22
23,277,30,12
29,59,12,2
31,373,6,12
37,149,-10,4
41,83,4,2
43,173,6,4
47,17579,-84,374 (both 17th-power characters also imposed)
53,107,-4,2
59,1181,-2,20
61,367,24,6
67,269,6,4
71,569,-6,8
73,293,-26,4
79,2371,4,30
83,167,16,2
89,179,-12,2
97,389,-26,4
101,607,-24,6
For the last difficult characteristic q=47, l=17579,
the two 17-character targets are 7723 and 8909,
and a_l(E_*)=-84. No element of the subgroup of order
374 meets both character tests and the trace test.
The complete table is retained in the JSON file.
For q=13, l=443, the same strengthened test gives
an empty set. All other witnesses require only
the q-power subgroup and trace.
Thus the assumption that L lies on the exponent-17
leg is impossible for every other even-leg exponent
in the tested range.

## 4. Consequences and limits

For distinct exponent primes among the nine 5..31,
F30 excludes R_m={3} for m!=17 at e>=5.
If a two-prime union {3,L} occurs, the exponent of
the L-leg must therefore equal 17. Sections 2–3
now exclude that last possibility. The 56 triples
not containing 17 from F30 are joined by the 28
triples containing 17, for 84 total. This excludes
an infinite family of support configurations for
each such signature, NOT all solutions with that
signature. For the larger range 5..101, we rule
out the specified L-on-17 assignment, but F30 did
not rule out R_m={3} at all m>31. We make no claim
about those assignments or unions not containing 3.

The coefficient and torsion argument uses earlier
F13,F26,F27,F29,F30; the independent finite audit
verifies the entire subgroup using both power images
and power-character kernels, each point count by
both square residue counts and Euler's criterion,
and the exact F29 profile/F30 reference from saved
JSON. There were 591 dual point counts,
545 ratio tests and 812 character comparisons.
All arithmetic exact at these finite bounds. JS
audit executed in connector; standalone Node not
separately executed. This is not a proof of the
absence of all rational points on the degree-17
diagonal curve. It is an obstruction specific to
the Beal exponent and support requirements.
No new full signature exclusion; Mac BNF untouched.
