# PROOF-F54 — published seventh-power theorem and the remaining characteristic-seven placement

## Scope and main outcome

Keep the own-characteristic support hypotheses of F37, but now take (p,q)=(31,7) and weight q+1=8, i.e. 7 does not divide v_7(ABC). In full: signed nonzero pairwise coprime A+B+C=0, A an exact 31st power, B an exact seventh power, C an exact rth power for a distinct prime r>=5, 31|A, R_31={L}, R_7={31}, with L an odd prime on B. The residual support definition and F13 tame criterion are inherited. No bound on L, bases or r is imposed.

This stage excludes the entire placement 7|A in this weight-eight pair, across all even-leg positions. The placement 7|B is impossible by definition of weight eight. Only 7|C remains; we derive a uniform parity restriction and a six-prime certificate reducing its relaxed 7812 coefficient profiles to 2521. No full weight-eight directed pair or unrestricted Beal signature is closed.

## 1. Existing published theorem

Billerey, Chen, Dieulefait and Freitas, On Darmon's program for the Generalized Fermat equation, II, Math. Comp. 94 (2025), 1977–2003, DOI 10.1090/mcom/4012; arXiv:2308.07062v2 (revised 23 January 2024), Theorem 1.4(1), gives the following unconditional result: for n>=2 a nontrivial primitive solution of x^7+y^7=z^n cannot have both x,y odd or have 7 dividing x+y. The conditions are alternatives. The exact theorem statement was checked in the author's arXiv HTML version (https://arxiv.org/html/2308.07062v2, section 1); the published bibliographic record was also checked at https://doi.org/10.1090/mcom/4012. The publisher full text was inaccessible in this session. We rely on this published result rather than claim a new proof of its Hilbert modular computations. We do not use its conditional asymptotic corollary.

## 2. Eliminate 7|A in weight eight

The weight condition means 7 divides exactly one term and its valuation is nonzero modulo 7. If 7|B, its valuation is a multiple of 7 since B is a seventh power, contradicting the condition.

Assume 7|A. Then 7 does not divide B or C. Because C is prime to 31 and L and has no factor 7, every odd prime valuation of C is divisible by both 31 and 7 by the support criterion. Thus if C is odd it is a signed exact 217th power. If C is even it equals 2^d*w^217 with d>0 and w odd. These conclusions hold for every third exponent r.

If C is an exact seventh power, write C=z^7, B=b^7, -A=a^31 (absorbing the sign into a). Then b^7+z^7=a^31 and 7|a. Hence b+z=0 mod7, and Theorem 1.4(1) applies, regardless of which leg is even. All terms are nonzero and the bases pairwise coprime by hypothesis.

The only other possibility is C even with 7 not dividing d. Then A is odd, and its seventh-power coefficient is 31^t*7^k, with t= v_31(A) mod7 nonzero by R_7={31} and k=v_7(A) mod7 nonzero by weight eight. All other odd valuations of A are multiples of 7. Thus all hypotheses of the F53 standalone theorem hold. F53 excludes the equation independently of r. Combining these cases, 7|A is impossible in the entire specified weight-eight pair. This reduction uses a theorem from the literature and F53, not a new bounded sieve.

## 3. Exact remaining placement 7|C

We must have 7|C and k=v_7(C) mod7 in {1,...,6}. Put t=v_31(A) mod7 in {1,...,6}. If A is even, write e_A=v_2(A); otherwise set e_A=0. Since A is a 31st power, 31|e_A. The support criterion implies its seventh-power-free coefficient is 31^t*2^(e_A mod7). Both A and B are 7-units. Since C is a perfect power with exponent r>=5, its 7-valuation is at least 5, so A=-B mod49. Let F_7(u)=(u^6-1)/7 mod7 for a 7-unit u. Taking Fermat quotients, F_7(A)=F_7(B)=0. Here F_7(31)=0 (31^6=1 mod49), whereas F_7(2)=2. Thus e_A=0 mod7, so if A is even then 217 divides its dyadic valuation. It is essential not to assume F_7(31) is nonzero: that would give a false exclusion of this branch.

Consequently A=31^t*x^7 and A is also a signed 31st power, for some signed nonzero integer x. Write d=v_2(C), zero when C is odd. For all odd primes except 7 dividing C, their valuations are divisible by 217 because C is prime to L and 31. At 7, its valuation is divisible by 31 since 7!=31,L (L lies on B, which is a 7-unit). Thus C has 31-power coefficient 2^d and seventh-power coefficient 7^k*2^d, with the exponent residues understood modulo 31 and 7. B is a signed seventh power. We encode d by e=d mod217. Every possible solution gives a tuple (t,k,e) in {1,...,6}^2 x {0,...,216}. This is a conservative relaxation; e=0 includes all odd-C cases AND even-C cases with dyadic valuation a positive multiple of 217. No assertion that a tuple is realized is made.

## 4. Six-prime certificate

At an auxiliary prime ell different from 2,7,31 with 7|ell-1, let chi_7(u)=u^((ell-1)/7). If 31|ell-1, also use chi_31; otherwise replace it by the trivial character on units. Define
 a=chi_7(31)^t,
 c=chi_7(7)^k*chi_7(2)^e,
 p=chi_31(2)^(-e),
 q=a/c,
 s=1/c.
For A,B,C all ell-units, take u=A/C. Then u!=0,-1 and
 (chi_31(u),chi_7(u),chi_7(1+u))=(p,q,s).
This follows from the power classes, including the 31-class of A, and the fact that -1 is an odd power. Exhaust every u!=0,-1 for this necessary condition. It is not safe to require unit placement at all primes, so preserve each of the following bad-placement possibilities separately:
 - ell|C: A and B opposite units; a=1 necessary.
 - ell|A: B and C opposite units; c=1 necessary.
 - ell|B: A and C opposite units; p=q=1 necessary.
A tuple is rejected only if ALL three divisibility cases fail and the full unit-character enumeration has no match. These predicates need not be sufficient; all are conservative.

A preliminary full log-table search over eligible primes up to 20000 identified six strict reductions. The final direct-powering certificate uses only the six named primes; for each it verifies primality and enumerates every nondegenerate ratio by exact modular exponentiation, with no dependency on the exploratory log algorithm. It also checks F_7 multiplicativity for all pairs of unit residues mod49. Actual counts:
 ell    before -> after   e=0 survivors
 29     7812 -> 5580      24
 43     5580 -> 4774      24
 71     4774 -> 4092      20
 1303   4092 -> 2725      16
 3907   2725 -> 2572      12
 5209   2572 -> 2521      12

The surviving (t,k) for e=0 are
 (1,1),(2,1),(2,2),(2,6),(3,2),(3,6),
 (4,5),(4,6),(5,1),(5,2),(6,3),(6,4).
These apply in particular to odd C. The full remaining profile list and every removed profile at each step are stored in results/fermatF54.json, together with a witness ratio for each attained character triple and counts of each permitted placement. This does not constitute a complete local-global obstruction.

## 5. Verification and limits

Both exploratory log-table and final direct-powering JS implementations executed and agreed on the six stages. The final script checks 1764 Fermat quotient products, all unit ratios at the six primes, and every surviving tuple at each step. No standalone Node, Sage, Magma or PARI run. No reproduction of the published theorem's modular computations. F53 is a dependency, and the F39/F44 weight-two chain has not been independently fully replayed. The previous conditional 552/552 weight-two count is unchanged.

Next: handle 7|C, particularly odd C (12 remaining coefficient profiles, including e=0), by a global descent in Q(7^(1/7)) or an exact weight-eight Hecke computation at level dividing 62. The latter must include the complete classical spaces and coefficient-field reductions; don't substitute a list of rational elliptic curves for weight-eight eigenforms. The even-C case has both 2 and 7 as exceptional coefficients and needs a separate argument. Mac BNF untouched.

Reproduce: node beal-search/verifyF54.mjs
