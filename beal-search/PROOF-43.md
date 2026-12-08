# PROOF-43 — targeted good-prime ideal-power lattices

## Scope

Continue PROOF-41–42. Construct exact lattices for selected
degree-one unramified prime ideals and their cubes, in the
certified maximal orders of the three degree-56 fields L.
Use numerical embedding reduction only to discover candidate
elements, and verify their norms and actual signed prime-ideal
valuations exactly. The resulting bounded sample does not
increase the known ordinary obstruction ranks.

## 1. Exact ideal-power lattice

Let B be the Stage 42 integral basis in the fixed tower
coordinates (v^i omega^j s^k), with common denominator D.
For a good prime p outside {2,3,13}, take a previously known
degree-one split prime-pair label from Stage 42. The label
specifies the residue values of v, omega and a choice of s.
The smaller nonzero residue root s fixes the orientation.
The three equations

 f_j(v)=0, omega^2+omega+1=0,
 s^2=((v+2)^2+4)*(3*omega-1)

have simple roots in the chosen residue component: f_j is
squarefree at good p, p is not three, and the radicand is
a unit. Since p is prime to D, simultaneous Hensel lifting
of v and omega and then lifting s gives a homomorphism

   epsilon_k: O_L -> Z/p^k Z

for the corresponding degree-one place. It is surjective
because epsilon_k(1)=1. Its kernel is precisely P^k,
where P is the prime given by the residue label. This
follows from the unramified degree-one completion being
Z_p, with maximal ideal p Z_p, and the kernel of reduction
modulo p^k at that component. Equivalently, the lifted
homomorphism is the unique lift of this residue evaluation
in the finite etale algebra O_L tensor Z_p.

Write e_i=epsilon_k(B_i), m=p^k. In integral-basis
coordinates, P^k is the congruence lattice

   { x in Z^56 : sum_i x_i e_i = 0 mod m }.

It has index m. Choose j with e_j a unit modulo p.
A basis consists of m times the j-th coordinate vector,
and, for each i != j, the i-th coordinate vector minus
(e_i/e_j mod m) times the j-th coordinate vector. Replacing
these coefficients by centered representatives preserves
the kernel. The matrix has absolute determinant m.
The same construction works in any unimodular basis
of the maximal order. We check the evaluation of every
basis row and its determinant; containment and equality
of indices certify that it spans the entire ideal lattice,
not just a finite-index sublattice.

Membership in P^3 implies ord_P(h)>=3 and p^3 divides
the absolute norm. It does NOT imply ord_P(h)=0 modulo 3,
or that the other prime valuations vanish modulo 3.
No candidate is credited merely for this divisibility.

## 2. Targeted short-element discovery

For each model choose the first two distinct good rational
primes, in increasing order, with a degree-one prime-pair
label in the verified Stage 42 relation pool. The selected
rational primes are 19 and 31 for a1, 61 and 67 for b1,
and 7 and 19 for c1. For each chosen label build both P
and P^3. There are four exact ideal lattices per model.

Use the approximate complex Minkowski embedding of the
maximal basis (as in lattice42.py), rounded to an integer
matrix. Reduce the full basis once by rational LLL.
If U is the initial unimodular row transformation, E
is the exact congruence-kernel basis in its coordinates,
and T is the further unimodular LLL row transformation,
the final row basis in the original integral coordinates
is V=T E U. Check all transformation equalities,
unimodularity of the LLL matrices, |det V|=p^k, and all
56 row evaluations. Thus the numerical embedding never
enters the proof of ideal membership or index.

Sample individual reduced vectors and signed pairwise
sums, sorted by approximate norm, retaining 100 distinct
mixed elements per ideal lattice after rational-sign
deduplication and cancellation of numerator/denominator
gcd. For every sampled element compute its absolute norm
by the exact tower norm and resultant of PROOF-42, and
verify divisibility by the target ideal norm p^k. For a
retained candidate, verify a complete factorization into
primes <=100000. The quotient norm |N(h)|/p^k is used in
the smoothness test; the target p is also below the
factor bound. The discovery sample is bounded and its
selection is not a completeness theorem.

## 3. Actual valuation support and safe pruning

The retained candidates are checked with the existing
exact good-prime support method of relations42.py:
maximal-order membership, the full norm, factorization,
residue factorization and Hensel valuations, and the
canonical sign convention for each split prime pair.
This accounts for all good-prime norm exponents. The
anti-norm h/sigma(h) eliminates rational scalar factors.
Norm smoothness alone does not determine its support.

Use the hash-checked Stage 42 combined relation certificate
as the old pool. Form the matrix G over F_3 whose rows
are the signed valuations at every good prime pair for
the old and new factors. A supported product must have
coefficient vector in ker(G^t). If a new factor has
coefficient zero in every basis vector of this kernel,
it has coefficient zero in every supported product
of this pool. It can therefore be omitted before any
bad-prime or obstruction calculation. The independently
checked rank characterization is that deleting its row
lowers rank(G): this is equivalent to that row being
outside the span of all other rows. This works even
when several columns or rows participate in the
necessary dependency, not just for singleton columns.

Every remaining new factor is localized at 2 with
coefficient precisions 2^16 and 2^18 and at 3 with
(24,30,30) and (28,34,34) ternary coefficient precisions.
The places at 13 are nonsplit as proved in PROOF-25.
Any unresolved arithmetic candidate would be rejected,
not counted. In the actual retained sample none was
rejected by a precision or support check.

Append the full valuations and local obstruction
residuals to the old matrix. As in PROOF-41, if V is
the resulting support matrix and O the obstruction
matrix, the supported obstruction rank is exactly

   rank([V|O]) - rank(V).

Compute it also from the image of the coefficient kernel
of V^t. This is a lower bound for the full ordinary
obstruction rank, not a basis of the global group E0.
In particular, the coefficient kernel can contain
dependencies of global classes and is not a Selmer rank.

The pruning claim applies only to the actual retained
old and new pool. A row omitted by the earlier Stage 42
experiment is not reintroduced; a future candidate pool
could have additional dependencies. This does not affect
the certified lower bound from the accepted rows.

## 4. Executed results

All three discovery programs and all three combination
programs were run in Python in the Linux container.
The exact audit verified the 12 ideal lattices, 672
basis-row congruences, and the target membership of each
retained factor. 1200 mixed candidates (400 per model)
had exact norm computations, with 19 completely factored
retained norms. The good-prime checks accepted all 19.

The results of the combined relation systems are:

 model   retained  forced-zero  localized  rank V  rank[V|O]  obstruction
 864a1       6          0           6         8         9           1
 864b1       1          1           0         8         9           1
 864c1      12          1          11        18        18           0

The coefficient kernel dimensions are 28,16,34. The
two excluded rows (b1 index 0, c1 index 11) are forced
zero in the good-prime kernel; neither needs a triadic
localization. All 17 localized factors pass the precision
replays. No new positive obstruction rank is obtained.
In this sample the ideal-cube searches produced just one
retained norm (b1), and that row was forced zero.
There is no claim of improvement in runtime or yield
relative to another algorithm.

verify43.py was also run successfully. It reconstructs
the 12 ideal evaluations, checks their indices and
congruences, and independently recomputes each of the
19 retained norms by the exact degree-28 multiplication
determinant of the relative norm numerator. It checks
the forced-zero claims by deleting rows and comparing
ranks, instead of using the coefficient kernel, and
recomputes the final rank differences. This is an
independent determinant and linear algebra check, not
a second implementation of the bad-prime arithmetic.

The compact output results/stage43-summary.json includes
the SHA-256 hashes of the verified Stage 42 inputs and
the full generated Stage 43 outputs. The executed local
source and summary Git hashes were matched on upload.
Full outputs are reproducible by the handoff commands;
the approximate discovery ordering can vary with platform
or software versions, in which case new outputs must be
checked independently. The initial local trial hit a
SymPy/MPMath type-conversion error; converting embedding
basis coefficients to Python integers fixed it before
the successful runs.

## 5. Mathematical implications and next direction

The sufficient criterion from PROOF-38 remains
r0 >= 9+c for each model, with c a certified upper bound
on the ordinary relative class 3-rank. Our current
certified lower bounds remain (1,1,0). Neither the
number of candidates nor the number of relations
certifies a bound for c or a greater obstruction rank.

The ideal-lattice method is now available and verified,
but the tested targeted sample does not solve the
global bottleneck. A more promising next step is to
use the actual compact units or principal ideal cubes
from a completed, certified BNF (or a class-group
certificate in the alternative field of PROOF-37).
We should not extend bounded norm scans indefinitely.

No global class-group result, Selmer dimension bound
sufficient for Chabauty, upper Mordell-Weil rank bound,
or global target/twist exclusion is obtained. All four
global cases remain open. No Mac process or
counterexample-search checkpoint was modified.
