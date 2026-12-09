# BSD heat — marked central Euler-product decomposition

Continuation of theory-heat-labelled-kummer-angle-law.md at 2de013e8f2bfbd01bb68822a67de39174f39459b. Parallel work from 7af2e572 independently reproduced mixed-angle moments with a weaker exponential tail. That overlapping result is superseded by HEAT-007; retain only the central-product deduction here. No new claim for conditional Sato–Tate, generating laws, covariance, or the exponential-tail theorem.

## 1. Assumptions and prior art

Use HEAT-007, Sections 3–5: E_D:y^2=x^3-D^2*x over Q, K=Q(i), fixed good split auxiliary prime p>=5, r=1,2 marked points with the stated full split affine Kummer-image hypotheses, and good rational reduction primes ell!=p. Put A=v_p(#E(F_ell)), d=log_p|G_ell/H_ell|<=A, x=a_ell(E)/sqrt(ell). The unmarked weight d=A (r=0) can be treated by the same finite-level conjugacy and uniform-tail argument. Weight 1 is different from r=0.

Known input: Fité–Sutherland, Sato–Tate distributions of twists of y^2=x^5-x and y^2=x^6+1, Algebra & Number Theory 8 (2014), 543–585, Corollary 3.8, p.559, DOI 10.2140/ant.2014.8.543, https://msp.org/ant/2014/8-3/ant-v8-n3-p02-p.pdf, zero-based PDF page 18 visually inspected 2026-12-09. Finite-level joint angular equidistribution is established literature. HEAT-007 has already extended it to unbounded polynomial tests using Akbary–Murty and a Gaussian-integer count. No need to weaken that result or reproduce its proof here.

Earlier HEAT-002 cites Arshay Sheth, Euler Product Asymptotics for L-functions of Elliptic Curves, IMRN 2025, rnaf214, DOI 10.1093/imrn/rnaf214, for unweighted partial-product asymptotics. Taylor expansion and partial summation are standard, not new. Search on 2026-12-09 for "elliptic curve CM Kummer reduction index weighted Frobenius trace Sato Tate marked points logarithmic index Euler product" and "elliptic curve reduction order rational point Sato Tate joint distribution Kummer reduction index moments" located related Kummer reduction densities (Antonella Perucca, Reductions of elliptic curves, RNTA 2019, https://www.rnta.eu/4MSRNTA/Perucca-MSRNTA4.pdf, search excerpt only) and conditional Sato–Tate. The specific weighted quadratic coefficient below is a candidate deduction only; no exhaustive prior-art audit or priority claim.

## 2. Exact coefficient and asymptotic decomposition

Let S=E_Haar[d|split]=2s_r+e_r, I=E_Haar[d|inert]=s_r, with
    s_r=p/((p-1)(p^(r+1)-1)),
    e_r=p^(r+3)(p^r-1)/((p-1)*(p^(r+1)-1)^3).
The unmarked case has I=p/(p-1)^2 and S=2I. By HEAT-007 the split limiting trace measure is the arcsine probability measure, independent of d, with second moment 2. The inert trace is exactly zero and the two components have density 1/2. Thus for actual prime averages, denoted by angle brackets,
    <d>=(S+I)/2, <d*x>=0, <d*x^2>=S,
    <d*(1-x^2/2)>=I/2.                                     (1)
For r=2,p=5 the last constant is 5/992; for r=2,p=13 it is 13/52704.

Define
    W_p(X)=sum_(ell<=X good,ell!=p) d(ell) log(#E(F_ell)/ell).
This is a weighted sum of real logarithms of positive local Euler factors, not the log of a known automorphic L-function. Uniformly for sufficiently large ell, Hasse and Taylor expansion give
    log(#E(F_ell)/ell)
       = -x(ell)/sqrt(ell)+(1-x(ell)^2/2)/ell+O(ell^(-3/2)).
The remainder after multiplication by d is absolutely summable because d<=A=O_p(log ell). Finitely many small primes contribute O(1).

For any real b_ell with actual prime mean M, partial summation yields
    sum_(ell<=X) b_ell/ell = M log log X+o(log log X).
Proof: subtract M, and let B(t)=sum_(ell<=t)(b_ell-M), treating omitted primes as zero in the original sequence. Then B(t)=o(pi(t)). The boundary term B(X)/X=o(1/log X). For any epsilon>0 take T sufficiently large that |B(t)|<=epsilon*pi(t) for t>=T. The integral of B(t)/t^2 on [T,X] has absolute value at most epsilon times a prime-count integral of order log log X, by the prime number theorem. The fixed interval is O_T(1). Since epsilon is arbitrary the remainder is o(log log X). The constant part uses Mertens' prime sum. No pointwise boundedness of b is needed once its mean is known.

Apply this lemma to (1). We obtain
    W_p(X) = -sum_(ell<=X good,ell!=p) d(ell)*x(ell)/sqrt(ell)
             + (I/2) log log X + o(log log X).                (2)
For comparison, taking weight one instead of d gives
    log Pi_E(X) = -sum_(ell<=X good) x(ell)/sqrt(ell)
                   + (1/2) log log X + o(log log X),
because the full trace second moment is 1.

## 3. Centering cancels the entire quadratic logarithmic coefficient

Let c(ell)=S on split primes, I on inert primes, and d^circ=d-c. By HEAT-007, <d^circ f(x)>=0 for every continuous f. The same Taylor and partial summation argument, with |d^circ|<=A+max(S,I), gives
    sum_(ell<=X good,ell!=p) d^circ(ell) log(#E(F_ell)/ell)
      = -sum_(ell<=X good,ell!=p) d^circ(ell)*x(ell)/sqrt(ell)
            + o(log log X).                                  (3)
Thus the quadratic logarithmic contribution is completely removed by conditional centering, not merely approximated by a global mean. In contrast subtracting the global mean mu=(S+I)/2 would leave coefficient I/2-mu/2=(I-S)/4, which is nonzero. This is a distinction between the two normalizations.

The first prime sum in (3) is the central signed residual. Ordinary prime-mean zero only yields o(sqrt X/log X) by partial summation, not o(log log X). There is no bound at central scale here. Even such a bound for the centered weighted sum would require an additional arithmetic-to-analytic identity to imply the unweighted rank criterion of HEAT-002. Do not equate this weighted product with L(E,s), claim RH, or infer a rank-two converse.

## 4. Handoff

- Derived the exact log-log coefficient for the defect-weighted central partial product, including the distinction between global and conditional centering.
- HEAT-007's stronger exponential integrability and generating law remain intact. This is a narrow theoretical deduction, not an actual-prime computation.
- Exact rational replay of the moment and Euler-coefficient identities: 9 configurations (p=5,13,17, r=0,1,2), 45 checks previously executed in the JavaScript environment. The companion Node script is the same checked algebra, not a proof of the analytic estimate. Full suite and actual-prime tests not run.
- Candidate HEAT-008, priority pending, in ORIGINAL-PROOFS.md. Next: isolate a central-scale signed residual using genuinely quantitative input; ordinary moments are insufficient. No proof of BSD or RH.
