# HODGE — stages 139–140: rational G-function embedding and type-I Hermite–Pade construction

Base: 72803f34815e933c47de8f89bb390f40b4906c6b (stage 138).

Scope. We construct three explicit G-functions with rational Taylor coefficients, analytic in a disk of radius at least two, whose values at 1 are precisely the three numbers of the stage-138 necessary rational Hodge relation. We prove their functional linear independence over C(s), construct exact finite type-I Hermite–Pade systems, and give the arithmetic inequality that would suffice to prove independence of their values. That inequality is not established. We do not infer irrationality from finite Padé approximants, nor claim a change in the two ordinary invariant Hodge ranks.

## 1. Stage 139: incorporate log and pi as G-functions

Fix x0=8/1331 or 27/125. Stage 138 defines the rational-coefficient generating series

    S(e,x)=sum_(n>=0) x^n prod_(l=1)^5 (l/6-e)_n/(1-e)_n^5,
    S_j(x)=[e^j]S(e,x),

and proves that S_0,...,S_4 are G-functions at x=0. Use its necessary rational relation with A_4!=0,

    A_4 W(B_4,B_1)+A_2 pi^2 W(B_2,B_1)
                    +A_0 pi^4 W(B_0,B_1)=0,

evaluated at x0. Here B_j are coefficients of the exponential in stage 138, and W(P,Q)=P dot(Q)-dot(P) Q with dot=-6x d/dx. All previous Betti and Barnes identifications are explicit dependencies.

Introduce formal independent variables L,p and the coefficient polynomials

    B_j(x,L,p)=[e^j] exp(L e -(5/2)p^2 e^2 -(43/12)p^4 e^4) S(e,x).
    D=-6x partial_x+6 partial_L.

In particular D(p)=0. After substituting L=log(6^6/x), p=pi, D agrees with the dot derivative. Define

    w_j=B_j D B_1-(D B_j) B_1.

The D operator is applied BEFORE any of the following substitutions; a derivative of a composed function of s is NOT used in this Wronskian. This distinction is essential because we choose separate analytic representatives for the constants at the target.

Write 6^6/x0=2^k/(1-lambda) with integer k=floor(log_2(6^6/x0)) and rational 0<=lambda<1/2. The exact pairs (k,lambda) are (22,446011/970299) and (17,1327/3375), respectively. Put

    L(s)=-k log(1-s/2)-log(1-lambda*s),
    p(s)=16 arctan(s/5)-4 arctan(s/239).

Both are the analytic germs at zero with zero constant terms and rational Taylor coefficients. Their values at s=1 are log(6^6/x0) and pi, respectively (the second is Machin's identity, with the usual real arctangent). Their series converge on |s|<2 and |s|<5, respectively. Splitting the logarithm avoids a radius arbitrarily close to one. The S_j(x0*s) are analytic for |s|<1/x0, and 2*x0<1 for both choices. Derivatives of S_j have the same convergence disks. Define

    g_4(s)=w_4(x0*s,L(s),p(s))/s,
    g_2(s)=p(s)^2*w_2(x0*s,L(s),p(s))/s,
    g_0(s)=p(s)^4*w_0(x0*s,L(s),p(s))/s.

The division by s is removable: all three numerators vanish at zero, using S(0,0)=1, S_j(0)=0 for j>0, L(0)=p(0)=0. Each g is analytic for |s|<2. These are G-functions with rational Taylor coefficients by the algebra and differential closure of G-functions and rational scaling/substitution, including removal of the simple possible pole at zero. Alternatively the logarithm and arctangent series have exponentially bounded common denominators by the elementary lcm estimate, and products, derivatives and finite shifts of the series preserve the G-function conditions (including differential finiteness). At s=1 the three values exactly equal the three Wronskian terms in stage 138. Thus independence of this specific triple over Q would exclude the hypothetical rational Hodge vector without any separate irrationality result for pi, log or zeta(3).

This embedding is a proof device for a fixed point. It is not the original period variation along s and does not assert that p(s) is a varying period equal to pi. It produces no automatic theorem on independence of the three values.

## 2. Functional independence by logarithmic monodromy

The three functions are linearly independent over C(s). To prove this, use the polynomial dependence of w_j on L. Put U=S_1/S_0, a=L+U. The normalized B_1 is a, B_2/S_0=a^2/2+b, and B_4/S_0=a^4/24+a^2 b/2+a c+b^2/2+d. Here b,c,d are the respective coefficients of log(S(e,x)/S_0) with the explicit p^2 and p^4 corrections to b,d; in particular they are independent of L. These expressions follow by taking the exponential of the truncated logarithm. They can be used on the open set S_0!=0, and the resulting polynomial identities hold without division after clearing S_0. In particular

    w_0 = S_0^2 D a = 6 S_0^2 + S_0 (-6x S_1') - (-6x S_0') S_1.

It is independent of L,p and not identically zero (w_0(0)=6). From the two normalized polynomials and the product rule,

    deg_L(w_2)<=2,   [L^2]w_2=-w_0/2,
    deg_L(w_4)<=4,   [L^4]w_4=-w_0/8.

For example, the normalized Wronskian of a^4/24 against a contributes (a^4/24 - a^4/6)D a=-a^4 D a/8; all other terms have smaller degree in L. The analogous calculation for a^2/2 gives -a^2 D a/2. No p derivative is involved.

Suppose a rational-function linear relation with coefficients in C(s) holds among the g_j germs. Analytically continue to a punctured neighborhood of s=2, avoiding poles of the rational coefficients. There S_j(x0*s) and p(s) are single-valued and holomorphic, because 2*x0<1 and 2<5. The second logarithm in L(s) is holomorphic there since lambda<1/2. Circling s=2 changes L(s) by -2*pi*i*k, a nonzero constant, leaving every other entry and the rational-function coefficients unchanged. Therefore at a generic nearby s the claimed relation, viewed as a polynomial of degree at most four in L, vanishes at all infinitely many translated L-values. Its coefficients must be zero. The leading fourth-degree term is the coefficient of g_4 times -w_0/(8s), and forces that rational-function coefficient to vanish identically. The second-degree term now forces the coefficient of g_2 to vanish, since p(s)^2*w_0 is not the zero function. Finally g_0 is not identically zero, so its coefficient also vanishes. This proves functional linear independence. In particular no nonzero polynomial-coefficient Padé combination is identically zero. This argument uses a loop of an auxiliary G-function, not an automorphism of the numerical values at s=1.

## 3. Stage 140: exact finite Hermite–Pade systems

For any n>=1 use three polynomials P_i of degree <=n with rational coefficients, and impose the vanishing of the first 3n Taylor coefficients of

    R_n(s)=P_4(s)g_4(s)+P_2(s)g_2(s)+P_0(s)g_0(s).

There are 3(n+1) unknowns, so this homogeneous rational system has kernel dimension at least three. Multiplying a nonzero kernel row by the lcm of denominators gives an integer coefficient vector, which can be made primitive by division by its integer gcd. The analytic function is not identically zero by section 2; its order of vanishing is at least 3n. This is a type-I Hermite–Pade construction; it does not assert that the approximation table is perfect or that all n give independent rows upon evaluation at 1.

The dependency-free script audit/stage140-pade.mjs computes S_j(x0*s) to degree 15 by the exact recurrence in the truncated epsilon ring modulo e^5. It computes the logarithm and arctangent Taylor coefficients rationally. The B_j are convolution products of these series with the explicit first five coefficients of the exponential. The D B_j are computed as the convolution with -6x partial_x S_j plus 6 B_(j-1), rather than differentiating L(s) and p(s). This follows from partial_L B_j=B_(j-1). The script forms the three Wronskians, divides by s, solves the Padé systems by exact rational row reduction, clears denominators and verifies each cancellation by substitution. For n=1,2,3,4 at both x0 the constraint matrices have rank 3n-1, their kernels have dimension four, and the four resulting integer rows evaluated at s=1 span Q^3. These are finite verified observations, not an all-n rank theorem.

The maximum number of decimal digits of the integer polynomial coefficients in this particular cleared-denominator basis is:

| n | x0=8/1331 | x0=27/125 |
|---:|---:|---:|
| 1 | 12 | 9 |
| 2 | 97 | 73 |
| 3 | 238 | 190 |
| 4 | 442 | 354 |

These are coefficient sizes of the constructed rows, not minimal heights among all integer kernel vectors. The first nonzero remainder coefficients are also reported exactly by index. The test deliberately does not approximate the real values g_i(1), nor infer a limiting behavior of heights from four small degrees.

## 4. Exact missing asymptotic inequality

Let alpha=(g_4(1),g_2(1),g_0(1)). It is nonzero by the already certified W(F_0,F_2)!=0 and B_1>0 of stage 138. If alpha were zero then W(B_0,B_1)=W(B_2,B_1)=0, and since B_1!=0 this would imply W(B_0,B_2)=0, contradicting that certificate (pi!=0). This latter argument does not assume a separate W(F_0,F_1) calculation.

Here is a sufficient arithmetic criterion for independence of the three numbers. Suppose for infinitely many n one has three or more integer Padé rows as above, with evaluated rows spanning Q^3, max absolute polynomial coefficient H_n, and max absolute remainder at s=1 at most epsilon_n. If

    (n+1)*H_n*epsilon_n -> 0

along those n, then alpha is linearly independent over Q. Indeed suppose h!=0 is an integer row with h dot alpha=0. Choose two of the evaluated rows p,q for which det(h,p,q) is a nonzero integer (possible since the evaluated rows span Q^3). Every entry of p,q is bounded by (n+1) H_n. Choose a nonzero alpha coordinate alpha_i and replace the i-th column of the determinant by the linear combination of all three columns with coefficients alpha_j. The resulting determinant is alpha_i times the original one and the new column consists of 0, R_p(1), R_q(1). Expansion along this column bounds the absolute determinant by a fixed constant depending on h,alpha times (n+1)H_n epsilon_n. The bound tends to zero, contradicting the nonzero integer determinant. This argument distinguishes independence of three values from merely constructing one small linear form.

A general analytic remainder estimate alone is easy. Fix 1<rho<2, let M_rho=max_i max_(|s|=rho)|g_i(s)|. For any of the constructed integer rows with coefficient height H_n,

    max_(|s|=rho)|R_n(s)| <= 3 M_rho H_n rho^(n+1)/(rho-1).

Cauchy's coefficient bound and the order >=3n then give

    |R_n(1)| <= C_rho H_n rho^(-2n),

where C_rho=3 M_rho rho/((rho-1)(1-rho^(-1))) is independent of n. Thus a sufficient (not necessary) growth condition for this crude analytic estimate to prove independence is (n+1)H_n^2 rho^(-2n)->0 together with an all-sequence evaluation rank bound. Neither is known here. In the direct rational elimination basis the observed finite coefficient sizes are already enormous relative to rho^n. This does not prove that no better family exists, but it does not supply the needed asymptotic inequality. A more sophisticated construction would have to exploit special arithmetic cancellation, a different remainder bound, or a more effective linear-independence criterion. It is not enough to compute higher orders.

## 5. Literature and decision

We checked the publisher abstract of Fischler and Rivoal, Linear independence of values of G-functions, JEMS 22 (2020), 1531–1576, DOI 10.4171/JEMS/950 (https://doi.org/10.4171/JEMS/950). It proves growth of the dimension of an auxiliary family with increasing integration index at a fixed algebraic argument, not independence of these three fixed values. The abstract of Chudnovsky, On applications of diophantine approximations, PNAS 81 (1984), 7261–7265, DOI 10.1073/pnas.81.22.7261 (https://pmc.ncbi.nlm.nih.gov/articles/PMC392122/), concerns rational arguments close to the origin. Neither the needed theorem hypotheses nor quantitative small-argument bounds were established for our system. The artificial reparametrization to s=1 does not meet such a condition merely because the G-functions converge there. We use no external independence theorem for our triple and did not analyze the full proofs.

The new exact finite script was executed in the JS tool runtime with PASS for all eight degree/fiber combinations, including the substitution checks and rank-three evaluation checks. Run node audit/stage140-pade.mjs from the repository root. No historical full regression or CI run, no numerical calculation of the target special values, and no independent referee review. The previous period comparison assumptions remain dependencies. The final arithmetic estimate and pointwise independence are open, so the two ordinary invariant ranks remain 0 or 1. The Hodge conjecture is not proved.

Next meaningful work: seek a special hypergeometric Padé construction with a proven simultaneous height/remainder estimate and rank control, or a genuinely applicable pointwise theorem. Merely extending the finite table without such a mechanism would not settle the conjecture. Files: this handoff, the exact finite audit and README summary.
