# HODGE — stages 267–268: a fixed-shift irrationality theorem and the remaining specialization gap

Base: ec6b65a5d5f85e7a01a4c97c11cdd6ebdeebac87. Scope: use a published pointwise G-function theorem at both original arguments rather than another generic spinor coordinate change. The theorem below gives actual irrational auxiliary values of arbitrary integration depth; it does not identify an irrational Hodge coefficient.

## 267. External theorem and its precise scope

Checked the publisher abstracts of Fischler–Rivoal, Linear independence of values of G-functions, JEMS 22 (2020), 1531–1576, DOI 10.4171/JEMS/950 (https://doi.org/10.4171/JEMS/950), and Lepetit, JNT 219 (2021), 300–343, DOI 10.1016/j.jnt.2020.09.007 (https://www.sciencedirect.com/science/article/pii/S0022314X20302857). The former states that for a nonpolynomial G-function f(x)=sum a_k x^k, a nonzero algebraic x strictly inside its convergence disk, and a number field K containing x and the coefficients, the span over K of
    I_(n,s)(x)=sum_(k>=0) a_k x^(k+n)/(k+n)^s, n>=1, 0<=s<=S,
has dimension at least c log S for sufficiently large S with c>0. The theorem has effective constants. Use this published dimension conclusion, not an independent proof or a computed value of c. The arXiv abstract of 1701.09051 confirms the definition including the x^n factor. The publisher abstract has a formatting ambiguity in the series notation; the arXiv abstract-indexed text confirms it. No full PDF proof was analyzed. Andre's survey DOI 10.4171/RLM/1075 (https://ems.press/journals/rlm/articles/14299473) also confirms the role of global relations in controlling heights of parameters with extra motivic symmetries; it does not supply a theorem transferring every complex Hodge relation to local realizations. No comprehensive literature exclusion is claimed.

Apply the Fischler–Rivoal theorem to the unperturbed reciprocal Frobenius solution already used at stages 138,158:
    f(x)=_5F_4(1/6,2/6,3/6,4/6,5/6;1,1,1,1;x)
        =sum_(k>=0) a_k x^k,
    a_k=(6k)!/(6^(6k)*(k!)^6).
It is a nonpolynomial G-function: coefficients are rational, positive, with consecutive ratio tending to one, so radius is one; denominators through order N divide 6^(6N), archimedean coefficients are at most one, and the differential equation is
    [theta^5-x prod_(l=1)^5(theta+l/6)] f=0,
    theta=x d/dx.
In particular the hypotheses hold for K=Q at BOTH marked reciprocal arguments x=8/1331 and x=27/125.

## 268. Explicit reduction to just one shift

The external theorem concerns a growing family of shifts and integration depths. Here all shifts can be removed at the cost of only five fixed derivative values and the tower of a SINGLE shift. The following exact recurrence makes that statement concrete for this operator.

Extend I_(n,s) to integer s (negative s amounts to applying theta repeatedly to x^n f), and set
    P(X)=prod_(l=1)^5 (X+l/6).
The coefficient recurrence is (k+1)^5 a_(k+1)=P(k) a_k. Multiplying by x^(k+n)/(k+n)^s and shifting the index gives, for every n>=1 and every integer s,
    sum_(j=0)^5 A_(n,j) I_(n,s-j)
      =sum_(j=0)^5 B_(n,j) I_(n+1,s-j),
where A_n(Y)=(Y-n)^5 and B_n(Y)=P(Y-n-1), and the subscripts j denote the coefficients of Y^j. Absolute convergence for 0<x<1, including negative s, justifies termwise operations. In detail the left sum inserts k^5; the right inserts P(k) in the (n+1)-shifted series. The k=0 term on the left vanishes. The two sides then agree by the stated coefficient recurrence. All B_(n,0)=P(-n-1) are nonzero rational numbers.

For fixed algebraic x, let D_x be the K-span of f(x),theta f(x),...,theta^4 f(x). By the scalar differential equation all higher theta derivatives at this ordinary x lie in D_x: solve for theta^5 using 1-x!=0, and differentiate with rational coefficients repeatedly. Thus I_(n,s)(x) belongs to D_x for every n>=1 and s<=0, since I_(n,-j)=theta^j(x^n f).

For S>=1 define
    V_S=D_x+span_K {I_(1,s)(x):1<=s<=S}.
Induct on n, and within each step on s=1,...,S. Solving the displayed recurrence for I_(n+1,s), every term on the right after moving the j>=1 terms has either smaller shift or strictly smaller depth at the new shift. The base case n=1 is immediate, as is s<=0. It follows that ALL I_(n,s)(x), n>=1,0<=s<=S, lie in V_S. Conversely I_(1,s) occur in that family. Therefore the difference between the dimension of that family and that of the single-shift tower is at most five in the direction needed below.

The theorem of stage 267 gives the genuine pointwise estimate
    dim_K span {I_(1,1)(x),...,I_(1,S)(x)} >= c log S-5.
This holds separately at the two original marked rational arguments, without a parameter-height condition or an unproved comparison theorem. For any fixed finite-dimensional K-linear subspace U of C, the dimension of the tower's image modulo U is at least c log S-5-dim_K U. In particular infinitely many of these explicit auxiliary values lie outside U. This is linear algebra about finite-dimensional spans, not a statement of algebraic independence or of escaping an arbitrary finitely generated field (which may have infinite K-linear dimension).

An integral expression identifies these values without any gamma factor. For s>=1,
    I_(1,s)(x)=x/(s-1)! * integral_0^1 (-log t)^(s-1) f(xt) dt.
Indeed integral_0^1 t^k (-log t)^(s-1) dt=(s-1)!/(k+1)^s. Absolute convergence or positive termwise integration proves the identity. At the marked arguments f(x)>0. Taking U=Q f(x) shows that infinitely many normalized values I_(1,s)(x)/f(x) are irrational, at EACH marked point. More generally one may include any fixed finite list of other period values in U and the conclusion still holds for infinitely many depths. We do not know which specific depths, and no depth cutoff or explicit lower bound for a particular ratio is obtained. The external theorem plus the elementary recurrence, not a numerical test, gives this conclusion.

### Why this does not settle the Hodge line

The necessary Hodge equations of stage 158 concern three specified logarithmic moments of the beta-product measure and their derivatives, equivalently the fixed rho,H criterion of stage 266. Integrating f in an extra variable with a growing power of a logarithm creates different period quantities. Neither the published theorem nor the recurrence identifies a Hodge coefficient with one of the irrational values in the tower. It is also invalid to infer that a particular finite list of its initial depths is independent from a lower bound tending to infinity with S. Even rationality of the Hodge coefficients does not imply the entire tower lies in a fixed finite-dimensional linear space; that would be an additional, unproved, closure assertion. A hypothetical proof of such closure would contradict the dimension bound, but no such proof is supplied. Therefore this is an actual pointwise arithmetic result for auxiliary periods, not a pointwise Hodge exclusion. The original two ranks remain 0 or 1.

## Verification and research decision

Exact integer/rational audit: 336 counted checks at the two rational arguments, using truncation through order 12, shifts 1..8 and depths 1..10. At truncation order N, the difference between the two recurrence sides is exactly -a_N P(N) x^(N+n+1)/(N+n+1)^s; the audit checks this correction and the resulting solved recurrence. No truncation is claimed to decide irrationality. The analytic infinite recurrence and the span induction above are exact proofs; the lower dimension estimate is conditional on the cited established external theorem. JS runtime execution PASS. No full regression, CI, independent external review, or actual proof of irrationality of rho or H. No new Hodge rank or general Hodge conjecture proof.

Research decision: do not count a growing family of auxiliary irrational values as progress in the rank itself. Further work needs a connection between a fixed low-depth Hodge relation and an actual arithmetic theorem, or the ordinary-to-arithmetic realization bridge. The single-shift tower is an explicit test of any proposed finite-dimensional linear closure argument. No more generic equivalent criteria are needed for that purpose.
