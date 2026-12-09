# PROOF-AR06 — Prime-support budget and exact common-exponent branch of adaptive descent

Let the AR04 output be (d,mx+d,mx+2d) with d>1 odd, gcd(x,d)=gcd(m,d)=1, d|N=y-x, g=N/d, gm>=2. A genuine output has d a perfect power of exponent >=3 and mx+d=B^q, mx+2d=C^r with q,r>=3 and B,C>1. Then B,C coprime. Put k=gcd(q,r), U=B^(q/k), V=C^(r/k). Hence d=V^k-U^k, gcd(U,V)=1 and V>U>=2. For positive integers omega counts distinct prime factors and Omega counts with multiplicity; both are 0 at 1.

## 1. Prime-support budget (classical factorization consequence)
For every odd positive difference d=V^k-U^k, coprime V>U>=1, k>=1, we have
 omega(d)>=omega(V-U)+Omega(k).
Proof. Take a chain of divisors 1=k0,k1,...,kt=k, where ki/ki-1=li is prime and t=Omega(k). Let A=V^ki-1, T=U^ki-1, E=A-T, Q=(A^li-T^li)/(A-T). All E,Q are odd and A,T coprime. If an odd prime P divides both E and Q, then Q=li*T^(li-1) mod P, so P=li; by odd-prime LTE its valuation in Q is exactly 1. Thus the product of prime powers of Q supported on E is at most li (also when li=2, when there are no shared primes). But Q=sum_{j=0}^{li-1} A^(li-1-j)T^j > li because A>T>=1. Therefore Q has at least one prime not dividing E. Each chain step introduces a new distinct prime, proving the inequality. QED.
In particular, gcd(q,r) has at most omega(d) prime factors with multiplicity. This is a necessary condition on actual outputs, not on AR05's relaxed compression. The argument is elementary and closely related to classical primitive divisor theory; no originality asserted for this lemma alone.

## 2. Single-prime support: complete classification of shared exponents
Assume d=P^a for an odd prime P, a>=3, and k>1. Section 1 implies k is prime and V-U=1. Write k=l. The quotient V/U mod P has exact multiplicative order l: its lth power is 1, but it is not 1 because V-U=1. Thus l|P-1 (and P!=l). If l=2, q,r even and >=4, so U,V themselves are nontrivial perfect powers. Mihailescu forces U=8,V=9, giving d=17, contrary to a>=3. Hence l is odd and >=3. If both q/l and r/l exceed 1, the same theorem forces U=8,V=9, q=3l,r=2l, and d=9^l-8^l. This last necessary case is not asserted impossible. If l divides a, Fermat's Last Theorem excludes d=P^a=V^l-U^l. Consequently l does not divide a. These are restrictions on genuinely shared exponents; no restriction on the coprime-exponent case is claimed.

## 3. Exact adaptive coupling and residue obstruction
For arbitrary k>1, the identity
 mx=2U^k-V^k
 implies that 2 is a kth power in (Z/xZ)^* when x>1: U,V are units modulo x because gcd(x,d)=1. (If x=1 the condition is vacuous.) AR04 requires x odd. For each odd prime S with S^h exactly dividing x, set phi=S^(h-1)(S-1). The cyclic structure of units mod S^h gives the equivalent local criterion
 2^(phi/gcd(k,phi))=1 mod S^h.
These local criteria together are equivalent to existence of a unit kth root of 2 modulo x by CRT, but NOT to existence of output roots or of descent. Additionally, if S^b|k for b>=1, raising a root to k(S-1) and applying LTE to its (S-1)st power shows
 v_S(2^(S-1)-1)>=min(h,b+1).
Indeed the root raised to S-1 is 1 mod S by Fermat, and its kth power is 1 mod S^(b+1); it equals 2^(S-1) mod S^h. For an original perfect-power x, every h>=3, hence a shared exponent containing a prime S|x forces S to be a base-2 Wieferich prime. No assertion that such primes never occur.

If mx is itself a kth power for k>=3, then mx,V^k,U^k form the primitive nonconstant arithmetic progression mx+V^k=2U^k, excluded by Darmon-Merel (including the classical small-exponent cases). In particular for m=1, a shared divisor k>=3 of the input power exponent of x and both output exponents cannot occur. This is an application of an established theorem, not an original proof.

## 4. Exact parameter elimination for the genuine single-prime, shared-exponent branch
Given a primitive input x<y with even term divisible by 8, and fixed odd prime power d=P^a|y-x, a>=3, the AR04 family contains a genuine strict descent with this d and with a shared exponent >1 IF AND ONLY IF the following finite algebraic criterion succeeds:
 (i) x odd, d<y-x;
 (ii) choose an odd prime l|P-1 with l not dividing a;
 (iii) find an integer U>=2 satisfying (U+1)^l-U^l=d;
 (iv) E=2U^l-(U+1)^l>0, x|E, and (U+1)^l<x+y.
The prime-power difference function in (iii) is strictly increasing on positive integers by the binomial expansion, so U, if present, is unique for each l. Its range is bounded since d>=l*U^(l-1); it can be found by exact integer bisection without enumerating m. The modular conditions of section 3 may be used before finding U.

Necessity follows from sections 1-3 and AR04. For sufficiency set m=E/x, g=(y-x)/d. Then gcd(E,d)=gcd(U^l,d)=1 (because gcd(U,U+1)=1), so gcd(m,d)=1; g>=2, gm>=2. The normalized map is valid, and mx+d=U^l, mx+2d=(U+1)^l. These and d=P^a are powers of exponent >=3, with primitive positive additive output and strictly smaller height. Thus the criterion is EXACT for existence in this branch, not merely a local necessary filter. It does not show success for any hypothetical counterexample, nor exclude the shared-exponent branch altogether. It does not classify multi-prime d or coprime q,r, and does not assume AR05's relaxed compression preserves global powers. The new research candidate is the combined adaptive parameter-elimination criterion and residue coupling, NOT the classical LTE/Catalan/FLT/Darmon-Merel statements or the standalone support inequality.

## 5. Prior-art screen and limitations
2026-12-09 queries: difference of powers prime power coprime integers x^n-y^n prime power lifting exponent consecutive bases; Zsigmondy theorem difference powers primitive prime divisor coprime a b prime power; lifting the exponent lemma odd prime difference powers valuation; Darmon Merel x^n+y^n=2z^n arithmetic progression perfect powers theorem; Mihailescu Catalan consecutive perfect powers 8 9 survey.
Related sources: Pongsriiam, JIS 24 (2021), article 21.10.1, Lemma 2 https://cs.uwaterloo.ca/journals/JIS/VOL24/Pongsriiam/pong23.pdf ; Seraj, Rigorous Elementary, chapter 13 (LTE and Zsigmondy) https://www.math.aau.at/OeMO/Downloads/datei/1207/download ; Schoof, Catalan's Conjecture, https://doi.org/10.1007/978-1-84800-185-5 ; Darmon–Merel, https://doi.org/10.1515/crll.1997.490.81 . The individual tools are classical. The specific combined AR04 branch-elimination criterion was not identified in this limited search; PRIORITY UNRESOLVED. No full-literature audit, no independent peer review, no new Beal signatures solved and no proof of Beal.

Reproduce: node beal-search/verifyAR06.mjs. Tests are bounded regressions of integer identities and local criteria, not a proof of global existence.
