# PROOF-AR31 — Effective dyadic prime-support branch via modular polynomial reconstruction

## 1. Scope and exact prime-power reduction

Let A,B>1 be coprime odd integers, p,q distinct odd primes, r>=3, and A^p+B^q=2^r. Assume p divides r and B is a power of a single odd prime (including a prime itself). Set U=2^(r/p), so U>A. By factoring U^p-A^p=B^q, we have
 B^q=(U-A)Q, Q=sum_{i=0}^{p-1} U^(p-1-i) A^i.
Both factors are positive and Q>p. Their gcd is gcd(U-A,p): reduce Q modulo U-A, using gcd(U,A)=1. If U-A>1 then both factors are powers of the same prime, necessarily p; odd-prime LTE gives v_p(Q)=1, implying Q=p, contradiction. Thus U-A=1. In particular U>=4, A=U-1 and
 B^q=F_p(U)=U^p-(U-1)^p.
This is classical factorization (also AR23). The subsequent bound applies to the polynomial equation for every positive integer B, without needing B prime-power once this reduction has occurred.

## 2. Unconditional exclusion when p<q

Since p is odd, F_p(U)=1 mod U. The map b->b^q on the unit group modulo the power of 2 U is bijective, because q is odd and the group has order a power of 2. Thus B=1 mod U. But 1<B<U^(p/q)<U, contradiction. This excludes the entire indicated branch with p<q. In particular if both odd bases are prime powers and pq|r, choose p as the smaller label and obtain a contradiction. This assertion concerns the actual hypothetical Beal sum, not a proposed descent. It is not a general exclusion of all solutions with p|r: the single-prime support assumption on B is essential.

## 3. Elementary effective upper bound for p>q

Put d=floor(p/q), k=d+1. Then d<p/q<k, k<=p, and k-p/q>=1/q. Define the rational polynomial
 T_d(t)=sum_{i=0}^d (-1)^i binom(p/q,i) t^i.
It is the truncated formal qth root of (1-t)^p, so T_d(t)^q=(1-t)^p mod t^k over Q. All coefficient denominators are odd: recursively compare coefficients of the formal identity with constant coefficient 1; each new coefficient is obtained by dividing an expression with odd denominator by the odd integer q. Let C be the least common multiple of the denominators of T_d, P(t)=C*T_d(t) in Z[t], and S=C+sum_i |P_i|, a positive integer. In particular C is odd.

Because U is a power of 2 and k<=p, the equation gives B^q=F_p(U)= (1-U)^p mod U^k. The polynomial identity gives the same congruence for T_d(U), interpreted by inverting its odd denominator C modulo U^k. Its residue is odd. The qth-power map is injective on the units modulo U^k. Consequently
 C*B=P(U) mod U^k.
Since B<U^(p/q) and |P(U)|<=sum |P_i|*U^d for U>=1,
 |C*B-P(U)| < S*U^(p/q) <= S*U^(k-1/q).
If U>S^q, this absolute value is strictly less than U^k, so the congruence forces the exact integer equality C*B=P(U).

In that case U is an integer root of
 G(t)=C^q*F_p(t)-P(t)^q.
This polynomial is nonzero: deg F_p=p-1 with leading coefficient p, deg P=d and dq<=p-1. If dq<p-1 the degrees differ. If dq=p-1, equality would require the rational leading coefficient of T_d to have qth power equal to the prime p, impossible by prime valuations. This does not depend on signs of the leading coefficients.

Write G(t)=sum_{i=0}^j g_i*t^i with g_j nonzero. Put R=1+sum_{i<j}|g_i|. Every real root U>1 satisfies U<=R: for U>R, the leading term of absolute value >=U^j exceeds the sum of absolute values of lower terms, at most (R-1)*U^(j-1). Therefore all solutions obey the explicit, integer-only bound
 U <= max(S^q,R) = W(p,q).
Consequently r<=p*floor(log_2 W(p,q)). No linear forms in logarithms, abc assumption, unbounded height search or prime factorization of B is needed after the prime-power reduction. The bound is effective for fixed p,q, not uniform over unbounded labels. For each fixed pair one may check the finitely many powers U=2^s<=W using exact integer qth roots of F_p(U). This proves effective finiteness of the restricted branch; general effective superelliptic finiteness is classical, and the particular elementary modular bound is the candidate here.

## 4. Exact bounded resolution for selected labels

The companion verifier applies the proved bound to all ordered pairs p>q from {3,5,7,11,13,17,19,23,29,31}. It checks every U=2^s in the resulting interval, with s>=2 since A>1. No integer qth power F_p(U) occurs for these pairs. Together with section 2 this excludes the stated prime-power branch for distinct odd prime labels in this finite label set. This is a finite list of fixed label branches with the extra hypothesis p|r and B prime-power, NOT a new general Beal signature classification. The proof of the bound is valid for arbitrary distinct odd primes, beyond the tested labels. No claim is made that these finite branch exclusions are absent from earlier literature.

## 5. Provenance and limitations

Classical background: Schinzel and Tijdeman's effective superelliptic finiteness, and Bennett, Patel, Siksek, Superelliptic equations arising from sums of consecutive powers, Acta Arithmetica 172 (2016), 377–393, DOI 10.4064/aa8305-12-2015 (introductory discussion of effective results); Bilu and others on Runge-type methods; Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688. Actual preliminary searches 2026-12-09 concerned differences of consecutive powers, dyadic generalized Fermat sums and superelliptic effective bounds. Classical factorization, truncated formal roots and integer root bounds are not claimed original. The combined explicit dyadic polynomial congruence bound for this branch is recorded as PRIORITY UNRESOLVED. Searches did not establish scientific priority; no exhaustive prior-art audit or independent review.

This is a new direction relative to the plateau study: exact addition and single-prime support impose a global consecutive-base identity, then congruence plus size force polynomial equality. It is a restricted result, not a resolution of the joint global power conditions for arbitrary D and conductor, not a universal bound in p,q, not a proof of Beal, and not an exclusion of any unrestricted Beal signature. The dyadic-leg case is not treated. Mac BNF untouched.

Reproduce node beal-search/verifyAR31.mjs. Exact BigInt tests construct and verify truncated root coefficients, polynomial identities and finite bounds; check the bounded branch exhaustively for the stated labels. Synthetic residue checks are not actual Beal counterexamples. No independent Node/CAS run.
