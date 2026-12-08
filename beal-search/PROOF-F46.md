# PROOF-F46 — characteristic placement certificates for the last directed pair

## Scope

Continue F44/F45. The remaining weight-two own-characteristic
configuration (p,q)=(31,7) has exact signed primitive terms
 A=31^155 a^217, B=b^7, C=2^215 c^217, A+B+C=0,
where C is an rth power for a distinct prime r>=5.
R_31={L}, R_7={31}, R_r is a nonempty subset of {31,L},
and L divides B, L!=31. The nonemptiness and tested exponent
range r<=101 are the F45 assumptions. The isomorphism E[7]
~= E0[7] with E0:y^2=x(x+1)(x+32) remains in force.
This stage treats F45's seven third characteristics for which
the trace criterion alone does not force good reduction:
29,37,47,61,67,73,89. It excludes r=29 entirely and excludes
several placements/support combinations for the other six.

## 1. Placement conditions independent of the reference trace

Let r be one of these seven primes. Primitivity allows at
most one term divisible by r. At r the other two are opposite
units. Use the exact power classes of A,B,C modulo r.

If r|A, then B/C=-1 mod r. Since B is a seventh power
and C is 2^215 times a seventh power, 2 must be a seventh
power modulo r (215=5 mod7, coprime to7).
If r|B, then A/C=-1 mod r. Since A is a 31st power and
C is 2^215 times a 31st power, 2 must be a 31st power
modulo r (215=29 mod31). Since the seventh-power classes
of A,C are 31 and 32 respectively, 31/32 must also be a
seventh power modulo r.
If r|C, A/B=-1 mod r requires 31 to be a seventh power
modulo r. Signs have trivial odd-power characters.
These conditions are automatic for a character of order d
when d does not divide r-1. Otherwise test the corresponding
power character. The audit independently enumerates the
full power subgroups in F_r^* and compares the tests using
the unreduced coefficients 31^155 and 2^215.
For r=29 ALL three placements fail. Thus r=29 is absent
from ABC, even though its reference trace alone did not
force good reduction. The other six primes pass these
necessary placement tests, which are not sufficiency claims.

## 2. Exact r-power classes, including r itself

Write t=v31(A) mod r. As in F45 let mask 1 mean R_r={31},
mask 2 mean R_r={L}, mask 3 mean R_r={31,L}.
Then t is nonzero for masks 1,3, zero for mask 2.
In the special case r=L, necessarily R_r={31}, since
a residual characteristic does not belong to its own
prime-to-characteristic support. In every case r!=31.

Let k=v_r(A) mod r if r|A, and k=0 otherwise. The rth-power
class of A is 31^t*r^k; all other odd valuations are multiples
of r by F13 and A is odd. C is exactly an rth power by
hypothesis. If mask 1 and r does not divide B, B is also an
rth power. This uses B odd, prime to31, and the absence of L
from R_r. If r divides B we may not assume its rth-power
class is trivial.

For all seven r the exact Fermat quotient F_r(31) is nonzero:
29: 15, 37: 13, 47: 38, 61: 24, 67: 37, 73: 35, 89: 10.
If r|B, A and C are opposite r-units modulo r^2 because B is
a perfect power of exponent 7, so its r-valuation is >=7.
As C is an rth power and A's r-power coefficient is 31^t,
we get t F_r(31)=0. Thus t=0. Only mask 2 remains, and
in particular r=L is impossible, since r=L would require
mask 1. If r|C and mask 1, then A and B are opposite units
modulo r^2 (v_r(C)>=r), B is an rth power, and the same
argument forces t=0, contrary to mask 1. Hence when r|C
only masks 2,3 need be kept.

When r is absent and mask 1, both B,C are signed exact rth
powers, and their sum -A has coefficient 31^t. If r is
regular and 31!=1 mod r, apply the first-case clean-factor
lemma F33: F_r(31^t)=F_r(2). This fixes t uniquely. For
irregular r retain every t!=0. When r|A and mask 1, both B,C
are signed rth powers and -A has the exceptional rational
prime 31 away from r. For regular r with 31!=1 mod r, the
number of exceptional ideals in Q(zeta_r) is at most
(r-1)/2 <= r-3. Thus F32 applies and restricts k to the
saved allowedK list. In the irregular case, or when mask
is 2 or 3, allow every k=0,...,r-1. In particular k=0
does not mean r is absent: the valuation may be a positive
multiple of r. These branches exhaust every permitted
placement. No bound on L or on the integer bases is needed.

## 3. Shared coefficient/trace tests

For each auxiliary prime ell=1 mod r, distinct from 7,31,r,
use the F45 forced-good criterion
 a_ell(E0) != +/- (ell+1) mod7.
Then all three terms are units. Put u=A/C mod ell.
Use the same 31- and 7-character conditions as F45:
 chi_31(u)=chi_31(4) if 31|ell-1;
 chi_7(u)=chi_7(31/32), chi_7(1+u)=chi_7(1/32)
 if 7|ell-1.
Now the additional r-character condition is
 chi_r(u)=chi_r(31)^t chi_r(r)^k.
For mask 1, B is an rth power in all remaining placements,
so also chi_r(1+u)=1. In masks 2,3 the B character is left
unrestricted. Exhaust every nondegenerate ratio u and
retain those with both the necessary characters and a
Legendre-curve trace equal to +/-a_ell(E0) mod7.
Both signs are conservative. Intersect each separate
placement/mask's list of (t,k) against these conditions.
No mixing between different coefficient tuples occurs.

Use the exact integer NTT character-convolution routine
of F39, with modulus 7340033 and primitive root 3. All
products are below 2^53; transform size is within its
2-adic root order; each recovered trace has unique signed
representative. Hasse and full-2-torsion congruences are
checked for every nondegenerate ratio, direct character
sums for five selected ratios per prime, and further
direct sums for accepted ratios. Reference traces are
computed directly. The final script replays a fixed
list of 47 chosen witnesses rather than searching indefinitely.
The preliminary trial selected primes with strict reduction.
Every selected witness is exhaustively tested.

## 4. Results

Placement names denote which term is divisible by r
(absent means none), mask numbers are as defined above.
Remaining tuple sets are encoded as t*r+k in the JSON.
r=29, allowed bad placements A/B/C=[false,false,false], witnesses=59,2437,7193,7309,8527,11369, final=[]
r=37, allowed bad placements A/B/C=[true,true,true], witnesses=149,593,2591,3109,6217,6883,7253,8807,12433,13469,15541, final=[["A",3,11]]
r=47, allowed bad placements A/B/C=[true,true,true], witnesses=659,1129,1223,5923,6581,11657,12503, final=[["absent",3,4],["C",3,4],["A",2,3],["A",3,140]]
r=61, allowed bad placements A/B/C=[true,true,true], witnesses=733,977,1709,4271,6833,7687,14519, final=[["A",3,14]]
r=67, allowed bad placements A/B/C=[true,true,true], witnesses=269,2011,4691,11257,14071, final=[["absent",3,14],["C",3,14],["A",2,8],["A",3,666]]
r=73, allowed bad placements A/B/C=[true,true,true], witnesses=293,439,3067,6133,9199,11243,15331, final=[["A",3,83]]
r=89, allowed bad placements A/B/C=[true,true,true], witnesses=1069,2671,3739,7477, final=[["absent",3,2],["C",3,2],["A",2,2],["A",3,279]]

Thus r=29 is eliminated in the final directed pair.
For r=37,61,73 only r|A and R_r={31,L} survive.
For every one of the seven tested r the singleton
support {31} is eliminated in all placements, and
all cases r|B are eliminated. For r=47,67,89 some
mask-2 and mask-3 cases remain, as explicitly recorded.
No remaining tuple is asserted to be realized.

Combined with F45, the last (31,7) configuration is
excluded for ten third exponents:
5, 11, 13, 17, 19, 23, 29, 41, 43, 83.
Twelve of the 22 possible third primes in [5,101] remain.
The directed-pair count is still 551/552, since the
last pair is not closed for arbitrary third exponent.
No full Beal signature proved. Weight q+1, general
two-prime supports, and unbounded characteristics
remain open.

## 5. Verification and limitations

Exact JS calculation executed, followed by a fixed-witness
replay: 283706 trace entries, 270 built-in direct
trace checks and 141 additional direct accepted-ratio
checks, 283209 ratio tests, 84086
coefficient comparisons and 21 placement comparisons.
The JSON preserves every remaining (t,k) list, not just
their counts. The NTT checks do not constitute an independent
direct computation of every trace. Node/Sage not separately
run. No new class-group data; Mac BNF untouched.
Mathematical dependencies: F13,F32,F33,F39,F44,F45.
Next use the remaining support constraints, or attempt
a genuine global argument on the restricted diagonal curve;
do not infer a uniform exclusion from the finite checks.
