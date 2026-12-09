# PROOF-AR32 — Removing single-prime support in the unramified dyadic branch

## 1. Exact factor split
Let A,B>1 be coprime odd integers, p,q distinct odd primes, r>=3, A^p+B^q=2^r, and p|r. Set U=2^(r/p), d=U-A>0 and Q=(U^p-A^p)/d. Then gcd(d,Q)=gcd(d,p) and if p|d then v_p(Q)=1 by LTE. Also Q>p since A>1 and U>A. Thus p|d iff p|B (if p divides Q, reduction modulo p using Fermat gives p|d, since Q=(U^p-A^p)/(U-A) and Q mod p=(U-A)^(p-1)). Unique factorization gives exactly:
- if p does not divide B, d=V^q, Q=W^q, B=VW with gcd(V,W)=1;
- if p divides B, d=p^(q-1)*V^q, Q=p*W^q, B=p*V*W, with p not dividing W, gcd(V,W)=1.
V>=1 and W>1 in both. The p-adic valuation of V need not vanish in the second case. Every prime l|W is 1 mod 2p: l is odd, l!=p, and U/A has exact order p modulo l since l divides Q but not d. These factorizations and order claims are classical.

## 2. Unconditional exclusion with p<q and p not dividing B
In the first case B^q=U^p-(U-V^q)^p = V^(pq) mod U, so B=V^p mod U by injectivity of the odd qth power on units modulo a power of 2. Since B<U^(p/q) and V^q<U, also V^p<U^(p/q). For p<q both positive representatives are <U; thus B=V^p. But A=U-V^q>0 and U^p>A^p+(V^q)^p, contradiction. Consequently for any primitive Beal dyadic sum with p<q and p|r, necessarily p|B, regardless of the support size of B. In particular its B has at least two distinct prime divisors (p and any prime of W). This extends AR31's single-prime support exclusion; it does not exclude the ramified case. No reduction if p does not divide r is proved.

## 3. Fixed-label effective bound with arbitrary gap in the unramified case p>q
Put d0=floor(p/q), k=d0+1 and let T(t)=sum_{i=0}^{d0} (-1)^i binom(p/q,i)t^i. By formal power series comparison in the identity (1-t)^(p/q)^q=(1-t)^p, the denominators are odd: the recursion for each new coefficient divides only by q after operations on earlier coefficients. Choose the positive common denominator C (odd), P(t)=C*T(t) with integer coefficients P_i. Define S=C+sum |P_i|. As in AR31, P(t)^q-C^q(1-t)^p is divisible by t^k, and k<=p.

Now let d=V^q (the actual gap), which is odd and coprime to U. The polynomial
 J(U,V)=sum_{i=0}^{d0} P_i U^i V^(p-qi)
 is integral, because p-qi>=1. Working modulo U^k, V is invertible, and the formal congruence at U/V^q gives J(U,V)^q = C^q B^q mod U^k. Both sides come from odd bases and the qth-power map is injective on the unit group, so
 C B = J(U,V) mod U^k.
Since V^q<U, each monomial U^i V^(p-qi)<U^(p/q), and B<U^(p/q). Consequently |C B-J(U,V)|<S U^(p/q). If U>S^q this is <U^k, using k-p/q>=1/q. Therefore C B=J(U,V) exactly as integers.

Let F(t)=t^p-(t-1)^p and G(t)=C^q F(t)-P(t)^q. It is not the zero polynomial: deg F=p-1, and deg P^q=q*d0<=p-1; equality of degrees would require the rational leading coefficient of T to have qth power equal to the prime p, impossible. Write G(t)=t^j H(t), where H is integral and H(0)!=0. From C B=J(U,V) and B^q=V^(pq)*F(U/V^q), we obtain G(U/V^q)=0 and hence H(U/V^q)=0. The rational root is in lowest terms, since U is a power of two and V odd. The rational root theorem implies U divides H(0), so U<=2^v2(H(0)). Combining both cases yields the explicit uniform-in-gap bound
 U <= W(p,q) = max(S^q, 2^v2(H(0))).
This depends ONLY on p,q, not on V or the factorization of B. Hence r<=p*floor(log2 W). Given these fixed labels, checking finitely many powers U=2^s and odd V>=1 with V^q<U-1 suffices to decide the entire unramified branch. The method is a fixed-label bound, not a practical polynomial-time algorithm for arbitrarily large labels, and gives no bound in the ramified branch.

## 4. Ramified constraints and limitation
If p|B, d=p^(q-1)*V^q and Q=p*W^q. W>1 and its prime divisors are 1 mod 2p. In particular U>d>=p^(q-1), so 2^r>p^(p*(q-1)), and B>=p*(2p+1). These are elementary necessary conditions only. The truncated root construction in section 3 used the exact qth power d=V^q; it cannot be transferred to this branch by simply ignoring the factor p^(q-1). This stage also does not remove p|r.

## 5. Prior art and status
Actual searches 2026-12-09 concerned generalized Fermat cyclotomic factorization and perfect-power quotients. Related sources: Bennett, Mihailescu and Siksek, The Generalized Fermat Equation (2016), https://personal.math.ubc.ca/~bennett/BeMuSi-Springer-2016.pdf ; Bugeaud and Mihailescu, On the Nagell-Ljunggren equation, Math. Scand. 101 (2007), 177-183; Chen and Mihailescu, New Conditions on the Nagell-Ljunggren Equation, Chinese Ann. Math. B 47 (2026), 389-412, DOI 10.1007/s11401-026-0018-7. The latter abstract treats the integer-base quotient (x^p-1)/(x-1); it cannot be invoked directly for arbitrary homogeneous quotient Q here. No claim is made to have examined its full proof. Classical factorization, LTE, formal roots and rational root theorem are known. The combined modular reconstruction with a variable qth-power gap and rational-root numerator bound (section 3), and its application with section 2, are candidates PRIORITY UNRESOLVED. Searches are preliminary, no exhaustive audit or independent review.

This is not a new unconditional unrestricted Beal signature exclusion or universal contradiction; the case p|B, p not dividing r, and nondyadic branches remain open. No extension of the discriminant sweep. Mac BNF untouched.

Reproduce node beal-search/verifyAR32.mjs. Exact BigInt regression compares factor identities, modular reconstruction for varying gaps, and all candidates within the proven bound for distinct odd prime labels <=13. No actual Beal counterexample asserted.