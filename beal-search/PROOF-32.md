# PROOF-32 — exact export bridge for the global 3-descent

## Scope

Continue PROOF-31 for the 864b1 genus-two twist. All local
conditions are available; the unknown input is the supported
global classes and a certified class-group 3-rank bound.
This stage supplies a tested absolute-to-tower conversion
and a proposed GP export driver. It does NOT compute the
class group or a new global obstruction. The last user
Mac report showed bnfinit collecting relations.

## 1. Exact field identification

Let f be the defining polynomial of K from PROOF-12 and
write L=Q(v,omega,s), with
omega^2+omega+1=0, s^2=delta(v)*(3*omega-1).
Use the ordered tower basis v^i omega^j s^k with
0<=i<14 and 0<=j,k<2, indexed by i+14*j+28*k.

The absolute defining polynomial from PROOF-25 is
T(X)=Res_v(f(v), X^4+5*delta(v)*X^2+13*delta(v)^2).
It has degree 56. The exact integer arithmetic module
convert32.py constructs the 57 vectors representing
1,s,...,s^56 by successively multiplying by s and reducing
the tower relations. It checks T(s)=0 coefficientwise.
The 56 by 56 matrix formed by the first 56 columns has
rank 56 modulo 5, checked by exact finite-field elimination.
This proves their rational linear independence. Together
with the field construction of PROOF-25 this verifies the
power basis of the entire field, not just a numerical embedding.

For an element expressed as a polynomial a(s) with rational
coefficients, multiply by a nonzero common rational
denominator, substitute the powers of s, and divide the
integer tower coefficients by their positive common gcd.
The output differs from the original element by a nonzero
rational scalar. Such a scalar cancels in
a(v,omega,s)/a(v,omega,-s). Thus this conversion preserves
the exact anti-norm element, not merely its cube class.
Compact products can be converted factor by factor without
expanding any giant fundamental unit.

The localizers from PROOF-31 use the tower coordinates,
so the resulting compact product format is directly
compatible with them.

## 2. Reduced absolute generator and support

The GP driver export32.gp uses polredbest(T,1) to obtain
a smaller polynomial P and the element a representing the
original root of T in Q[X]/P. modreverse(a) gives the inverse
element b representing a root of P in Q[X]/T. The driver
checks both defining polynomial relations and both
compositions exactly. For every compact factor, nfbasistoalg
converts integral-basis coordinates to the P power basis;
substitution X=b then expresses the factor in the original
s power basis.

By PROOF-30 the support S_L is exactly the four degree-two
places above 3 lying over the degree-two K completion.
The user-provided field decomposition in PROOF-26 implies
that they are precisely the four absolute (e,f)=(2,1) places
of L above 3. The other four places above 3 have degree 12
and (e,f)=(6,2). The driver checks the count and degree sum,
and verifies the field discriminant against that record,
2^84*3^60*13^54. It requires the maximal-order check
nfcertify to return an empty vector.

The driver obtains compact S-unit candidates with bnfunits.
It does not assume that they generate the full S-unit group.
For each compact product, it factors the principal ideal
of each individual nonzero factor, checks reconstruction
of that ideal in HNF, checks primality of the underlying
rational primes, and sums the exponents weighted by the
original compact factor exponents. Every prime outside
S_L must have total exponent zero. This uses exact PARI
ideal arithmetic rather than a class-number formula or
a regulator. The check is performed BEFORE clearing any
rational denominators for export. The support set is stable
under sigma:s->-s, so the anti-norm of each such S-unit
is also supported in S_L and has norm one. The support
check therefore suffices for the partial obstruction-rank
criterion of PROOF-31. It is not a proof of generation or
independence. Additional S-class 3-torsion representatives
may be needed for a full global basis.

The Python converter reads structured BEAL32_* records with
json.loads (no eval), checks that the original polynomial
is satisfied in the tower and has the verified power basis,
and requires complete sequential unit, factor-count,
support and final-count records. It rejects zero factors,
noninteger coefficients and incomplete/malformed exports.
The support marker is evidence of the GP support check,
not an independent Python certificate of the GP ideal
arithmetic. Use only a successfully executed, trusted
driver log; fabricated markers would not prove support.

## 3. Avoid repeating a completed BNF

PARI's documented bnfinit flag 1 retains exact algebraic
data and allows compact unit access; flag 0 may omit it.
The existing user run uses flag 0, and the original driver
does not save the resulting BNF. Do NOT interrupt it simply
to change flags. When it finishes, its reported provisional
class number and cyclic invariants will still be useful.
They are conditional until certified.

For a future exact-unit computation export32.gp runs
bnfinit(P,1,[0,0,0,0,0,1]) with GP's configured thread
count. Immediately after bnfinit succeeds it saves
[T,P,a,b,B] using writebin. This is a checkpoint of a
COMPLETED BNF, not of the running relation search.
A subsequent mode 2 can load it and export the units
without redoing bnfinit. A separate mode 3 loads it and
runs bnfcertify(B,1) only, so a failed unit export need
not force a new relation search. Mode 0 is a non-BNF
preflight. Binary checkpoint portability is limited to
compatible PARI versions and architectures, and writebin
appends, so a new computation must use a fresh directory.
For long-term mathematical records retain the text logs
and converted compact products as well.

The quotient-only certificate gives a rigorous upper
bound c on the ordinary class-group 3-rank, not necessarily
the exact rank. The compact support check establishes
membership of the actual exported products in E even if
the tentative unit basis is not full. Once the actual
local obstruction rank r is known, PROOF-31 gives
dim Sel_lambda <= 16+c-r. In particular r>=10+c suffices
for rank Jac(Y)(K)<=12. No class-rank bound or obstruction
rank >0 has been obtained in this stage. The criterion
would require a sharper ambient bound if c>8, because the
local quotient V/W has dimension 18.

Documentation consulted:
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html
(polredbest, modreverse, nfbasistoalg, bnfunits, nfcertify,
idealfactor, idealfactorback, bnfinit, bnfcertify);
https://pari.math.u-bordeaux.fr/dochtml/ref-stable/Programming_in_GP__other_specific_functions.html
(writebin/read semantics).

## 4. Executed tests and limits

The Python converter and tests were actually executed in
the Linux environment, and rerun with byte-identical test
output. The exact resultant was computed independently by
SymPy; the basis matrix had full rank modulo 5. Twenty
products in the tower were checked against polynomial
multiplication modulo the absolute resultant. An exact
linear solve expressed the genuine Stage 31 reference
factor in the absolute power basis. It was parsed through
a synthetic export fixture, converted back and compared
to the original factor up to scalar sign. Its three local
blocks agree exactly with PROOF-31, also at increased
precision. Six malformed exports were rejected.
This fixture does not test the GP driver or constitute
a real GP BNF output. The Python source and the actual
test output were checked by Git blob hash.

An exploratory conic parameter search t=(a+b*v)/d with
|a|<=15, |b|<=8 and 1<=d<=8, restricted to primitive
(a,b,d), evaluated 3540 distinct relative-norm
polynomials. Only the known t=v+2 reference factor
had absolute norm supported in 2,3,13. A separate
exploratory numerical LLL reduction in dimension 56,
using a scaled lattice from the degree-14 integral
basis, followed by exact norm checks of signed sums
of up to two reduced vectors, checked 1568 nontrivial
mixed candidates. None had norm completely factored
over primes below 5000. These limited exploration
scripts are not part of the proof or committed test
suite; no exhaustiveness claim is made. Neither
search supplied a new supported class or an obstruction.

PARI/GP is unavailable in the current Linux environment.
The new export32.gp driver has NOT been executed or
syntax/runtime-tested against GP. Its API usage was
checked against the cited documentation. A Mac
preflight and subsequent actual export remain required.
No new Mac output, class-group certificate, independent
global generators, upper rank bound or Selmer dimension
is claimed. All four global target/twist cases remain
open. Search engine and user's running computations
were not modified.
