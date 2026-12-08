# PROOF-F39 — identify the level-62 reference and eliminate ten further systems

## Scope

Keep F38's hypotheses, including p on its own exponent-p leg A,
R_p={L}, R_q={p}, q|v_q(ABC), and distinct exponent primes >=5.
Focus on p=31, all 23 surviving q in the tested range 5..101
(q!=31). We prove global identification with one fixed residual
representation and exclude ten further directed pairs, with no
bound on L or on the integer bases. Not a complete Beal proof.

## 1. Reference curve, global identification by Sturm

Take E0: y^2=x(x+1)(x+32), corresponding to the normalized
primitive signed relation -1+32=31. By F18 its minimal
discriminant valuations at 2 and 31 are 2 and 2, respectively.
All other primes are good. Its reduction at 2 is split:
in the normalized integral model the node has tangent cone
y^2+xy, or equivalently use the F18 split criterion A=-1 mod8.
Its conductor is 62, and modularity supplies a normalized
weight-two newform f0 with U2 eigenvalue +1.

For every surviving F38 branch at p=31, replay the full
absolute modular-symbol kernel of F35,F37,F38. The audit
checks that U2=1 and that every vector in the kernel
is annihilated by T_l-a_l(E0) for l=3,5,7,11,13, including
l=q when q is in this list. The weight-two Sturm bound
at level 62 is 16. The prime coefficients through 16
and multiplicativity and the recurrence at prime powers
(including U2 at the level prime) determine all coefficients
through 16. By Sturm, the normalized form and f0 have
all coefficients congruent mod q. The eigenfunctional
argument over arbitrary coefficient fields is that of F38.
By Chebotarev and Brauer-Nesbitt, and absolute irreducibility,
E[q] is globally isomorphic to E0[q] over F_q. Indeed both
representations are defined over F_q and absolutely
irreducible, so an isomorphism over the algebraic closure
descends (the one-dimensional intertwiner space is defined
over F_q). This holds for all 34 surviving parity/profile
branches of the 23 pairs, checked by 170 scalar rank tests.

## 2. The residual characteristic is good

At q the curve E0 has good reduction. If supersingular, its
mod-q inertia representation has the two niveau-two
fundamental characters and is irreducible over F_q. This
cannot be the inertia representation of a multiplicative
Tate curve, which has a cyclotomic line. If ordinary, its
unique unramified Jordan-Hoelder character has arithmetic
Frobenius value a_q(E0) mod q. A multiplicative curve has
unramified constituent +1 or -1. Inertia distinguishes the
cyclotomic and unramified constituents. These statements
are the standard ordinary and supersingular local descriptions
of elliptic-curve torsion over Q_q. Direct point counts for
all 23 q show a_q(E0) is never +/-1 mod q (zero denotes the
supersingular case). Thus E cannot have multiplicative
reduction there. Semistability excludes any other bad type.
In particular q does not divide ABC. In the ordinary case
the unramified constituent also implies a_q(E)=a_q(E0) mod q;
in the supersingular case both traces are zero mod q.

## 3. Compatibility of the symplectic type

Since E0[q] is ramified at both 2 and 31, E[q] is too.
The valuation of the minimal discriminant of E is 2e-8
at 2 and 2v_31(A) at 31. Write t=v_31(A) mod q, nonzero
by the support condition. The Tate symplectic criterion
(Kraus-Oesterle) at a multiplicative place different from q
with nonzero discriminant valuations mod q states that
the square class of the Weil-pairing multiplier of an
isomorphism is the square class of the ratio of the two
discriminant valuations. This follows by using the Tate
bases over the maximal unramified extension and conjugating
the nonzero unipotent inertia matrices. At 2 this class
is e-4, at 31 it is t (inverting a ratio leaves its square
class unchanged). The same global isomorphism must have
the same class at both places. Hence
 e != 4 mod q, and (e-4)*t is a nonzero square mod q.
The criterion is necessary even if either reduction is
nonsplit, since both split over an unramified extension.

## 4. Local coefficient test with trace

Use the F37 normal form and its fixed residues ep=e mod31,
eq=e mod q, t=v_31(A) mod q, and parity leg h=0,1,2.
Since q divides none of the terms, use ONLY the all-unit
branch of its q^2 coefficient test. Normalize C by a
qth-power unit so C0=1-q*c mod q^2, where c=F_q(D_C).
Let B=z^q for z=1,...,q-1 and A=-C0-B. Require A a unit,
F_q(A)=F_q(D_A), and the trace of the ratio A/C0 mod q
to equal +/-a_q(E0) mod q. Here C0=1 mod q, so the ratio
is A mod q. Scaling and permutation can twist the curve
quadratically; allowing both signs is conservative.
For regular q with 31!=1 mod q and C an exact qth power,
also retain the F33 first-case constraint F_q(D_A)=F_q(2).
There is no other q-dividing branch by Section 2.
Apply the symplectic constraint of Section 3.

We use the F37 projected ep and (eq,t) sets. If a
coefficient list was truncated, restore the full ambient
set; if a joint relation was stored, use its Cartesian
projection superset. This is intentionally conservative
and cannot exclude a genuine surviving coefficient.
Preserve the F36 forbidden zero pair where explicitly
recorded. The subsequent tests operate on actual joint
tuples, not independent projections.

## 5. Exact faster trace sieve

At auxiliary odd primes l<=12000, l!=31,q, with 31|l-1
or q|l-1, the global isomorphism fixes the reference trace
residue. Skip l if that residue equals either +/- (l+1)
mod q; otherwise l is forced good as in F31. Exhaust all
u !=0,-1 with Legendre curve trace +/-a_l(E0) mod q.
Apply all three F37 power-character constraints to the
same tuple (ep,eq,t) throughout. At a prime where both
characters are active, intersect the exact joint tuple set.

For efficient exhaustive point counts use exact circular
convolution, not numerical approximations:
 a_l(u)=-sum_x chi_l(x)*chi_l(x+1)*chi_l(x-u).
Set f(x)=chi_l(x)chi_l(x+1), g(x)=chi_l(-x). Their circular
convolution gives the negative trace. Compute the linear
convolution using a number-theoretic transform over the prime
7340033=7*2^20+1 with primitive root 3, then fold the high
indices modulo l. The transform length is a power of two
at least 2l-1. Primality and the primitive root tests are
verified. Every modular product is <7340033^2<2^53,
so integer arithmetic in JS Number is exact. Each true
convolution coefficient has magnitude <=l<7340033/2;
recover its unique signed integer. Direct character sums
at five selected ratios per prime and Hasse and full
2-torsion congruences at EVERY nondegenerate ratio check
the transform. The reference trace is independently counted.
No numerical rounding or probabilistic point-counting is used.

## 6. Executed results and limits

Newly excluded pairs (31,q), q in:
11, 17, 23, 29, 37, 41, 59, 83, 89, 101.
Remaining pairs and exact necessary tuple counts:
5,9
7,1
13,1
19,1
43,1
47,1
53,1
61,14
67,14
71,14
73,14
79,14
97,14
All 13 remaining p=31 pairs require even C. Together with
the five untouched pairs for other p, this leaves 18 of
552 directed systems in the specified weight-two branch,
with 534/552 excluded. No entire signature is solved.
A surviving tuple need not correspond to any integral
solution or actual curve. No conclusion for weight q+1
or supports not in the F37 configuration.

Verification: 170 scalar rank tests,
874 exact character tables, 4668092 trace
values (including degenerate ratios), 4369
direct trace checks, 137773 coefficient checks.
JS audit executed. An attempted separate extension to
joint auxiliary primes <=100000 timed out; no result
from that attempt is included. Standalone Node or Sage
not separately run. Mac BNF untouched.

References: F18,F26,F33,F35-F38; Serre's local ordinary
and supersingular descriptions as reviewed in Freitas
et al., On the degree of the p-torsion field of elliptic
curves, section 20, https://www.maia.ub.es/~freitas/MSCA/preprint2.pdf ;
Kraus-Oesterle symplectic criterion, proof by Tate bases:
https://www.claymath.org/library/proceedings/cmip08c.pdf
(p.94 onward); Freitas, Kraus, Sanchez-Rodriguez,
Symplectic criteria for elliptic curves, revisited,
arXiv:2509.19938. The exact character-convolution
implementation and support application are proved here.
