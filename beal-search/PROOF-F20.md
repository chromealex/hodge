# PROOF-F20 — incompatible residual conductors of the same Frey curve

Continue PROOF-F13,F15,F18,F19. We use the fact that the residual
representations must come from the SAME rational elliptic curve.
The following exclusion is stronger than testing each characteristic
in isolation. It is not a proof of an entire Beal signature.

## 1. Common integer trace, including bad reduction

For a primitive additive triple X+Y=Z with v2(XYZ)>=3, take the
normalized signed Frey curve from F18 and F19. Use this same
normalization for every characteristic. Write R_m for the set
of odd primes l != m for which the full E[m] is ramified.
By F13,
 R_m = {l odd : l|XYZ, l!=m, m does not divide ord_l(XYZ)}.

If R_p=R_q=empty for distinct p,q>=5, then at every odd
test prime l outside {p,q} both representations are unramified.
At good reduction they have a common integer trace t=a_l(E),
with t^2<=4l and t=l+1 mod 4 (rational 2-torsion).
At multiplicative reduction both traces are the residues of
the SAME integer t=+(l+1) or -(l+1): the unramified Tate
representation has this trace, and the splitting sign is a
property of the curve, not the residual characteristic.
So the common trace lies in
 T_l = {t in Z : t^2<=4l, t=l+1 mod 4} union {+-(l+1)}.
There is no other odd bad reduction by the Frey model.

If the two level-2 (or level-8) Hecke profiles surviving F18
(or F19) are r_l mod p and s_l mod q, a necessary condition
is the existence of t in T_l satisfying both congruences.
This requires no assumptions about a prime of good reduction
not dividing the unknown bases. It includes the multiplicative
case and compares the same integer in both characteristics.

## 2. Executed cross-characteristic exclusion

The F18 level-2 sieve has just the surviving characteristics
17 and 31, for every tested prime 5<=m<=101. Their profiles
are incompatible at l=7:
 T_7={-8,-4,0,4,8}, r_7=4 mod17, s_7=0 mod31.
There is no common integer.

The F19 level-8 sieve has survivors 5,7,17,31 among the
tested primes 5<=m<=31. Every pair of surviving profiles
is incompatible. Actual witnesses (p,q;l; residues):
 (5,7;11;4,3)\n (5,17;7;1,4)\n (5,31;7;1,0)\n (7,17;5;2,15)\n (7,31;5;2,29)\n (17,31;7;4,0).
The complete allowed trace sets and witnesses are in
results/fermatF20.json. All individual excluded characteristics
already force nonempty R_m by F18 or F19.

Consequently, conditional only on the hypotheses of those
proved modular sieves:
 - If v2(XYZ)>=4, at most ONE of the 24 odd primes from 5 to 101
   can have R_m empty.
 - If v2(XYZ)>=3, at most ONE of the nine odd primes from 5 to 31
   can have R_m empty.
Here the word "conditional" refers to the displayed parity
condition and the prior modularity results, not to an unproved
conjecture. This does not imply nonemptiness at all primes
outside the tested lists.

The audit also extracts test primes at which each surviving
profile requires good or multiplicative reduction, because
one of the two trace subsets is impossible. These are additional
necessary conditions, not a proof of an actual surviving curve.

## 3. Beal-specific consequence for the union of supports

Let X=a^p, Y=b^q, Z=c^r be a hypothetical primitive Beal
solution with three distinct odd prime exponents from one
of the appropriate tested lists. For any odd prime dividing
XYZ, primitivity puts it on a unique leg. Its valuation in XYZ
is a multiple of that leg's exponent. Hence that prime
cannot belong to the residual support for the exponent of
its own leg. It also cannot belong to the support for its
own residual characteristic (by definition of R_m).

At least two of R_p,R_q,R_r are nonempty by Section 2.
In particular the simultaneous-empty configuration is
impossible for ALL distinct triples in the tested range,
not only triples containing an individually excluded prime.
There are 2024 unordered exponent triples for the
level-2 range, and 84 for the level-8 range.
These are counts of forbidden support configurations, NOT
counts of solved signatures.

If all three supports are nonempty, their union has at least
two distinct odd primes: no single prime can ramify in all
three representations because it lies on one exponent leg.
In particular this conclusion holds if all three exponents
are individually excluded by F18 or F19 (respectively
1540 and 10 unordered triples).

There is also a precise restriction if the union is a
singleton {l}. Exactly two supports are nonempty and one
is empty, say R_m with m one of p,q,r. The unique l lies
on the leg with exponent m, since the support for the
exponent of that leg cannot contain l. The other two
characteristics both ramify at l. Thus l differs from them.
It also differs from m: F15 says that if R_m is empty, the
prime m divides another leg with valuation not divisible
by m, so m cannot divide the leg with exponent m.
Consequently l is NOT any of p,q,r. Moreover at prime m
the other two residual representations are unramified
(since m!=l and the characteristics are distinct), hence
their product divides ord_m(XYZ), while m does not divide
that valuation by F15. This restricts the coefficient normal
form of F15 but does not exclude it.

The result does not apply to a repeated exponent, the
exponent 4, or characteristic 3 without separate work.
For level 2 the even term must be divisible by 16, which
holds automatically for these signatures with all exponents
>=5; level 8 includes the parity case v2=3 for other possible
applications of the pair theorem. The number of primes in
a nonempty union is still not bounded above.

## 4. Verification

verifyF20.mjs reads the actual committed F18/F19 profile files,
reconstructs the integer trace sets, checks every pair of
surviving profiles at all shared test primes and records an
incompatible witness. It also enumerates finite support masks
to check the elementary combinatorial implication of Section 3.
No new Hecke-space construction is needed or claimed.
The JS audit function was executed in the connector.
Standalone Node was not separately executed. The general
argument rests on the previously proved modularity and
local conductor criteria, plus exact congruence arithmetic,
not on enumerating bounded bases a,b,c.

No full Beal signature excluded. No new class-group or
Selmer result for (3,4,13), and no Mac BNF intervention.
Next: use actual power conditions to constrain the singleton
union configurations, or compute joint profiles for small
nonempty residual conductors without pretending their size
is uniformly bounded.
