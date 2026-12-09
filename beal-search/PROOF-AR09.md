# PROOF-AR09 — Dyadic midpoint exponent fusion and global factor coupling

## 1. Exact fusion of two global power conditions

For positive even W, let W=2^t J with J odd, t>=1. Fix exponents q,r>=2. Both W and 2W are respectively qth and rth powers iff q|t, r|(t+1), and J is an lcm(q,r)th power. In particular gcd(q,r)=1 is necessary, so the odd part is a qrth power. Conversely W=2^t K^(qr), K odd, q|t, r|(t+1), suffices, including K=1. This follows by comparing all prime valuations. This elementary identity is not claimed original.

In AR04 with m=1,g=2, x<y, d=(y-x)/2 odd, x,y odd and gcd(x,d)=1, we have y=x+2d, W=x+d, z=x+y=2W. The output is (d,W,y). For a hypothetical genuine descent all five terms x,y,z,d,W are perfect powers of depth>=3. In particular W,z even, so t>=3. The output is strictly smaller because y<z. Section 1 fuses the original z and transformed W power requirements exactly, without invoking any finite-local surrogate.

## 2. Shared input exponent and prime-power difference

Assume x=A^p>1, y=B^s, p,s>=3, d=P^a for odd prime P and a>=3, and k=gcd(p,s)>1. Write x=U^k, y=V^k with coprime odd integers V>U>=3. Since V^k-U^k=2P^a has 2-adic valuation 1, k cannot be even (odd squares are 1 mod 8). For odd k use a chain of prime-factor steps as in AR06, but track only ODD primes: at each step quotient Q=(L^ell-M^ell)/(L-M) is odd, because ell is odd and L,M odd. Any shared odd prime is ell, and LTE gives v_ell(Q)=1 if ell divides L-M. As Q>ell, at least one new odd prime is introduced. Hence omega_odd(V^k-U^k)>=omega_odd(V-U)+Omega(k). The left side is 1, so k is an odd prime, V-U has no odd prime divisor. Odd-exponent LTE at 2 (or the odd quotient) gives v2(V-U)=1; thus V-U=2. Put S=(U+V)/2=U+1, an even integer >=4. We obtain the exact global representation
 x=(S-1)^k, y=(S+1)^k,
 d=D_k(S)=((S+1)^k-(S-1)^k)/2,
 W=S*Q_k(S), Q_k(S)=((S+1)^k+(S-1)^k)/(2S).
Both D_k and Q_k are integer polynomials in S^2; D_k has constant 1 and Q_k has constant k. Q_k is odd, >k, and gcd(D_k,S*Q_k)=1 (because gcd(S-1,S+1)=1 for even S, and W+d=y, W-d=x). Since P divides V^k-U^k but not V-U, V/U mod P has exact order k, so k|P-1.

## 3. Coupling all three original powers with the transformed power

Suppose also W is a qth power and z=2W is an rth power, q,r>=3. Put L=qr. Section 1 gives gcd(q,r)=1 and t=v2(W)=v2(S) with q|t,r|(t+1). The prime k cannot divide r by Fermat's Last Theorem applied to x+y=z. It cannot divide q by AR08: if k divided q, both adjacent exponent gcds for x,W,y would exceed 1, contrary to prime-power gap rigidity. Thus gcd(k,L)=1.

Since Q_k(S)=k mod S^2, gcd(S,Q_k(S))=gcd(S,k). If k divides S, odd-prime LTE applied to V^k+U^k with V+U=2S gives v_k(Q_k)=1. If k does not divide S, Q_k is coprime to S and k need not divide Q_k (in fact Q_k(S)=S^(k-1) mod k by the binomial theorem, so k does not divide Q_k). Comparing odd valuations of W=S Q_k, which must be multiples of L, yields the following exhaustive exact alternatives:
 A. k does not divide S: S=2^t F^L, Q_k(S)=G^L, F,G positive odd, gcd(F,G)=1, k coprime to F G.
 B. k divides S: S=2^t k^b F^L, Q_k(S)=k G^L, F,G positive odd, gcd(F,G)=1, k coprime to F G, b>=1, L divides b+1.
Conversely either alternative with q|t,r|(t+1) gives W a qth power and z an rth power. This converse is only for those two power conditions; it does not force D_k(S) to be a prime power of depth>=3. The factor-coupled identities involve the original x,y,z and the transformed W simultaneously and are not just congruences.

In both alternatives G>=3 because Q_k>k and G odd. Also Q_k(S)<(S+1)^(k-1): the sum (S+1)^k+(S-1)^k is strictly less than [(S+1)+(S-1)](S+1)^(k-1). Consequently
 (S+1)^(k-1)>3^L in A,
 (S+1)^(k-1)>k*3^L in B.
In B, b>=L-1 and S>=2^t*k^(L-1). In A, if L is even then G^L=1 mod 8, and t>=3 implies Q_k(S)=k mod 8, so k=1 mod 8. Also D_k(S)=1 mod S^2; in particular P^a=1 mod 8. These are exact global restrictions and necessary inequalities, not contradictions for all S.

## 4. Scope and research assessment

The result targets m=1,g=2,d an odd prime power, and a shared original exponent k>1. It is not a reduction of arbitrary Beal counterexamples into this branch and does not prove that a suitable d exists. For g=2 the dyadic fusion applies without the shared-exponent or prime-power assumptions, but the polynomial factor split requires them. This is exponent amplification (odd-part exponent L=qr), not a strict descending map on exponent labels. No new unconditional Beal signature solved, no universal descent, no Beal proof.

Prior-art screen 2026-12-09: queries 'perfect powers twice perfect power consecutive valuations x and 2x simultaneous powers generalized Fermat arithmetic progression unlike powers prime power gap', 'difference powers odd bases v2 difference prime power LTE sum consecutive odd powers average generalized Fermat'. Related L. Hajdu, Powerful arithmetic progressions, DOI 10.1016/S0019-3577(09)00012-3; Bennett and Siksek, Differences between perfect powers: The Lebesgue-Nagell equation, DOI 10.1090/tran/8734; Bennett, Bruin, Gyory and Hajdu, Powers from products of consecutive terms in arithmetic progression, DOI 10.1112/S0024611505015625. These concern adjacent Diophantine problems; the search is preliminary and does not establish priority. Classical prime valuation fusion and LTE are not claimed original. The combined AR04 midpoint factor coupling and resulting global constraints are recorded as PRIORITY UNRESOLVED. Independent review absent.

Reproduce node beal-search/verifyAR09.mjs. Exact BigInt regressions include synthetic controls, not actual Beal counterexamples.
