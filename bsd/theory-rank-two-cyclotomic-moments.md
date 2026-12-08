# BSD — finite cyclotomic moment certificates and the zero-transfer obstruction

Continuation of theory-rank-two-kato-directions.md at 3133352d. We turn the second ordinary p-adic coefficient into a finite-level nonvanishing certificate, give an explicit Fourier formula, and show that its precision bound is sharp even under inversion symmetry and vanishing of the first two coefficients. This supplies a computational criterion for the p-adic side of the proposed rank-two converse, not a proof of complex zero-transfer.

## 1. Scope of the interpolation theorem

For a good ordinary odd prime p, the trivial Teichmueller component of the ordinary p-adic L-function belongs to Q_p tensor Z_p[[T]] (bounded coefficients); fix one common nonzero scalar normalization to put it in Z_p[[T]]. Such scaling does not change order of vanishing. Set X=1+T, corresponding to the chosen generator of Gamma=1+p Z_p, and write F(T)=sum c_k T^k. The usual construction is a measure on Gamma, with F(T)=integral X^j dmu(j) after identifying Gamma with Z_p. Its finite-order values are the central complex twisted L-values with the corresponding algebraic periods, Gauss sums and ordinary Euler factors. For the trivial character the factor is (1-alpha^-1)^2 times the normalized central value. For nontrivial characters use the exact chosen interpolation convention including inverse character where appropriate; no individual values are rescaled independently.

Sources checked: Sage reference, p-adic L-functions of elliptic curves, https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/padic_lseries.html (ordinary bounded Iwasawa series and trivial component); PARI/GP elliptic curve manual, https://pari.math.u-bordeaux1.fr/dochtml/html-stable/Elliptic_curves.html (logarithmic derivative integral and ordinary trivial-character interpolation); On the Iwasawa Invariants of Mazur–Tate Elements of Elliptic Curves at Additive Primes, QJM, DOI 10.1093/qmath/haag041, section 2.2 (finite modular-symbol group-ring elements and Teichmueller projection). We use the standard bounded-measure formulation, not an assertion that an un-stabilized Mazur–Tate element is already the ordinary measure. The actual modular-symbol construction and period normalization must be supplied by a correct implementation.

For weight two, interpolation gives central values L(E,chi,1), not values L(E,1+h) of the untwisted complex function. The primitive p^n-th roots of unity satisfy v_p(zeta-1)=1/(p^(n-1)*(p-1)), by the Eisenstein polynomial Phi_(p^n)(1+T); the valuations tend to zero, not infinity. Thus the finite-order characters do not approach the trivial character inside the p-adic disc as n increases. They determine the bounded measure by Fourier inversion at every finite quotient and compatibility, not by taking ordinary difference quotients near T=0. In particular this interpolation supplies no differentiation in the complex variable s.

## 2. Exact finite-level second moment and error

Let M=p^n, n>=1. The image of F in Z_p[Gamma/Gamma^(p^n)] = Z_p[X]/(X^M-1) has unique representative
    F_n(T)=sum_(j=0)^(M-1) a_(n,j) X^j,
where a_(n,j)=mu(j+M Z_p). Put
    S_(n,2)=sum_j binom(j,2) a_(n,j).
Then
    c_2 = integral binom(j,2) dmu(j) = lim_n S_(n,2),
    c_2 = S_(n,2) mod p^n.
Indeed if j=r+M h, r the representative in [0,M-1], h in Z_p, then
    binom(j,2)-binom(r,2) = M*h*(2*r-1+M*h)/2
belongs to M Z_p since p is odd. Integrating a function with values in M Z_p against an integral bounded measure gives a value in M Z_p. Alternatively F-F_n lies in the ideal (X^M-1) of Z_p[[T]], whose T and T^2 coefficients are M and binom(M,2), both divisible by M, and whose constant coefficient is zero.

This is a nonvanishing certificate: if S_(n,2) is not divisible by p^n, c_2 is nonzero and v_p(c_2)=v_p(S_(n,2)). If c_2 is nonzero then some n necessarily certifies it. If the residue is zero, the test says only that v_p(c_2)>=n. The corresponding first moment is accurate modulo p^n and the constant term is exact. Thus proving exact order two additionally requires exact vanishing of c_0,c_1, not just finite approximations to them. In the analytic setting of the preceding note that exact vanishing can follow from the applicable algebraic-rank divisibility theorem or from the ordinary functional equation together with central vanishing, when its hypotheses and normalization hold. This note does not prove those arithmetic hypotheses for the large earlier curve.

If using a bounded measure whose coefficients are only in p^(-h) Z_p, first multiply all values by p^h with a justified h; then the unscaled error bound is p^(n-h) Z_p. A reported numerical precision or unverified period choice is not a certificate.

## 3. Direct Fourier reconstruction from twisted central values

Let zeta range through all M-th roots of unity in Qbar_p, and A(zeta)=F(zeta-1), including A(1)=F(0). Integral power series converge at these arguments. The quotient representative has those same values. Fourier inversion gives
    a_(n,j) = (1/M) sum_(zeta^M=1) A(zeta) zeta^(-j).
For zeta!=1 put w=zeta^(-1). Differentiating the FINITE polynomial (1-w^M)/(1-w) twice and evaluating at a nontrivial M-th root gives
    (1/M) sum_(j=0)^(M-1) binom(j,2) w^j
        = -(M-1)/(2*(1-w)) - w/(1-w)^2.
For zeta=1 the sum divided by M is binom(M,3)/M=(M-1)*(M-2)/6. Hence
    S_(n,2) = ((M-1)*(M-2)/6)*A(1)
      - sum_(zeta^M=1,zeta!=1) A(zeta)*
          ((M-1)/(2*(1-zeta^(-1)))+zeta^(-1)/(1-zeta^(-1))^2).
All identities are exact in the finite extension containing the roots. Apparent denominators are harmless for exact integral measure input; the output is integral. For approximate input, errors must be propagated with their p-adic valuations, rather than assuming integrality of a rounded answer. For example, each nontrivial weight has valuation >=-2/(p-1), since v_p(1-zeta)<=1/(p-1); the trivial weight is integral for p>=5 and has valuation -1 for p=3, since M is a multiple of 3. Thus absolute precision n+1 on each A(zeta) suffices for precision n on S_(n,2) for every odd p (no 1/M loss after the explicit weights are combined). In the central-vanishing case the first term is identically zero. This finite formula concerns the second Iwasawa coefficient, not directly the complex derivative. For an exact order-two zero the second derivative in the p-adic s-coordinate differs by the nonzero factor 2*log_p(1+p)^2 in the standard generator convention.

## 4. Sharpness and impossibility of certifying zero from a fixed level alone

Fix M=p^n, and in Z_p[[T]] consider the integral Laurent-polynomial series
    H_M=(X^M-1)(X-1)+(X^(-M)-1)(X^(-1)-1).
Negative powers of X are integral convergent formal power series. It is invariant under X -> X^-1. At every M-th root of unity its value is zero. Its constant and linear coefficients vanish, and its quadratic coefficient is 2M, as follows by multiplying the two linear terms in each summand. Thus it changes c_2 by an element of exact p-adic valuation n, even with inversion symmetry and the first two coefficients fixed. This proves sharpness of the uniform p^n precision in Section 2.

For a concrete nonzero comparison series take U=X+X^-1-2=T^2/(1+T), which is inversion-invariant. Then U^2 has exact order four, while U^2+H_M has exact order two. They have the same values at ALL characters of conductor dividing M and both satisfy constant/linear vanishing and the same inversion symmetry. This is an algebraic example in the space of bounded Iwasawa series, NOT a pair of L-functions of elliptic curves. It proves that finite interpolation plus these formal properties alone cannot certify exact vanishing or order at least four. It does not show that the full infinite system of actual twisted values fails to determine F: that system uniquely determines the measure. Nor does it rule out an additional arithmetic constraint on genuine elliptic L-functions.

For the complex zero-transfer question, if L''(E,1)=0 were to force the ordinary coefficient c_2=0, it would force the entire sequence of exact congruences S_(n,2)=0 mod p^n after integral normalization. Conversely these congruences at arbitrarily large n imply c_2=0 by p-adic separatedness. This is an equivalent necessary-and-sufficient formulation of the p-adic conclusion in terms of actual twisted central values. No complex theorem connecting the untwisted second derivative to that sequence has been proved here. Neither Fourier inversion nor a comparison of the p-adic and real logarithm weights yields the missing implication.

## 5. Handoff

- Proven finite-level error bound, explicit Fourier weights and a sharpness example retaining inversion symmetry and zero constant/linear coefficients.
- Proven an exact nonvanishing certificate and the equivalent congruence formulation of c_2=0. The ordinary interpolation theorem alone does not provide complex derivative transfer.
- Companion JS checks moments using integral Laurent-polynomial inputs and the Fourier formula over auxiliary finite fields containing the roots; also checks the sharpness perturbation. These are synthetic algebraic checks, not actual complex or p-adic L-values. Executed in a JavaScript isolate, no full repository suite or formal proof audit.
- Next: use a verified ordinary modular-symbol implementation on an actual rank-two curve to obtain an exact residue certificate; pursue independent complex nonvanishing or an arithmetic theorem connecting the sequence of congruences to the complex derivative. Do not equate p-adic order with complex order or finite congruence success with proof of vanishing.
- No new rank equality, no Sha computation, no proof of BSD or originality claim.
