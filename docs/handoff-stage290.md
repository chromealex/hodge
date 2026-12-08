# HODGE — stages 289–290: all-order bad-prime cancellation in the torus connection

Base: 194998061db2dc6099aa80b1c8abefe608b4c6f7. Scope: sharpen the sufficient specialized denominators of stage 288 for Euler derivatives D=6c d/dc in the SAME normalized five-class frame. We prove all-order cancellation at 3 and 7, and exact absence of binary cancellation at the second marked parameter. No lower bound on complex period transcendence or ordinary invariant Hodge rank is obtained.

## 289. Local scaled operator and cancellation modulo 7

Use the stage-288 connection D b=M(c)b/(1-c), M(c)=M0+c M1 with integer matrices. Write R=M(1), so R^2=15R and R is the matrix whose only nonzero row is the last, (1,-31,90,-65,15). Fix c0=a/b (lowest terms, b positive) with delta=1-c0 and b a unit at the prime in question. Introduce the algebraic local coordinate t by c=c0+delta t. If a matrix X(t) represents a linear combination X(t)b, then delta D(X(t)b)=(L X)(t)b where
    L X = 6(c0+delta t) X' + X R/(1-t) - delta X M1.
All terms are over Z_p[[t]] when c0 and delta are integral. The operator is Z_p-linear; the derivative preserves the integral formal series ring, even though division by n! need not. Since delta is a constant at this specialization, for n>=0
    (L^n I)(0)=P_n(c0),
where D^n b=(1-c)^(-n)P_n(c)b is the polynomial transport recurrence of stage 288. Multiplying by the p-adic unit b^n gives the integer numerator H_n(a,b). Thus lower bounds on entrywise divisibility of L^n I bound the content of H_n and its ACTUAL common reduced denominator.

At p=7, both marked parameters have v_7(delta)=2 (1323=3^3*7^2, 98=2*7^2). Reduction gives the operator over F_7[[t]]
    Lbar X = 6 X' + X R/(1-t).
Since R^2=15R and 15 is a unit mod 7, E=R/15 is idempotent. Put G=(I-E)+(1-t)E, an invertible matrix over F_7[[t]]. Directly, G'=-E=G R/(6(1-t)) in characteristic seven. Hence
    Lbar X = 6 (X G)' G^(-1).
Conjugation by right multiplication by G identifies Lbar with 6 d/dt. In characteristic seven the seventh derivative of EVERY formal power series vanishes, since seven consecutive integers have product divisible by seven. Consequently Lbar^7=0 on all matrices, not just on the initial constant I. In particular L^7 maps integral matrices into 7 times integral matrices. Iterating by Z_7-linearity gives L^(7q) mapping into 7^q times that ring for every q>=0.

There is an extra saving in the last incomplete block. In characteristic seven,
    Lbar^2 I = (R^2+6R)/(1-t)^2=21R/(1-t)^2=0.
For n=7q+r, 0<=r<=6, applying L^(7q) to L^r I therefore proves
    v_7(content H_n) >= h(n),
    h(n)=floor(n/7)+1 if r>=2, floor(n/7) otherwise.
This is uniform in n and valid at BOTH marked parameters. It does not assert equality, or that higher powers of 7 cannot divide the numerator. The proof uses a mod-seven trivialization of the scaled connection at the conifold, not nilpotence inferred by testing a finite number of derivatives.

## 290. Three-adic cancellation and exact binary obstruction

At the first marked parameter c0=8/1331, v_3(delta)=3 and c0 is a unit. Decompose L into three operators on Z_3[[t]] matrices:
    A X = 6(c0+delta t) X',
    B X = X R/(1-t),
    C X = -delta X M1.
Operator A sends integral series into 3 times integral series, and C into 3^3 times integral series. Expand L^n I as the sum of all length-n words in A,B,C. For a word with j occurrences of A, k of B and m of C, j+k+m=n, factor out at least 3^(j+3m) from the A and C operations. This is valid for differentiation of coefficients as well: differentiation of an integral formal series is integral and constants commute with A.

Within the word, ignore A when grouping successive B factors separated by C. The A operations differentiate scalar functions only and do not change the order of the constant right matrix factors R and M1. More explicitly, on the initial constant I each such word produces a scalar integral formal series times the ordered constant matrix product obtained by deleting the derivative operators, with the factor 3^(j+3m) already removed. Thus there are at most m+1 runs of R factors in the product. Each run of length s>=1 supplies 15^(s-1) by R^2=15R. This provides an additional factor of 3^max(0,k-m-1). The total valuation lower bound is
    j+3m+max(0,k-m-1) >= n-1.
Indeed if k>=m+1 it equals n+m-1; otherwise j+3m>=n-1. The empty word at n=0 is treated separately. The bound holds termwise and hence for the full sum, giving
    v_3(content H_n(8,1331)) >= n-1, n>=1.
The argument does not assume that differentiation and multiplication by scalar rational functions commute, only that differentiation cannot change the constant matrix factors or remove the displayed 3 divisibilities.

At the second parameter c0=27/125, v_2(delta)=1. Reducing the same scaled L modulo two leaves only B, since the coefficient 6 and delta vanish mod 2. Hence for n>=1,
    Lbar^n I=R^n/(1-t)^n=R/(1-t)^n mod 2,
using R^2=15R and the fact that R has an odd entry. At t=0 this is nonzero, so v_2(content H_n(27,125))=0 for EVERY n>=1. The power 2^n in the original denominator 98^n is therefore exact for the common reduced denominator of the derivative matrix. This is an obstruction for this particular frame and Euler operator; a different rational frame, divided powers, or individual matrix entries may behave differently.

### Combined specialized denominators

Let d_n be the least positive integer clearing every entry of H_n/(b-a)^n (the coefficient matrix of D^n b at the given point). By elementary gcd arithmetic d_n=(b-a)^n/gcd((b-a)^n,content H_n). Since the original denominators contain only the primes considered above, the results prove the all-order divisibilities
    at c0=8/1331: d_n divides 3^(2n+1) 7^(2n-h(n)),
    at c0=27/125: d_n divides 2^n 7^(2n-h(n)), and v_2(d_n)=n.
For n=0, d_0=1. Relative to the original sufficient bounds 1323^n and 98^n, the guaranteed improvement factors are respectively 3^(n-1)*7^h(n) and 7^h(n). In particular the asymptotic upper bounds on nth roots are 3^2*7^(13/7) and 2*7^(13/7), with the latter bounded below by 2 from the exact binary valuation. These are bounds, not asserted limits. For theta^n or divided ordinary derivatives, extra denominators from 6^n and n! must be considered separately; no sharp divided-power result follows from these Euler estimates.

The proofs use only the explicit connection and integer arithmetic from stage 288, not a new Hodge/etale comparison. They reduce the arithmetic cost of one specified family of auxiliary derivatives. No auxiliary linear forms with sufficiently small integer-normalized complex values or independent evaluated rows are constructed here. In particular small denominator growth alone cannot imply irrationality of a period or of the two Hodge coefficients.

## Verification and limits

Run node audit/stage290-specialized-denominators.mjs. Equivalent exact BigInt execution in the JS runtime: 424 counted checks PASS. The script checks R identities, the sevenfold operator mod seven on polynomial test inputs with denominators cleared, and independently computes the actual integer polynomial matrices P_n and their evaluated contents and common reduced denominators through order 60 at both parameters. Selected exact diagnostics are printed in the audit output. These finite fixtures are not a proof by interpolation: the all-order results are the operator conjugation and word argument above. No full regression, CI, independent mathematical review, actual period integration, divided-power denominator theorem, or fresh verification of the historical connection/monodromy inputs. Neither marked ordinary invariant Hodge rank is determined (0 or 1). No general Hodge proof or counterexample.
