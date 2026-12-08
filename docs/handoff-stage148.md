# HODGE — stages 147–148: signed Rodrigues integrals and rational differential reduction

Base: 7a026cc74b1dedd685a3c6ac513d9051c6383010 (stage 146).

Scope. Replace the positive integer-polynomial square construction by a signed product of five beta-orthogonal Rodrigues polynomials. Prove an all-orders analytic remainder estimate, including parameter derivatives, and reduce the remainders to rational linear forms in the original reciprocal hypergeometric period jets. This is a new explicit analytic construction, not a simultaneous Padé independence theorem for the Wronskian triple. Integer height and independence of the evaluated linear forms remain unproved. Neither ordinary invariant Hodge rank is determined.

## 1. Stage 147: beta Rodrigues moments

Use the notation of stages 138 and 144. Set a_l=l/6 for l=1,...,5. For complex e with |e|<=rho=1/12, put

    w_l(u;e)=u^(a_l-e-1)(1-u)^(-a_l),
    d mu_(l,e)=w_l(u;e) du/B(a_l-e,1-a_l).

The beta normalization is holomorphic and nonzero on a neighborhood of the indicated closed disk, with absolutely integrable weight. Write U=product u_l. Then

    m_k(e)=prod_l (a_l-e)_k/(1-e)_k,
    S(e,x)=sum_(k>=0) m_k(e)x^k
          =integral (1-xU)^(-1) prod_l d mu_(l,e),

as at stage 144. For every n>=1 define the degree-n Rodrigues polynomial

    P_(n,l)(u;e)= [n! w_l(u;e)]^(-1)
         (d/du)^n [u^(n+a_l-e-1)(1-u)^(n-a_l)].

The Leibniz rule gives the explicit polynomial identity

    P_(n,l)=sum_(j=0)^n (-1)^j
        binom(n+a_l-e-1,n-j) binom(n-a_l,j)
        u^j (1-u)^(n-j).

Here generalized binomial coefficients are polynomials in their first argument for a fixed nonnegative lower index. Thus the coefficients are in Q[e], and no transcendental normalization enters the polynomial.

Integrating by parts n times against u^k gives zero for integer 0<=k<n, and otherwise

    integral u^k P_(n,l) d mu_(l,e)
       = (-1)^n binom(k,n) (a_l-e)_k/(1-e)_k
                       * (1-a_l)_n/(k+1-e)_n.

Every boundary term vanishes: derivatives of order at most n-1 of the Rodrigues numerator have positive endpoint exponents, since Re(a_l-e)>0 and 1-a_l>0. The final differentiated weight is integrable. The beta integral then gives the displayed moment. This is valid for complex e, not just for e=0. At e=0 these are Jacobi orthogonal polynomials with the indicated beta weight.

Use the signed integral

    J_n(e,x)=(-1)^n integral
                prod_l P_(n,l)(u_l;e)/(1-xU) prod_l d mu_(l,e).

For |x|<1 its geometric expansion is absolutely convergent, so the five moment formulas can be applied term by term. Put

    c_n=prod_l (1-a_l)_n/(n!)^5,     0<c_n<=1,
    R_n(k,e)=prod_(i=0)^(n-1) (k-i)/(k+1-e+i).

Then the exact result is

    J_n(e,x)=c_n sum_(k>=n) m_k(e) R_n(k,e)^5 x^k.

The initial n coefficients vanish simultaneously. This is a signed integral before the integration, not the square integral of stage 146. The sign of the individual polynomials is essential to the moment cancellation. At e=0 and 0<x<1 every surviving summand on the right is positive, so J_n(0,x)>0. This strict positivity is not asserted for the e derivatives.

## 2. Analytic smallness, uniformly in the parameter

For |e|<=rho, each quotient in the defining product for m_k(e) has modulus at most one: the numerator at index i is bounded by i+5/6+rho=i+11/12, and the denominator below by i+1-rho=i+11/12. Thus |m_k(e)|<=1. Also |R_n(k,e)|<=1 for k>=n. If n<=k<2n, a stronger bound follows from

    |(k-i)/(k+1-e+i)|
       <= 1-(1-rho+2i)/(k+1-rho+i).

Using log(1-y)<=-y for 0<=y<1 and k+1-rho+i<=3n, summing over i gives

    |R_n(k,e)| <= exp(-(n-rho)/3)
                 <= exp(-11n/36).

Its fifth power is less than 4^(-n), since exp(55/36)>4 (the Taylor polynomial through degree three already exceeds four). Split the remainder sum at k=2n. For real 0<x<1 this proves

    |J_n(e,x)| <= ((x/4)^n+x^(2n))/(1-x).

The same argument after differentiating theta_x=x d/dx gives

    |theta_x J_n(e,x)| <=
      4^(-n) x^n [n/(1-x)+x/(1-x)^2]
       + x^(2n) [2n/(1-x)+x/(1-x)^2].

The e dependence is holomorphic on the closed disk and a neighborhood, by the beta integral and finite polynomial construction, or by the uniformly convergent series on a slightly smaller x disk. Cauchy's estimate therefore gives the same bounds for [e^j]J_n and [e^j]theta_x J_n multiplied by rho^(-j), for j=0,...,4.

At both x=8/1331 and x=27/125, x<1/4, so x^(2n)<=(x/4)^n. The analytic error is O((x/4)^n), and for the x derivative O(n (x/4)^n), with constants depending on the fixed x and j but not n. The bases x/4 are exactly 2/1331 and 27/500. These are geometric bounds BEFORE integer normalization. They do not by themselves imply a small integer linear form, and are not directly comparable to the error of the rational quotient approximants at stage 144, which have a different normalization.

## 3. Stage 148: express the residual in the original hypergeometric differential module

The signed integral has small values, but it would be useless for the existing Hodge question if it introduced a new unknown special value for each n. We can avoid that problem by an exact algebraic reduction.

Write the new polynomial variable v=k-e, and set

    A_n(v)=prod_(i=0)^(n-1) prod_(l=1)^5 (v+i+a_l),
    D_n(v)=prod_(i=0)^(n-1)(v+i+1)^5,
    N_n(v,e)=prod_(i=0)^(n-1)(v+e-i)^5.

Both A_n and D_n have degree 5n and are coprime in Q[v]: their roots differ by nonintegral a_l modulo integers. Therefore A_n has a polynomial inverse modulo D_n, computed by the extended Euclidean algorithm over Q. Reducing N_n times this inverse modulo D_n gives U_n(v,e) in Q[e,v] of degree <5n in v. Polynomial division then supplies V_n(v,e) in Q[e,v] such that

    N_n(v,e)=U_n(v,e) A_n(v)+V_n(v,e) D_n(v).

The degree of V_n in v is also at most 5n-1, by the degree bound on U_n and the monicity of A_n,D_n. This identity holds for all n and e. In particular no division by a parameter polynomial in e is necessary. It is not a degree-dependent numerical fit.

For nonnegative integer k, D_n(k-e) is nonzero for |e|<=rho. The exact hypergeometric recurrence gives

    m_(k+n)(e)=m_k(e) A_n(k-e)/D_n(k-e).

Dividing the Bezout identity by D_n(k-e) and multiplying by m_k(e) thus expresses every summand of J_n as

    m_k(e) R_n(k,e)^5
       = U_n(k-e,e) m_(k+n)(e)+V_n(k-e,e) m_k(e).

This holds also for k<n, where the left side vanishes. Summing the convergent series gives the exact differential identity

    J_n(e,x)/c_n =
       U_n(theta_x-e,e) [
           x^(-n) (S(e,x)-sum_(k=0)^(n-1)m_k(e)x^k)]
        + V_n(theta_x-e,e) S(e,x).

All operators act on the expressions in brackets to their right. Subtracting the initial polynomial is necessary; otherwise extra negative powers of x would occur. This proves that the new signed remainders do not require new transcendental functions outside the original differential system and a rational correction. The coefficients are rational functions of x and polynomials or rational functions of e, regular as e tends to zero for ordinary x with x!=0,1.

More precisely, modulo e^5 the generating series satisfies

    [(theta_x-e)^5-x prod_l(theta_x+a_l-e)] S(e,x)=0.

This follows from its coefficient recurrence; the exact inhomogeneous term before truncation is (-e)^5. The leading coefficient of theta_x^5 is 1-x. Thus over Q(x)[e]/(e^5), repeatedly using the equation and its theta derivatives reduces every higher derivative to a linear combination of theta_x^r S for 0<=r<=4. Commuting the operators past rational functions of x uses the product rule. Consequently for every n and every j<=4, [e^j]J_n and its first theta derivative have an expression as a rational-function linear form in

    1, theta_x^r S_k(x),  0<=r<=4, 0<=k<=4.

Evaluating at either rational ordinary x makes all the coefficients rational. This is an all-orders family of small analytic rational linear forms in the same fixed vector of at most 26 values. It includes a possible rational constant from the initial-polynomial correction. We do not assume that those 26 values are independent. In particular this is not yet a family of independent integer linear forms in the three Wronskian values of stage 138.

## 4. Arithmetic and rank gap

The Bezout construction provides explicit rational coefficients, but neither a sufficiently small upper bound for their clearing factors nor a nonvanishing determinant for independent evaluated rows has been proved. Exact moment cancellation and analytic smallness alone do not control the arithmetic sizes of the linear forms after clearing denominators. In addition, the linear forms above involve a larger vector of period jets; the target relation is quadratic in some of those entries and also involves log and pi. A further construction, or an arithmetic theorem passing from the larger vector to that relation, is necessary. The previous all-orders denominator-rate obstruction is not a theorem about the possible cancellations in this new family.

Relevant literature: Makoto Kawashima, Rodrigues formula and linear independence for values of hypergeometric functions with varying parameters, DOI 10.1017/S1446788723000186, published online 5 December 2023; Cambridge publisher abstract checked (generalized Rodrigues construction and varying Gauss hypergeometric parameters). David, Hirata-Kohno and Kawashima, Generalized hypergeometric G-functions take linear independent values, arXiv:2203.00207, abstract checked (contiguous families at sufficiently small algebraic arguments), and their updated article DOI 10.4064/aa251128-5-7, published online 2 December 2026, publisher abstract checked. Neither abstract supplies an independence theorem for our parameter derivatives, products and Wronskians at the two specified arguments. No result from those papers is invoked in the proof, and no full proof audit or quantitative applicability claim is made.

## 5. Verification

The exact script audit/stage148-rodrigues-bezout.mjs was executed in the JS tool runtime. It computes the polynomials and the Bezout reduction over rational numbers modulo e^5 for n=1,2,3. It verifies all five parameter coefficients in the identities (each counted identity is a comparison of the truncated series), compares the shifted coefficient formula with the original residual coefficients through k=n+4, and directly expands the Rodrigues polynomials and checks their beta moments for l=1,...,5 and k<=n+2. Result: PASS, 111 counted identities. The analytic estimates and the general Euclidean-algorithm argument are the proofs for arbitrary n, not an extrapolation from these finite degrees. No integer-smallness or evaluated rank certificate, historical regression, CI run or independent expert review. Earlier Betti, Barnes and Hodge-relation identifications remain dependencies.

Reproduce:

    node audit/stage148-rodrigues-bezout.mjs

The next substantive target is a genuinely effective denominator and determinant estimate for this signed construction, with a justified reduction to the needed Wronskian values, or a pointwise special-value theorem. Merely computing larger finite n is not evidence of such an estimate. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. No general Hodge conjecture proof or counterexample is claimed.

Files: this handoff, the exact audit and README summary.
