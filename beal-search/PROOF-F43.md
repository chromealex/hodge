# PROOF-F43 — a level-raised reference closes (43,5)

## Scope

Retain the F37–F42 weight-two branch: signed primitive
A+B+C=0 with distinct prime exponents p,q,r>=5, p,q in
[5,101], p dividing its own exponent-p leg A, unknown odd
prime L!=p on B, R_p={L}, R_q={p}, and q|v_q(ABC).
F42 left three ordered pairs. We exclude (43,5), for all
L and all bases, leaving (31,5) and (31,7). This is not a
full Beal signature exclusion.

## 1. A reference at level 430, not level 86

The previous rational-curve search at level 86 did not
find a reference. Instead take Cremona 430b1,
 E0: y^2+xy=x^3-x^2+16x-10,
with coefficients [1,-1,0,16,-10] from John Cremona's
ecdata. Direct calculation gives c4=-759 and
 Delta=-268750=-2*43*5^5.
Since c4 is a unit at 2,5,43 this integral model is minimal
and multiplicative at these three primes and good elsewhere.
Its conductor is 430. Direct singular-fibre point counts
give a2=-1, a5=1, a43=1; hence the multiplicative reduction
at 5 and 43 is split, at 2 nonsplit.

At 3 the good trace is zero. The mod-5 characteristic
polynomial of Frobenius is X^2+3, whose discriminant
-12=3 mod5 is nonsquare. Thus E0[5] is irreducible over
F5. At 2, Tate uniformization and valuation 1 of the
minimal discriminant give a nontrivial transvection.
If E0[5] had an invariant line over the algebraic
closure, this would be the unique invariant line of
that transvection, defined over F5, contradicting
the irreducible characteristic polynomial. Thus E0[5]
is absolutely irreducible.

The semistable level-lowering criterion at characteristic
5 applies: the minimal discriminant valuation at 5 is
5, so the residual representation is finite flat there.
At 2 and 43 the valuations are 1, so it remains ramified.
Modularity and Ribet/Serre give a weight-two normalized
newform f0 of level 86 with a prime over 5, realizing E0[5].
At 2 and 43 the residues of U2 and U43 are -1 and +1,
respectively, from the unramified constituent of the
multiplicative Tate representation at these places.
At 5 the split multiplicative finite-flat representation
has ordinary inertia with unramified constituent 1.
The standard weight-two local description at a prime
not dividing the lowered level gives a5(f0)=1 mod5:
a nonordinary eigenform would instead have the two
niveau-two inertia characters; in the ordinary case
the unit root is the unramified constituent mod5.
This is the same local argument as F42. The actual
characteristic-zero a5 of the lowered form need not be 1.

## 2. Global identification of the entire surviving kernel

Replay the full F35/F37 absolute modular-symbol kernels
at (p,q)=(43,5) and the two F38 parity branches with U2=-1.
For every prime through the level-86 weight-two Sturm
bound 22, namely 2,3,5,7,11,13,17,19, verify that the
corresponding operator minus the reference coefficient
annihilates the entire common kernel, by exact rank.
Also check U43 independently of the Sturm comparison.
At 5 use the local reference coefficient just proved.
The computed scalar eigenspaces have the full dimension
2, so the tests hold over every residue field extension.
The two good Hecke implementations, boundary preservation
and U43 commutators are checked as in F42. At level primes
the endpoint action uses only the U operator representatives.

By multiplicativity and the recurrences at prime powers,
these prime coefficients imply equality of the normalized
f and f0 Fourier coefficients through 22, including
the coefficients at even indices and multiples of 5.
The constant coefficients vanish. Sturm gives global
congruence, and Chebotarev/Brauer-Nesbitt and absolute
irreducibility identify E[5] with E0[5].
This does not assume a rational newform of level 86 or
equality of elliptic curves. The level-raised rational
reference at 430 is sufficient.

## 3. Exact certificate for the remaining four ep values

F42 forces C even, 5|C, e=v2(C)=1 mod5, t=v43(A)=2 mod5,
and ep=v2(C) mod43 in {0,17,21,31}. These are necessary
classes, not actual solutions. Let ell be a prime equal
to 1 mod430. The global reference trace forces good
reduction if a_ell(E0) differs from +/- (ell+1) mod5:
R_5={43}, so any multiplicative reduction at ell would
have one of those two residues. All three terms are
then units modulo ell. Put u=A/C. By F37, with
chi_d(x)=x^((ell-1)/d) for d=43,5, we require
 chi_43(u)=chi_43(2)^(-ep),
 chi_5(u)=chi_5(43)^2*chi_5(2)^(-1),
 chi_5(1+u)=chi_5(2)^(-1).
The actual Frey trace is congruent up to sign to that
of y^2=x(x-u)(x+1). Both signs are retained.

For each ell enumerate every ratio u!=0,-1 and compare
the three characters by two methods (powering and
primitive-root discrete logarithms). Independently
construct the candidate ratio cosets by CRT on the
logs, and check exact agreement with the full enumeration.
Count points for every targeted ratio, keeping a single
ep across all primes. The full tables are saved.
The witness sequence is:
431: reference trace 24, [0,17,21,31] -> [0,17,21,31]
1291: reference trace 50, [0,17,21,31] -> [21,31]
1721: reference trace 30, [21,31] -> []
For each ell the reference trace is different from both
multiplicative residues mod5 (they are +/-2 since
ell=1 mod5). The third test leaves no candidate.
Thus (43,5) is impossible under the stated hypotheses.

## 4. Executed audit and limits

F42 excluded 549/552 ordered systems. F43 excludes one
more: 550/552; the two remaining pairs (31,5),(31,7)
are untouched. No bound on L or on the integer bases is
needed. The weight q+1 branch, generic supports, and
all complete Beal signatures remain unresolved.

Exact JS executed: 18 scalar rank tests,
736 independent good Hecke row comparisons,
2040 boundary coordinates,
13200 U43 commutator entries,
3437 character comparisons,
10 full CRT coset comparisons,
17 trace counts including references.
Node/Sage not separately run. U43 not independently
implemented; boundary/commutator checks only.
Preliminary point counts were followed by the exhaustive
certificate above. Mac BNF untouched.

References: John Cremona, ecdata, allcurves/allcurves.00000-09999,
https://github.com/JohnCremona/ecdata (reference coefficients
retrieved from repository); Bennett, Mihailescu, Siksek,
The Generalized Fermat Equation, Theorem 8,
https://personal.math.ubc.ca/~bennett/BeMuSi-Springer-2016.pdf ;
F18,F35,F37,F38,F41,F42 for local, modular symbol and Sturm
arguments. Next address the two remaining level-62 pairs.
