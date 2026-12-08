# PROOF-F36 — one characteristic prime in a two-prime union, weight-two branch

Continue F27/F35. Let X+Y=Z be primitive positive perfect-power
terms with distinct prime exponents p,q,r, where p,q belong
to the 24 primes from 5 through 101 and r>=5. In the
two-prime union configuration let the prime p divide its own
exponent-p leg A, and the other prime L divide the exponent-q
leg B. Write C for the third leg. Here A,B,C can be given
signs so A+B+C=0. Thus R_p={L}, R_q={p} by F27.
Assume q divides v_q(ABC) (including valuation zero), and
that C is odd or pq divides v_2(ABC). Then the configuration
is impossible for 503 of the 552 ordered pairs (p,q).
The second prime L need not be bounded, and can be any
odd prime distinct from p consistent with the assumptions.
This does not exclude every two-prime union or any full
Beal signature.

## 1. Two simultaneous power ratios

The signed leg A is a pth power, and B is a qth power.
Since p divides A, C is prime to p. C is also prime to L.
By F13 and R_p={L}, every odd valuation of C is a multiple
of p. By R_q={p}, the same holds for q at odd primes
different from q (p does not divide C). At q itself the
assumption q|v_q(ABC) gives the necessary divisibility
if q divides C; otherwise the valuation is zero. At 2,
either C is odd or its valuation is a multiple of pq.
Therefore C is an exact signed pqth power.
Consequently A/C is a signed pth power in Q and B/C
is a signed qth power in Q. The signs cause no issue
because the exponents are odd. This uses the actual
Beal powers, not just local semistability.

The parity hypothesis includes every case where the
even term is on A or B. If the even term is C but its
valuation is not divisible by pq, these simultaneous
pure-power conditions need not hold; we make no
exclusion for that branch from the new sieve.

## 2. The single fixed modular level

The normalized Frey curve is semistable by F18 since
all exponents are at least 5, and has full rational
2-torsion. Its q-torsion is absolutely irreducible
by the F35 semistable irreducibility argument.
At q, either good reduction holds or multiplicative
reduction has minimal discriminant valuation divisible
by q. Hence the weight-two level-lowering criterion
applies, with odd conductor support R_q={p}.
As in F35 there is a weight-two cuspidal eigenform
of level p or 2p with trivial character. Its odd
prime-to-2pq eigenvalues occur in the full absolute
modular-symbol space for level 2p. We do not assume
that the other residual system E[p] has weight two
or bounded level. No assumption of the Frey-Mazur
conjecture is needed.

At every odd auxiliary prime l distinct from p,q,
E[q] is unramified. If E has bad multiplicative
reduction at l, its trace is one of +/-(l+1) mod q.
We retain BOTH residues regardless of the power
conditions, including when l might be L. This is
conservative. If reduction is good, put u=A/C mod l.
All three terms are l-units and u is not 0 or -1.
By Section 1:
 u in (F_l^*)^p, 1+u in (F_l^*)^q.
The Frey model attached to A,C, with sum -B,
is up to sign/permutation and scaling of the roots
a quadratic twist of y^2=x(x-u)(x+1).
Thus the trace at l must be one of plus or minus
the trace of this displayed curve, reduced mod q.
All permutations and scaling twists are covered
by allowing both signs, even when only one sign
would be possible.

## 3. Complete finite certificate

For every F35 surviving ordered system (residual q,
support p), reconstruct the absolute homology
quotient and all common kernels of the saved
profiles using exactly the F35 Manin-symbol and
cusp-boundary presentation. All 465 individually
empty systems from F35 remain impossible without
the added parity assumption.

For each odd prime l<=350 with l!=p,q and either
p or q dividing l-1, exhaust all u in F_l excluding
0,-1 subject to the two power-subgroup conditions.
A condition for an exponent not dividing l-1 is
automatic; otherwise it is tested using
u^((l-1)/p)=1 or (1+u)^((l-1)/q)=1 respectively.
Compute the exact trace by counting square residues,
and check the Hasse interval and the full-2-torsion
congruence. Add the two multiplicative trace
residues unconditionally. Intersect the prior
common eigenspaces with T_l-t I for every permitted
residue t. When l occurred in F35 already, require
the new residue to match the old one.
The action is recomputed by both continued-fraction
endpoint paths and Merel matrices on the free
relative basis, and boundary preservation is checked.
All computations use exact finite field arithmetic.
The same reasoning as F35 for a classical cuspidal
eigenfunctional and reduction at a prime above q
covers arbitrary coefficient field extensions.
Thus an empty list excludes all possible forms,
not merely forms with rational eigenvalues.

Actual results:
- 552 directed pairs in F35, 465 individually empty.
- 87 remaining directed systems replayed.
- 38 additional systems excluded by the new conditions.
- 503 total exclusions under Section 1, 49 surviving
  necessary systems, not demonstrated solutions.
New exclusions (p=own support prime, q=residual
characteristic; final auxiliary witness):
13,5,11
17,5,103
17,11,23
17,13,79
17,19,103
17,23,103
17,29,59
17,31,103
17,37,103
17,41,83
17,43,103
17,47,103
17,53,103
17,59,103
17,61,103
17,67,103
17,71,103
17,73,103
17,79,103
17,83,103
17,89,103
17,97,103
17,101,103
31,11,23
31,17,103
31,19,191
31,23,47
31,29,59
31,41,83
31,47,283
31,53,107
31,67,269
31,73,293
31,79,317
31,83,167
31,89,179
67,5,269
97,5,11
A witness here is the final operator in a succession
of intersections; it is not asserted to suffice alone.

## 4. Limits and verification

The count is directed pairs, not solved Beal signatures.
The other prime L is unbounded, and the third exponent
can be any distinct prime >=5. The branch in which q
divides a term with valuation nonzero modulo q requires
weight m+1 rather than weight two and is not covered.
The branch C even with pq not dividing its valuation
needs coefficient cosets instead of the two pure power
subgroups. The 49 surviving pairs require further
analysis. Nothing here proves that a surviving modular
profile comes from a rational elliptic curve, let alone
a Beal solution.

The audit verifyF36.mjs reads the actual F35 JSON.
Executed twice in JS (the second run saves the complete
certificate), with 35668 independent Hecke
row comparisons, 12780 point counts
and 93018 boundary coordinates.
The bound 350 applies only to auxiliary test primes,
not to the bases or the unknown support prime.
Standalone Node/Sage not separately run. No new
class-group data for (3,4,13); Mac BNF untouched.

References: F13, F18, F27, F35. For the standard
weight-two level-lowering formula and the trace test,
Bennett and Siksek, Differences between perfect powers:
prime power gaps, Algebra & Number Theory (2023),
section 7, https://msp.org/ant/2023/17-10/ant-v17-n10-p05-s.pdf .
For the Manin presentation and Hecke action,
Stein, Modular Forms: A Computational Approach,
https://wstein.org/books/modform/modform/weight_two.html .
The two-ratio application above is proved directly;
no priority claim in the literature is made.
Next: track the coefficient 2 on the third leg and
the local q valuation branch; do not claim a uniform
exclusion for the remaining two-prime support.
