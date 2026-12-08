# PROOF-F29 — coefficient sieve for R_m={3}

Continue F28. Let X+Y=Z be a primitive positive Beal triple,
m a prime exponent in {5,7,11,13,17,19,23,29,31}, and e=v2(XYZ).
Assume e>=4 and R_m={3}. We exclude this entire support for
m=11,13,19,23,29,31; for e>=5 also m=7. No restriction on the
other two exponents beyond >2 or on the sizes of the bases.

## 1. Exact coefficient normal form and the Fermat quotient

By F28 the Serre level is 3 or 6, weight m+1, and m divides
the product of the terms with valuation nonzero modulo m.
Primitivity, R_m={3}, and the exponent-m leg imply neither
3 nor m divides that leg with valuation nonzero modulo m.
In fact 3 cannot divide the exponent-m leg at all.
Writing signed terms and relabeling the other two legs gives
 u^m + A*v^m = B*w^m,
 A=3^i*m^(j if b=1 else 0)*2^(s if h=1 else 0),
 B=m^(j if b=2 else 0)*2^(s if h=2 else 0),
 where 1<=i,j<m, b in {1,2}, and s=e mod m.
 If s=0 put h=0, otherwise h=1 or 2.
Here b specifies the m-divisible leg, h the 2-coefficient leg.
The exponent-m leg is the coefficient-one leg; if it is even
then s=0. All signed bases are nonzero and the terms pairwise
coprime. The m-divisible term has valuation at least 3, since
it is a perfect power of exponent >2. The two m-unit terms
are therefore congruent up to sign modulo m^2. The first is
a signed mth power unit. Hence the coefficient of the other
m-unit term has Fermat quotient zero:
 F_m(C)=(C^(m-1)-1)/m=0 mod m.
This holds even if F_m(2) or F_m(3) vanishes; no division by
either is used. Enumerate all coefficient profiles passing
this necessary test. It is not a bound on the integer bases.

## 2. Extract auxiliary eigenvalues from the full common kernel

F28 stores complete matrices and every surviving common
profile for U3 and the initial good Hecke operators.
For each profile, solve their eigenvector equations over F_m
and impose first Fourier coefficient a1=1. The F28 basis
has first coefficient 1 only in its first vector. Over any
residue field extension the affine solution space is obtained
by scalar extension of this F_m affine space; Gaussian
elimination supplies a particular vector and a nullspace basis.
Recompute the same full triangular basis by exact q-series
through the largest auxiliary prime, with extra coefficients
for U2. If the functional a_l is constant on the affine
space, its value is the required eigenvalue at l for every
normalized eigenform realizing the profile, even over
an extension field. If not constant, skip that prime.
Replay all initial coefficients as a consistency check.
No extrapolation of a finite trace list is used.

## 3. Complete coset obstruction at auxiliary primes

For each prime l<=600 with l=1 mod m (excluding the
residual and level primes), use a fixed coefficient a_l
only when it differs from both +-(l+1) mod m. By F13 and
R_m={3} this forces good reduction at l. Thus all three
terms and their bases are l-units. Divide by the first
term u^m. The ratio t=A*(v/u)^m must satisfy
 t in A*H, 1+t in B*H,
 where H=(F_l^*)^m. The Frey curve after scaling and signed
permutation has trace up to sign equal to that of
 y^2=x(x-t)(x+1).
This follows from scaling, translation and possible
quadratic twist as in F26; we allow both signs. The
necessary trace congruence is a_l(E_t)=+-a_l mod m.
Enumerate EVERY t in F_l except 0,-1 and collect the
pairs (chi(t),chi(1+t)) for which it holds, with
chi(t)=t^((l-1)/m). A coefficient pair is retained only
if (chi(A),chi(B)) belongs to that set.
Independently verify the coset test by enumerating the
elements of A*H and testing membership of (1+t)/B in H
and the trace condition. The audit computes every used
trace with both Euler character sums and direct square
residue point counts. All arithmetic is exact for these
bounds. This is a finite exhaustive certificate for
unbounded integer bases, not a search for small solutions.

Actual survivors after these tests:
m=5: 1; [{"v":4,"w":1,"mp":1,"s":0,"ep":0}]
m=7: 1; [{"v":1,"w":2,"mp":2,"s":4,"ep":1}]
m=11: 0; []
m=13: 0; []
m=17: 1; [{"v":2,"w":2,"mp":2,"s":5,"ep":1}]
m=19: 0; []
m=23: 0; []
m=29: 0; []
Together with F28's m=31 exclusion, the characteristics
11, 13, 19, 23, 29, 31 are completely excluded under
R_m={3}, e>=4, and m an exponent. For the other three
characteristics there is just one coefficient profile each.

## 4. Extra exclusion at 2 for e>=5

If e>=5 the Frey curve is multiplicative at 2 by F18,
with minimal discriminant valuation 2e-8. If e=4 mod m
its residual representation is unramified there, with
Frobenius trace +3 or -3 mod m. The Serre level is then
3. Let f be the classical normalized newform at level 3
and weight m+1 supplied by strong Serre modularity.
The 2-old span of f(z), f(2z) at level 6 has U2
characteristic polynomial X^2-a2(f)X+2^m. Mod m this
must factor as (X-1)(X-2) or (X+1)(X+2).
Thus one of +/-1,+/-2 must occur as a U2 eigenvalue
on the surviving common eigenspace. The assertion holds
over any extension of F_m, since all roots are in F_m.
If e!=4 mod m, the Serre level is 6, and the same newform
formula as for U3 in F28 implies U2=+/-1 mod m.
These necessary conditions are tested on the full kernel,
not only on normalized eigenvectors, which is conservative.

For m=7 the unique surviving coefficient has s=4.
The only U2 eigenvalue on its common kernel is 3 mod7.
This is not one of {1,2,5,6}. Hence R7={3} is impossible
if e>=5. We do not exclude e=4 by this argument.
For m=5 and m=17 the surviving U2 values are -1 and +1,
respectively, so the profiles survive the e>=5 test.
They are necessary profiles, not proven solutions.

Consequently, for Beal triples with e>=5, the set
7, 11, 13, 19, 23, 29, 31 cannot have R_m={3}
when m is an exponent. The result is uniform in the other
supports and arbitrary primes in them. In particular for
the F26 range of three distinct primes in [5,101], if
the union is {3,L}, an exponent from this excluded set
must have L in its support (and hence cannot be the
leg containing L). This excludes support assignments,
not every union {3,L}. No complete signature is solved.

## 5. Verification and limitations

Executed exact JS audit: 15732 dual point counts,
62842 coset coefficient comparisons, 92
initial coefficient replays, 108 U2 matrix extra
coefficient checks. The code reads the actual committed
F28 matrices. It records all remaining profiles, auxiliary
witnesses and U2 matrices. Standalone Node/Sage not run.
The mathematical inputs are the F13/F18/F28 results,
strong Serre modularity and the standard 2-old/new formula
(see W. Stein, Modular Forms: A Computational Approach,
and https://kokunoyumeto.github.io/open-math-courses-public/courses/LG-MF/LG-MF-09.html,
Theorem 5.1). No conditional numerical conjecture used.
No proof of the whole two-prime union or Beal, and no
change to the Mac BNF. Next examine the two explicit
surviving coefficient equations and seek a uniform
constraint for singleton supports at unknown primes.
