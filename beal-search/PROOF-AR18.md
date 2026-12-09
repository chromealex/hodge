# PROOF-AR18 — Simultaneous geometric quotients and Nagell–Ljunggren restrictions

## 1. Exact quotient form

Use AR17's strict split descent: original primitive nonunit Beal terms X+Y=Z=P Q, coprime P,Q>1, new terms F X,Y,Q, F>1 an integral rational power of P, and (F+1)X=(P+eps)Q, eps in {-1,+1}. For eps=+1 require Q<X. All original and new terms have maximal power depths >=3. Let K be the primitive integer root of P, P=K^h,F=K^j, h,j>=3, and c=g(Z), so c divides h and g(Q). Power preservation requires gcd(j,g(X))>=3. Set D=gcd(K^h+eps,K^j+1). Coprimality of X,Q gives exactly
 X=(K^h+eps)/D, Q=(K^j+1)/D, Y=(K^(h+j)-eps)/D.
The last equality follows from Y=P Q-X. Conversely these formulas yield primitive original and transformed additive triples provided X,Q,Y>1, the appropriate height condition and all power conditions hold. Indeed gcd(X,Q)=1 by construction, both are coprime to K, and gcd(Y,X Q K)=1 by Y=P Q-X. This parametrizes the specified descent branch, not arbitrary Beal triples.

Put d=gcd(h,j), m=h/d, n=j/d, W=K^d. Then gcd(m,n)=1. Exactly:
 D=W+1 if n is odd and eps=(-1)^(m+1);
 D=gcd(2,K+1) otherwise.
Proof: modulo D the unit W satisfies W^m=-eps and W^n=-1. By Bezout W is congruent to either 1 or -1. If D>2, the second relation forces W=-1, n odd, and eps=(-1)^(m+1). Conversely under these parity conditions W+1 divides both binomials and D divides W+1. In the incompatible case D divides 2, and both binomials are even exactly when K is odd.

## 2. Small gcd and identical exponents

D=1 is impossible by Mihailescu's theorem: P and X=P+eps would be consecutive perfect powers both of depth>=3; 8 and 9 do not both have that depth.
If h=j, eps=+1 gives X=Q=1; eps=-1 gives D<=2. D=1 is excluded above, and D=2 makes X and Q consecutive, again impossible. Thus h!=j in a genuine descent.
D=2 with h!=j is NOT generally excluded. Its necessary conditions are three simultaneous half-binomial power equations from section 1.

## 3. Large gcd branch and classical signed Nagell–Ljunggren theorem

Suppose D=W+1. Define R_t(W)=|((-W)^t-1)/(-W-1)|=(W^t-(-1)^t)/(W+1). Then
 X=R_m(W), Q=R_n(W), Y=R_(m+n)(W),
with n odd and m,n coprime. Since X,Q>1, m>=2,n>=3. For eps=+1 both indices are odd and Q<X iff n<m: R_t is strictly increasing for t>=2, since W^(t+1)-W^t>2 for W>=2,t>=2. At W=2 the first two values coincide (both 1); no strict monotonicity at index 1 is needed. For eps=-1, m is even.

We use Proposition 1 and Theorem 2 of M. Bennett and A. Levin, The Nagell–Ljunggren equation via Runge's method, Monatsh. Math. 177 (2015), 15–31, DOI 10.1007/s00605-015-0748-1; arXiv:1312.4037, pp.1–2. Proposition 1: a solution (x^t-1)/(x-1)=y^e with |x|,|y|>1,t>2,e>=2 outside the four listed exceptions has e odd, least prime divisor of t>=5, |x|>=10000, and some prime divisor of x congruent to 1 mod e. Theorem 2 gives Omega(t)<=3 counting multiplicities. For x=-W the only listed exception is W=19,t=3,y=7,e=3. Respect the sign: R_t is the signed quotient for odd t, but its negative for even t. For even t and odd e take y negative. For even t and even e this conversion is invalid and no exclusion is inferred by that route.

Apply the theorem first to Q=R_n(W) with odd n>=3 and e=g(Q)>=3. Its exceptional possibility W=19,n=3,Q=343 would force K=19,d=1 since 19 is prime. Since c=g(Z)>=3 divides g(Q)=3, c=3, hence 3 divides h=d*m=m, contradicting gcd(m,n)=1. Thus Q is nonexceptional: W>=10000, g(Q) is odd, every prime dividing n is >=5, Omega(n)<=3. Also c is odd since it divides g(Q).

Exclude m=2: X=W-1, and c divides h=2d, with c odd, so c divides d. Therefore W=K^d and X=W-1 have depth>=3; Mihailescu forbids this. Hence m>=3.

All three quotients now have indices>2 and W>=10000, so none can be an exceptional signed Nagell–Ljunggren solution. Exactly one of m and m+n is even. For each odd index t the corresponding maximal depth is odd, all prime divisors of t are >=5, Omega(t)<=3, and W has a prime divisor congruent to 1 modulo that depth. For the even index t, if the corresponding maximal depth has any odd prime divisor e, write R_t=J^e and use the negative root -J in the signed equation. Proposition 1 forces every prime divisor of t>=5, a contradiction. Hence the even-index quotient has maximal depth a power of 2, necessarily at least 4. We do NOT assert the bound Omega(t)<=3 for that even-index quotient: its sign prevents application at an even exponent.

Consequently:
- eps=-1: m even, g(X) a power of 2 >=4, g(Y) and g(Q) odd. Since gcd(g(X),j)>=3, 4 divides j; as n odd, 4 divides d. Moreover X=R_m(W)=-1 mod W, and X is a square. Thus every odd prime dividing K is 1 mod 4, and K cannot be even (otherwise 4 divides W, contradicting X=-1 mod 4).
- eps=+1: m,n odd with n<m, g(X) and g(Q) odd, g(Y) a power of 2 >=4. Since Y=-1 mod W is a square, every odd prime dividing K is 1 mod 4; if K even, v2(W)<=1 and hence d=1,v2(K)=1. In this last case K=14 mod16: m+n>=8, so W^(m+n)=0 mod16 and Y=1 mod16 (odd fourth power), whence W+1=-1 mod16 from the quotient equation.

In particular the large-gcd branch is impossible when both original leg maximal depths are odd. This restricts the proposed descent, not Beal counterexamples with odd depths themselves. Remaining large-gcd cases including even-index absolute geometric quotients are not settled. Nor is the D=2 branch.

## 4. Status and literature

Actual web screen 2026-12-09: Nagell–Ljunggren negative bases and even indices; geometric sums that are perfect powers; generalized Fermat binomial equations. Verified the first two pages of https://arxiv.org/pdf/1312.4037 against paper images, including sign and exception hypotheses of Proposition 1 and Theorem 2. Related: Y. Bugeaud and P. Mihailescu, On the Nagell–Ljunggren equation, Math. Scand. 101 (2007), 177–183; R. Schoof, Catalan's Conjecture, DOI 10.1007/978-1-84800-185-5. Established theorems are credited, not claimed original. The combined three-quotient parametrization and its consequences in the AR17 setting are recorded as PRIORITY UNRESOLVED; no exhaustive prior-art audit or independent review. No new unconditional Beal signature and no universal descent. Mac BNF untouched.

Reproduce node beal-search/verifyAR18.mjs. Exact BigInt tests cover gcd/quotient identities, height equivalence on ordinary examples, and congruence prerequisites. They do not prove the cited literature theorems or exhibit an actual Beal counterexample.
