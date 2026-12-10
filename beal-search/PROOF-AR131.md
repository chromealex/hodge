# AR131 — Effective fixed-support height ceiling and certified CRT height floor

## Scope and actual status
Continue AR63–130 and their dependencies for the retained D=5 j=4 rational residual branch. AR127 local-line and AR129 S-parity certificates remain complete. The unconditional class jobs 149100704531 and 149161839913 remain in progress. AR130 audit run 48558812284, job 149195254196, was queued at the last observation: no result for the 90 additional prime ideals is claimed. Thus the current certified modulus from AR127 is 484; the much larger five-prime modulus remains conditional on that audit. Rank J(E) remains 1..7. The height ceiling below is independent of the earlier computational descent and applies to the actual primitive coefficient equation.

## 1. Uniform effective height bound for fixed prime support
Consider positive coprime A,B,Z with A^3+B^11=d Z^3, d=5 or 25. Fix a finite set S of rational places containing infinity and the prime divisors of Z. Write s=#S, Q_S=product of the finite primes in S, and O_S=Z[1/Q_S]. Put x=A/Z, y=B, b=Z^-3, f(X)=d-X^3. Then x,y,b are S-integers and f(x)=b y^11. The coefficient b is an S-unit, so its S-norm equals one by the product formula. The polynomial f has three distinct simple roots, so all three m_i of Beŕczes–Bugeaud–Győry–Mello–Ostafe–Sha are 11 and their gcd is 11. Theorem 2.1(ii), equation (2.9) of their paper "Explicit bounds for the solutions of superelliptic equations over number fields", arXiv:2310.09704v1 (15 October 2023), gives a rigorous unconditional bound. The PDF p.4 was visually checked: https://arxiv.org/pdf/2310.09704 . Substitution K=Q, field degree 1, |D_K|=1, m=11, number of distinct roots 3, H(f*)=d, N_S(b)=1 gives
    h(A/Z) <= H_S(d) := (18 s)^(503118 s) d^26136 Q_S^3267.
The logarithmic Weil height of the reduced fraction is log(max(A,Z)) since gcd(A,Z)=1. Consequently log Z <= H_S(d). This is uniform in the exponents of all primes of S; no dependence on the height of b remains. The theorem is cited rather than reproved. No numerical S-integral enumeration is performed.

For the original family C=5 c^3, prime r distinct from 3 and 11, write r=3k+j (j=1 or 2), Z=5^k c^r, d=5^j. Choose S containing infinity, 5 and all prime divisors of c. Then
    k log 5 + r log c <= H_S(5^j),
so r <= 3 H_S(5^j)+j since log 5>1. This bounds all r and c whose prime supports are contained in a single fixed finite set, including c=1, and is unconditional for that restricted-support problem. It is not a bound for unrestricted c: both s and Q_S can be arbitrarily large. Even for S={infinity,5} the numerical bound is extremely large. It does not supply a feasible global enumeration or prove any fixed-support family empty. The direct application of the published theorem is standard, not claimed novel.

## 2. Height floor from the local sieve
In the retained first coefficient chart j=1, t=-A/Z. Let M be any modulus such that all relevant points satisfy t=-2 modulo M with Z a unit modulo M. AR127 proves this for M=484. AR130 would extend it to M*=484*241*769*1297*1429*1627=270488310860445436 once all the additional odd-principal-power checks succeed.
Since B>0, A^3<5Z^3<8Z^3, so 0<A<2Z. Therefore 2Z-A is a strictly positive multiple of M, implying
    2Z-A >= M, Z>M/2.
Also gcd(c,M)=1 since c divides Z. In the actual certified branch M=484, Z>=243. If the pending audit succeeds, Z>=135244155430222719, and C^r=5Z^3>5(M*/2)^3. This uses the positivity of A and B; the nonprimitive known point t=-2 itself is outside the positive branch. There is no inference that congruences imply equality over Q.

For every fixed prime r=1 mod3, k=(r-1)/3, the exact necessary lower bound on c is the least positive integer n with gcd(n,M)=1 and 2*5^k*n^r>M. The actual certified M=484 and pending M* bounds were computed with BigInt, verifying every smaller n fails at least one of these two conditions:
    r=7: actual lower c=3, pending lower c=177
    r=13: actual lower c=1, pending lower c=13
    r=19: actual lower c=1, pending lower c=5
    r=31: actual lower c=1, pending lower c=3
    r=37: actual lower c=1, pending lower c=3
    r=43: actual lower c=1, pending lower c=3
    r=61: actual lower c=1, pending lower c=3
    r=67: actual lower c=1, pending lower c=3
    r=73: actual lower c=1, pending lower c=3
    r=79: actual lower c=1, pending lower c=1
For c=1 the pending modulus would force k>=25, r>=76, hence r>=79 for prime r=1 mod3. The actual modulus already excludes c=1,r=7 in the retained branch. The other lower bounds are only necessary; they do not assert an actual solution at the bound. The pending column is not an established exclusion. The bound is exact for these two inequalities only; other local restrictions could strengthen it.

## 3. What would close a restricted-support branch
Combining the two bounds gives
    log(M/2) < log Z <= H_S(5).
For a fixed support S, an independently improved rigorous height ceiling below the left hand side would prove emptiness. The published explicit upper bound is far too large to do so here, even if the five-prime audit succeeds. Thus no new complete family exclusion and no uniform bound on unrestricted c. Rank and earlier conditional caps 98/97 are unchanged. The actual class parity bottleneck remains. Do not spend resources expanding the CRT modulus as if a finite modulus were equality, or as if this fixed-support theorem gave a uniform bound without a bound on Q_S. Next inspect ongoing exact certificates and prioritize the unconditional class-group quotient or another global arithmetic obstruction.

## Execution and prior art
Exact arithmetic checked the theorem exponents, the CRT product, the lower bounds and minimality for the two inequalities using BigInt in the connector runtime. Saved standalone Node script not separately executed; lightweight CI is prepared. No new GP run or analytic class-number certificate. The 2023 superelliptic theorem was consulted directly and credited above. Earlier generalized Fermat/class-field arguments retain their earlier dependencies; no comprehensive novelty audit, no novelty claim.
