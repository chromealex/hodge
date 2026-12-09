# PROOF-AR19 — Complete obstruction to the AR17 single-block descent

## 1. Classical input and half-binomial lemma

Use the following established results, not claimed original:
- Størmer: x^2+1=2y^e has no positive solution x>1,y>=1 for odd e>=3.
- Ljunggren: x^2+1=2y^4 has exactly (1,1),(239,13).
Both statements were checked in N. Terai, On exponential Diophantine equations containing the Euler quotient, Bull. Aust. Math. Soc. 91 (2015), 11–18, Lemma 2.6, p.14, DOI 10.1017/S0004972714000719 (PDF page image inspected). Also R. Steiner and N. Tzanakis, Simplifying the Solution of Ljunggren's Equation X^2+1=2Y^4, J. Number Theory 37 (1991), 123–132, DOI 10.1016/S0022-314X(05)80029-0.

Consequently, if x>1 and (x^2+1)/2 is a perfect power of exponent >=3, then x=239 and the quotient is 13^4. Proof: an exponent with an odd prime divisor reduces to the Størmer equation, while an exponent with no odd prime divisor is divisible by 4 and reduces to Ljunggren. In particular for K>1 and any even s>=4, (K^s+1)/2 cannot be an integer perfect power of exponent >=3: x=K^(s/2)>1 is itself a proper power and cannot equal the prime 239. Primality of 239 follows by trial division by 2,3,5,7,11,13. This is a direct corollary of classical theorems.

## 2. Complete D=2 exclusion

Use the exact AR18 quotient system, with K>1, h,j>=3, eps in {-1,+1},
 D=gcd(K^h+eps,K^j+1),
 X=(K^h+eps)/D, Q=(K^j+1)/D, Y=(K^(h+j)-eps)/D,
 where X,Q,Y all have maximal power depths >=3. Suppose D=2. Then K is odd.
- If j is even, j>=4 and Q=(K^j+1)/2 contradicts section 1.
- If j is odd and h is even, d=gcd(h,j) is odd, m=h/d even and n=j/d odd. The exact gcd formula from AR18 forces eps=+1: eps=-1 would give D=K^d+1>2. But then X=(K^h+1)/2 contradicts section 1.
- If j and h are odd, d,m,n are odd; the same gcd formula forces eps=-1 (otherwise D=K^d+1>2). Now Y=(K^(h+j)+1)/2 contradicts section 1 since h+j>=6 is even.
These cases exhaust D=2, with no search over K or exponents. The proof does not require the other height or preservation constraints beyond h,j>=3 and the three depth conditions.

## 3. Even-index absolute repunit lemma

For W>=10000 and every even t>=4, the positive integer
 R_t(W)=(W^t-1)/(W+1)
is not a fourth power.

Proof: write t=2s, s>=2.
If s odd (thus s>=3), factor
 R_(2s)(W)=(W^s-1) R_s(W), R_s(W)=(W^s+1)/(W+1).
The latter factor is odd, whether W is odd or even, because it is an alternating polynomial of odd length with constant term 1. Any prime common to the factors divides both W^s-1 and W^s+1, hence divides 2; the factors are coprime. A fourth power product would make R_s(W) a fourth power. But R_s(W)=((-W)^s-1)/(-W-1) is the signed Nagell–Ljunggren quotient at odd index s. Bennett–Levin, Proposition 1 (arXiv:1312.4037, p.1), excludes even exponents outside its four listed exceptions, all of which have absolute base below 10000. Thus this case fails.

If s even, factor
 R_(2s)(W)=A B, A=(W^s-1)/(W+1), B=W^s+1.
Here A is integral and gcd(A,B)|2. If W is even then B is odd and coprime to A, so B is a fourth power if the product is. But W^s is a square and W^s+1 lies strictly between that square and the next, contradicting even a square B.
If W is odd then v2(B)=1 (W^s=1 mod8), and the odd integer B/2 is coprime to A and 2. Hence B/2 must itself be a fourth power. Ljunggren forces W^(s/2)=239 or 1, impossible for W>=10000. This exhausts the cases. QED.
Note that the argument handles the absolute value at an even index by elementary factorization. It does NOT apply the signed Nagell–Ljunggren theorem to a negative quotient with an even exponent.

## 4. Closure of the large gcd branch and AR17

For completeness reproduce the required AR18 deductions. If D=W+1, W=K^d, d=gcd(h,j), m=h/d,n=j/d, then n odd, gcd(m,n)=1, eps=(-1)^(m+1), and X,Q,Y equal R_m(W),R_n(W),R_(m+n)(W), respectively, where R_i(W)=(W^i-(-1)^i)/(W+1). Since X,Q>1, m>=2,n>=3. Let c=g(PQ)>=3, where P=K^h and gcd(P,Q)=1. Then c|h and c|g(Q).
Apply Bennett–Levin Proposition 1 to Q with its maximal depth exponent, which is >=3. The only possible negative-base exception is W=19,n=3,Q=343. Because W=19 is prime, d=1 and K=19; c|3 and c>=3 imply c=3, so 3|h=m, contrary to gcd(m,n)=1. Therefore W>=10000 and g(Q) is odd. In particular c is odd. If m=2, c|2d implies c|d, so W=K^d and X=W-1 would be consecutive perfect powers both of depth>=3, impossible by Mihailescu's theorem. Hence m>=3.

Exactly one of m,m+n is even; call it t, so t>=4. Its positive quotient R_t is an exact power of exponent e>=3. If e has an odd prime divisor l, then the signed quotient -R_t is an lth power with negative root. Proposition 1 excludes this because t has prime divisor 2 and W>=10000 excludes all exceptions. Thus e has no odd prime divisor, so 4|e and R_t is a fourth power, contradicting section 3.

D=1 was excluded in AR18 by Mihailescu, and AR18's gcd classification leaves only D=2 or D=W+1 beyond D=1. Sections 2–4 exclude both remaining alternatives. Therefore the proposed AR17 split-and-transfer strict descent preserving all Beal power conditions does not exist when the two untouched terms have coprime maximal depths. In particular, if all three original maximal depths are pairwise coprime, no strict nonunit Beal descent is possible by adjoining a single proper unitary divisor of one term and taking the rational saturation of the enlarged ratio group. This conclusion uses the exact normal form and height result of AR17; there is no assertion about extensions by arbitrary overlapping generators, multiple directions, or changes not represented by this group. It is an obstruction to a transformation, NOT a proof of Beal or an exclusion of hypothetical counterexamples themselves.

## 5. Prior art and checks

Bennett and Levin, The Nagell–Ljunggren equation via Runge's method, Monatsh. Math. 177 (2015), 15–31, DOI 10.1007/s00605-015-0748-1, https://arxiv.org/pdf/1312.4037, Proposition 1 p.1 (PDF image checked 2026-12-09). The classical results are attributed above. Mihailescu: R. Schoof, Catalan's Conjecture, DOI 10.1007/978-1-84800-185-5. Searches for half-binomial perfect powers, x^2+1=2y^n, and the negative-base Nagell–Ljunggren equation found these known theorems. The specific closure of the AR17 unitary split descent via the coupled quotient system is recorded in the separate dossier as PRIORITY UNRESOLVED; this is a combination of known results, not a claim of a new general Diophantine theorem or a comprehensive priority audit.

Reproduce node beal-search/verifyAR19.mjs. Exact BigInt tests cover the D=2 parity classification, even-index factorizations and coprimality, the small exceptions, and the explicit square gap. They do not prove the cited theorems. No positive numerical fixture of a Beal counterexample, no independent Node/CAS/peer review, no new unconditional Beal signature solved. Mac BNF untouched.
