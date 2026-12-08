# PROOF-F40 — targeted joint-character certificates at level 62

Continue F39, under its precise F37/F38 weight-two hypotheses:
signed primitive perfect-power terms A+B+C=0, distinct prime
exponents p,q,r>=5, p=31 on its own exponent-31 leg A,
unknown prime L on the exponent-q leg B, R_p={L}, R_q={p},
q|v_q(ABC). All 13 remaining p=31 pairs have even C.
F39 identifies E[q] globally with E0[q] for
E0: y^2=x(x+1)(x+32), and supplies exact surviving
necessary coefficient tuples. We eliminate eleven more
pairs, uniformly in the size of L and the bases.

## 1. Targeted cosets rather than all trace values

Write ep=v2(C) mod31, e=v2(C) mod q, t=v31(A) mod q.
All surviving tuples have 1<=t<q, and all are inherited
from the actual F39 JSON. In that certificate the encoding
is ep*q*(q-1)+e*(q-1)+t-1. Let l be an auxiliary prime
with l=1 mod 62q. Since E[q] is globally identified with
E0[q], the inequality a_l(E0) != +/- (l+1) mod q forces
good reduction of E at l (F13/F39). In particular all
three terms are nonzero modulo l. This test remains valid
even if l were proposed as the unknown support prime L:
a forbidden bad reduction is simply excluded.

Let u=A/C mod l, so 1+u=-B/C. For chi_d(v)=v^((l-1)/d)
and d=31,q, the F37 character conditions become
 chi_31(u)=chi_31(2)^(-ep),
 chi_q(u)=chi_q(31)^t chi_q(2)^(-e),
 chi_q(1+u)=chi_q(2)^(-e).
As in F39 the Frey trace is congruent up to sign to that
of y^2=x(x-u)(x+1). Both signs are permitted.
For a fixed coefficient tuple these three characters
are fixed. The first two prescribe a SINGLE multiplicative
coset of the (31q)th-power subgroup: if g generates F_l^*,
then log_g(u) is determined modulo 31 and q, hence modulo
31q by CRT. This yields only (l-1)/(31q) candidate ratios
before the third character is tested. This is a structural
acceleration, not a larger arbitrary full trace search.

## 2. Certificate construction

For each prime used, compute the reference trace by the
exact quadratic-character sum. Check the forced-good
criterion and Hasse and full rational 2-torsion congruence.
Construct the full discrete log table from a primitive
root, checked by factoring l-1 and verifying a complete
cycle of length l-1. Independently enumerate every
nondegenerate u in F_l and compute all three characters
by modular exponentiation; verify their agreement with
the log table. For each distinct target triple construct
the candidate list a second time directly from the CRT
coset, excluding u=-1 and requiring the third character.
The two lists must agree exactly. Count points for every
ratio in these lists by the exact quadratic-character sum
and store its integer trace, including whether either sign
matches the reference trace mod q. No early stop after a
successful ratio is used in this final certificate.
A target with no qualifying ratio is impossible; remove
its entire list of coefficient tuples. A surviving tuple
is not presumed to correspond to an actual solution.
Keep the same tuple across all primes.

These are finite local impossibility certificates,
not a bound on the integer bases. For each of the
eleven eliminated pairs, the final test leaves no tuple
from the complete F39 necessary superset.

## 3. Executed results

q=5: 9 -> 9; witnesses 16741 (9->9), 17981 (9->9), 18911 (9->9), 19841 (9->9), 20771 (9->9), 21701 (9->9), 23251 (9->9), 23561 (9->9)
q=7: 1 -> 1; witnesses 14323 (1->1), 19531 (1->1), 20399 (1->1), 21701 (1->1), 23003 (1->1), 26041 (1->1), 28211 (1->1), 29947 (1->1)
q=13: 1 -> 0; witnesses 16927 (1->0)
q=19: 1 -> 0; witnesses 12959 (1->0)
q=43: 1 -> 0; witnesses 13331 (1->0)
q=47: 1 -> 0; witnesses 20399 (1->0)
q=53: 1 -> 0; witnesses 19717 (1->0)
q=61: 14 -> 0; witnesses 18911 (14->0)
q=67: 14 -> 0; witnesses 20771 (14->0)
q=71: 14 -> 0; witnesses 17609 (14->1), 39619 (1->1), 44021 (1->0)
q=73: 14 -> 0; witnesses 36209 (14->1), 49787 (1->0)
q=79: 14 -> 0; witnesses 29389 (14->1), 73471 (1->0)
q=97: 14 -> 0; witnesses 18043 (14->0)

New exclusions q=13, 19, 43, 47, 53, 61, 67, 71, 73, 79, 97.
Of the 23 initial p=31 pairs, only q=5 and q=7 now
survive. They have nine and one necessary tuples,
respectively. The five surviving pairs with p other
than 31 have not been treated by this stage.
Cumulative total 545/552; 7 pairs remain
in the precisely specified weight-two branch.
The last auxiliary witness 73471 does not impose
a bound on L or on any integer base.

## 4. Verification and limitations

Executed exact JS audit with 777015 independent character
comparisons, 173 complete coset list comparisons,
2059 nondegenerate ratio point counts and
2090 trace counts including references.
All modular products at these bounds are less than 2^53.
The full trace tables for the targeted ratios and the
coefficient targets are committed in results/fermatF40.json.
The preliminary trial tested only enough ratios to decide
whether a target survived; the final audit exhausts every
target list independently. Standalone Node or Sage not
separately executed. No general Beal signature proved.
Weight q+1 and generic two-prime unions remain open.
Mac BNF untouched.

References: F13, F26, F37, F39 (the global identification
and coefficient constraints); the standard auxiliary-prime
modular method is described in the Generalized Fermat
Equations notes, https://warwick.ac.uk/fac/sci/maths/people/staff/michaud/banff_gen_fermat_handout.pdf.pdf .
