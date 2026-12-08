# PROOF-F38 — dyadic Hecke operator and Sturm removal of reducible residual systems

Continue F37 with the same hypotheses: distinct exponent primes p,q,r>=5,
p,q<=101, prime p on its own exponent-p leg A, unknown odd prime L on
the exponent-q leg B, R_p={L}, R_q={p}, and q|v_q(ABC).
Here v_q means the nonnegative prime valuation of the absolute product.
As before A+B+C=0 are signed nonzero pairwise coprime perfect powers.
We do not restrict the even-leg position. F38 excludes 524 of the
552 ordered characteristic pairs in this branch, uniformly in L.

## 1. The dyadic condition

The unique even term has valuation e>=5. In F18's normalized
semistable model E has split or nonsplit multiplicative reduction
at 2 with minimal discriminant valuation 2e-8. Since q>=5,
Tate uniformization implies that the mod-q representation is
ramified at 2 iff q does not divide e-4. Its weight is 2 by
the hypothesis at q; its odd prime-to-q conductor is p.

If ramified at 2, the level is 2p and the normalized newform
has U2 eigenvalue +1 or -1. If unramified at 2, the level
is p and the trace at 2 is +3 or -3 mod q. The two
2-stabilizations at level 2p have U2 eigenvalues reducing
to the roots of X^2-(+/-3)X+2; those roots are +/-1,+/-2.
In either case there is a normalized characteristic-zero
eigenform at level 2p, integral at a place above q, whose
mod-q U2 eigenvalue lies in {1,2,-1,-2}. In the old case
one may take f(z)-beta f(2z), where beta is the other
root of the characteristic-zero stabilization polynomial;
this is normalized and integral at q. The reduction of
the polynomial splits into distinct roots since q>=5.
We conservatively keep all four possibilities, even if a
coefficient profile would only permit the ramified case.

## 2. A finite irreducibility test using Sturm

Let f be the normalized form just described. Put N=2p,
B=(p+1)/2, the weight-two Sturm bound at level N.
Suppose its U2 residue is a=1 or 2, and all odd prime
Hecke eigenvalues for ell<=B are ell+1 mod q (including
ell=q if q<=B). Since p>B, none is a level prime.
By the Hecke recurrence, multiplicativity, and the
U2 recurrence at the level prime, this fixes every
Fourier coefficient of f through B.

Define L(z)=E2(z)/(-24)=-1/24+sum sigma_1(n)Q^n,
where Q=exp(2*pi*i*z) is the Fourier variable.
For d>1, F_d(z)=L(z)-d L(dz) is a holomorphic
weight-two modular form at level d. The following
two forms are holomorphic at level 2p:
 G_1=F_2(z)-F_2(pz);
 G_2=F_p(z)-F_p(2z).
Each has constant coefficient zero and first coefficient
one. Their coefficients through B have exactly the
same recurrences as f with the indicated a=1 or 2
at 2, since terms involving p do not occur through B.
All coefficients are q-integral since q>=5 and
q does not divide 24. Thus f and G_a are congruent
through B, including the zero constant coefficient.
The Sturm congruence theorem implies congruence of
ALL Fourier coefficients modulo the chosen place.

At every prime ell not dividing 2pq, the coefficient
of G_a is ell+1. Therefore the residual representation
of E has traces ell+1 and determinant ell at all
these primes. Chebotarev and Brauer-Nesbitt give
E[q]^ss ~= 1 direct-sum cyclotomic mod q over the
algebraic closure. This contradicts the absolute
irreducibility already proved in F35. Consequently
such a profile is impossible. This is not a heuristic
that small-prime traces resembling Eisenstein series
are sufficient: the exact Sturm bound, the coefficient
at 2 and the coefficient at q when q<=B are essential.
We do not discard profiles with negative U2 or a
remaining nonscalar small-prime action by this test.

## 3. Exact certificate

Replay every F37 surviving profile on the complete
absolute modular-symbol space H_1(X0(2p),F_q), using
the saved F35 and F37 traces, including repetitions.
Use the same Manin and boundary presentation as
F35/F36; integration gives a nonzero common Hecke
eigenfunctional after reduction modulo q. At 2,
compute U2 on relative symbols by the two standard
determinant-two representatives (1,j;0,2), j=0,1,
with no (2,0;0,1) term. Decompose each endpoint by
the integral continued-fraction algorithm of F22
and restrict to the absolute kernel exactly as F35.
Check that boundary coordinates vanish, and that
U2 commutes with all computed odd Hecke operators.
Odd operators are cross-checked against the independent
Merel construction, including T_q if required. The
U2 action itself uses only the endpoint implementation;
the commutation and boundary checks are not a second
independent implementation of U2.

For each replayed common kernel K, intersect with
U2-aI for all four a. Empty intersection is impossible.
For each nonempty positive-a branch, for every odd
prime ell<=B, test whether the rows of T_ell-(ell+1)I
are in the span of the defining rows of the branch.
Equivalently this operator annihilates the entire
kernel. Rank is unchanged after extending the
coefficient field. If every test holds, all possible
eigenforms in the branch satisfy Section 2, so the
entire branch is excluded. If a test fails, keep the
whole branch conservatively; we do not claim a
candidate eigenform exists in it.

Actual counts:
- F37 remaining pairs: 80.
- Additional excluded by F38: 52.
- Of those, 23 have no dyadic branch for ANY profile;
  the other 29 require at least one Sturm exclusion.
- Cumulative excluded: 524/552.
- Remaining: 28.
- Cumulative exclusions by even leg A,B,C:
  545, 547, 524.
  (These are computed as 552 minus the number of surviving pairs
  for each even-leg placement.)
Remaining pairs:
13,5,0,0,1
23,5,0,0,1
31,5,1,1,1
31,7,0,0,1
31,11,0,0,1
31,13,0,0,1
31,17,0,0,1
31,19,0,0,1
31,23,0,0,1
31,29,0,0,1
31,37,1,1,1
31,41,0,0,1
31,43,0,0,1
31,47,0,0,1
31,53,0,0,1
31,59,1,1,1
31,61,0,0,1
31,67,0,0,1
31,71,1,1,1
31,73,0,0,1
31,79,0,0,1
31,83,0,0,1
31,89,0,0,1
31,97,1,0,1
31,101,1,1,1
43,5,1,0,1
43,7,0,0,1
71,5,0,0,1

The proof is uniform in the unknown second prime L
and the sizes of the integer bases. The branch where
q does not divide its own valuation has weight q+1
and remains outside the theorem. No whole Beal
signature is excluded.

## 4. Verification

The exact JS audit was executed twice; the final run
records the certificates and adds U2 commutation checks.
35635 independent odd Hecke row comparisons,
95100 boundary coordinates,
806772 commutator entries, 1497
Sturm-prime rank tests. All arithmetic is exact at these
bounds. Standalone Node/Sage not separately run. The
JSON includes every surviving or excluded U2 branch
and a list of failed scalar tests for conservative
survivors. Mac BNF untouched. No modification to the
parallel proof stage 67 or to F37.

References:
- F18, F25, F35, F37 for normalized Frey model, Tate
  reduction, level lowering, absolute irreducibility,
  and exact modular-symbol presentation.
- W. Stein, Modular Forms: A Computational Approach,
  weight-two Hecke operators and Sturm's theorem,
  https://wstein.org/books/modform/
- Sturm congruence theorem, as stated in J. B. Rasmussen,
  Higher congruences between modular forms, Theorem 2.1:
  https://www.math.ku.dk/bibliotek/arkivet/phd-theses/phd09jbr.pdf
- Normalized weight-two Eisenstein combinations and
  Sturm bound: https://math.colgate.edu/~integers/s85/s85.pdf
