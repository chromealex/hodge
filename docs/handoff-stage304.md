# HODGE — stages 303–304: certified local Cayley transport and its arithmetic cost

Base: 09ff576cf3dd0544d583414056d61f649837bd6d. Scope: resolve the complex convergence gap of the single-chart construction at stage 302 by a fixed rational subdivision and an explicit uniform analytic bound. Establish an all-order denominator bound that uses odd-dimensional orthogonality, and compute actual reduced composed denominators at selected small orders. This is a convergent approximation theorem, not a transcendence theorem.

## 303. A uniform local analytic disk and rational subdivision

Retain the stage-300 rational Gram matrix H(c)=K(c)/(1-c), triangular B(c) satisfying B K B^t=J, and constant antidiagonal J with entries (1,-1,1,-1,1). The normalized transfer from a to c is
    O(c,a)=sqrt((1-c)/(1-a)) B(c) F(c,a) B(a)^(-1),
where F solves the stage-288 moving-frame system and F(a,a)=I. The branch is positive along the real interval. It satisfies O J O^t=J, det O=1 and the composition law. Use the additional constant rational balancing L=diag(1,1/4,1/16,1/64,1/256), which satisfies L J L^t=J/256. Put U(c,a)=L O(c,a) L^(-1). It too is in SO(J), and obeys the same composition law. This balancing is a fixed similarity for an analytic norm estimate, not a claim that constant basis changes remove the binary obstruction of stage 294.

The coefficient of d/dc in the equation for U is A(c)=L[(B'+B M/(6c(1-c))) B^(-1)-I/(2(1-c))]L^(-1). Direct rational differentiation and multiplication of the stage-300 gauge give
    c A(c) =
    [ d h 0 0 0 ]
    [ l e h 0 0 ]
    [ m p 0 h 0 ]
    [ v 0 p -e h ]
    [ 0 v -m l -d ],
where, with s=1-c,
    d=-(c+5)/(3s), e=(4-c)/(6s), h=2/3,
    l=-65/(24s), m=-15/(16s), p=(14-5c)/(48s^2),
    v=(61c^3-618c^2-207c+35)/(768s^4).
The differentiation was also evaluated using exact symbolic rational functions. The displayed matrix is J-skew in the right-pairing convention A J+J A^t=0, as can be checked entrywise. The prior rational Gram and geometric identification remain dependencies; this stage does not independently reconstruct those from periods.

For a real starting point a in [c1,c0], c0=27/125, c1=8/1331, write c=a(1+t) and use the maximum absolute row sum matrix norm. On the closed complex disk |t|<=1/16 we have |c|<=459/2000, |1-c|>=1541/2000, and |a/c|<=16/15. Bounding the seven scalar expressions above by these inequalities gives row bounds (including the factor 16/15)
    row 1: 216656/69345
    row 2: 376984/69345
    row 3: 275269792/106860645
    row 4: 687765303577139/253759943329245
    row 5: 2008954128218699/253759943329245
each strictly less than 8. This is an exact rational inequality, not a numerical sampling of the complex disk. Thus the local coefficient a A(a(1+t)) has norm <8 and is analytic in a neighborhood of the closed disk. Picard iteration of the linear system along the straight segment from zero to t yields
    ||U(a(1+t),a)-I|| <= exp(8|t|)-1 < 2/3
on this disk: exp(1/2)<5/3 follows by bounding the factorial series by its geometric majorant using n!>=2^(n-1). Consequently U+I is invertible there and the Cayley coordinate
    C_a(t)=(U-I)(U+I)^(-1)
is analytic on the disk with norm <1/2, by the Neumann series. It is J-skew and has rational Taylor coefficients, because the local connection is rational at a. Matrix Cauchy integration in the row norm gives ||C_(a,k)||<= (1/2)*16^k.

Take five successive halvings of c0, splitting each interval from a to a/2 into 32 equal steps, then split the interval from c0/32=27/4000 to c1 into four equal steps. There are L_count=164 subintervals; call their rational endpoints a_j. Every step relative to its starting point satisfies -1/32<=t_j=(a_(j+1)-a_j)/a_j<0 (verify the last interval directly; on each halving the maximum ratio is 1/33). Therefore the Taylor tail in the local Cayley coordinate is bounded by
    ||C_a(t_j)-C_a^[n](t_j)||<= 2^(-n-1),
and the norm of every truncated Cayley matrix at that point is <=1/2. All rational inverses I-C_a^[n](t_j) exist, at EVERY positive order, by the Neumann bound. Define the local rational approximation
    U_(j,n)=(I-C_a^[n](t_j))^(-1)(I+C_a^[n](t_j)).
It is exactly in SO(J). Using U=2(I-C)^(-1)-I and the inverse difference formula gives
    ||U_(j,n)-U(a_(j+1),a_j)|| <= 8*2^(-n-1)=4*2^(-n).
This is a genuine bound at the evaluated endpoint, not merely a formal order of contact.

Define the composed approximation U_hat_n=U_(163,n)...U_(0,n) in the indicated order, latest transfer on the left. Exact local transfers compose to U(c1,c0). Let e_n=4*2^(-n). Each exact local transfer has norm <=exp(8|t_j|); each approximant has norm <=exp(8|t_j|+e_n). By telescoping the products and submultiplicativity,
    ||U_hat_n-U(c1,c0)|| <= 164 e_n exp(8 sum_j |t_j|+164 e_n).
Since -log(1+t_j)>=|t_j|, the sum is <=log(c0/c1)<4 (c0/c1=35937/1000). For n>=10, 164 e_n<1. Hence
    ||U_hat_n-U(c1,c0)|| <= 656 exp(33) 2^(-n), n>=10.
The bound is conservative but explicit and uniform. In the original projectively normalized moving frame, set X_n=B(c1)^(-1)L^(-1) U_hat_n L B(c0). The analogous error bound is multiplied only by the two fixed rational endpoint norms. Multiplying X_n by sqrt(2662/3375) also restores the original scalar and gives a convergent approximation to F(c1,c0) over the known quadratic field. This proves complex convergence of the subdivided construction, unlike the global Cayley truncations of stage 302. It makes no claim about binary convergence at a remote endpoint or about the Taylor radius of that old single chart.

## 304. Quartic denominator cancellation, exact composition and limits

In a local chart with starting point a=x/y in lowest terms, put X=x(1+t), S=y-X. The balanced local coefficient a A(a(1+t)) equals P(t)/d(t), where
    d(t)=768(1+t) S^4
and the seven numerators are obtained from the seven displayed scalar entries by multiplying by 768 S^4 after substituting c=X/y. Explicitly they are
    -256(X+5y)S^3, 128(4y-X)S^3, 512 S^4,
    -2080y S^3, -720y S^3, 16y(14y-5X)S^2,
    y(61X^3-618yX^2-207y^2 X+35y^3).
In this order they correspond to d,e,h,l,m,p,v in the matrix in stage 303 (the scalar entry d is distinct from the polynomial denominator d(t)). All coefficients are integers. The denominator constant d0=768(y-x)^4 is positive.

Writing U(t)=sum U_k t^k, U_0=I, coefficient comparison in d U'=P U gives
    d0 k U_k = sum_(j=0)^(k-1) P_j U_(k-1-j)
                  - sum_(j=1)^(k-1) d_j (k-j) U_(k-j)
with absent coefficients zero. Induction shows d0^k k! U_k is integral: on multiplying the recurrence by d0^(k-1)(k-1)!, every earlier term has an integer factorial quotient and a nonnegative power of d0. The coefficient recursion for C(t)(U(t)+I)=U(t)-I is
    2 C_k=U_k-sum_(j=1)^(k-1) C_j U_(k-j).
By induction (2 d0)^k k! C_k is integral; each product clears by the binomial coefficient and a remaining factor 2^(k-j-1) after the division by two. Thus at a rational t_j with positive reduced denominator b_j, the least positive common denominator D_(j,n) of W=C_a^[n](t_j) divides
    H_(j,n)=(2 d0 b_j)^n n!.
These are sufficient clearing integers, not actual denominator asymptotics.

There is an exact cancellation in the rational inverse, independent of order. Write W=Z/D with D=D_(j,n), Z integer and J-skew. Since Z is skew adjoint relative to J and dimension is odd, det(T I-Z)=-det(-T I-Z), so its constant term is zero and
    det(T I-Z)=T^5+a2 T^3+a4 T
for integers a2,a4. Put L_D=det(D I-Z)/D, a nonzero integer (invertibility was proved above). Then
    U_(j,n)=2 adj(D I-Z)/L_D-I,
so its actual common denominator divides |L_D|, not necessarily det(D I-Z). Since ||Z/D||<=1/2, the determinant expansion and row-sum bound (sum over permutations is bounded by the product of row sums) give
    |L_D|<= (3/2)^5 D^4.
This reduces the generic fifth-power inverse-denominator bound to fourth power. It is an exact integer divisibility statement for every local truncation, not an assertion that the quartic bound is sharp.

The common denominator of a rational matrix product divides the product of the common denominators of the factors. Thus the total sufficient bound in the balanced frame is
    (3/2)^(5 L_count) [prod_j (2 d0_j b_j)^4]^n (n!)^(4 L_count).
Returning to the original rational projective frame changes the bound by at most a fixed integer multiplier. This upper bound alone does not give small cleared errors: combining it with the exponential analytic error estimate does not show convergence of the denominator times the error. Nor does an upper bound that grows rapidly prove that no better cancellations occur. No lower bound for the actual composed denominators at all orders is claimed.

Compute the actual rational local matrices and compose all 164 of them using integer matrix multiplication and exact gcd reduction at each step, at uniform orders n=1,2,4. The following numbers are digits of least positive common denominators, not sufficient clearing bounds:
| n | Largest local denominator digits | Balanced product digits | Original projective product digits | Binary exponent of original projective product |
|---:|---:|---:|---:|---:|
| 1 | 83 | 6742 | 6749 | 5 |
| 2 | 120 | 9430 | 9441 | 5 |
| 4 | 241 | 19344 | 19352 | 7 |
In particular the large total denominators persist even after actual composition and rational cancellations. The binary exponent 5 of the previous SINGLE chart is not an all-order theorem; the new subdivided method has exponent 7 at order four. These are different approximants, so the latter observation does not refute the old single-chart pattern. There is no certified lower bound on the actual complex cleared residuals for these three orders (the earlier determinant test does not apply after removing the scalar). No extrapolation of these digits into an asymptotic rate is justified.

## Verification and research boundary

Run node audit/stage304-local-cayley.mjs. Exact rational and BigInt execution in the JS runtime: 7060 counted checks PASS. The script constructs all 164 rational intervals, verifies the uniform norm inequalities, generates local coefficients through order 4, checks the formal Gram and skew identities, the clearing and quartic divisor laws on the computed orders, and composes the actual 164 factors at each selected order. It checks exact global orthogonality of those products. The analytic bound is a proof for all orders, not an extrapolation from these finite checks. No independent audit of the earlier geometric comparison, full regression, CI, or external review. No numerical evaluation of the actual complex transfer or proof of arithmetic smallness for the composed approximants, no special-value theorem or ordinary Hodge-rank improvement.

Research decision: the complex convergence problem for a fixed rational subdivision is resolved, but the arithmetic cost remains the obstacle. Merely increasing the subdivision count or approximation order is not a strategy for proving Hodge rationality. A new construction must control actual reduced denominators jointly with analytic error, or use an applicable pointwise theorem. Both marked ordinary invariant Hodge ranks remain 0 or 1. No general Hodge proof or counterexample.
