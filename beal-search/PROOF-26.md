# PROOF-26 — explicit 3-isogeny evaluation and the 864b1 local dimensions

## Scope and input

Continue PROOF-24–25. The user supplied a partial successful PARI/GP
run for 864b1, beal_part=2, beal_mode=1. The degree-56 field arithmetic
(nfinit, discriminant and idealprimedec at 2,3,13) completed; bnfinit
was still running. The structured transcription is in
results/local26-mac.json. This is a user-supplied execution record,
not an independent rerun or a certified class group. In particular
no class number, 3-rank, or unit basis for this field is asserted.

This stage derives exact local dimensions for 864b1 from those
data and constructs an explicit descent evaluation valid for all
three models, independently of the eventual global class numbers.

## 1. Relative local data for 864b1

Use the notation of PROOF-25:
K=Q(v), M=K(omega), L=M(s), omega^2+omega+1=0,
s^2=delta(3*omega-1), delta=(v+2)^2+4.
The Mac record gives disc(L)=2^84*3^60*13^54 and the following
absolute (e,f) multiset at each prime:

2: seven copies of (4,2);
3: four copies of (2,1) and four copies of (6,2);
13: (2,1),(26,1),(13,2),(1,2).

All degree sums are 56. This agrees at 13 with PROOF-25.
The corresponding K data from PROOF-16 are (2,1),(2,2),(4,2)
at 2 and (2,1),(3,2),(6,1) at 3.

At 2, Q_2(omega) is unramified quadratic. Thus over the K place
of residue degree one it is unramified quadratic, while over
the two places of residue degree two it splits. M has three
places (2,2) and two (4,2). The L record forces each of the
three (2,2) places to ramify in L/M and each of the two (4,2)
places to split. There is no ambiguity: a nonsplit completion
over (4,2) would have (8,2) or (4,4), neither of which occurs.

At 3, Q_3(omega) is ramified quadratic. The four degree-two
places of L having (2,1) must all lie over the unique degree-two
place of K, since the other K places have degree six. Hence
both successive quadratic steps split over this K place.
The K place (3,2) has odd ramification index, so cannot contain
Q_3(omega), and adjoining omega gives (6,2); L/M must split
there because the only remaining L places have (6,2).
For the K place (6,1), reduction of f_j0 is
v^2*(v+1)^6*(v^2+v+2)^3 modulo 3, with the quadratic irreducible.
The multiplicity-six residue v=-1 must be the residue of this
degree-six, residue-degree-one place (the other linear residue
has multiplicity two). Then delta*(3*omega-1)=1 in its residue
field, also after adjoining omega. The radicand is therefore
a square over every completion of M above it by Hensel.
As L has two remaining places of type (6,2), M has a single
(6,2) place over this K place. In particular M/K is unramified
quadratic there and L/M splits.

Consequently M has five places over 2 and four over 3.
Exactly two and four respectively split in L/M.
The norm-kernel ambient global space in PROOF-25 has dimension

  20 + dim Cl(O_(L,S))[3] - dim Cl(O_(M,S))[3],

where S consists of primes over 2 and 3. The relative class-rank
difference is nonnegative, but unknown. This is an ambient dimension
and not a Selmer dimension. The absolute M local decomposition
at 2 and 3 was deduced as above, not directly computed by GP.

## 2. Exact local dimension targets

For a completion k=K_q, let t_q be the number of M places
above q splitting in L/M. By the induced kernel description of
PROOF-25, t_q=dim_F3 J(k)[lambda]. Let h_q=[k:Q_3] if q|3,
and h_q=0 otherwise. The local index formula for lambda of
PROOF-25 gives dim J(k)/lambda J(k)=h_q+t_q.

For q|2, each M completion contains mu_3 and its multiplicative
group modulo cubes has dimension two. In a nonsplit quadratic
extension the norm is surjective and both groups have dimension
two, so the kernel is zero; in a split algebra the norm kernel
has dimension two. For q|3, every M completion m contains mu_3
and dim m*/m*^3=[m:Q_3]+2. A nonsplit quadratic norm kernel
has dimension [m:Q_3], and a split one has dimension
[m:Q_3]+2. Summing over the M places gives 2h_q+2t_q in
both residue characteristics. The explicit local cohomology and
image dimensions for 864b1 are thus:

 p   (e,f) of K   t_q   dim H^1(k,J[lambda])   dim local image
 2     (2,1)      0               0                  0
 2     (2,2)      0               0                  0
 2     (4,2)      2               4                  2
 3     (2,1)      2               8                  4
 3     (3,2)      1              14                  7
 3     (6,1)      1              14                  7

Hence only four completions have nontrivial local images to
calculate. The dimension targets at 2 and 3 together are 2 and 18
in ambient dimensions 4 and 36. They do NOT automatically imply
a rank bound: the restrictions on global classes need not be
independent.

## 3. Rational conic quotient and explicit descent function

Write N,D,G,P as in PROOF-25; use the symbol Q for a point of Y.
The automorphism tau fixes the functions u=N/D and w=y/D.
They satisfy w^2=delta*((u+2)^2+4). This smooth conic has the
K-point (v,delta). The map from Y to the conic has degree three
because the rational function N/D on the x-line has degree three
and w determines y for a given x; tau is nontrivial and fixes
the map. Thus the conic is Y/<tau>. The relation

 (w-delta)*(w+delta)=delta*(u-v)*(u+v+4)

gives a coordinate t on this conic, with the two equivalent
charts t=(w-delta)/(u-v)=delta*(u+v+4)/(w+delta).
For completeness, substituting w=delta+t*(u-v) yields
u=v+2*delta*(v+2-t)/(t^2-delta), verifying the birational
parametrization. Pulled back to Y,

 t=(y-delta D)/(N-vD)
   =delta*(N+(v+4)D)/(y+delta D).

Here N-vD=-P(v)*x*(x+1) identically, and the two charts are
equal by the curve equation. The base point Q0=(0,delta)
has t=infinity, because D(0)=-1 and y-delta D=2delta.
At the fixed points Q_+ and Q_- over x=omega,
u=3*omega and w=+/-s. Their t values are

 t_+=(s-delta)/(3*omega-v), t_-=(-s-delta)/(3*omega-v).

They are finite and distinct by the field degrees and s!=0.
The L-rational function
 F(Q)=(t(Q)-t_+)/(t(Q)-t_-)
has divisor 3(Q_+-Q_-), since these points are totally
ramified in the cyclic degree-three quotient. It satisfies
F(Q0)=1 and its conjugate under L/M is its inverse.

In affine coordinates put H=N-vD, Z=y-delta D, c=3*omega-v.
Then an explicit evaluation is

 F(x,y)=[c Z+(delta-s)H]/[c Z+(delta+s)H].

Where this expression is 0/0, use the other chart or move
the divisor. It is not permissible to assign arbitrary values
at its zeros/poles. This formula applies to all three fields,
and to every extension of K with the corresponding product
of local or global coefficient fields.

## 4. Why this is the isogeny descent and not merely a heuristic

Let d=[Q_+-Q_-] and use its conjugate over the second embedding
of M/K; these form the basis of J[lambda] of PROOF-25.
For a rational degree-zero divisor E avoiding the relevant
support, the class of F(E) modulo cubes in L* is independent of
its representative, by Weil reciprocity with div(F)=3d.
For a rational closed point, evaluation is the product over
geometric points with multiplicity (equivalently the norm from
its residue algebra after base change to L). Norm L/M of the
function is one, so the evaluation is a class in the relative
norm kernel of PROOF-25.

To identify the map precisely, the Rosati adjoint of tau is
tau^-1 since it is a curve automorphism preserving the canonical
polarization. Hence mu=lambda^dual=1-tau^-1=-tau^-1 lambda,
and mu lambda=[3]. The usual Weil-pairing descent identity for
a function with divisor 3d evaluates the [3]-Kummer class
against d in the dual 3-torsion. By functoriality of the
isogeny pairing e_mu(lambda R,d)=e_3(R,d) (up to the common
inverse pairing convention), this is exactly the mu-Kummer
class paired against d. More explicitly, choose [3]B=A for
A in J(K); then lambda B lifts A under mu, so the mu-Kummer
cocycle is lambda(sigma B-B). The functions for the two basis
divisors recover its values under the perfect pairing.
The basis is permuted with signs, and F conjugates with the
same rule (the quadratic conjugate is 1/F), so this is exactly
the Shapiro/norm-kernel description, up to an invertible choice
of signs and primitive cube root. In particular the evaluation
has kernel mu J(K)=lambda J(K), since -tau^-1 is an automorphism
commuting with lambda. The same holds at every local field.

This uses the standard Weil-reciprocity descent identity and
duality for abelian isogenies; see the discussion of Schaefer's
descent map in Section 2 of
https://mathe2.uni-bayreuth.de/stoll/papers/isogeny-descent.pdf .
No assumption that the evaluated points generate the full
Mordell-Weil group is needed for the formula.

For implementation, a generic effective divisor of degree two
is represented by a monic polynomial a(x) of degree two and
a polynomial b(x) of degree at most one with b^2=delta G mod a.
Put A_-=c(b-delta D)+(delta-s)(N-vD) and
A_+=c(b-delta D)+(delta+s)(N-vD). Then the descent value of its
class minus 2 Q0 is

 Res_x(a,A_-)/Res_x(a,A_+) mod L*^3.

Indeed each resultant is the product of values over the roots
of a; the same formula works if a is irreducible. A degree-one
divisor has the analogous direct evaluation minus Q0.
Only nonzero resultants are used, and one may use the other
chart if appropriate.

For every nonarchimedean completion k, these generic degree-two
divisors suffice in principle to realize the full local image.
Riemann-Roch with the k-rational Q0 represents every class by
an effective degree-two divisor minus 2 Q0. The Abel map
Sym^2(Y)->J is birational, and the divisors with two distinct
finite x-coordinates avoiding the fixed supports and excluded
charts give a nonempty Zariski-open subset of J over k.
Every coset modulo lambda J(k) is p-adically open, because the
isogeny has invertible differential in characteristic zero.
The complement of a proper closed subvariety has dense
intersection in each such open set on the smooth k-variety J.
Thus one can find representatives of every local class on this
generic subset. This is an existence/completeness principle, not
a termination bound on any particular sampling method. For an
actual computation, evaluate at certified local divisors, reduce
to local multiplicative groups modulo cubes, and stop only when
the proved local dimension has been reached. This certifies the
span of the local image without claiming that a finite sampling
of rational x alone is always sufficient.

## 5. Executed audit and limitations

The JavaScript audit verifies the Mac discriminant factorization,
degree sums, the modulo-three polynomial factorization and the
relative decomposition and dimension arithmetic. It also checks
the explicit affine and alternative-chart formulas on the finite
fields F_p and F_(p^2) at p=7,19,31 in nonsingular eligible charts,
using a quadratic field representation. For 25 parameter choices,
it checks basepoints and distinct branch coordinates, 16388 direct
evaluations, 16423 chart-division comparisons and 16463 inverse
checks. For effective degree-two divisors it compares the product
of the point evaluations with independent norm-of-remainder
arithmetic in the degree-two residue algebra: 5713 split and
15324 conjugate-pair tests. Conjugate-pair tests count oriented
pairs. These are finite arithmetic controls of the formula,
not computed p-adic local image vectors. The executed function
is committed in proof-local26.mjs; the Node CLI itself was not
run here. The underlying theory is justified separately above.

No new local decomposition for 864a1 or 864c1 at 2 or 3, global
class group, p-adic unit basis, local image basis or Selmer dimension
has been computed. The degree-56 bnfinit on the Mac was still
running at the time of the supplied output. The new descent map
can be used independently of that calculation. The required
Sel_lambda dimension <=6 and the rank bound <=12 remain unproved.
All four target/twist pairs remain open; the search engine and
checkpoint files are unchanged.
