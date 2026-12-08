# PROOF-33 — complete triadic descent images for 864a1

## Scope and dependencies

Continue the degree-nine isogeny descent of PROOF-25–32,
now for the target 864a1. The degree-14 field K has the
three completions at 3 with absolute (e,f)=(2,1),(3,2),(6,1)
by PROOF-16. Write M=K(omega), omega^2+omega+1=0, and
L=M(s), s^2=delta*(3*omega-1), with delta=(v+2)^2+4.
We use the explicit descent function and its justification
in PROOF-26. This stage computes all local images above 3
for 864a1, but not the dyadic images, global class groups,
Selmer group or rank bound. No GP computation was needed.

The relative decomposition here is not assumed to be the
same as the one for 864b1. In fact it differs at two places.
The defining polynomial of K is the one in PROOF-12, with
j0=-216. It is the same as the 864b1 polynomial except for
the coefficients of X and 1, which are -1704 and -792.

## 1. The degree-two completion

Let pi^2=3. Exact expansion in Z[pi][T] shows that
H(T)=f(12+9*pi*T)/243 has integral coefficients and
H(T) mod pi = 1+2*T^2. The residue root T=1 is simple.
Thus v=12+9*pi*t for its Hensel lift t, and v-12 has
valuation five when pi has valuation one. It follows
that Q_3(v)=k=Q_3(sqrt(3)), the required degree-two
completion. This is not Q_3(omega), as in 864b1:
if sqrt(-3) belonged to k, then sqrt(-1) would too,
contradicting its residue field F_3.

Let i^2=-1. Then m=k(i) is unramified quadratic over k
and contains omega=(-1+i*pi)/2. Hence there is one
M completion, of absolute (e,f)=(2,2). Since v reduces
to zero, delta reduces to 2, and 3*omega-1 reduces
to -1; their product is a nonzero square, so the two
L factors split over m. The script constructs an actual
Hensel root s. The local cohomology is one copy of
m*/m*^3 of dimension [m:Q_3]+2=6.

For the normalized valuation use the basis 1,i,pi,i*pi;
its residue field is F_9. Let U_j=1+pi^j O_m. The
logarithm on U_2 proves U_2^3=U_4. The quotient U_1/U_4
has 729 elements. The code checks the full residue
table using the following five unit directions:
1+pi, 1+i*pi, 1+pi^2, 1+i*pi^2, 1+i*pi^3.
It also uses the cube of 1+pi, whose difference from
one has valuation three. The 3^5*3 products exhaust
the residue table without repetition, and all 729
cubes have zero projected coordinates. This certifies
the five-dimensional unit quotient. Together with
valuation modulo three, these give exact cube coordinates.
To compute the unit coordinates, remove the uniformizer
and raise to power eight, which kills the residue-unit
group of order eight; multiply the resulting exponents
by 2 modulo three.

The three witnessed rows are
 (0,0,0,2,2,0), (2,0,0,0,2,0), (2,0,0,1,2,0).
The two signs of y and the point witnesses are generated
in k, not merely in m. The code checks strict Hensel
inequalities and the normalized cube-class precision.
The primary run at 3^24 found 3 independent rows after
29 x candidates and 56 usable evaluations. The run at
3^28 gives the same rows. The valuation projection has
rank one.

## 2. The (3,2) completion

Adapt the coprime-factor construction of PROOF-29
without changing the original 864b1 scripts.
Over F=Q_3(w), w^2+w+2=0, lift the monic degree-three
factor of f(w+3+T) reducing to T^3.
Its coefficients a0,a1,a2 have valuations 5,4,2.
The reciprocal polynomial for pi=9/T has Eisenstein
coefficients (9*a1/a0,81*a2/a0,729/a0) in descending
order. Therefore k=F(pi) has absolute degree six
and (e,f)=(3,2). Here v=w+3+9/pi.
Adjoining omega is ramified quadratic because k has
odd ramification index. Thus the unique M completion
has (6,2). The computed square root s in this field
proves that L/M splits at that place.

Use the integral basis, uniformizer rho and cube
coordinate conventions of PROOF-29, recomputing
the coefficients and the filtration directions with
the 864a1 polynomial. There are fourteen coordinates:
one valuation and thirteen unit coordinates. The
program reconstructs the roots, evaluates the descent
function and projects the y approximations to k,
checking the strict Hensel inequalities again.
In the new script the residual valuation lower bounds
are capped by coefficient precision before Hensel,
and the precision guard includes the conservative
cost of uniformizer divisions.

The actual calculation at modulus 3^30 finds seven
independent vectors after 16 x trials and 16 usable
evaluations. The second run at 3^34 gives identical
rows. All seven have zero valuation coordinate.
The full rows, row-reduced matrix and exact SHA-256
hashes of both generated outputs are in
results/local33-summary.json.

## 3. The (6,1) completion and the split omega case

Lift the degree-six factor of f(-1+T) reducing to T^6.
Its coefficient valuations in ascending order are
5,5,4,3,2,2. The reciprocal polynomial for pi=3/T
is Eisenstein, giving k=Q_3(pi), with v=3/pi-1.
This time the square root of -3 belongs to k itself:
the local script constructs it using the auxiliary
unramified quadratic field m'=k(w), then projects
to k and checks the strict Hensel inequality there.
The approximation omega=(-1+sqrt(-3))/2 has zero
w-coefficients and its quadratic residual and derivative
are verified with a precision cap. In the 3^30 run
the resulting error lower bound is 165. Therefore
M/K splits at this place, in contrast with 864b1.
In each of the two M factors, s^2=delta*(3*omega-1)
is a unit square (v reduces to -1, so the radicand
reduces to 1). The script constructs both roots in k
and checks their error bounds, which are at least 168
at the primary precision.

The cohomology here is (k*/k*^3)^2 of dimension 16.
For implementation we use the fourteen cube coordinates
of m' for each of the two components, so the stored
vectors have width 28, not ambient dimension 28.
Restriction k*/k*^3 -> m'*/m'^*3 is injective:
norm followed by restriction multiplies by 2 modulo 3.
Thus this representation is faithful and does not
inflate the ranks of classes from k.

The cube coordinates in m' are constructed exactly
as in PROOF-30, with a new filtration table. The
explicit evaluation is performed for both embeddings
omega and omega^2, and y is again projected to k.
Ten x trials and 18 usable evaluations give eight
independent rows; the replay at 3^34 agrees with
the primary 3^30 run. Both valuation coordinates
are zero in every basis row. An exploratory calculation
with only one of the two omega factors had rank seven,
but it was not a complete local image: after identifying
the split field correctly the script was extended to
both factors. No seven-dimensional completeness claim
is used for this place.

## 4. Completeness and support consequence

The local index formula of PROOF-25–26 says the
dimension of the local image of lambda=1-tau at 3
is [k:Q_3]+dim J(k)[lambda]. The latter dimension
equals the number of M places above k splitting
in L/M. Our explicit splittings therefore give:

  K (e,f)   M places   L places   H^1 dimension   image dimension
  (2,1)          1          2            6                3
  (3,2)          1          2           14                7
  (6,1)          2          4           16                8

All three computed spans attain their respective
theoretical dimensions, proving completeness of these
local images. Their total dimension is 18 in ambient
dimension 36. No further sampling of points at 3 is
needed for this local computation.

The valuation projection ranks are respectively 1,0,0.
Thus, for 864a1, the global norm-kernel support above
3 can be restricted to the single M place and two L
places over the degree-two K completion. The other
three M places over 3 and their six L places have
valuation divisible by 3. This does not yet remove
places above 2: their relative decomposition and
local images remain to be computed. The vanishing
above 13 is already supplied by PROOF-25.
No numerical global Selmer dimension bound is deduced.

## 5. Executed tests and artifacts

All three generators were run in Python in the Linux
container at both indicated precisions. The (2,1)
generator checked 729 unit residues. The two degree-six
generators checked their cube coordinates using 38
arithmetic controls each. The independent verification
script verify33.py recomputes span sizes by direct
enumeration (27+2187+6561=8775 combinations), checks
the RREF spans, valuation projections, three replays
and all six full-output SHA-256 hashes. It was executed
successfully; see results/local33-tests.json.
The six full output JSONs including root/point
coordinates are reproducible by the commands in
HANDOFF-33.md. The scripts and compact summaries have
exact Git blob hashes matching the local files.
The local-field engines at the two larger places
reuse the algorithms of earlier stages, and no
second independent field-arithmetic implementation
was run. The independent verification concerns
linear algebra, not the underlying local arithmetic.

This stage used no new result from the Mac BNF for
864b1 and made no changes to that process. The
degree-56 class arithmetic and global localization
for 864a1 are not computed. No target/twist pair
has been excluded and no proof of the signature
(3,4,13) or of Beal's conjecture is claimed.
