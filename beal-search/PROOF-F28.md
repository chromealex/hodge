# PROOF-F28 — fixed-support finiteness and a ramified level-six exclusion

Continue F27. We separate two results: an unconditional
non-effective finiteness theorem for each fixed residual support,
and an exact exclusion at level six. Neither proves a complete
Beal signature or rules out all two-prime unions.

## 1. Finiteness for fixed residual support: direct Fermat reduction

Fix an odd prime m>=5 and a finite set S of odd primes different
from m. Consider ALL primitive positive additive triples X+Y=Z
whose normalized Frey curve has R_m contained in S. No assumption
on the sizes of X,Y,Z or the other exponents is needed.

At every odd l outside S union {m}, F13 gives m | v_l(XYZ).
Primitivity puts l on at most one term. Consequently each term
has an exact m-power-free coefficient supported on T={2,m} union S.
Write X=A*u^m, Y=B*v^m, Z=C*w^m, with A,B,C positive,
pairwise coprime and m-power-free, and u,v,w positive integers.
For each l in T there are at most 1+3(m-1) choices: absent from
the coefficient triple, or on exactly one of its three terms
with exponent 1,...,m-1. Thus there are at most
(1+3(m-1))^|T| coefficient triples.

For each fixed A,B,C, the smooth projective plane curve
 A*U^m+B*V^m=C*W^m
has degree m and genus (m-1)(m-2)/2 >=6. Smoothness is immediate
from its three partial derivatives in characteristic zero.
By Faltings it has finitely many rational points. A rational
projective point with positive coordinates has at most one
primitive positive integer representative (u,v,w), because
gcd(X,Y,Z)=1 implies gcd(u,v,w)=1. Hence it determines at most
one primitive additive triple. Taking the finite union over
coefficient triples proves finiteness. This is more direct
than the high-genus modular curve route of F25, and includes
m=5 without invoking irreducibility or modularity.

An alternative proof is Hermite-Minkowski for finite-dimensional
mod-m representations unramified outside T, followed by Faltings
on twists of X(2m), using the rational 2-torsion. Its genus is
1+(m-3)(m^2-1)/4, but the plane curves above have smaller genus
and give explicit coefficients. We do not need this alternative
for the theorem.

In the two-prime union configuration of F27, L1,L2 lie on
distinct exponent legs and R_p={L2}, R_q={L1}. For fixed L1
and q, only finitely many primitive triples are possible, and
therefore only finitely many L2. The same holds with L1,L2
interchanged. For any finite set of allowed exponent primes,
take a finite union over possible q (or p). Thus the graph
whose vertices are odd primes and whose edges represent
realizable two-prime support configurations is locally finite.
This is NOT a finite graph theorem: it can still have infinitely
many edges escaping every fixed finite set of vertices.
No effective bound on the other prime follows from Faltings.

## 2. A stronger necessary condition when R_m={3}

Assume e=v2(XYZ)>=4, so the normalized Frey curve is
semistable by F18. Fix m>=5 with R_m={3}. The prime-to-m
Artin conductor is either 3 or 6: at 3 the curve is
multiplicative and its residual inertia is nontrivial
unipotent; at 2 the conductor exponent is at most one.
The residual representation is absolutely irreducible
by the F18 argument, and its Serre weight is 2 or m+1.
The curve X0(6) has genus zero, as do the lower dividing
levels. Thus weight 2 is impossible by strong Serre
modularity, and the weight must be m+1. In particular
the curve is multiplicative at m with nonzero discriminant
valuation modulo m (the semistable Serre weight criterion
of F18). Hence m divides XYZ with v_m(XYZ) nonzero mod m.

If m occurs as an exponent, the m-divisible term cannot
be that exponent leg. Nor can 3 divide the exponent-m
leg, since R_m contains 3. Consequently the coefficient
normal form of Section 1 can be written, using signed
terms and relabeling, as
 u^m + A*v^m = B*w^m,
where the exponent-m leg is u^m, 3 occurs in A with
exponent 1,...,m-1, m occurs in A or B with exponent
1,...,m-1, and 2 is absent from both coefficients or
occurs in exactly one with exponent 1,...,m-1.
This gives at most 2*(m-1)^2*(1+2*(m-1)) coefficient
profiles rather than (1+3*(m-1))^3, without bounding
u,v,w. This is a necessary normal form; valuation
and parity constraints can further reduce it.

## 3. Complete level-six basis and the U3 condition

The minimal Serre level is 3 or 6. A classical newform
at this level has 3 dividing the level exactly once,
so its U3 eigenvalue satisfies a_3^2=3^(k-2)
by the Atkin-Lehner newform formula, with trivial
character. For k=m+1, Fermat's little theorem implies
a_3 = +/-1 mod m. The form at level 3, if present,
embeds at level 6 without changing U3 or the other
odd prime-to-level eigenvalues. We do not require
newness at 2 or explicitly remove oldforms at 3;
including extra forms can only weaken exclusion.

Construct the entire S_k(Gamma0(6)) as follows.
Let q=exp(2*pi*i*z), A=2E2(2z)-E2(z),
C=(3E2(3z)-E2(z))/2, P=A(3z),
Q=(A-P)/24, R=(C-P-12Q)/24.
These are holomorphic weight-two forms at level 6
with leading terms P=1+..., Q=q+..., R=q^2+....
Let D=eta(z)^2 eta(2z)^2 eta(3z)^2 eta(6z)^2.
The eta quotient criterion gives weight 4, trivial
character and positive order 1 at each of the four
cusps: both congruence sums equal 24, the product
of arguments to their powers is a square, and the
cusp-order formula at each divisor of 6 equals 1.
For k even >=4, X0(6) has genus zero, four cusps,
no elliptic points, so dim S_k=k-3.
For j=0,...,k-4, set h=(k-4)/2, b=j mod2,
c=floor(j/2), a=h-b-c. The d=k-3 forms
 F_j=D*P^a*Q^b*R^c
have leading q^(j+1) with coefficient one.
Dimension and triangular elimination prove that
they form a complete basis and an integral basis
over each local coefficient ring at m>=5 (24 is
a unit there).

The script computes U3 by (U3 f)_n=f_(3n), and
T_l for odd primes l not dividing 6m by the usual
f_(ln)+l^(k-1) f_(n/l) formula. The first d
coefficients determine each matrix, with one
extra coefficient checked and pairwise operator
commutation verified. At l not dividing 6m we
allow the full good/multiplicative trace set of
F18; at 3 we impose just U3=+/-1. We eliminate
over the ENTIRE space by common eigenspace rank,
not by selecting particular rational newforms.
The same reasoning as F18 covers arbitrary residue
field extensions.

## 4. Executed exclusion

At m=31, k=32, d=29. The U3=+/-1 equations give
two common-kernel dimensions 8 and 7. At l=5
the possible integer good traces are -2 and 2
(full rational 2-torsion and Hasse), and the
unramified multiplicative traces are -6 and 6.
Imposing any of these residues leaves zero
common kernel for either U3 choice. Hence:

For EVERY primitive positive triple X+Y=Z with
v2(XYZ)>=4, R31 cannot equal {3}.

In particular for the Beal setting of F26,
R31 is neither empty nor {3}. In the two-prime
union {3,L}, if 31 is an exponent, its support
must contain L (not necessarily be a singleton).
The exponent-31 term cannot be the term carrying
L when R31 contains L. This excludes the
corresponding support assignments regardless of
the size of L. It does NOT exclude every union
{3,L}; other exponent assignments survive.

Actual other tested characteristics:
m=5, dimension=3, surviving profiles=2
m=7, dimension=5, surviving profiles=2
m=11, dimension=9, surviving profiles=2
m=13, dimension=11, surviving profiles=2
m=17, dimension=15, surviving profiles=1
m=19, dimension=17, surviving profiles=2
m=23, dimension=21, surviving profiles=1
m=29, dimension=27, surviving profiles=1
m=31, dimension=29, surviving profiles=0
No exclusion is inferred for those with nonzero
kernels. In particular a profile is only necessary,
and is not an assertion of a realized elliptic
curve or Beal solution.

## 5. Audit, references, limits

verifyF28.mjs executes exact modular convolutions
and Gaussian elimination over the finite fields,
records the full operator matrices and all
surviving trace profiles, and checks
841 extra coefficients and 46264 commutation entries.
All computations executed in the connector.
Standalone Node/Sage was not separately executed.
The initial trace-only trial at level 6 left
profiles even at 31; the justified U3 newform
condition is essential to the new exclusion.
No complete signature or all two-prime unions
have been excluded. No effective bound on L
is asserted. Mac BNF untouched.

References:
- F13, F18, F25, F27 for the Frey model, residual
  inertia, Serre weight and support classification.
- W. Stein, Modular Forms: A Computational Approach,
  dimension formulas and Atkin-Lehner newform theory,
  https://wstein.org/books/modform/
- Faltings, Endlichkeitssatze fur abelsche Varietaten
  uber Zahlkorpern, Invent. Math. 73 (1983), 349–366.
- K. Kedlaya, Weil cohomology, Theorem 10.2.2
  (Hermite-Minkowski), https://kskedlaya.org/weil-cohom/chapter-10.html

Next: use the singleton conductor weight constraint
and actual finite coefficient equations for the
remaining low levels; seek a uniform obstruction
to the locally finite support graph having edges.
Do not turn this into an unlimited level scan.
