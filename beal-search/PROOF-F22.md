# PROOF-F22 — exact weight-two modular-symbol sieve for singleton supports

Continue F21. Suppose a primitive Beal solution with distinct prime
exponents in [5,101] has singleton union of odd prime-to-characteristic
residual ramification supports {L}. F21 forces an exponent 31 with
empty R31, the other two exponent characteristics p,q distinct and
different from 31, good reduction at p,q, and L>=239. The curve E
has the residual representation of E31 at 31. Here L denotes the
unique rational prime, not the number field of the earlier descent.

## 1. Required small-prime integer traces

Use the normalized reference curve y^2=x(x+1)(x+32) of F21.
For every odd test prime l in {3,5,7,11,13,17,19,23,29,37,41,43,
47,53,59}, F21 forces good reduction (the reference trace is
not congruent to either multiplicative trace modulo 31).
The Hasse interval has length 4*sqrt(l)<31; hence
a_l(E)=a_l(E31) as integers. In particular a_3=0, a_5=-2.
This remains valid if l equals one of p,q, but that characteristic
is not used for a Hecke comparison at l.

For either characteristic m=p,q, E has good reduction at m,
is semistable by F18, and E[m] is absolutely irreducible by Mazur
as in F18. Ribet level lowering (Bennett–Mihailescu–Siksek,
Theorem 8, formula (24)) yields a classical weight-two cuspidal
eigenform of level L or 2L with trivial character. Its odd
prime-to-m traces satisfy the above congruences. We can include
both levels in S_2(Gamma0(2L)) by degeneracy inclusion.
No claim of a bound on L from level lowering itself.

## 2. Complete finite presentation and Hecke computation

Work in relative weight-two modular symbols for Gamma0(N),
N=2L, including the boundary/Eisenstein space. By the Manin
presentation, generators correspond to P^1(Z/N Z) via the bottom
row (c:d) of an SL2(Z) matrix g. The symbol is {g(0),g(infinity)}.
CRT parametrizes the projective line by P^1(F2) x P^1(F_L).
The script enumerates all 3*(L+1) classes, lifts a primitive
bottom row, and uses extended Euclid to get determinant one.
The relations from S=(0,-1;1,0) and R=(1,-1;1,0) are
[c:d]+[d:-c]=0 and
[c:d]+[c+d:-c]+[d:-c-d]=0.
First eliminate the S pair by identifying opposite oriented
symbols; then impose all the triangle relations. The four
tested L are 3 modulo 4, so no S-fixed class occurs.
The genus of X0(2L) is (L-3)/4: index 3*(L+1), four cusps,
no elliptic points of order 2 or 3. Thus relative homology
has dimension 2g+3=(L+3)/2. The script checks this dimension
over each tested F_m. Even using a presentation larger than
actual relative homology would be safe for an exclusion.

For a prime l not dividing N, compute the action of T_l on
a symbol by its l+1 standard determinant-l matrices
(l,0;0,1) and (1,j;0,l), 0<=j<l. Decompose each rational
endpoint path from infinity using ordinary Euclidean
continued fractions. Consecutive convergents give determinant
plus or minus one; choose column signs for determinant one,
preserving the rational endpoints and their orientation.
Subtract the two endpoint paths. This gives an integral row
in the Manin generators. A second implementation uses
Merel's Heilbronn matrices / nearest-integer Euclidean
algorithm (Stein, Algorithm 3.16). All these operators agree
modulo the Manin relations for all generators, all 15 test
primes in characteristic 5, and T3 in every other tested
characteristic. The actual sieve uses the endpoint algorithm.

## 3. Exclusion criterion over the entire space

A classical eigenform in S_2(Gamma0(N)) yields a nonzero
common Hecke eigenfunctional on the relative modular symbols
over C by integration (nonzero already on the absolute
homology by the nondegeneracy theorem). The equations for
its eigenvalues are algebraic; hence a nonzero solution
exists over a number field containing the eigenvalues.
Scale that vector to an integral vector at a prime above m,
with some coordinate a unit. Reducing gives a nonzero
functional over the residue field, annihilating the
Manin relations and every row of T_l-a_l(E31)I.
Thus if these rows together with the Manin relations
have full rank over F_m, the system is impossible.
Rank is unchanged after residue field extension. This
avoids any assumption about the coefficient field of the
newform or lifting a mod-m eigenform; Ribet supplies a
classical eigenform. Using the full relative space rather
than extracting cusp homology is conservative. No database
of eigenforms or approximate diagonalization is used.

## 4. Executed finite modular calculation

Test L=239, 263, 347, 463 at all 23 odd prime
characteristics in [5,101] except 31, omitting a test
operator when its index equals the characteristic. The
full ranks and intermediate dimensions are recorded in
results/fermatF22.json. Results:
- L=239, N=478, relative dimension 121, surviving characteristics none.
- L=263, N=526, relative dimension 133, surviving characteristics none.
- L=347, N=694, relative dimension 175, surviving characteristics none.
- L=463, N=926, relative dimension 233, surviving characteristics none.
A singleton union requires TWO distinct such characteristics
to survive for the SAME L. Hence every L with at most one
survivor is excluded. Excluded L: 239, 263, 347, 463.
Combining with the F21 exhaustive filter through 1000, the
singleton prime must now be at least 641.
This applies to arbitrary sizes of the hypothetical bases.
No upper bound on the singleton prime, no entire Beal
signature exclusion, and no new result on (3,4,13).

## 5. Verification and references

Executed exact JS modular arithmetic, 92 level/characteristic
systems, 73038 cross-implementation Hecke rows. The
code uses small integers throughout; for stated levels all
continued-fraction and modular products are far below 2^53.
Standalone Node/Sage/PARI not separately executed.
The committed code can reproduce the matrices from the
projective-line presentation; the JSON stores rank summaries,
not all matrices. References:
- W. Stein, Modular Forms: A Computational Approach,
  Chapter 3, Propositions 3.10, 3.11, Manin presentation,
  Hecke operators, Algorithm 3.16:
  https://wstein.org/books/modform/modform/weight_two.html
- Bennett–Mihailescu–Siksek, The Generalized Fermat Equation,
  Theorems 7 and 8:
  https://samirsiksek.github.io/siksek.github.io/papers/bealconj.pdf
- F21 for residual identification and forced-good filter.
Next: extend to the remaining F21 singleton primes, then
seek a uniform restriction rather than an unbounded level
enumeration. Mac BNF untouched.
