# PROOF-42 — certified maximal orders and short-element relations

## Scope

Continue PROOF-41. Instead of enlarging the bounded scan of
linear forms, construct the actual maximal order of the
degree-56 field L for each of the three targets. Use it for
short-element discovery, then certify principal-ideal support
and combine the new candidates with the Stage 41 relations.

The maximal-order construction succeeds in all three fields.
The new bounded relation sample does not increase the ordinary
obstruction rank. No global class-rank bound is obtained.

## 1. Starting order

Use K=Q(v), M=K(omega), L=M(s) and the relations

 omega^2+omega+1=0,
 s^2=alpha*delta, alpha=3*omega-1, delta=(v+2)^2+4.

The degree is 56 by PROOF-25. The maximal order of K is
certified in PROOF-16. The starting order O=O_K[omega,s]
has the four blocks B_K, omega*B_K, s*B_K, omega*s*B_K
for the Stage 16 integral basis B_K.

order42.py builds its integer multiplication tensor using
the certified K basis and the two quadratic relations.
It represents every later order by a rational matrix in
the original tower basis v^i*omega^j*s^k, indexed by
i+14*j+28*k for 0<=i<14 and 0<=j,k<2.

The trace Gram determinant of the initial order agrees
with the expected discriminant relation from PROOF-37.
The absolute field discriminant already derived there is
2^84*3^60*13^54. We will also verify it directly from the
final integer multiplication tensors.

## 2. Exact p-radical multiplier saturation

For an order O in a number field and rational prime p,
let I be the p-radical, the inverse image of the
nilradical of O/pO. The standard p-radical multiplier
ring criterion gives an overorder

  O'=(I:I)={x in L : x I subset I}.

O is p-maximal if and only if O'=O. This is the same
criterion used at degree 14 in PROOF-16. Repeat
until the multiplier ring does not enlarge.

On the n-dimensional F_p-algebra O/pO, the Frobenius
F:x->x^p is linear. For p^t>=n its iterate has kernel
equal to the nilradical: every nilpotent element has
nilpotence index at most n, and a nonnilpotent cannot
have a zero power. Compute the kernel by exact
elimination modulo p.

Choose an integral unimodular matrix U whose first d
columns lift a basis of that kernel and whose remaining
columns complete it, with d the nilradical dimension.
The construction uses an identity minor of the
row-reduced kernel; the integral inverse is checked.
In these coordinates I has basis

  U*diag(1_d,p_(n-d)).

Because p belongs to I, every x in (I:I) lies in
p^(-1)O: p*x belongs to I subset O. Thus it suffices
to calculate the classes of a in O/pO for which a/p
stabilizes I. In U coordinates the conditions are:

 - for multiplication of a by a radical basis element,
   radical output coordinates are divisible by p;
 - the complementary output coordinates of that product
   are divisible by p^2;
 - for multiplication of a by a complementary basis
   element, the complementary output is divisible by p.

The last condition comes from the generator p times
that complementary element of I. All radical ideal
products have complementary coordinates divisible
by p, so division by p in the second condition gives
a linear system over F_p. Its kernel is exactly
(I:I)/O in p^(-1)O/O. Its dimension k is the
base-p logarithm of the enlargement index.

A second integral unimodular change of basis extends
the kernel lifts to an integral basis of O. Divide
the k kernel columns by p. This gives O' and the
discriminant decreases by p^(2*k). Reconstruct the
multiplication tensor by the exact change of coordinates
and verify all coefficient divisibilities, integrality
and the identity law. All integer matrix contractions
use signed 64-bit arithmetic only when the explicit
maximum-entry bound on every dot product is below
2^62; otherwise exact Python integer arithmetic is
used. No numerical embeddings occur here.

Saturate at 2,3,13, the primes of the initial order
discriminant. The final multiplier constraint ranks
are 56 in all nine cases. At every other prime the
order discriminant is a unit. Thus the resulting
orders are maximal. The exact final discriminant
is 2^84*3^60*13^54 in all three fields.

The actual index factors of the starting order in
the maximal order are

  864a1: 2^28 * 3^22 * 13^7,
  864b1: 2^34 * 3^22 * 13^7,
  864c1: 2^34 * 3^14 * 13^7.

The returned basis is reduced to an integer column
Hermite normal form with common denominator, then
the common integer gcd is removed. The denominators
in the fixed tower basis are 8424, 539136, 19968
respectively. These are presentation denominators,
not nonintegrality of the basis elements.

## 3. Independent multiplication reconstruction

verify42.py reconstructs the full multiplication
tensor from the resulting canonical basis using
the exact original tower multiplication of
convert32.py, not the sequence of saturation tensors.

For each of the 1596 unordered pairs of basis elements,
it computes the product in the original power basis
and checks its integral coordinates in the final basis.
It checks that one belongs to the order and gives the
identity multiplication matrix. It independently
computes the trace Gram determinant and the lattice
index by exact determinants, verifies containment of
the original order, and reruns the multiplier test
on the reconstructed tensor at all three bad primes.

All 4788 direct tower product tests and nine final
multiplier tests passed. The arithmetic reconstruction
is independent of the saturation coordinate updates,
while the multiplier criterion itself is shared.

The final discriminant for 864b1 agrees with the
prior Mac nfinit record. No new GP run is needed for
these maximal-order results.

## 4. Short-element discovery

lattice42.py uses the certified full integral basis,
not the earlier smaller order. The 28 complex embeddings
are numerically approximated to obtain a rounded real
Minkowski matrix. LLL on the integer matrix yields an
integer change-of-basis matrix U. The program checks
U*M=R and |det U|=1 before using the actual algebraic
basis transformed by U. It fixes a loss of precision
in the SymPy rational LLL rounding routine by computing
floor(q)=numerator(q)//denominator(q) exactly during
the call. The original LLL assertion failure is not
ignored; the corrected reduction and checks succeed.

Candidates are individual reduced vectors and signed
sums of two, sorted by approximate absolute norm.
Numerical approximations only determine which bounded
sample to investigate; no mathematical claim relies
on their ranking or completeness. The 800 examined
mixed elements in each field have exact norms.

For h=(A+B*s)/d, with A,B integral tower polynomials,
compute the norm from L to M as
(A^2-alpha*delta*B^2)/d^2, then the norm to K by
conjugation of omega, then the resultant with f(v)
to Q. Divide the numerator norm by d^56, checking
exact divisibility. Check complete prime factorization
for retained norms with all primes <=100000. There
are 8,3,17 such elements for a1,b1,c1, respectively.
No element has norm one in the investigated sample.
The smallest exact norms are recorded in the summary.

Since the order is maximal, this is a much better
basis for future ideal-lattice discovery, but a smaller
lattice covolume does not guarantee independent units
or a practical BNF acceleration.

## 5. Full support and relation combination

relations42.py verifies the candidate's membership in
the certified maximal order, recomputes its exact norm,
and verifies complete prime factorization. The new
candidate numerators have A,B of degree up to thirteen
in v, rather than the linear forms of PROOF-41.

At a good rational prime p (outside 2,3,13), all
presentation denominators are units and the tower
order is maximal and unramified. As in PROOF-41,
over each residue field of Q(omega), factor
gcd(f,A^2-alpha*delta*B^2) and lift its residue roots
to the corresponding unramified field. The split
base-prime case uses polynomial factorization in F_p;
the inert case uses the prior degree-at-most-two
routine, with the degree condition checked. Every
residue factor is simple for f. Compute the exact
valuation E_q of the relative norm by Hensel at
precision exceeding the absolute norm exponent.
The sum of residue degrees times E_q must account
for the full rational norm exponent.

For nonconstant B, h and its conjugate can both
vanish. At a local M factor remove their common
coefficient power p^n where
n=min(ord(A),ord(B)). This does not alter their
anti-norm h/sigma(h). If E_q=2*n, the remaining
relative norm is a unit and the valuation difference
is zero. Otherwise the normalized A and B are units:
the radicand is a unit, and the positive normalized
norm valuation implies a nonzero residue square root
s=-A/B. The two conjugate primes are distinct and only
one of the normalized factors vanishes there. Its
valuation is E_q-2*n. Choose the same canonical prime
pair and sign convention as PROOF-41. This proves
all good-prime signed valuations, including cases
of nonconstant s coefficient.

At 13, all relevant relative places are nonsplit.
At 2, the split components are reconstructed using
the certified K order and the exact local square
tests, and the valuations are replayed at 2^16 and
2^18. At 3, use the Stage 36 localizer at (24,30,30)
and (28,34,34) coefficient precisions. Rational
denominators cancel in the anti-norm; no unsupported
rational denominator is treated as an ideal valuation.
The script checks its Stage 41 input file against the
previously recorded exact certificate hash.

One of the three b1 candidates cannot contribute to
any ordinary-supported relation with the old and new
pool. Its good-prime support has a prime-pair column
of signed valuation -1 at the pair labeled
[61,47,[[54,0],[1,0]],[[26,0]]], absent from all
other rows. It also has a new prime of norm 631
with signed valuation -1. Thus the coefficient
of that candidate must vanish modulo 3 in every
ordinary-support kernel vector. The initial local
evaluation of this candidate at 3 exceeded the
precision guard, and a higher precision experiment
also failed an inherited local arithmetic check.
Instead of weakening the guard, exclude the row
using this exact good-prime certificate. No triadic
evaluation of the excluded row is asserted.
All remaining 27 candidates have full support and
local precision calculations.

Append the new rows to the support matrix V and
local obstruction matrix O of PROOF-41, identifying
good-prime columns by the same canonical labels.
The new ordinary obstruction rank is computed both
from the support-kernel image and by
rank([V|O])-rank(V).

The actual outcomes (after the rigorously forced-zero
exclusion for b1) are:

 model   new rows   V rank   coefficient kernel   [V|O] rank   obstruction
 864a1       8         8            22                 9           1
 864b1       2         8            16                 9           1
 864c1      17        18            23                18           0

No new independent obstruction is obtained. The larger
coefficient kernels do not certify new unit ranks,
class-group ranks or Selmer dimensions.

## 6. Executed tests and limits

The saturation, direct reconstruction, three LLL
discovery runs and three relation-combination runs
were actually performed in the Linux container.
The compact results record the SHA-256 hashes of the
canonical basis certificates, complete lattice candidate
outputs, and combined relation certificates. The
committed source blobs match the executed files.
The full JSONs can be regenerated; numerical discovery
may produce a different bounded sample on a different
software version or architecture. Such a sample
requires its own exact verification. No completeness
claim relies on the discovery hashes.

No BNF or ordinary class-group calculation, relative
class-rank upper bound, new positive global obstruction,
Selmer upper bound or global target/twist exclusion
is obtained. The user's running Mac BNF and other
checkpoints are unchanged. The next step is to use
the maximal-order arithmetic for actual prime-ideal
lattice relation collection or to process the real
BNF/compact unit data when available, rather than
repeat bounded scans of the same low-norm family.
