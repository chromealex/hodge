# PROOF-F47 — triple-character CRT certificates for the last directed pair

## Scope

Continue F44–F46 with the same precise hypotheses. The last
weight-two own-characteristic pair (p,q)=(31,7) has signed
primitive nonzero terms
 A=31^155 a^217, B=b^7, C=2^215 c^217, A+B+C=0,
where C is also an rth power for a distinct prime r>=5.
R_31={L}, R_7={31}, R_r is a nonempty subset of {31,L},
and L is an odd prime dividing B, L!=31. The nonemptiness
hypothesis for the tested r<=101 is inherited from F45.
By F39, E[7] is globally isomorphic to E0[7],
 E0:y^2=x(x+1)(x+32).
F46 excluded ten of the 22 third primes 5..101
different from 7,31. This stage excludes five more:
37, 53, 59, 61, 79.
The last directed pair remains open for other r and
unbounded r; the cumulative directed-pair count is
551/552, not 552/552. No entire Beal signature is solved.

## 1. Exact triple-character conditions

All surviving F45/F46 groups are mask 2 or mask 3
(mask 1 already eliminated). Preserve the complete
placement-specific coefficient lists of F46. For F45's
six forced-good exponents, the A r-power class is 31^t,
and no term is divisible by r. In F46's general branches
A's r-power class is 31^t r^k, with k=0 unless r|A;
C is always an exact rth power. The saved tuple encoding
is id=t*r+k. The unknown coefficient on B at L is left
unrestricted in its rth-power class, a conservative
relaxation; no bound on L or on the integer bases is
needed. The third residual modular representation is
not assumed identified: its conductor can depend on L,
and its weight can depend on the r-valuation.

Take an odd prime ell=1 mod (434*r), so that the three
distinct prime character orders 31,7,r all divide ell-1.
Require the reference trace a_ell(E0) not congruent to
either +(ell+1) or -(ell+1) modulo 7. As in F39/F45,
this forces good reduction of the hypothetical E, hence
all of A,B,C are ell-units. In particular the test is
safe even if ell might otherwise have been the unknown L.
Let u=A/C mod ell, so u!=0,-1 and 1+u=-B/C.
Write chi_d(v)=v^((ell-1)/d). The necessary conditions
from the exact F44 normal form and F46 coefficients are
 chi_31(u)=chi_31(4),
 chi_7(u)=chi_7(31/32),
 chi_7(1+u)=chi_7(1/32),
 chi_r(u)=chi_r(31)^t chi_r(r)^k.
The first constant uses -215=2 mod31; the seventh-order
constants use 155=1 mod7 and 215=5 mod7. All signs are
odd powers, so these character conditions are unaffected
by signed term conventions. As before, the trace of
y^2=x(x-u)(x+1) must match the reference trace up to
sign modulo 7; both signs are permitted, which enlarges
rather than narrows the necessary set.

## 2. A finite targeted certificate via CRT

Let g be a primitive root of F_ell^*. The three characters
of u specify its discrete logarithm modulo 31,7,r.
Since these moduli are coprime, there is a unique residue
j0 modulo 217*r for every target triple. The complete
candidate coset consists of
 u=g^(j0+n*217*r), 0<=n<(ell-1)/(217*r).
Filter out u=-1 and enforce the character of 1+u.
Thus an exact target can be tested using only
(ell-1)/(217*r) ratios before the final character,
rather than all ell-2 ratios or integer bases.
The coefficient (t,k) is fixed across all auxiliary
primes, and each placement/support group is preserved.
The same target character may represent several tuples;
all are retained if any ratio in that target passes.

For every selected witness the audit verifies primality,
the reference trace and forced-good inequality. It factors
ell-1 and checks primitive root order. It constructs the
entire coset by the CRT exponent formula, verifying each
ratio by modular powering and the exact expected coset
cardinality and distinctness. It independently constructs
the same list by enumerating the larger 31*7-character
coset (step 217 in the exponent), testing the r-character
and the 1+u condition; the two lists must agree exactly.
This second enumeration does not rely on the CRT residue
for the third character. For every candidate in the
filtered list it computes the trace by the exact quadratic
character sum, checks the Hasse interval and congruence
from full rational 2-torsion, and retains both signs.
No early stop on successful candidates is used in the final
certificate. Every target with no accepted ratio is
impossible. Repeat with the same surviving tuples.

All modular products are strictly below 2^53 at the chosen
primes, so JS integer arithmetic is exact. Point counts
are direct character sums, not NTT or floating-point
approximations. The large selected prime values do not
impose a bound on L or on the integer bases.

## 3. Executed finite certificates

r=37: A/3=11 -> A/3=0; witnesses 32117 (11->0)
r=47: absent/3=4, C/3=4, A/2=3, A/3=140 -> absent/3=0, C/3=0, A/2=0, A/3=4; witnesses 20399 (151->15), 142787 (15->6), 326369 (6->5), 489553 (5->4)
r=53: absent/3=1 -> absent/3=0; witnesses 92009 (1->0)
r=59: absent/3=1 -> absent/3=0; witnesses 691363 (1->0)
r=61: A/3=14 -> A/3=0; witnesses 79423 (14->1), 847169 (1->0)
r=67: absent/3=14, C/3=14, A/2=8, A/3=666 -> absent/3=0, C/3=0, A/2=0, A/3=22; witnesses 145391 (702->278), 174469 (278->87), 348937 (87->31), 494327 (31->22)
r=71: absent/3=12 -> absent/3=10; witnesses 585467 (12->11), 1479073 (11->10)
r=73: A/3=83 -> A/3=11; witnesses 190093 (83->28), 285139 (28->17), 728687 (17->16), 918779 (16->11)
r=79: absent/3=2 -> absent/3=0; witnesses 102859 (2->0)
r=89: absent/3=2, C/3=2, A/2=2, A/3=279 -> absent/3=1, C/3=1, A/2=1, A/3=200; witnesses 463513 (285->203)
r=97: absent/3=17 -> absent/3=1; witnesses 210491 (17->5), 252589 (5->2), 1136647 (2->1)
r=101: absent/3=1 -> absent/3=1; no new witness

Five further complete third-exponent exclusions:
37, 53, 59, 61, 79.
All surviving single-support mask-2 groups have been
removed for r=47 and r=67. For r=89 there remains one
mask-2 coefficient as well as double-support coefficients.
The surviving seven third exponents and counts (including
separate placement groups) are:
47: 4
67: 22
71: 10
73: 11
89: 203
97: 1
101: 1
The actual coefficient lists, all witness primes, target
cosets and every filtered ratio trace are saved in
results/fermatF47.json. For r=101 no new decisive witness
was found, so its original F45 tuple is carried unchanged.
No remaining tuple is asserted to be realized.

Combined with F45/F46, 15 of 22 third
exponents in [5,101] are excluded for the specific final
directed pair, and 7 remain. The cumulative
551/552 directed-pair count does not increase until the
last pair is excluded uniformly in its allowed third
exponent. No whole signature, no weight q+1 exclusion,
and no general two-prime union theorem follows.

## 4. Verification and limitations

A preliminary search selected primes that strictly reduced
some coefficient list. The final script replays just
the recorded witnesses, with exhaustive coset and trace
certificates independent of search stopping criteria.
Executed exact JS audit:
24 reference trace counts,
1542 targeted ratio trace counts,
507 complete independent coset-list comparisons,
10412 direct coset-element character checks,
1781 tuple target checks.
Standalone Node or Sage not separately executed.
The finite tests do not establish completeness for
r>101 or existence/nonexistence for all primes L.
Mac BNF untouched. Dependencies: F13,F26,F37,F39,
F44,F45,F46. Next: investigate the remaining coefficient
sets, especially the single classes at 97 and 101,
and the structural global obstruction needed to go
beyond bounded third exponents.
