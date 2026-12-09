# PROOF-AR26 — Quadratic ideal order and simultaneous Lehmer primitive-support budget

## 1. Scope and exact reduction

Consider a hypothetical primitive Beal sum A^p+B^q=2^r, with p,q odd, p,q,r>=3 and A,B>1 coprime odd. Write A=a u^2, B=b v^2 with a,b squarefree positive odd. Work with a,b>1; square bases would put a powered term in the square branch discussed in AR25. Define x=a^((p-1)/2)u^p, y=b^((q-1)/2)v^q. Then
 a x^2+b y^2=2^r, gcd(ax,by)=1,
 x,y odd, a+b=0 mod8, ab=7 mod8.
The last congruences follow from odd squares being 1 modulo 8. Conversely, recovering a Beal solution from this conic requires both a x^2 and b y^2 to have the prescribed power depths; a conic solution alone is not sufficient.

## 2. Exact class-order representation (known least-solution theory)

Let K=Q(sqrt(-ab)), with ring of integers O=Z[(1+sqrt(-ab))/2] since its squarefree discriminant is -ab=1 mod8. The prime 2 splits as mathfrak p*bar(mathfrak p). Set mathfrak a=product of the ramified prime ideals above primes dividing a, so norm(mathfrak a)=a and mathfrak a^2=(a). Let n=r-2 and alpha=(a x+y sqrt(-ab))/2 in O. Its norm is a*2^n. Its odd-prime ideal factors are exactly mathfrak a, by the norm and ramification. Since alpha+bar(alpha)=ax is odd, at most one prime over 2 divides alpha: divisibility by both would imply alpha belongs to (2) and its trace is even. By conjugating if needed,
 (alpha)=mathfrak a*mathfrak p^n.

The class [mathfrak a] has exact order 2, not 1. If principal, a generator of norm a has the form (z+w sqrt(-ab))/2 with integer z,w. Then z^2+ab w^2=4a, so a|z by squarefreeness, giving a(z/a)^2+b w^2=4. Both nonzero terms would sum to at least 6; if one vanishes the other cannot be 4 because a,b are odd squarefree >1. Contradiction.

Write m=ord([mathfrak p]) in Cl(O). The ideal relation yields [mathfrak p]^n=[mathfrak a] of exact order 2, hence m is even and n=m/2 mod m, since a cyclic group of even order has a unique order-two element. In particular with n0=m/2 we have
 r-2=n0*k with positive odd k,
 v2(m)=v2(r-2)+1, and m divides the class number.
The class relation also shows mathfrak a*mathfrak p^n0 is principal. A generator alpha0 of norm a*2^n0 has the form (a x0+y0 sqrt(-ab))/2, because a divides its trace by the norm identity. Its coefficients x0,y0 are odd (otherwise it is divisible by 2, using the norm), nonzero (otherwise its ideal is fixed by conjugation), and coprime (a common odd prime contradicts the power-of-two equation). Up to conjugation and a common sign there is a unique such generator, since ab>=15 and the units of O are +/-1. Thus x0,y0 can be taken positive with orientation selected accordingly; they satisfy a x0^2+b y0^2=2^(n0+2). For any odd k>=1, alpha0^k/a^((k-1)/2) generates mathfrak a*mathfrak p^(k*n0); this integral ideal proves integrality of the element. Conversely any solution with the chosen prime orientation differs from that generator by a unit. Consequently, with independent signs and the appropriate conjugation, the positive coordinates x,y are the absolute values of the coefficients in
 (x sqrt(a)+y sqrt(-b))/2 = ((x0 sqrt(a)+y0 sqrt(-b))/2)^k.
Here the equation with positive signs is understood up to signs on the coordinates, not literally for every k. This recovers the classical least-solution theorem (Li, arXiv:1304.3530, Lemmas 2.13–2.15). The ideal-order interpretation and elementary norm argument are given for reproducibility, not asserted as original.

## 3. Simultaneous primitive-support budget

Put alpha'=(x0 sqrt(a)+y0 sqrt(-b))/2 and beta'=conjugate(alpha'). These are algebraic integers: they satisfy a monic quadratic with coefficients in the algebraic integers, since their sum is x0 sqrt(a) and product is 2^n0. Both (alpha',beta') and (alpha',-beta') are Lehmer pairs: the squared sums are a*x0^2 and -b*y0^2 respectively, odd and coprime to their products +/-2^n0. Neither ratio is a root of unity because alpha'/beta'=alpha0/bar(alpha0) has nonzero valuation at mathfrak p, and negation does not change this property. The excluded discriminant factor (alpha'^2-beta'^2)^2 is -ab*x0^2*y0^2 for both pairs.

For odd k the Lehmer numbers satisfy exactly
 |L_k(alpha',beta')|=y/y0,
 |L_k(alpha',-beta')|=x/x0.
By the primitive divisor theorem of Bilu, Hanrot and Voutier (BHV), each Lehmer number of index j>30, or prime j>13, has a primitive prime divisor, meaning a prime not dividing the discriminant factor or any earlier sequence term. For odd positive j|k, L_j divides L_k: the quotient is the symmetric geometric sum in alpha'^j,beta'^j of even total degree (k/j-1), hence a rational algebraic integer, by expressing it in the squared sum and product. The same proof applies to the second pair.

Define J(k)={j|k : j>30 or j is prime >13}. For each j in J(k), a primitive divisor of L_j(alpha',beta') is a prime dividing y but not ab*x0*y0. Primes from different j are distinct by the definition of primitive divisor. Since y=b^((q-1)/2)v^q, each such prime divides v but not b and therefore has positive EVEN valuation in B=b v^2. The analogous argument on (alpha',-beta') forces distinct primes of positive even valuation in A. The primes obtained on the two sides are disjoint because gcd(A,B)=1.

Let E(T) count primes l with v_l(T)>0 even. We have the simultaneous necessary condition
 E(A)>=|J(k)| and E(B)>=|J(k)|.
In particular if k>30 then BOTH bases contain a prime of positive even valuation, outside their respective squarefree kernels. If either base has no such prime, k<=29 (k odd), and k cannot have any prime divisor >13. These bounds involve the least-norm multiplier, NOT p,q or r directly. The quantitative two-sided budget is the research candidate; BHV, the least-solution theory and divisibility of Lehmer sequences are classical. It does not bound k when E(A),E(B) are unrestricted.

## 4. Stronger known-result application for a uniform odd power of a squarefree base

If B=b^s for odd s>=1, the conic becomes a*x^2+b^M=2^(n+2), M=s*q odd >=3, with coprime odd a,b>1. Jianghua Li's Lemma 3.1 (arXiv:1304.3530v1, printed p.7) lists every solution with odd M, distinguishing multiplier k of the least solution. Among the listed k>1 cases, only four have M>=3:
 (a,b,x,M,n,k)=(5,3,19,5,9,9), (3,5,1,3,5,5),
 (11,5,19,3,10,5), (13,3,1,5,6,3).
All have a*x^2 of maximal power depth 1 (the prime a has valuation 1). The other k>1 cases in that lemma have M=1. Hence none is a Beal solution and k=1 is necessary in this subfamily. Swapping A,B gives the same conclusion for a uniform odd power of a squarefree A. In particular it holds if either base is squarefree. This is a direct application of a published line of results, not claimed original. The classification is used as stated in the accessible preprint, with the published article metadata checked; no independent proof of the classification or full comparison with the final typeset article is claimed.

When k=1 the original solution is already the least primitive conic solution, and no exponent extraction of this kind decreases it. The conic reduction has not forced a contradiction even in the squarefree-base case. It provides exact global class-order and prime-support restrictions rather than a universal descent. The dyadic-leg orientation needs separate treatment (real quadratic fields); nothing here resolves that orientation.

## 5. Prior art and status

J. Li, On the number of solutions of the generalized Ramanujan-Nagell equation D1 X^2+D2^M=2^(N+2), Quaestiones Mathematicae 41 (2018), 149–163, DOI 10.2989/16073606.2016.1259186; accessible preprint https://arxiv.org/pdf/1304.3530, printed pp.4,7 inspected as PDF images 2026-12-09. Y. Bilu, G. Hanrot, P.M. Voutier, Existence of primitive divisors of Lucas and Lehmer numbers, J. Reine Angew. Math. 539 (2001), 75–122. For the precise BHV theorem and primitive-divisor definition (including prime indices >13), see V. Patel, A Lucas-Lehmer approach to generalised Lebesgue-Ramanujan-Nagell equations, DOI 10.1007/s11139-021-00408-9, section 2/Theorem 2, PDF page inspected: https://pure.manchester.ac.uk/ws/portalfiles/portal/199221203/Patel2021_Article_ALucasLehmerApproachToGenerali.pdf. Li already uses one Lehmer sequence to exclude primitive divisors under a single fixed-power condition; do not claim that approach new. The simultaneous count across all eligible divisors and both coordinates in section 3 is recorded as PRIORITY UNRESOLVED; no exact priority comparison was established by the preliminary searches, and it may be a routine consequence known elsewhere. No exhaustive audit, no independent review, no new unconditional solved unrestricted Beal signature, no proof of Beal.

Reproduce node beal-search/verifyAR26.mjs. Finite exact BigInt checks compare least conic exponents to norm searches, verify both Lehmer recurrences and distinct primitive support on selected ordinary conic sequences, and check Li's four exceptions. These are regressions, not proofs of BHV or Li's theorem, and not Beal counterexamples. Mac BNF untouched.
