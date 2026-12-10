# AR126 — Simultaneous Kummer filter for the rational trace parameter

## Scope
Retain AR85, AR93, AR119–125 and the earlier conditional Beal reductions. Let X^3=5, e=1-4X+2X^2, a=12/e, alpha^11=e/4, rho=2 alpha^5, r0=rho^2/e=1/alpha. For the trace curve rational parameter t, AR93 gives
    U^11=e(t^3+5)/(t+X)^3, Y=(t-X)/(t+X).
Its affine point on C has monic x=aU. Let P be the known t=-2, U=1 point. Assume the AR125 **local** Selmer image is exactly the line of P (sufficient certificate: T rank 22). We prove t is a 2-adic integer congruent to 2 mod 4. In the coefficient charts AR113 this excludes s=2 completely and forces v2(A)=1 in s=1. The local-line hypothesis is NOT verified, so no unconditional family exclusion or new rank bound.

## 1. The prime over 3 forces the nonzero line coefficient
In E at 3 set pi=X-2, pi^3=-3e, e=1 mod pi. For any rational t, the ratio e(t^3+5)/(t+X)^3 is a unit with residue 1. For a nonintegral t, divide numerator and denominator by t^3. For integral t not congruent to 1 modulo 3, use the identity t^3+5=(t+X)^3 modulo pi. For t=1 mod 3, t^3+5=6 mod 9 (cubes of all residues 1 mod3 are 1 mod9), while t+X=pi+(t+2) has leading term pi, since t+2 has pi-valuation >=3. Thus the quotient residue is -(t^3+5)/3=1 mod3. In every case U has residue 1, since raising to 11 is bijective on F3*. In each of the two unramified quintic factors of L/E at 3, alpha reduces to a nontrivial eleventh root of 1, distinct from 1. Therefore v(x-theta)=v(a(U-alpha))=3, odd. There is no root-evaluation exception: Y is nonzero for rational t because X is irrational. Thus the bad-place image of every trace point is nonzero, and under the line hypothesis it must equal that of P, not zero. This argument does not require the class group to be certified or P to generate J(E).

## 2. Dyadic local equality and the exact finite certificate
At a dyadic completion with residue degree d=1 or 2, whenever U is integral the squareclass of x-theta is represented by the unit
    3(U rho^2/e-1),
obtained by dividing x-theta by the square (2/rho)^2. The representative depends only on U mod4: for U-U' divisible by 4 the ratio of these units is 1 modulo rho^24, hence a square (v(rho)(2)=11 and Hensel at depth >22). For each d compute the masks for every U mod4 using the squareclass algorithm of AR120, with X=5 for d=1 and X=5z for d=2 modulo8, z^2+z+1=0. The residue basis and rho power basis are precisely AR120's. The exact table has four or sixteen rows; the known P masks 1792,4169728 occur only for U=1 mod4. All lifts from mod4 to mod8 were also replayed. Consequently for integral U in either field equality to P is equivalent to U=1 mod4. This is a finite exhaustive certificate, not a bounded rational-point search.

## 3. Cover every t at 2
The two completions have X odd and X reducing to z in F4, respectively. If t is even integral, t+X and t^3+5 are units in both fields and U is a unit. The equality to P implies U^11=1 mod4, and
    e(t^3+5) = (t+X)^3 mod4
is equivalent to t=2 mod4 already in the linear field: e=1+2X^2 mod4, t^3+5=1 mod4, (t+X)^3=1+3tX^2 mod4. The same congruence holds in the quadratic field. Raising to 11 is bijective on the mod4 unit group (order 2 or 12), so this condition is also sufficient for both dyadic profiles in this case.

If t is nonintegral, s0=1/t is even integral and U is again a unit in both fields. Equality to P requires e(1+5s0^3)=(1+s0 X)^3 mod4, equivalently 2X^2=3s0 X mod4. In the quadratic field neither s0=0 nor s0=2 mod4 works because X is a nontrivial cube root in F4. Therefore no nonintegral t survives.

If t is odd integral, in the linear field v2(t+X)=m>=1 and in the quadratic field t+X is a unit. Factorization of H=t^3+5 into its linear and quadratic factors gives v2(H)=m, since the quadratic factor is a unit for odd t. The quadratic completion then has 11 v2(U)=m; any actual point requires m divisible by 11, and U is integral with positive valuation. This contradicts U=1 mod4 in that completion. No analysis of the pole in the linear completion is needed. This covers all rational parameters.

## 4. Consequence for the Beal reconstruction
In AR113's first chart, t=-A/Z, gcd(A,Z)=1, so t=2 mod4 implies v2(A)=1 and Z odd; B is odd by primitivity. In the second chart, t=-5Z/A, gcd(A,Z)=1, so the condition implies v2(Z)=1 and A odd. But Z=5^k c^r gives v2(Z)=r v2(c), impossible for r>=5. Thus the second chart (r=2 mod3) is excluded in the specified D=5 branch under the AR125 local-line hypothesis. The first chart remains open. This is weaker than a full rank-one proof but does not require rank one. No claim that the restriction is independent of every older sieve or that it excludes any new unconditional case.

## 5. Execution and prior art
Exact JS table reduction and mod4 parameter checks executed in the connector runtime; saved standalone Node verifier not run separately. No global class computation. AR125 workflow 48552592428 was queued at the initial check; AR121 and both AR123 global jobs in progress. Rank 1..7 and caps 98/97 unchanged. Classical local squareclass techniques and Mordell-Weil sieve: Bruin–Stoll, Two-cover descent on hyperelliptic curves, Math. Comp. 78 (2009), 2347–2370, https://mathe2.uni-bayreuth.de/stoll/papers/twocoverdescent.pdf (local-image procedure screened); Stoll, Implementing 2-descent, Acta Arith. 98 (2001), 245–277. No exhaustive novelty audit; specific specialization priority unresolved. Next: use actual global profile matrix; seek lower-rank restrictions via its annihilator or another independent arithmetic constraint on chart 1.
