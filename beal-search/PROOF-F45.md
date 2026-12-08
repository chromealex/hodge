# PROOF-F45 — the third characteristic in the last weight-two pair

## Scope and result

Continue F44. The last directed pair in the F37–F44 branch
is (p,q)=(31,7), with signed primitive nonzero terms
 A=31^155 a^217, B=b^7, C=2^215 c^217, A+B+C=0,
where the original third term C is an rth power for a
distinct prime r>=5. The supports are R_31={L}, R_7={31},
and R_r is a nonempty subset of {31,L}. This last
nonemptiness is available for r in the tested range
[5,101] by the prior F26/F27 assumptions. As usual L
divides B and is distinct from 31. The weight-two and
own-characteristic hypotheses of F44 remain in force.

We exclude this final pair for nine third exponents
5, 11, 13, 17, 19, 23, 41, 43, 83.
For six further exponents, only R_r={31,L} is possible:
53, 59, 71, 79, 97, 101.
Seven other r in the range [5,101] are not forced good
at their characteristic by the trace test and are left
untreated here: 29, 37, 47, 61, 67, 73, 89.
No claim for r>101. No full Beal signature proved.
The cumulative directed-pair count remains 551/552:
we have restricted the last pair, not eliminated it
for every possible r.

## 1. Reference at the third characteristic

F39 identifies E[7] with E0[7] globally, where
 E0: y^2=x(x+1)(x+32).
For any odd ell distinct from 7,31, E0 has good
reduction there. If a_ell(E0) differs modulo 7 from
both +/-(ell+1), the residual support R_7={31}
forces good reduction of the Frey curve E at ell.
Indeed otherwise E has multiplicative reduction,
unramified residual representation and trace
+/- (ell+1), a contradiction. This is F31/F39's
forced-good criterion. In particular apply it at
ell=r: whenever this succeeds, r does not divide
ABC, regardless of which third support is selected.

For such r, every odd valuation of A except that
at 31 is divisible by r: A is prime to L, and
the only other potential exceptional prime r is
absent. A is odd. Hence A=31^t d^r with
t=v31(A) mod r. If 31 belongs to R_r, t is nonzero;
otherwise t=0. The sign is absorbed into d since
r is odd. C is exactly an rth power by the
original signature. Similarly if R_r={31}, B is
also a signed rth power: B is odd, prime to31
and r, and no prime in R_r divides B.

Thus the three possible support sets give:
 mask 1: R_r={31}, t in 1,...,r-1; B is an rth power.
 mask 2: R_r={L}, t=0.
 mask 3: R_r={31,L}, t in 1,...,r-1.
For masks 2,3 we impose no rth-power character
restriction on B, since L is unknown. This is a
conservative relaxation. No bound on L or on
any integer base is used.

## 2. Simultaneous auxiliary-prime constraints

Take an auxiliary prime ell=1 mod r, different
from 7,31,r, with a forced-good reference trace.
All terms are nonzero modulo ell. Put u=A/C,
so 1+u=-B/C and u!=0,-1. For a prime d dividing
ell-1 define chi_d(x)=x^((ell-1)/d).
From the F44 exact coefficients we obtain:
 if 31|ell-1: chi_31(u)=chi_31(4);
 if 7|ell-1: chi_7(u)=chi_7(31/32),
              chi_7(1+u)=chi_7(1/32).
The first identity uses -215=2 mod31; the second
uses 155=1 mod7 and 215=5 mod7. These are precisely
the surviving F40 coefficient constraints, not
new assumptions about integer bases. For every
selected ell also require
 chi_r(u)=chi_r(31)^t.
For mask 1 additionally chi_r(1+u)=1.
For masks 2,3 the latter character is unrestricted.

The curve y^2=x(x-u)(x+1) has trace congruent up to
sign to the normalized Frey trace by F26 and F37.
Therefore either sign must match a_ell(E0) modulo 7.
We allow both signs even if the actual quadratic
twist would fix one. Each t must be the same at
every auxiliary prime. Exhaust every u!=0,-1
satisfying the active characters for any surviving
t, compute its exact trace, and intersect each
mask's t set. If all three sets become empty,
no primitive solution in the stated branch is
possible for that r.

This is a finite certificate on the whole residue
space, not a search over bounded integer bases.

## 3. Executed finite certificates

Each row lists the forced-good characteristic
and its reference trace, followed by the final
number of t classes for masks 1,2,3.
5: a_r=-2, forced=true, final=[0,0,0], witnesses=11,71,2791,8681
11: a_r=0, forced=true, final=[0,0,0], witnesses=23,463,683
13: a_r=2, forced=true, final=[0,0,0], witnesses=53,79,157,547,911
17: a_r=-6, forced=true, final=[0,0,0], witnesses=239,953
19: a_r=4, forced=true, final=[0,0,0], witnesses=419,457,1597,2927
23: a_r=8, forced=true, final=[0,0,0], witnesses=277,599,967,1289,1933
29: a_r=2, forced=false, final=[28,1,28]
37: a_r=10, forced=false, final=[36,1,36]
41: a_r=-6, forced=true, final=[0,0,0], witnesses=83,2297,2543,4019
43: a_r=8, forced=true, final=[0,0,0], witnesses=173,431,3011,3613,14449,18061,55987
47: a_r=-8, forced=false, final=[46,1,46]
53: a_r=-6, forced=true, final=[0,0,1], witnesses=107,2969,9859,23003
59: a_r=-12, forced=true, final=[0,0,1], witnesses=827,4957
61: a_r=-6, forced=false, final=[60,1,60]
67: a_r=-12, forced=false, final=[66,1,66]
71: a_r=8, forced=true, final=[0,0,12], witnesses=853,1279,9941,12923,17609,24851,33797
73: a_r=10, forced=false, final=[72,1,72]
79: a_r=-8, forced=true, final=[0,0,2], witnesses=1423,2687,5531,6637,8849,23227,33181,53089
83: a_r=8, forced=true, final=[0,0,0], witnesses=167,1163,4649
89: a_r=-6, forced=false, final=[88,1,88]
97: a_r=2, forced=true, final=[0,0,17], witnesses=389,1553,1747,14939,19013,23087,52963
101: a_r=14, forced=true, final=[0,0,1], witnesses=607,1213,4243,5657,6263,18787,33937

For the six surviving forced-good third exponents
the only remaining support is {31,L}, with the
following exact necessary t=v31(A) mod r lists:
53: 45
59: 33
71: 8,10,16,24,34,37,40,46,52,56,58,70
79: 11,58
97: 7,8,9,12,16,18,26,37,47,52,58,72,77,78,85,91,96
101: 85
For r=5 in particular, F44 had excluded both
singleton supports via published theorems; F45
also excludes the double support. This closes
that entire restricted (5,7,31) configuration,
NOT the unrestricted signature (5,7,31).
The two largest witnesses are not bounds on L
or on the bases. All actual selected witness
primes, accepted ratio rows and character sets
are recorded in results/fermatF45.json.

## 4. Verification

The exact JS audit reads the actual F44 JSON,
checks the unique tuple and exact CRT coefficients,
and independently recomputes all reference traces.
The active character constants are also checked
against the unreduced exponents 155 and 215.
For each chosen auxiliary prime, enumerate all
targeted ratios by modular powering and verify
the list independently by a complete primitive
root logarithm table. No early stop after a
successful ratio is used in the final certificate.
Every targeted ratio trace is counted by an
integer quadratic-character sum, checked against
the point count, Hasse bound and full rational
2-torsion congruence. Products are exact at
these bounds (less than 2^53).

Executed 72 auxiliary-prime certificates,
15966 trace counts (including characteristic
and auxiliary references), 598626
ratio-character checks, 15872
independently matched target ratios and 2673
coefficient comparisons. The preliminary search
selected only witnesses causing strict reduction;
the final audit replays every selected witness
without relying on failed or unfinished searches.
Standalone Node/Sage not separately run. No new
class-group data for (3,4,13); Mac BNF untouched.

## 5. Next obstruction

For the seven r not forced good, split into
the placement of r itself: A, B, C, or absent.
At C the r-valuation is automatically a multiple
of r by its original exponent. At A or B the
characteristic prime may contribute an additional
coefficient to the rth-power class. This must
not be silently omitted. At the six remaining
forced-good exponents only the double support is
left and the t lists above are exact necessary
sets. One can try to use their r-residual modular
systems or a descent on the genus-15 diagonal
curve of F44. No general contradiction follows
from the present finite certificates.

References: F13,F26,F27,F37,F39,F40,F44 for all
prior support and reference results. The third
characteristic reduction above is proved directly.
Related modular-curve methods: Tom Fisher, On
families of 7- and 11-congruent elliptic curves,
LMS J. Comput. Math. 17 (2014), 536–564,
DOI 10.1112/S1461157014000059. We do not invoke
a classification of rational points on the
particular diagonal curve: none was verified.
