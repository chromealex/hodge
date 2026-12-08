# PROOF-F53 — septic descent for all nonzero dyadic seventh-power classes

## Theorem and exact scope

There are no signed nonzero pairwise coprime integers A,B,C satisfying all of:
- A+B+C=0;
- A is a signed 31st power and B=b^7;
- C=2^d w^217 with d>0 and w odd, and 7 does not divide d;
- A=31^t*7^k*x^7 for an integer x, 1<=t<=6, 0<=k<=6.

There is no bound on a base or on the third exponent. This generalizes F52 from one fixed dyadic/31 coefficient class to all 186 dyadic classes with nonzero residue modulo 7 and all 42 coefficient classes of A. Note that d is the actual valuation, not a bound.

Application to the own-characteristic support branch: take p=31,q=7, p on A, R_31={L}, R_7={31}, L on B. Suppose C is even, 7 does not divide C, and v2(C) is not divisible by 7. By the F13 tame-support criterion all odd valuations on C are multiples of 31 and 7 (C is coprime to p,L, and 7 is absent from C), hence C has the stated form. A is odd; its 7-power-free coefficient has support contained in {31,7}; t is nonzero by R_7={31}. If 7 divides A with valuation nonzero modulo 7, this is weight 8 (k!=0); if k=0, it is the weight-two case, including 7 absent. If 7 divides B, its valuation is necessarily divisible by 7, so this is not a weight-eight branch. The theorem covers all these cases with C even, 7 not dividing C, and 7 not dividing v2(C). It does not cover 7 dividing C, an even A or B, or C an exact seventh power. No whole new directed pair is claimed closed in weight 8; the weight-two total stays 552/552 conditional on earlier reductions.

## 1. Global descent revisited

Use the F52 certified field K=Q(theta), theta^7=2, with O_K=Z[theta], class number one and explicit basis u1,u2,u3 of its units modulo 31st powers:
 u1=-1-theta-theta^3+theta^5+theta^6;
 u2=-1+theta^3+theta^4-theta^6;
 u3=-1+theta^2+theta^4-theta^5.
The F52 field and unit proof is reused. Let j=d mod 7 in {1,...,6}, n=(d-j)/7, and z=2^n*w^31. Then C=2^j*z^7. Put alpha=b+theta^j*z. Its norm is b^7+2^j*z^7=-A, a signed 31st power.

Any rational prime dividing A is odd, and b,z are units at that prime. At a prime ideal above such a prime dividing alpha, theta^j=-b/z in the residue field and theta^7=2. Since gcd(j,7)=1 and theta is a unit, Bezout determines theta itself in the prime field (negative powers are allowed for units). Because O_K=Z[theta], this identifies a unique prime ideal of residue degree one, even at 7. Norm valuation then equals that ideal's valuation, which is divisible by 31. No prime over 2 divides alpha. Therefore (alpha)=I^31 and, by class number one and the unit basis,
 alpha=u1^a*u2^b'*u3^c*gamma^31
for some integral gamma and a,b',c in F_31 (b' is an exponent, not the integer b).
This argument is uniform in j and n, not an extrapolation from F52's one special case.

## 2. Split-prime constraints that preserve all placements

Let ell be an auxiliary split prime with 217|(ell-1), ell different from 2,7,31. The verifier checks the seven roots rho_i of X^7-2, a primitive root g, and its complete log table. Write lambda_31,lambda_7 for log_g reduced modulo 31 and 7. Let E=n mod31, T=b/z mod ell when z is a unit. The global identity gives, at every nonzero T+rho_i^j,
 lambda_31(T+rho_i^j)+E*lambda_31(2)=sum_m e_m*lambda_31(u_m(rho_i)).
At most one coordinate can vanish since rho_i^j are distinct. If a coordinate vanishes, omit it rather than requiring a logarithm of zero. This preserves ell|A. T=0 is allowed and preserves ell|B. In addition
 -T^7-2^j=A/z^7.
If this is nonzero, its seventh-power character must be lambda_7(31)*t+lambda_7(7)*k. If it is zero, no seventh-power condition is imposed. The verifier cross-checks this zero condition with a vanishing coordinate.

If instead ell divides z, then A and B are opposite units and necessarily lambda_7(31)*t+lambda_7(7)*k=0. We preserve EVERY tuple satisfying this necessary condition, without requiring any further unit-vector property in this placement. Hence no case has been silently lost by dividing by z. This last conservative branch is essential: a prime can divide the unknown bases, so local unit constraints alone cannot exclude it.

## 3. Complete certificate without repeated large integer search

For each of three primes and for each omitted coordinate (or no omission), select the first remaining coordinate i0. Subtract its character equation from the others to eliminate the common shift E*lambda_31(2). Enumerate all 31^3=29791 unit exponent vectors and store their exact character-difference vectors. The map is injective at all eight projections at each prime, checked by duplicate rejection. For each of six j, enumerate every T in F_ell. If a match occurs, the baseline equation uniquely recovers the required shift. Replay the original equations directly, record the unit vector and the seventh-power character, and retain every E with the required shift (including all E if lambda_31(2)=0 and shift=0). Intersect each (j,E,t,k) with the union of the unit-z and divisible-z conditions.

This is independent of the preliminary Gaussian-elimination implementation, which matched the character system with a fourth constant column; the final certificate instead enumerates the full unit-character quotient and replays the original equations. The final JSON records every matching ratio, every retained character triple, and every surviving tuple after each prime. All arithmetic is exact integer modular arithmetic, and the complete log table is independently checked by repeated-squaring exponentiation.

Executed results:
 ell    total before -> after    k!=0 before -> after
 8681   7812 -> 1140             6696 -> 24
 20399  1140 -> 6                24 -> 4
 26041  6 -> 0                   4 -> 0

After the second prime, the six remaining (j,E,t,k) tuples are:
 (3,2,1,1), (3,13,6,6), (3,20,6,0),
 (4,13,6,6), (4,15,6,0), (4,28,1,1).
All six fail at 26041. The initial count is 6*31*6*7=7812, split into 6696 nonzero-k profiles and 1116 zero-k profiles. Each is a residue class covering unbounded valuations and bases. The three primes together suffice for the complete theorem, irrespective of r. These are not 7812 signatures or 7812 actual solutions.

## 4. Verification and limits

Executed two exact JS implementations: exploratory augmented linear system, then independent full unit-difference enumeration with direct original-equation replay. Final script tests 24 projections, each of 29791 unit classes, and 6*(8681+20399+26041)=330726 ratio cases. It verifies all initial profiles and intersections; zero remain. F52 class-number and unit basis certificates are dependencies, not separately rerun in F53. No independent standalone Node or Sage/PARI process was executed in this stage. The F39/F44 and earlier weight-two modular-symbol chain has been inspected for the relevant scope but not exhaustively replayed; 552/552 remains conditional on that chain. F52's independent check does not imply correctness of every previous reduction. Mac BNF untouched.

Next: handle the complementary even-C case 7|v2(C) using a cyclotomic seventh-power descent; for 7|C with weight 8 a different coefficient field may be needed. Audit the weight-two chain separately, particularly absolute modular-symbol reductions, boundary issues in characteristic q and identification hypotheses. Other directed pairs and support configurations, unbounded p,q, small exponent branches and the full Beal conjecture remain open.

Reproduce:
 node beal-search/verifyF52.mjs
 node beal-search/verifyF53.mjs
