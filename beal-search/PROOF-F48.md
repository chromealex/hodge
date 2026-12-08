# PROOF-F48 — bad-placement obstructions enlarge the auxiliary-prime certificate

## Scope

Retain the precise F44–F47 hypotheses. The last directed pair
(p,q)=(31,7) in the weight-two own-characteristic branch
has signed pairwise coprime nonzero perfect-power terms
 A=31^155 a^217, B=b^7, C=2^215 c^217, A+B+C=0,
where C is additionally an rth power for a distinct prime r>=5.
The residual supports satisfy R_31={L}, R_7={31},
R_r nonempty and contained in {31,L}, with L odd dividing B.
F39 identifies E[7] with E0[7] globally,
 E0:y^2=x(x+1)(x+32).
F47 left seven third primes in 5..101. F48 eliminates 97
and 101 and reduces the other coefficient sets. No full
Beal signature is excluded; directed pair (31,7) remains.

## 1. New forced-good criterion independent of the trace

At an auxiliary prime ell=1 mod434r (distinct from 2,7,31,r)
write chi_d(x)=x^((ell-1)/d) for d=31,7,r.
The exact F44 power classes give
 A in (F_ell^*)^31, when A is a unit;
 B in (F_ell^*)^7, when B is a unit;
 A in 31*(F_ell^*)^7 and
 C in 32*(F_ell^*)^7, when those terms are units;
 C in 2^215*(F_ell^*)^31 when C is a unit.
These statements are applied only to the nonzero terms.
The sign -1 is an odd power for each exponent.

If ell divides A, primitivity forces B,C to be opposite
units, so chi_7(32)=1. Equivalently chi_7(1/32)=1.
If ell divides C, A,B are opposite units, so chi_7(31)=1.
If ell divides B, A,C are opposite units, so
 chi_31(4)=1 and chi_7(31/32)=1.
Here 4 is the inverse 31-power class of 2^215 since
-215=2 mod31. There is also a possible restriction
chi_r(31^t r^k)=1 in this last case, but we need not
use it. All these conditions are necessary, not sufficient.

Consequently, if all three placement predicates
 badA = (chi_7(1/32)=1),
 badB = (chi_31(4)=1 AND chi_7(31/32)=1),
 badC = (chi_7(31)=1)
are false, then ell cannot divide ABC and E has good
reduction there. This is valid for an unknown L too.
It does NOT require the reference trace to differ
from +/- (ell+1) mod7. Thus the original forced-good
criterion from F39 (trace incompatibility with bad
reduction) can be replaced by its disjunction with
the complete failure of the three placement predicates.
In particular, when a reference trace is ambiguous,
we must not discard bad reduction unless all relevant
bad placements are excluded. The selected F48 witnesses
satisfy this uniform disjunction. This is a genuine
additional local obstruction rather than only increasing
the prime search bound.

## 2. Exact finite certificate

At each such forced-good prime, put u=A/C mod ell.
Apply the F47 character conditions
 chi_31(u)=chi_31(4),
 chi_7(u)=chi_7(31/32),
 chi_7(1+u)=chi_7(1/32),
 chi_r(u)=chi_r(31)^t chi_r(r)^k.
Here (t,k) is encoded t*r+k in the actual F47 data.
All surviving F47 masks are 2 or 3, so we impose no
extra r-character condition on B. As in F47 allow
both signs of the trace of y^2=x(x-u)(x+1).
The same tuple must survive every witness.

For each witness, compute the reference trace by the
exact character sum and verify the Hasse interval and
full rational 2-torsion congruence. Independently
check the three bad-placement predicates using the
unreduced exact coefficients 31^155 and 2^215.
If the trace is ambiguous, verify that all three
predicates are false before proceeding.
The witness sieve is otherwise the exact CRT coset
algorithm F47: a primitive root g gives a unique
logarithm residue j0 modulo 217*r for every target.
Enumerate its complete coset and independently
enumerate the larger 217-character coset filtered
by the r-character and chi_7(1+u). Both lists agree.
Count the trace for EVERY candidate in each list.
No early stop on success in the final certificate.
All modular products are strictly below 2^53.

## 3. Executed results

r=47: 4 -> 2; 122389 (placement, 4->2)
r=67: 22 -> 11; 436171 (placement, 22->16), 610639 (trace, 16->13), 785107 (placement, 13->11)
r=71: 10 -> 2; 308141 (placement, 10->2)
r=73: 11 -> 11; carried unchanged
r=89: 203 -> 9; 115879 (placement, 203->47), 695269 (trace, 47->34), 811147 (trace, 34->15), 849773 (placement, 15->12), 1042903 (trace, 12->11), 1429163 (placement, 11->9)
r=97: 1 -> 0; 1010353 (placement, 1->0)
r=101: 1 -> 0; 1227353 (placement, 1->0)

In particular the final witness for r=97 is 1010353,
and for r=101 is 1227353. Both have reference trace
congruent to one of the multiplicative residues, so
the older F47 forced-good rule would skip them.
Their bad-placement predicates all fail. The complete
targeted cosets contain no ratio with the required
trace. This excludes both third exponents.
For r=73 no new decisive witness was selected; carry
its F47 groups forward unchanged.

Across all third exponents in [5,101], distinct from
7 and31, 17 of 22 are now eliminated:
5, 11, 13, 17, 19, 23, 29, 37, 41, 43, 53, 59, 61, 79, 83, 97, 101.
Remaining placement-specific coefficient lists:
47: A/3: (11,17), (32,12)
67: A/3: (10,12), (13,2), (17,64), (37,59), (41,54), (45,9), (46,35), (51,34), (55,40), (61,4), (65,23)
71: absent/3: (34,0), (70,0)
73: A/3: (2,35), (2,54), (10,68), (14,63), (21,4), (26,72), (33,68), (54,31), (59,10), (71,38), (72,61)
89: A/3: (16,20), (29,58), (35,53), (45,7), (52,14), (55,35), (56,32), (77,70), (81,73)
Only 35 tuples remain in five third characteristics.
The cumulative directed-pair count is still 551/552:
we have not eliminated the last pair for all third
exponents, including unbounded r.

## 4. A structural necessary condition on L

Every surviving group has R_r={31,L}, and for
r=47,67,73,89 the only placement remaining is r|A.
For those four r, L is distinct from r by primitivity.
Since r|A and A is a 31st power, v_r(A)>=31, so
B=-C mod r^2 and B,C are r-units. Since C is an
rth power its Fermat quotient F_r(C) is zero.
By R_r={31,L}, every valuation of B except at L
is divisible by r: B is odd and prime to 31,r.
Write B=L^s d^r with 1<=s<r. Taking Fermat
quotients gives s*F_r(L)=0 mod r, hence
 L^(r-1)=1 mod r^2.
In contrast F44 gives F_31(L)!=0 mod31. These
conditions must coexist, but do not contradict
one another by CRT. The audit records the r-1
unit lifts mod r^2 for each of the four r.
No claim that these congruences bound L or prove
that no such L exists is made. For r=71 the
surviving placement is r absent, so the new
Wieferich condition is not asserted there.

## 5. Verification and limitations

Executed exact JS certificate: 13 reference counts,
1072 targeted direct point counts, 254
complete independent coset-list comparisons, 7574
coset-element character checks, 389 tuple target checks,
39 independent bad-placement comparisons.
9 witnesses have ambiguous reference trace and
are forced good by the new placement criterion.
The preliminary search chose a finite list of reducing
witnesses; the final script exhausts that list and
stores every targeted ratio trace and remaining tuple.
Standalone Node/Sage not separately run. No bound on L
or integer bases. Weight q+1, general two-prime unions,
unbounded characteristic pairs and third exponents
remain open. Mac BNF untouched.
Mathematical dependencies: F13,F39,F44–F47. The new
bad-placement and Fermat quotient arguments above
are elementary consequences of the exact power classes.
