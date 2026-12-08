# BSD — independent complex rank certificates and exact Mordell–Weil stability in cyclotomic towers

Continuation of theory-rank-two-cyclotomic-rigidity.md at 46399f18. We independently certify the complex rank at D=34 and D=210, certify the algebraic rank of D=34, and strengthen the earlier tower rank result to equality of actual groups of rational points at every finite layer. This verifies the rank-equality assertion of BSD for these two towers, not the general rank-two converse or the BSD leading-term formula.

## 1. Rigorous complex coefficient enclosure

For E_D:y^2=x^3-D^2*x with D positive even squarefree, N=16D^2 and the sign is positive for D=2 mod 8. The conductor formula is standard for the congruent-number family; see the formula in the proposition 15.7 of https://www.orges-leka.de/pd_kernels_naturals.pdf (search excerpt, not a proof audit), and the root-number theorem 3.40 of Root numbers and parity phenomena, Bull. LMS, DOI 10.1112/blms.12931, HTML statement checked. Both D=34 and 210 are 2 mod 8. The exact central symbols in 4abd508e and their independent replay in 46399f18 prove L(E_D,1)=0 by the complex modular-symbol construction, not by using the p-adic rank. The sign gives L'(1)=0.

Let c=2*pi/sqrt(N)=pi/(2D), and f= sum a_n q^n. The Mellin transform and even functional equation give
    Lambda(s)=integral_1^infinity f(i*y/sqrt(N))*(y^(s-1)+y^(1-s)) dy,
    Lambda''(1)=2*integral_1^infinity f(i*y/sqrt(N))*log(y)^2 dy,
    L''(1)=c*Lambda''(1).
The last identity uses exact L(1)=L'(1)=0. Here Lambda(s)=c^(-s)*Gamma(s)*L(s). The Mellin identity follows by substituting y=sqrt(N)*Im(tau) in the usual transform and applying Fricke to the integral below 1. Exponential decay justifies differentiation.

The replay rank-two-complex-cyclotomic-check.mjs computes exact a_n through K by good prime point counts, multiplicativity and the recurrence a_(p^j)=a_p*a_(p^(j-1))-p*a_(p^(j-2)). At the bad primes dividing 2D the reduction is additive, so the local factor is 1. For all n, the Hasse bound and recurrence give |a_n|<=d(n)*sqrt(n)<=2n; this uniform bound is not an inference from the finite checks.

Take an integer B with c>1/B, and Y=2^L. For the omitted Fourier tail in Lambda'', use log(y)<=y-1 for y>=1. Termwise absolute integration gives
    2*sum_(n>K) 2n*integral_1^infinity exp(-c*n*y)*(y-1)^2 dy
    =8*c^(-3)*sum_(n>K) exp(-c*n)/n^2
    <=8*B^3*(B+1)*exp(-(K+1)/B)/(K+1)^2.
Here (1-exp(-1/B))^(-1)<=B+1 follows from exp(x)>=1+x. For the remaining y-tail of the truncated series, if exp(-Y/B)<=1/2, then |f_trunc|<=2q/(1-q)^2<=8exp(-y/B). Bounding log(y)^2 by y^2 gives
    16*(B*Y^2+2*B^2*Y+2*B^3)*exp(-Y/B).
Both exponential factors are bounded above by (2/5)^floor(t) for the corresponding t, using e>5/2, and evaluated with exact integers.

For the compact integral from 1 to Y, each dyadic interval is subdivided into 32 equal cells. The positive and negative Fourier sums separately decrease in y, so their two endpoint enclosures give an enclosure of f on the cell. The log squared weight increases; multiply by the appropriate signed endpoint bounds. Integrate the resulting constant lower and upper bounds. The code uses scaled BigInt intervals at scale 10^24, with outward rounding. Pi is enclosed by Machin's identity and alternating atan series, log by the atanh series and geometric tail, exp(-x) by alternating Taylor series after repeated halving and then squaring. All rational endpoint and rounding inequalities are explicit. This is the same elementary interval technique as the earlier D=226 obstruction note, not a new general nonvanishing theorem.

Executed output at scale 10^24:
    D=34, K=1024, B=22, Y=2048, 352 cells:
    [12297567534285559201355813,13250130191934142235291902]
    D=210, K=4096, B=134, Y=8192, 416 cells:
    [32657552231228192285049015,34820096078629594717306223]
Both intervals exclude zero. Consequently analytic rank equals two for these two base curves. These intervals are for L'' itself (not the completed derivative and not the Taylor coefficient). The underlying proof of central zero is independently replayable with the existing ordinary-symbol certificate.

## 2. Exact rank and torsion prerequisites at D=34

The formula from ab18c634 gives a point (D*m/n,D^2*s/n^2) whenever m*n*(m^2-n^2)=D*s^2. For D=34 use (m,n,s)=(9,8,6) and (25,9,60). Their first two Kummer squareclasses, using (x,x-D), are (17,17) and (34,34). The torsion vectors T0 and TD are (-1,-34) and (34,2). All 16 binary products are distinct, so the two points are independent modulo torsion by 2-descent. The even Monsky matrix (Watkins et al., Ranks of quadratic twists of elliptic curves, 2014, section 4.1, https://www.numdam.org/item/10.5802/pmb.9.pdf, as used in ab18c634) is zero of size 2 because 17=1 mod 8. Hence pure Selmer dimension 2, rank exactly 2, and Sha[2^infinity]=0. This verifies the rank premise needed to apply the tower theorem to E_34 in addition to the already certified E_210.

Exact good reduction counts:
    D=34: #E(F_5)=8, #E(F_3)=4.
    D=210: #E(F_13)=20, #E(F_11)=12.
Reduction injects on prime-to-residue-characteristic torsion, so the cross-prime counts imply the base torsion group has order four in each case (both curves visibly have full rational 2-torsion). In particular E_34(Q)[5]=0 and E_210(Q)[13]=0. Both good primes are ordinary, as was independently checked at 46399f18. The accompanying rank-two-point-rigidity-check.mjs replays these exact prerequisites.

## 3. A general point-rigidity lemma

Let L/K be a finite Galois p-extension of number fields, let v be a place of K of residue characteristic p where E/K has good reduction, and assume v is totally ramified in L. Suppose E(K)[p]=0 and rank E(L)=rank E(K). Then
    E(L)=E(K)
as actual groups, not merely after tensoring with Q.

Proof: Let G=Gal(L/K). If E(L)[p] were nonzero, its underlying finite set would have cardinality divisible by p; a p-group action has all non-singleton orbits of size divisible by p. Its fixed set would therefore have cardinality divisible by p, and contains zero, hence would contain a nonzero fixed point in E(K)[p]. Contradiction. Thus E(L) has no p-power torsion. For a prime-to-p torsion point P, reduction at the unique place above v is injective on its prime-to-p torsion subgroup, and all G acts trivially on the residue field by total ramification. It follows that P is fixed by G. The reduction injectivity follows from the formal group: multiplication by an integer prime to p has unit linear coefficient and is an automorphism on the formal neighborhood, so the reduction kernel has no such torsion. Thus E(L)_tors=E(K)_tors, a finite group of order prime to p.

Since the rational rank is unchanged, E(K) spans E(L) tensor Q and G acts as identity on this vector space. For any P in E(L), gP-P lies in the torsion subgroup, which is pointwise fixed. Therefore g -> gP-P is a group homomorphism G -> E(K)_tors. Its image has order dividing both a p-power and a prime-to-p number, so it is zero. Hence every P is fixed. No saturation or index assumption on a known rational basis is needed. This is an elementary group/reduction deduction, not an originality claim.

Apply to each finite cyclotomic layer Q_n/Q: it is cyclic of degree p^n and totally ramified at p. The rank equality and p-primary Sha finiteness follow exactly by the main-conjecture/control argument of 46399f18 for E_210 and now also E_34, using the unit quadratic series in both cases and the rank certificate in Section 2. The point-rigidity lemma proves
    E_34(Q_n)=E_34(Q) for p=5,
    E_210(Q_n)=E_210(Q) for p=13,
for every n>=0. In particular no new torsion, no new independent points, and no new divisions of old points occur in either tower. This does not claim uniform bounds for Sha or any statement for other extensions.

## 4. Complex rank equality at every layer

As proved in 46399f18, the integral p-adic series T^2 times a unit has no nontrivial p-power cyclotomic character zero, and its interpolation factors are nonzero. Therefore L(E,chi,1)!=0 for every nontrivial character chi of Gal(Q_n/Q). Artin factorization now gives
    ord_(s=1) L(E/Q_n,s)=ord_(s=1) L(E/Q,s)=2.
Together with Section 3, rank equality is proved in both complete towers. This deduction uses the separate base complex certificate, not a supposed theorem that p-adic rank two implies complex rank two. Finite p-primary Sha at each layer and nondegenerate base p-adic height are consequences of the earlier argument and its E_34 application (Schneider-Perrin-Riou, as stated in Stein-Wuthrich Theorem 6.1, https://wstein.org/papers/mcom2649-iwasawa-alg.pdf; actual theorem excerpt checked).

## 5. Literature audit and research decision

Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, Conjecture 3.8, Theorems 4.2, 4.3, Corollary 4.4 and Questions 9.3(1), actual HTML statements checked. The comparison of q_p with q_infty is explicitly conjectural. The elliptic-unit identities involve p-adic quantities; their extra hypotheses include primary Sha finiteness over the CM field and nondegeneracy of a mixed height matrix. Section 9.3 asks for the missing archimedean formula itself. We do not infer it from the nonvanishing of the ordinary series or from the complex intervals. The tower equality is an application of independent certificates plus established theory, not a proof of the comparison.

This is a stopping point for generating more finite examples: there is no general cross-realization bridge in this stage. A useful next theoretical task is to develop an actual archimedean reciprocity law for a derived rank-two class, or find a new independent nonvanishing argument for the whole family. Repeatedly verifying already-known small ranks does not approach that theorem.

## 6. Handoff

- Executed independent interval enclosures for two complex second derivatives, with 5120 Fourier coefficients counted across both runs and 768 integration cells.
- Executed point/Kummer and reduction prerequisites for D=34 and both torsion groups. Proved general point-rigidity lemma and applied it to both ordinary cyclotomic towers, using previous unit moment and main-conjecture results.
- New files rank-two-complex-cyclotomic-check.mjs, rank-two-point-rigidity-check.mjs and this note. JavaScript isolates executed; Python certificate and full repository suite not rerun this stage; no formal proof assistant or independent external CAS.
- No proof of q_p=q_infty, full Sha finiteness, exact leading-term BSD, arbitrary rank-two converse, or general BSD. No claim of priority.
