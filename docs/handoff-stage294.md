# HODGE — stages 293–294: row-wise binary obstruction and invariance under rational frame changes

Base: 730bdaa2e08b67113e30c50c7174e988274479ee. Scope: test whether a change of basis or selection of individual rows removes the stage-292 binary obstruction. Exact all-order results for each of the five basis rows, and a radius statement for arbitrary nonzero rational row projections conditional on the historical geometric irreducibility. No new special-value theorem.

## 293. Each coordinate row has the same asymptotic binary cost

Use c0=27/125, c1=8/1331, a=27, b=125, k=b-a=98, u=(c-c0)/c0, u0=-34937/35937. The normalized analytic fundamental matrix F(u) satisfies F(0)=I and
    F(u)=sum_(n>=0) T_n u^n,
    T_n=N_n/[(6k)^n n!],
where N_n is the integer recurrence of stage 292. Denote the i-th row of N_n by r_(i,n), using i=1,...,5. The first four equations of the original connection are
    6(1+u) F_i'(u)=F_(i+1)(u)-i F_i(u), i=1,...,4.
Coefficient comparison and the stated denominator normalization yield the exact row recurrence
    r_(i,n+1)=k (r_(i+1,n)-(i+6n)r_(i,n)).
The fifth row satisfies r_(5,n) congruent to r=(1,-31,90,-65,15) modulo 2 for every n>=1, by the stage-292 recurrence N_(n+1)=R N_n mod 2 and R^2=15R. In particular its first entry is odd.

Put h_i=5-i. Descending induction on i using the row recurrence shows:
    2^h_i divides every entry of r_(i,n) for n>=h_i.
For i=5 this is trivial. For the other rows induct on n as well: for n=h_i the preceding n=h_i-1 bound for the next row suffices, but the self term must be checked. More directly, iterating the first four row recurrences expands r_(i,n) into paths with n factors k until row 5 is reached, or until order zero is reached. A path reaching row 5 needs exactly h_i upward steps and hence at least h_i factors k; a path never reaching row 5 has n factors k. Both give the asserted bound for n>=h_i. This also establishes the result without an assumption about the self term at n=h_i-1.

Since v2(k)=1, the stronger congruence for n>=h_i+1 is
    r_(i,n)/k^h_i = r mod 2.
Proof: in the path expansion only the unique path taking h_i successive upward steps without a self step can survive after division by k^h_i modulo 2. Every other path reaching row five has at least one extra factor k; every path stopping before row five has n>=h_i+1 factors k. The surviving path gives r_(5,n-h_i) which is congruent to r. This also justifies integrality of the divided row, since each path has k^h_i as an integer factor.

Consequently the least positive common denominator d_(i,n) of the i-th row of T_n has the exact valuation
    v2(d_(i,n))=2n+v2(n!)-h_i, n>=h_i+1.
The same is true of the denominator D_(i,N) of the i-th row of S_N=sum_(n=0)^N T_n u0^n for every N>=6. Indeed u0 is a binary unit; the first entry of each row term with n>=h_i+1 has exactly the displayed negative valuation, strictly decreasing as n increases. For the earlier terms n<=h_i the integer path expansion gives at least min(n,h_i)=n factors k, so their binary denominator exponents are at most n+v2(n!), no larger than h_i+v2(h_i!). The last term for N>=6 strictly exceeds these exponents and those of all later earlier terms, so its first-entry valuation cannot be canceled. All other entries have at most this denominator. This proves an all-N statement about the actual reduced row partial sums, not just termwise clearing.

In particular the four leading rows save exactly four, three, two and one powers of two respectively at large n. This is only a constant-factor saving, and every individual coordinate row still has binary denominator nth-root limit 8. Selecting just the first row or the two filtration rows does not remove this arithmetic cost.

## 294. Rational gauges and arbitrary row projections

We use the historical connected geometric SO5 monodromy certificate for the rank-five invariant block (stages 37–40 and 99–100), the connection identification of stage 288, and elementary analytic facts about ordinary differential equations. The differential module of this connection over Q(c) is irreducible: a nonzero proper rational differential submodule would give a corresponding monodromy-stable subspace on the complement of its finite exceptional set, whose monodromy image still contains the original monodromy (loops can avoid finitely many extra points). The standard SO5 representation is irreducible. This reasoning applies to the row module as well, or to the dual representation. No arithmetic-to-complex comparison of special values is used.

For any nonzero rational row w(c) over Q(c), let A(c)=M(c)/(6c(1-c)) be the connection matrix, and define the successive rows w_(j+1)=w_j'+w_j A, w_0=w. They span Q(c)^5: the span of all iterates is a nonzero differential submodule, and if at any finite step the span stops increasing, it is stable under the row covariant derivative by the Leibniz rule. Irreducibility then forces full rank. Thus the first five rows are independent, and writing Q_w for the matrix with these rows we have the exact reconstruction
    F = Q_w^(-1) stack(wF, partial_c(wF), ..., partial_c^4(wF)).
This is an identity of germs after choosing the same normalized solution F at c0; no pole-free assertion about Q_w^(-1) is made.

### Binary analytic radius of every constant row

The normalized full matrix F has radius 1/8 in the u coordinate over Q_2, by the exact denominator law from stage 292: v2(content N_n)=0, and v2((6k)^n n!)=2n+v2(n!), whose quotient by n tends to 3. Consequently any constant rational row wF has radius at least 1/8. Suppose its radius is strictly larger. Choose a real radius r with 1/8<r<1/2, smaller than the assumed row radius. Both connection singularities are outside the open binary disk |u|_2<r: the singularity at c=0 has |u|_2=1, and c=1 has |u|_2=|k/a|_2=1/2. All rational rows used in Q_w are defined there (for constant w their only potential poles are connection poles). Reconstruction expresses F meromorphically on that disk, with possible poles only at finitely many zeros of a rational determinant. These poles are removable: on a neighborhood of any such point over an algebraic closure, a pole of order m>=1 in a meromorphic solution of F'=A F would yield a term of order m+1 in its derivative, with nonzero coefficient in characteristic zero, whereas the analytic coefficient matrix A times F has pole order at most m. This is impossible. More explicitly, on any smaller closed disk in the value group of C_2, rational denominators factor into finitely many linear factors and a unit; cancellation of every local pole gives a convergent analytic quotient on that disk (division by a linear factor at a zero of a convergent series, repeated for its multiplicity). Thus F extends as an analytic power series at zero to radius at least r, contradicting its exact radius. Therefore
    radius_2(wF)=1/8
for EVERY nonzero constant rational row w. This is a limsup statement about its Taylor coefficients, not an exact denominator valuation at every order for arbitrary w. The argument does not assert that all fixed scalar entries have that radius.

### Complex radius and the actual coordinate-row residual

The same reconstruction proves that every nonzero constant rational row wF has complex Taylor radius exactly 1. It is analytic for |u|<1. If analytic through a larger disk, its derivatives would be analytic near u=-1 (c=0), and reconstruction would make the full F meromorphic there. This is impossible: the nonzero regular nilpotent residue at c=0 gives nontrivial local monodromy, as proved in stage 292. A meromorphic matrix germ is single-valued. This excludes every larger radius; it does not assert nonremovability at other points for each row individually.

For the coordinate row i, let E_(i,N) be the actual complex Taylor remainder at u0 and let r=34937/35937. The exact complex radius gives limsup ||E_(i,N)||^(1/N)=r by the consecutive-tail difference argument of stage 292. The all-N binary law of section 293 gives
    liminf D_(i,N)^(1/N)>=8,
    limsup (D_(i,N)||E_(i,N)||)^(1/N)>=8r>1.
So none of the five individual coordinate rows gives an entire sequence of small cleared Taylor remainders. This includes the first two rows, whose values pair with the filtration test. It does not show that no particular linear combination of individual entries, varying rows, or subsequence can have smaller residual.

### Fixed changes of frame

For a fixed invertible rational change of basis B at both endpoints, the transfer series and its partial sums transform by constant conjugation B F B^(-1). Rational multiplication in each direction costs at most fixed integer denominators (clear the entries of B and B^(-1)), so the exact binary denominator exponent of the original full partial sum changes by at most an additive constant independent of N. The corresponding complex matrix norms are equivalent up to fixed constants. Thus the full-matrix Taylor obstruction is unchanged by any fixed invertible rational change of basis, with no need for the irreducibility argument for this part. The stronger row-radius statement above does not give a lower bound for the cleared remainders of every arbitrary rational row along every order. A varying rational gauge or reparameterization could change the approximants themselves; no general no-go is asserted for those or for Padé.

The analysis narrows the proposed route: deleting rows or changing to a constant rational basis cannot make the naive coordinate-row/full-matrix Taylor scheme work. No small linear forms for the actual Hodge relation have been obtained. The missing special-value theorem remains exactly as before.

## Verification and limitations

Run node audit/stage294-row-denominators.mjs. Equivalent exact BigInt execution in the JS runtime: 4425 counted checks PASS through order 100. The audit independently generates the integer recurrence, checks every entry of the first four row recurrences, the exact row content and parity, and actual evaluated partial-sum denominators. These finite checks are not the all-order proof; the path expansion above establishes the arithmetic laws. The irreducibility and analytic-radius conclusions use the historical geometric monodromy and connection identification, not newly checked here. No full regression, CI, independent mathematical review, Padé construction, or special-value irrationality theorem. Neither marked ordinary invariant Hodge rank is determined. No general Hodge proof or counterexample.
