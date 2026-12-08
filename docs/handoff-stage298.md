# HODGE — stages 297–298: actual right matrix Pade rows and an exact residual diagnostic

Base: 1996da27a98441a7eabb92830e740aa07b26d649. Scope: implement a genuine matrix rational approximation to the optimally reparameterized transfer matrix from stage 296. Test the actual reduced evaluated denominators and a rigorous real residual bound. This is a finite-order arithmetic experiment supported by exact identities for arbitrary normal rows, not an all-order smallness theorem, a new Hodge rank determination, or a proof of the Hodge conjecture.

## 297. Right matrix [n/1] construction

Use the stage-288 frame and the stage-296 optimum lambda=71/196. Let F(u) be the fundamental matrix normalized at c0=27/125, with u=(c-c0)/c0, and let c1=8/1331 be the target. Set v=u/(1+lambda u), v0=-139748/93125, w=v/v0. The transformed matrix G(w)=F(u(v0 w)) has G(0)=I and the actual transfer is G(1). Write
    G(w)=sum_(j>=0) A_j w^j,
    A_j=C_j/d_j,
    C_j=(-713)^j K_j, d_j=279375^j j!,
where K_j is the integer binomial transform of the original N_j from stages 292 and 296, with (6k)lambda=213 and k=98. These constants follow from v0/(6k)=-713/279375. The coefficients are rational and their binary behavior is the one proved in stage 296.

Define a RIGHT matrix rational approximation of type [n/1] by Q(w)=I-w B, deg P<=n, and
    G(w) Q(w)-P(w)=O(w^(n+2)).
If A_n is invertible there is exactly one such normalized solution:
    B=A_n^(-1) A_(n+1),
    P(w)=sum_(j=0)^n (A_j-A_(j-1) B) w^j,
with A_(-1)=0. This follows by comparing coefficients of w^(n+1), then the preceding coefficients. Order matters: the right denominator is not in general a scalar polynomial times I, and the left Pade problem is a different problem. The rational approximating matrix is P(w)Q(w)^(-1). Near zero Q is invertible; multiplication by Q^(-1) preserves the vanishing order at zero. In particular the first potential error coefficient is A_(n+2)-A_(n+1)B, which need not be nonzero for every n. No normality beyond the explicitly verified orders is asserted.

Write S_n=sum_(j=0)^n A_j. If also A_n-A_(n+1) is invertible, then Q(1) is invertible and the actual rational matrix at the target is
    R_n=P(1)Q(1)^(-1)
       =S_(n-1)+A_n(A_n-A_(n+1))^(-1)A_n.
Indeed P(1)=S_(n-1)(I-B)+A_n. Put l=d_(n+1)/d_n=279375(n+1), H=l C_n-C_(n+1). If S_(n-1)=S/d_(n-1), the numerator and denominator of R_n are obtained with integer arithmetic:
    numerator = (d_n/d_(n-1)) det(H) S + l C_n adj(H) C_n,
    denominator = d_n det(H).
Taking the gcd of the denominator with all 25 entries of the numerator gives the ACTUAL common reduced denominator D_n, not a sufficient bound. Signs are normalized so D_n>0. The audit also independently checks R_n Q(1)=P(1) using the adjugate formula for B and exact matrix multiplication.

For all n=1,...,30, A_n and H were invertible. No assertion about infinitely many normal orders follows from these checks. A_n is highly noninvertible modulo two in the natural cleared frame (K_n reduces to a rank-one matrix); treating the matrix denominator as a scalar series or simply assuming its inverse is integral would be wrong.

### Actual arithmetic diagnostics

The observed common binary denominator of the evaluated matrix R_n was v2(n!)+2 for even n and v2(n!)+1 for odd n in the checked range. This is a finite pattern, NOT an all-order formula. The transformed Taylor partial sums instead have v2(n!) on even orders by stage 296 and at most v2(n!)-1 on odd n>=3. Thus there is no binary saving in this particular degree-one rational correction at any checked order. The total denominators are much larger than the binary factors alone. The following table compares actual reduced common denominators of both constructions at the same numerator degree:
| n | Pade binary exponent | Taylor binary exponent | Pade denominator decimal digits | Taylor denominator decimal digits |
|---:|---:|---:|---:|---:|
| 1 | 1 | 0 | 25 | 6 |
| 2 | 3 | 1 | 41 | 12 |
| 5 | 4 | 1 | 93 | 28 |
| 10 | 10 | 8 | 179 | 57 |
| 20 | 20 | 18 | 369 | 118 |
| 30 | 28 | 26 | 560 | 177 |
Comparisons at a fixed degree do not establish an asymptotic approximation quality. Increasing the denominator degree could behave differently. In particular we have not proved simultaneous Pade normality or obtained an analytic remainder rate at w=1 for the sequence R_n.

## 298. Exact determinant test for integer-normalized residuals

There is a useful exact scalar check on any rational matrix approximation to the target, independent of numerical continuation of the 25 matrix entries. The trace of the connection M(c)/(6c(1-c)) is 5/(2(1-c)), because tr M0=0 and tr M1=15. Jacobi's determinant formula and the initial normalization give
    det G(1)=((1-c0)/(1-c1))^(5/2)=(2662/3375)^(5/2),
on the real segment (positive branch). Let s=(2662/3375)^5. Since v2(s)=5 is odd, this determinant is a quadratic irrational in this unnormalized moving frame, in fact a rational nonzero multiple of sqrt(330). It is also strictly between zero and one. Consequently no rational approximation matrix can equal G(1), at any order. This is a genuine fixed-value irrationality statement for the determinant; it is NOT a result about the Tate-normalized comparison field over Qbar. That field already contains all algebraic numbers. The determinant's algebraicity is the reason it cannot resolve the ordinary invariant Hodge question. In particular nonzero residual alone is not enough for irrationality via small integer linear forms.

Here is a rigorous finite-order smallness exclusion with no floating-point evaluation. For a rational approximation X/D with integer matrix X and least positive common denominator D, let
    E=G(1)-X/D,
    L=1+ceil(max_ij |X_ij|/D).
If D ||E||_max<=1, then all entries of G(1) and X/D have absolute value <=L. The determinant expansion has 5! terms of degree five; telescoping each product proves
    |det G(1)-det(X/D)| <= 600 L^4 ||E||_max.
Multiplying by the absolute sum of determinants and using det G(1)<1 gives the necessary inequality
    D |det(X/D)^2-s| <= 600 L^4 (|det(X/D)|+1).
Thus failure of this inequality CERTIFIES D ||E||_max>1. With s=s_num/s_den, it reduces to the exact integer test
    |det(X)^2 s_den - s_num D^10|
      > 600 L^4 (|det(X)|+D^5) s_den D^4.
This test holds for every computed [n/1] row, n=1,...,30. Hence all 30 of these actual cleared residuals have max norm greater than one, even though no numerical analytic transfer matrix was computed. The calculation does not assume the determinant residual has a particular sign or a stable asymptotic. It is a rigorous finite-order rejection, not an exclusion of any tail of the Pade table. It also does not reject small residuals of chosen scalar combinations of entries, which could cancel without the entire matrix being close. Conversely, if the determinant test fails to reject some future approximation, it does not certify smallness; it is a one-sided test.

The same determinant identity yields a weak all-input Diophantine lower bound for bounded rational approximation matrices: the integer numerator of the nonzero squared determinant difference has absolute value at least one, so for ||X/D||_max bounded there is a constant C>0 with ||E||_max>=C D^(-10). This is far too weak to prevent D||E||_max from tending to zero. It does not prove any all-order residual barrier for rational approximants.

## Verification and research boundary

Run node audit/stage298-matrix-pade.mjs. Exact BigInt execution in the JS runtime: 305 counted checks PASS. The script constructs the transformed coefficient matrices through order 31, verifies the normality and endpoint inverse identities, checks the exact coefficient matching and the two independent formulas for the evaluated rational matrix, computes actual denominator contents, and applies the determinant residual test at every tested order. The formulas and inequality above hold independently of finite sampling; the normality, denominator pattern and residual failures are certified only for the stated finite range.

No high-degree or asymptotic matrix Pade theorem, no actual scalar small linear form for the necessary Hodge periods, no new ordinary Hodge rank, no full regression, CI, or independent mathematical review. Historical connection/monodromy identifications were not independently rebuilt. The known algebraic determinant does not supply the missing independence of specific complex period values. Further work needs an analytic decay estimate and an arithmetic cancellation result for a different denominator construction, or a genuine special-value theorem; merely raising the numerator order of these degree-one rows is not evidence of progress toward the Hodge conjecture.
