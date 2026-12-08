# PROOF-F35 — exclusion of reciprocal characteristic supports at weight two

## 1. Statement

Let X+Y=Z be a primitive positive additive triple, with the
unique even term divisible by 16. Use the same normalized
semistable Frey curve E as F18. For distinct primes p,q in
[5,101] define the exact odd prime-to-characteristic supports
R_m as in F13. There is NO such triple satisfying simultaneously
 R_p={q}, R_q={p}, p|XYZ, q|XYZ,
 p|v_p(XYZ), q|v_q(XYZ).
(The first two support conditions already imply p|XYZ and q|XYZ.)
In particular for distinct Beal prime exponents p,q,r>=5,
if L1=p divides the exponent-p leg and L2=q divides the
exponent-q leg, a union of supports {p,q} is impossible
whenever p,q are in the tested range and the F27 structure holds.
The proof of the reciprocal-support exclusion itself needs
no restriction on the other exponents or on the support of a
third representation. It is not a proof of any full signature.

## 2. Level lowering

The model in F18 is semistable with full rational 2-torsion.
At every odd bad prime l its minimal discriminant valuation
is 2*v_l(XYZ), and the tame residual conductor criterion is F13.
A semistable elliptic curve over Q with full rational 2-torsion
has absolutely irreducible m-torsion for every prime m>=5
(Mazur/Serre; a reducible semistable representation gives a
rational m-torsion point on E or an m-isogenous curve, which
retains rational 2-torsion, contradicting Mazur's torsion theorem).
At the residual characteristic p, multiplicative reduction and
p dividing the discriminant valuation imply finite flatness
by Tate uniformization, hence Serre weight 2. Equivalently
apply the semistable version of Ribet's level-lowering formula.
The identical argument applies at q. Thus there are classical
normalized weight-two cuspidal eigenforms with trivial character
and levels dividing 2q and 2p, respectively, and levels divisible
by q and p respectively. View them in S_2(Gamma0(2q)) and
S_2(Gamma0(2p)) by degeneracy inclusion.
For each odd test prime l different from p,q, both residual
representations are unramified. At good reduction their traces
are residues of a common integer a_l(E) in the Hasse interval,
congruent to l+1 mod4 because E has full rational 2-torsion.
At bad multiplicative reduction the common integer is +(l+1)
or -(l+1), the sign being the same for both representations.
Therefore a necessary trace set is
 T_l = {t in Z : t^2<=4l, t=l+1 mod4} union {l+1,-(l+1)}.
This set permits both bad-reduction signs and imposes no
assumption that a given test prime is good.

References: Bennett–Siksek, Differences between perfect powers:
prime power gaps, Algebra & Number Theory (2023), section 7,
https://personal.math.ubc.ca/~bennett/BeSi-ANT-2023.pdf ;
Bennett–Mihailescu–Siksek, The Generalized Fermat Equation,
Theorems 7,8, https://personal.math.ubc.ca/~bennett/BeMuSi-Springer-2016.pdf .
The semistable/full-2-torsion irreducibility hypothesis is
essential. No claim for general additive triples at v2=3.

## 3. Complete absolute modular-symbol calculation

For N=2L with L any tested prime, the algorithm reuses the
integral Manin presentation and continued-fraction Hecke action
of F22/F23. The index is 3*(L+1), and the four cusps correspond
to gcd(denominator,N) in {1,2,L,2L}. This classification holds
because N is squarefree. There are no elliptic points of order
3; the number of order-2 points is 2 if L=1 mod4 and 0 otherwise.
Thus g=(L-3-e2)/4. Manin generators are the projective bottom
rows modulo N; impose the S and R relations, killing S-fixed
generators since all tested characteristics are odd.
The order-3 fixed case would be killed since characteristics
are >=5; here there is no such class.

Over F_m, m!=L, compute the quotient by triangle relations
using exact Gaussian elimination. The resulting relative
dimension is 2g+3, checked in every system. We now explicitly
extract the ABSOLUTE space, not just the relative space used
in F22. The boundary of a symbol {g(0),g(infinity)} is
 [g(infinity)]-[g(0)]. It is represented in three coordinates
by deleting the last cusp coordinate (total degree zero).
Every relation has zero boundary, checked integrally.
The boundary map has rank 3; its kernel has dimension 2g.
A basis of the kernel is computed by reduced row echelon
form. This is the cuspidal modular-symbol space H_1(X0(N),F_m).
The relative and absolute integral lattices are free and the
relative-to-boundary exact sequence has free quotient
(the degree-zero cusp divisor group); reduction mod m preserves
that exact sequence. The Manin presentation computes the
lattice after inverting 2 and 3, sufficient here.

For T_l, l not dividing N, compute the matrix on relative
symbols by the F22 endpoint method, and project to the
relative quotient. A second implementation using Merel
matrices is cross-checked on the used operators in the first
tested characteristic for each level. The action preserves
the kernel of the boundary, checked for every computed image.
Restrict to the kernel by using its free-coordinate basis.
For a normalized classical cuspidal eigenform, integration
gives a nonzero common eigenfunctional on the ABSOLUTE
homology over C by nondegeneracy. All matrix equations are
algebraic, so the common eigenfunctional can be taken over
a number field containing the eigenvalues, then scaled to
an integral vector with at least one unit coordinate at
the chosen place above m. Its reduction remains nonzero.
Rank is invariant under residue field extension. Consequently
a common eigenspace computed as zero in the full absolute
space over F_m rules out every such eigenform, including
forms with nonrational eigenvalues. No assumption of existence
of a mod-m lift is needed because Ribet supplies a classical form.

For each of 552 ordered systems (m,L), m and L distinct
among the 24 tested primes, impose each possible trace residue
at each test prime in {3,5,7,11,13,17,19,23,29,31,37,41,43}
excluding m,L, retaining all nonzero common kernels. At each
step the matrix equation for an eigenfunctional is
 (T_l - t I) v=0 with the action expressed by rows.
If no kernel remains, the system is excluded. No sampling
of the eigenforms or integer Beal bases is involved.

Then for every unordered pair (p,q), compare the profiles of
systems (p,q) and (q,p). If neither individually vanishes,
for each pair of surviving profiles require the SAME integer
in T_l to realize both residues at every common test prime.
Record a witness l when this fails. This implements the
joint argument of F20 at nonzero support rather than empty support.

Reference for the presentation, boundary and Hecke action:
W. Stein, Modular Forms: A Computational Approach,
https://www.wstein.org/books/modform/modform/weight_two.html ;
W. Stein, modular symbols in Algorithmic Number Theory,
https://pub.math.leidenuniv.nl/~stevenhagenp/ANTproc/20stein.pdf .
F22/F23 supply the independent endpoint and Merel routines.

## 4. Executed results

All 276 unordered pairs are excluded.
272 pairs are excluded by at least one individual system.
The following four pairs require the joint test:
- (17,31), profile counts (1,1), witnesses [{"l":7,"residues":[0,4],"allowed":[8,-8,-4,0,4]}].
- (17,67), profile counts (1,1), witnesses [{"l":3,"residues":[4,0],"allowed":[4,-4,0]}].
- (17,101), profile counts (1,1), witnesses [{"l":3,"residues":[4,0],"allowed":[4,-4,0]}].
- (31,61), profile counts (1,1), witnesses [{"l":3,"residues":[4,0],"allowed":[4,-4,0]}].
Thus the two reciprocal systems cannot arise from the same
E under Section 1. This is a finite certificate on the
CHARACTERISTIC pairs, valid for arbitrary sizes of the bases.

The Beal consequence uses F27 only when its hypotheses hold:
the two support primes are on distinct legs, and R_p={L2},
R_q={L1}. When L1=p, L2=q, both corresponding valuations
are multiples of their own exponents, so Section 1 applies.
It does NOT exclude L1,L2 not equal to these exponent primes,
nor a cross-characteristic case in which a residual
characteristic divides a leg with nonmultiple valuation
(weight m+1). No conclusion on the entire two-prime union
or any full Beal signature follows.

## 5. Verification

verifyF35.mjs contains the self-contained F23 integer Hecke
routines, exact boundary reduction, simultaneous kernel and
profile checks. The JS audit was actually executed twice
(the first run identified the exclusions, the second recorded
the reproducible certificate). The final run checked:
552 ordered systems, 1722 operator stages,
19910 independent relative Hecke row comparisons,
81420 integral relation boundary checks,
112830 boundary preservation coordinates,
6 paired trace comparisons.
All arithmetic exact at these bounds. Standalone Node or Sage
not separately executed; the JSON stores all profiles and
witnesses, not all matrices, which are regenerated by the script.
No errors in the final audit. No change to the Mac BNF.
Next extend the bounded-characteristic-support argument where
only one support prime equals an exponent and the second is
unknown, or derive uniform restrictions on generic support primes.
