# BSD — independent global basis and two-realization quotient audit for E34

Continuation of theory-rank-two-all-layer-sha-vanishing.md at fc37a446. We return to the base complex/p-adic comparison, rather than computing more relative anticyclotomic invariants. This stage establishes the full integral Mordell–Weil basis of E34 (not only its 5-saturation), independently encloses its real quotient, and computes the ordinary p-adic quotient modulo 125 in that same basis. We also record an all-layer primary Sha consequence for the ordinary cyclotomic towers, independent of the recent higher-rank preprint. This is a finite arithmetic certificate and a precise conditional uniqueness test, NOT a proof of rationality or of the comparison.

## 1. Literature and scope

Rechecked the actual HTML of M. Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1 (6 Nov 2026), https://arxiv.org/html/2611.09192v1, sections 2.3, 3.1, 3.6, Conjecture 3.8, Remark 3.9, Corollary 4.4 and Questions 9.3. The comparison q_p=q_infty with rationality of the latter is explicitly a conjecture. The work supplies exact p-adic class formulas, not an unconditional rank-two complex leading-term identity. The generalized Perrin-Riou conjecture and higher-rank Rubin formula of Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069 (journal abstract and theorem excerpts checked), distinguish the established higher-rank p-adic identity from the conjectural comparison. We do not treat the latter as a theorem. No PDF was opened for analysis in this turn.

Use E=E_34:y^2=x^3-1156*x, p=5, and the same two known points as c7990147:
    P=(306/8,6936/64), Q=(850/9,69360/81).
The earlier exact 2-descent proved algebraic rank two, the interval Mellin certificate proved complex rank two (4febbe72), and the torsion subgroup has order four. None of the following computations assumes full BSD, finiteness of the entire Sha, or equality of the two quotients.

For comparison only, the actual LMFDB curve 18496.j3, https://www.lmfdb.org/EllipticCurve/Q/18496/j/3, displays generators (-2,48),(-16,120) modulo torsion, real period approximately 0.8993583214, regulator approximately 7.0996751824 and the analytic Sha rounded to 1. The curve has Tamagawa product 16 and torsion order 4. These facts identify the expected rational leading-term candidate 1, but the rounded analytic Sha is NOT an exact result about Sha. The new basis proof and intervals below do not rely on the database generators, height values or rounded analytic Sha.

## 2. Exact proof of the global free basis

We use the Neron–Tate height normalization of the BSD regulator (the quadratic height is the limit of 4^(-j) times the ordinary logarithmic x-height at 2^j times the point). In this normalization its values are twice the convention defining the canonical height with an additional factor 1/2. The polarization of this quadratic form has diagonal equal to the quadratic height. This convention is independently consistent with the displayed generator heights of LMFDB 18496.j3, but the proof below uses the limit definition.

For any rational nontorsion R, write x(R)=a/b in lowest terms with b>0, H=max(|a|,b), and h=log H. The duplication formula gives the projective coordinates
    U=(a^2+1156 b^2)^2,
    V=4ab(a^2-1156 b^2).
We have H^4<=max(U,|V|)<=(1+1156)^2 H^4. A common prime divisor of U,V can only divide 2*34: away from those primes a and b must both be units and the vanishing of a^2+1156 b^2 and a^2-1156 b^2 is impossible. At 17 the gcd valuation is at most four: if 17 does not divide a, U is a unit; if v_17(a)>=2 then U has valuation four; if v_17(a)=1 then after division by 17^2 the sum and difference in U and V cannot both vanish modulo 17, giving the same bound on the gcd. At 2, if a is odd U is odd; otherwise b is odd. If v_2(a)>=2, U has valuation four; if v_2(a)=1, then a^2+1156 b^2 has valuation three (the sum of two odd squares is 2 modulo 8), so U has valuation six. Therefore
    gcd(U,V)<=64*17^4.
Both this constant and (1+1156)^2 are smaller than exp(16), as verified by the exact inequality e>8/3 and integer powers. Reducing the projective coordinates thus gives
    |h(x(2R))-4h(x(R))|<16.
Summing the telescoping geometric series proves
    |h_hat(R)-4^(-j) h(x(2^j R))| < 16/(3*4^j)
for every j>=0. This is a concrete uniform height-difference bound for this curve, derived here from the rational duplication formula. All nonzero free classes are represented by nontorsion points, so no denominator V vanishes in their doublings.

The companion rank-two-global-basis-real-quotient-check.mjs computes the x-coordinates of 2^5 P, 2^5 Q and 2^5(P+Q) by exact projective duplication with gcd reduction. Their max numerator/denominator bit lengths are 3713,4460,10232. The bit lengths give log H between (bits-1)log2 and bits*log2; the script proves 0.693147<log2<0.693148 by the positive atanh series at 1/3 and its explicit geometric tail. Applying the displayed error yields outward intervals at scale 10^6:
    h_hat(P)   [2507449,2518547]
    h_hat(Q)   [3013094,3024193]
    h_hat(P+Q) [6920169,6931274].
Consequently the off-diagonal pairing is in [688714,705366]/10^6 and the known-basis regulator in [7057638,7142246]/10^6. The endpoints are deliberately coarse but rigorously outward rounded.

Now suppose the subgroup generated by P,Q in E(Q)/torsion is proper. Because the rank is two, it is a sublattice of finite index. Choose a nonzero coset representative R and subtract integer multiples of P,Q until its two coordinates relative to P,Q are both in [-1/2,1/2]. This is an actual point of E(Q) modulo torsion. The upper height bound on the square is
    h_hat(R) <= (h_hat(P)+h_hat(Q)+2*|<P,Q>|)/4 < 7/4.
It follows from the uniform height difference at j=0 that h(x(R))<7/4+16/3<11 log2, so the max of the reduced numerator and denominator of x(R) is strictly less than 2048. By the integral Weierstrass equation the denominator of a rational x-coordinate is a square: write x=a/d^2, y=b/d^3 with d>0, gcd(a,d)=1. This follows at each negative valuation from 2v(y)=3v(x). Thus the finite necessary region is |a|<=2047 and d^2<=2047. The code checks ALL coprime a,d in that region for which a*(a^2-1156*d^4) is nonnegative, testing this expression for being a perfect square. This checks both signs of y at once.

The run performed 56579 exact square tests. Besides the three x-coordinates of nonidentity two-torsion, there are exactly 12 possible nontorsion x-coordinates. For every one, applying the uniform height lower bound after three exact doublings gives h_hat>7/4 (the smallest certified lower bound is 2.418494). Thus no nonzero free class can lie in the fundamental box. This contradicts properness. We have proved
    E_34(Q)/torsion = Z P + Z Q.
Unlike the prior p-saturation proofs, this is a full integral basis certificate. The finite enumeration is a proof because the explicit height inequality bounds EVERY possible missing lattice coset. It is not a search for arbitrarily large rational points or a general rank proof by enumeration.

## 3. Independent real quotient enclosure

For the positive squarefree parameter 34 and the given globally minimal model, the full real Neron period (both real components) is
    Omega=4/sqrt(34)*integral_0^1 dt/sqrt(1-t^4).
Under t=1-u^2 the integrand including dt becomes 2/sqrt(1+t+t^2+t^3), u in [0,1], which is continuous and increasing from 1 to 2. Use 512 uniform subintervals, lower left and upper right Riemann sums, and exact rational outward square-root bounds with integer square roots at scale 10^12. The script yields
    0.898688841241 <= Omega <= 0.900028673940.
The earlier rigorous independent Fourier integral certificate at 4febbe72 bounds L''(E,1) by [12.297567534285559201355813,13.250130191934142235291902]. The current check takes the slightly wider interval [12.2975,13.2502] as an explicit input; it does not rerun that old Mellin calculation. Since Section 2 proves the exact basis, combining these positive interval bounds gives
    0.956523 <= q_infty=L''(E,1)/(2*Omega*Reg_infty) <= 1.044537.
No decimal recognition as a rational number is performed. In particular if q_infty is an integer, it equals 1; rationality alone is not enough. The real interval is a rigorous independent enclosure, not a proof of equality with the rounded LMFDB value.

## 4. Third-digit ordinary p-adic quotient

The companion rank-two-quotient-mod125-check.mjs independently calculates the ordinary cyclotomic second coefficient and height matrix to precision 125. It reuses the previously certified level-32 integer plus-Manin vector (not its previous moment outputs), and computes the twisted symbols by exact continued fractions and the primitive character of discriminant 136. The canonical period scaling factor 16 from c7990147 is retained. The known-basis correction left at 8045e68c is now unnecessary for E34, by Section 2.

For the height computation, use the uniqueness theorem for the ordinary sigma function (Mazur–Stein–Tate, theorem cited and used at b44189ee), and the CM automorphism [i] on t=-x/y. As proved there, sigma(it)/i=sigma(t) for the short model with j=1728, hence sigma(t)/t in 1+t^4 Z_5[[t]]. This is also consistent with the actual explicit statement in Section 2.3 of Calonge Fabregat, that the formal Weierstrass sigma function applies with s_2=0 in this CM case. After the exact multiplier 8, t has valuation at least one, so log(sigma(t)/t)/5 vanishes modulo 125. Let u be the unit part of t divided by the positive square denominator of x, computed modulo 625. For z=u^4-1 modulo 625,
    log_5(u)/5 = (z/5-z^2/(2*5)+z^3/(3*5))/4 mod125.
Terms of degree k>=4 have valuation k-v_5(k)-1>=3. Exact group arithmetic verifies the actual smooth or formal reduction at each bad prime and t and the denominator have equal positive 5-valuations, as required by the height formula. Divide the normalized logarithm by 64 to undo the multiplier 8.

The resulting normalized quadratic height residues on P,Q,P+Q are 92,4,64 modulo125. Polarize with a factor 1/2 to obtain H0=[[92,109],[109,4]] mod125, det H0=112. The source's bilinear cyclotomic matrix is -2p H0 and gamma=6, so the normalized regulator Reg_gamma=4 det(H0)/(log_5(6)/5)^2. The log computation gives log_5(6)/5=111 mod125, hence Reg_gamma=38 mod125.

For the symbol measure, the three raw moment triples through levels 25,125,625 (precisions 5,25,125 respectively) are
    (0,0,3), (0,0,8), (0,0,33).
All folded measures agree at the previous precision; the central symbol is zero exactly, and the exact vanishing of the first coefficient is already justified by the base order certificate. The unit root is 3 mod5,13 mod25,113 mod125. The canonical coefficient is c2=33/16=88 mod125, and the Euler factor (1-alpha^-1)^2=101 mod125. Hence by the actual formula (3.1) of Calonge Fabregat,
    q_5=c2/((1-alpha^-1)^2 Reg_gamma)=1 mod125.
The finite result is exact, with 625 cached integer symbol evaluations and the full basis now proved. It does NOT assert q_5=1 in Z_5.

A precise conditional uniqueness criterion follows. Suppose q_infty=a/b is rational in lowest terms with b>0 and b<=2500, and suppose the comparison holds at precision 125, i.e. q_infty=q_5 mod125 in Q_5. Then b is prime to 5 (because the residue is a unit), and 125 divides a-b. But the certified real interval gives |a-b|<=0.044537*b<125. Thus a=b and q_infty=1. The bound on the denominator and the congruence with the real quotient are both additional UNPROVED hypotheses, not consequences of the calculation. Without a denominator bound, arbitrarily many rationals in the real interval can satisfy this p-adic congruence, e.g. 1+125/b with arbitrarily large b prime to 5. Even proving q_infty=1 would not prove q_5=1 from a finite congruence. This illustrates the actual missing global arithmetic input.

## 5. Independent cyclotomic all-layer Sha consequence

There is a useful exact deduction that does not use H1 or any of the recent preprint's anticyclotomic results. Consider either E34 at p=5 or E210 at p=13, in its ordinary cyclotomic Z_p-extension of Q. At 4abd508e and 46399f18 the exact symbol moments gave an ordinary series T^2 times a unit; at c7990147 its canonical Neron normalization differs by the p-unit 16, so the established ordinary CM main conjecture gives char(X)=(T^2), not merely after inverting p. The known rank certificates and ordinary control give rank two and finite primary Sha at every finite layer; at 4febbe72 the point-rigidity argument proved the actual groups of rational points are unchanged (total ramification at p and absence of p-torsion). The base primary Sha was proved zero at c7990147. All these are earlier inputs, independent of Calonge Fabregat's H1 and of q_p=q_infty.

Write S_n for classical p-primary Selmer over the finite cyclotomic layer Q_n and S_infty for the usual ordinary/classical group at infinity in the main conjecture. The restriction maps into S_infty are injective, since E(Q_infty)[p^infinity]=0 and inflation–restriction. They respect the usual local conditions by restriction. The common divisible Mordell–Weil subgroup W=E(Q) tensor Q_p/Z_p is identical at all layers by actual point rigidity, and injects into S_infty. Hence each Sha(E/Q_n)[p^infinity]=S_n/W injects compatibly into S_infty/W. Its Pontryagin dual is the kernel of X -> W^vee=Z_p^2. The structure theorem with char(X)=(T^2) and mu=0 shows X is finitely generated over Z_p of rank two. The kernel is finite. Thus the finite primary Sha groups inject compatibly into one fixed finite group, independently of any uniform integral control bound.

The Cassels–Tate stabilization lemma proved at fc37a446 now applies directly: restriction is injective, finite orders are bounded, so the maps eventually become isomorphisms; the pairing scales by p^r under restriction over r steps, contradicting nondegeneracy on a nonzero stabilized finite primary group. Therefore
    Sha(E34/Q_n)[5^infinity]=0 in the cyclotomic Z_5 tower,
    Sha(E210/Q_n)[13^infinity]=0 in the cyclotomic Z_13 tower
for ALL n>=0. The direct-limit classical Selmer dual is exactly Z_p^2 with trivial Gamma action, since every finite group is the unchanged Kummer group. This argument makes no claim that a separately defined infinite-level Selmer group equals the direct limit without checking its definition. It does not compute other primary groups or absolute BSD quotients. The Cassels–Tate lemma uses classical pairing nondegeneracy modulo divisible elements and norm–restriction adjointness as proved in fc37a446; no new source proof audit is claimed here.

## 6. Handoff and limits

- Actual source check confirms the real/p-adic comparison remains Conjecture 3.8 and the generalized Perrin-Riou comparison is a separate conjectural input; the published p-adic formula is not a complex rank-two theorem.
- Executed two new exact JS checks. Proved global saturation by a uniform height bound and an exhaustive finite necessary region, enclosed the real quotient independently, and proved q_5=1 mod125 in the full basis. Reused the prior exact L'' enclosure and integer Manin vector, without rerunning their original construction. No external CAS dependency.
- Established the independent primary-Sha vanishing consequence in both ordinary cyclotomic towers from earlier exact ordinary certificates and established Iwasawa/Cassels–Tate theory. This is not another application of the recent anticyclotomic preprint.
- No full repository suite, formal proof checker, independent full audit of all preceding certificates, proof of rationality or denominator bound for q_infty, exact value of q_5 or full Sha size. No general rank-two converse or proof of BSD. No originality claim.
- Next: a genuine common rational realization or a theorem forcing rationality and comparison, not further decimal recognition or finite congruence checks. The present computation closes the basis-normalization issue and is a reproducible check on any proposed identity, but is not a proof of that identity.
