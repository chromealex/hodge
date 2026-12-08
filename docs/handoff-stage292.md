# HODGE — stages 291–292: divided-power denominator bounds and a Taylor-transfer obstruction

Base: b645ca40fb36a7a81bbbb2b50ca5c627ccb0043c. Scope: test whether the stage-290 Euler derivative savings actually make integer-normalized Taylor forms small. We use the explicit normalized connection of stage 288, with the same five-class frame. No new special-value theorem.

## 291. Integral gauge and all-order bounds for divided powers

Let c0=a/b be one of the marked parameters 8/1331 and 27/125, k=b-a, delta=k/b. Use the scaled local variable t=(c-c0)/delta. Write Y(t) for the normalized fundamental matrix in this coordinate, with Y(0)=I, so the horizontal solution column in the frame of stage 288 is Y(t) times its initial column. With R=M(1), the connection is
    Y'=[R/(6(1-t)) + delta M0/(6(c0+delta t))]Y.
This equality follows by substituting M(c)=R-(1-c)M1 and 1/c=1+delta(1-t)/c. We write Y(t)=sum Y_n t^n. The matrix of normalized ordinary derivatives c0^n/n! times partial_c^n on the basis at c0 is
    T_n=(c0/delta)^n Y_n.
All are rational matrices. These divided powers are distinct from the Euler powers of stage 290.

For p=7 at both points, c0 is a unit, v_p(delta)=2, and E=R/15 is an integral idempotent. Put
    G(t)=I-E+(1-t)^(-5/2) E.
Both G and its inverse belong to GL5(Z_7[[t]]), since binomial series with exponent in Z_p have integral coefficients (approximate the exponent by nonnegative integers and use continuity of each fixed binomial polynomial). G'=R G/(6(1-t)). Factor Y=G Z, giving
    Z'=delta B(t) Z, B=G^(-1) M0 G/[6(c0+delta t)] in Mat5(Z_7[[t]]).
The initial condition is Z(0)=I.

General elementary lemma: for Z'=p^e B(t) Z with integral B and integral initial condition, e>=0, define
    s_(p,e)(n)=sum_(j>=e+1) floor(n/p^j).
Then every coefficient of Z_n has valuation at least -s_(p,e)(n). Indeed the coefficient equation n Z_n=p^e sum_(i=0)^(n-1) B_i Z_(n-1-i), together with induction and monotonicity of s, gives valuation at least e-v_p(n)-s(n-1). This is >=-s(n), because s(n)-s(n-1)=max(0,v_p(n)-e). An integral unit multiplying p^e can be included in B. Multiplying by an integral series G preserves the same bound because s is nondecreasing. This is a formal coefficient argument, not an assertion that Z has integral coefficients or a Frobenius structure.

Apply with p=7,e=2. The least positive integer d_n clearing the entries of T_n satisfies
    v_7(d_n)<=2n+s_(7,2)(n).
In particular limsup v_7(d_n)/n<=2+1/294. This uses the full binomial gauge, not just its reduction modulo 7 as in stage 290.

At the first point, p=3, v_3(delta)=3 and c0 is a unit. The projector E has denominators divisible by 3. Use an integral change of lattice S as follows: write R=e5 r, r=(1,-31,90,-65,15), and e_i for the usual basis. Take first column e5, then columns e_j-r_j e1 for j=2,3,4,5. Then det S=+/-15 and S^(-1) R S=diag(15,0,0,0,0). Thus in the new frame the conifold gauge G is integral with integral inverse over Z_3[[t]], and S^(-1) M0 S has entries of valuation >=-1 by the adjugate formula. The regular term delta S^(-1)M0 S/[6c] has valuation >=3-1-1=1. The lemma with p=3,e=1 therefore bounds the Taylor coefficients in the new frame by -s_(3,1)(n). Returning to the original frame costs at most one power of 3 (S integral and S^(-1) with valuation >=-1). Rescaling to T_n proves
    v_3(d_n)<=3n+s_(3,1)(n)+1
at c0=8/1331. Its asymptotic upper exponent is 3+1/6. These are sufficient estimates, not equalities. Compared with the stage-290 bound obtained by expressing divided derivatives through all lower Euler powers, the 7-adic upper exponent decreases from 2+1/6-1/7 to 2+1/294 (up to O(log n)/n); the 3-adic exponent decreases from 3+1/2 to 3+1/6. No claim is made about cancellation at primes outside these two local arguments.

## 292. Exact binary denominator for divided powers and a failed smallness criterion

At c0=27/125, v_2(delta)=1 and both a,b are odd. An independent integer recurrence gives exact information, without using the bound in section 291. Write
    Y_n=N_n/[(6a)^n n!], N_0=I, N_(-1)=0.
Multiplying the scaled connection by 6(a+k t)(1-t) and comparing coefficients gives
    N_(n+1)=[b R-k M1-6(k-a)n I] N_n
             +6a n [k M1+6k(n-1) I] N_(n-1).
Here multiplication by each connection matrix is on the left. Consequently
    T_n=N_n/[(6k)^n n!].
For the second point the recurrence reduces modulo 2 to N_(n+1)=R N_n. Since R^2=15R, all N_n for n>=1 reduce to R; in particular their (5,1) entry is odd. Hence the least common reduced denominator satisfies the exact law
    v_2(d_n)=2n+v_2(n!).
The binary nth-root lower bound is therefore 8 (Legendre's factorial formula), even after every possible rational cancellation in the given frame. This strengthens the Euler-only binary obstruction of stage 290.

Consider a concrete naive transport construction: expand the entire normalized comparison matrix of the differential system at c0=27/125 in the relative variable u=(c-c0)/c0, and evaluate its Taylor series at the other marked c1=8/1331. Here
    u0=-34937/35937, r=|u0|<1,
and u0 is a 2-adic unit. Let S_N=sum_(n=0)^N T_n u0^n be the rational Taylor partial-sum matrix and F(u0) the exact analytic transfer matrix. The (5,1) entry of each term n>=1 has binary valuation -2n-v_2(n!), strictly decreasing with n. The constant term has zero in this entry. Thus no cancellation between the terms can improve that entry's valuation at any positive N. If D_N is the actual common reduced denominator of S_N,
    v_2(D_N)=2N+v_2(N!).
The equality follows also from the upper bound on the denominator of every earlier term. This is a statement about reduced partial sums, not merely a termwise clearing integer.

Over C the Taylor series F(u)=sum T_n u^n has radius exactly 1 as a matrix series. The only possible finite singularities of the connection are c=0 and c=1; the former corresponds to u=-1, while the latter is at positive u=(1-c0)/c0>1. Standard analytic existence for linear ODEs gives convergence throughout |u|<1. At c=0 the residue of the first-order system is M0/6, nonzero regular nilpotent. Its eigenvalues are all zero, so the Fuchsian system is nonresonant with respect to nonzero positive integer differences. It has a local fundamental matrix H(c) c^(M0/6) with H holomorphic invertible near zero (solve the coefficient recursion; nI-ad_res is invertible for n>=1). In particular the monodromy is conjugate to exp(2 pi i M0/6), nontrivial. The entire normalized matrix F cannot extend holomorphically through c=0; if it did, all its columns would be single-valued, contradicting nontrivial monodromy of a fundamental matrix. This proves the claimed radius. It does not assert that every entry has this exact radius.

For any fixed matrix norm, Cauchy-Hadamard now gives limsup ||T_n||^(1/n)=1. The tail E_N=F(u0)-S_N has
    limsup ||E_N||^(1/N)=r.
The upper bound follows from convergence and the coefficient root bound; if the limsup were smaller than r, taking E_(N-1)-E_N=T_N u0^N would contradict the coefficient root bound. This proof does not require the tail signs or a nonvanishing leading constant. Combining the actual denominator and tail bounds gives
    limsup (D_N ||E_N||)^(1/N) >=8r
          =279496/35937 >1.
In particular the entire sequence of integer-normalized Taylor residual matrices cannot tend to zero. This rules out the straightforward full-matrix Taylor transport between the two marked parameters as a smallness construction. It does not rule out specially chosen linear combinations of rows, favorable subsequences, Padé approximants, another frame, or a different arithmetic construction. A Taylor transfer matrix also does not by itself identify a rational Hodge relation at one point with a rational relation at the other.

## Verification and research boundary

Run node audit/stage292-divided-powers.mjs. Exact BigInt execution in the JS runtime: 704 counted checks PASS through order 100 at both parameters. The script checks the rank-one residue and diagonalizing lattice, independently generates the integer N_n recurrence, computes actual reduced denominator valuations, and verifies the absence of binary cancellation in evaluated Taylor partial sums. The integral gauge estimates and exact binary law are all-order deductions; the archimedean radius and root bound are analytic arguments, not numerical observations. No full regression, CI, independent mathematical review or new verification of historical connection identities. No actual small integer linear form in the required Hodge periods, no new ordinary Hodge rank determination, and no proof or counterexample of the Hodge conjecture. The specific naive Taylor transfer route has a provable arithmetic barrier, despite the improved sufficient denominator estimates. Further work needs a construction with genuine cancellation of the binary cost or a different comparison/special-value theorem.
