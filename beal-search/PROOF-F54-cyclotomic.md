# F54 supplement — independent cyclotomic descent (not a replacement for F54)

This is an independently developed partial certificate, saved after the stronger published-theorem F54 was already committed. It neither replaces nor independently proves the entire F54. It does not claim additional weight-eight pair exclusions.

Assume signed nonzero pairwise coprime A+B+C=0, A an exact 31st power, B=b^7, C=2^d w^217 with d>0, w odd, 7|d, and A=31^t*7^k*x^7 with t=1..6, k=0..6. Put z=2^(d/7)*w^31. We prove that 7|A, 217|d, and the cyclotomic unit class described below is trivial. The published theorem used in the main F54 is stronger for the ramified case.

## Global ideal argument

Let K=Q(zeta_7). The standard cyclotomic integer-ring and discriminant formulas give O_K=Z[zeta], discriminant -7^5 and signature (0,3). Minkowski's bound (4/pi)^3*6!/6^6*sqrt(7^5) is <5 (exact squared rational inequality using pi>3.14). At 2,3 the residue degrees are 3,6, respectively, so no nontrivial ideal has norm <=4. Hence h_K=1.

Define delta=1 if 7|A, otherwise 0. The factors b+zeta^i*z of -A are coprime as ideals away from lambda=(1-zeta): a common divisor would divide both b,z or a difference of seventh roots of unity of norm a power of 7. Away from lambda each valuation is therefore divisible by 31. If delta=1, b,z are 7-units and 7|b+z; for i!=0 the lambda valuation of b+zeta^i*z is exactly 1 since v_lambda(b+z)>=6 and v_lambda((zeta^i-1)*z)=1. Otherwise all factors are lambda-units. Thus
 b+zeta*z=(1-zeta)^delta * epsilon * gamma^31.
Likewise b+z=7^(30*delta)*h^31 for a signed integer h: away from 7 the rational factor has valuations divisible by 31, and if delta=1 LTE gives v7(A)=v7(b+z)+1, divisible by 31.

The units u=1+zeta and v=1+zeta+zeta^2 are ratios of conjugate generators of lambda and have norm 1. Dirichlet gives unit rank 2, with roots of unity of order 14 coprime to 31. The exact injectivity check at the split prime 1303 proves that u,v are independent modulo 31st powers (a 31st power has zero log in each residue field). Therefore they form a basis modulo 31st powers and epsilon can be taken as u^a*v^b' for a,b' in F31.

## Local certificate

For ell=1303,3907 (ell=1 mod217), use a verified primitive root g, rho_i=g^(i*(ell-1)/7), i=0..6, and discrete logs L31,L7 reduced modulo 31,7. Set E=d/7 mod31. If z is a unit and T=b/z, at each nonzero T+rho_i the log of the left side is L31(T+rho_i)+E*L31(2). For i>0 it must equal a*L31(1+rho_i)+b'*L31(1+rho_i+rho_i^2)+delta*L31(1-rho_i). For i=0 it equals 30*delta*L31(7) by the rational identity. Omit the single zero coordinate, if any. If N=-T^7-1 is nonzero require L7(N)=t*L7(31)+k*L7(7). If N=0 retain all seventh-character classes.

If ell|z, b is a unit and all seven left-hand logs are a common unknown value. Check all 31 constants against the complete character vector set, and require t*L7(31)+k*L7(7)=0 because A and B are opposite units. All placements are preserved, including T=0. The same coefficient tuple must survive both primes. No bound on bases or r occurs.

The exact JS verifier exhausts every delta, T and E (323020 direct vector comparisons), cross-checks each by an independent baseline-difference algorithm, and replays all accepted original equations. For every omitted coordinate and both delta it checks injectivity of the 961 unit vectors. Initial 1488 tuples: 186 unramified (k=0), 1302 ramified (k=0..6). Results:
 1303: 1488 -> 48 (6 unramified, 42 ramified).
 3907: 48 -> 42 (0 unramified, 42 ramified).
Every surviving tuple has delta=1 and E=0. Each prime forces z a unit, T=-1, and unit exponents a=b'=0. Hence 7|A, 217|d, both primes divide b+z, and epsilon is a 31st power, so b+zeta*z=(1-zeta)*gamma^31. This is a necessary condition, not a contradiction in the ramified case. The finite constraints alone do not prove b+z=0.

Execution: exact combined JS audit run in the working tool runtime; separate Node/CAS process not run. Standard cyclotomic formulas, Minkowski and Dirichlet are mathematical inputs. The earlier full modular chain and the published F54 theorem are not independently replayed. The main F54 already closes 7|A in weight eight and leaves 7|C; this supplement is deliberately not a replacement and does not address 7|C. Mac BNF untouched.

Reproduce: node beal-search/verifyF54-cyclotomic.mjs
