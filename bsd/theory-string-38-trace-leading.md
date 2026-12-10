# BSD-STRING-38 — trace reconstruction and precision of the leading scalar

Base 8f80c4d7bac21b2657aae8d3e1e785f460567404. This stage does not construct the common Fukaya–Kato zeta element. It proves an exact finite-character reconstruction theorem for the leading scalar of a known integral analytic series, including a nonuniform precision bound. It independently replays the second coefficient at the exceptional prime 61 using a different low-precision moment calculation. It does not prove a comparison with the complex BSD quotient.

## 1. Reconstruction without the trivial character

Let p>=5, F=T² A with A in Z_p[[T]], and M=p^n. Let nu_n(T)=((1+T)^M-1)/T, monic distinguished of degree M-1 with constant M. Weierstrass division writes A=Q nu_n+P, deg P<M-1, over Z_p. Put X=1+T; the polynomial nu_n has the M-1 distinct nontrivial M-th roots of unity as roots in the X coordinate. Lagrange interpolation of P at X=1 uses weight nu_n(0)/((1-zeta)* derivative of nu_n at zeta-1)=-zeta, because the derivative is M*zeta^(-1)/(zeta-1). Therefore

    c2=A(0) = -sum_{k=1}^n Tr_{Q_p(zeta_{p^k})/Q_p}
             (zeta_{p^k} F(zeta_{p^k}-1)/(zeta_{p^k}-1)^2) mod p^n.

This requires exact T² divisibility and integrality, known for the actual raw ordinary series E34 by the preceding certificates. The same proof applies to F/d with a known divisor d in Z_p[[T]] having no zero at these characters, if F/d is integral. It is an additive trace formula, not a reconstruction from multiplicative norms; the norm-unit ambiguity in theory-rank-two-cyclotomic-coleman-limit.md is consistent with it. Full individual interpolation values at all levels determine the leading scalar exactly as the limit of these sums. Exact finite-character agreement alone cannot improve the uniform p^n bound for A: adding nu_n to A preserves the evaluations and changes A(0) by p^n. This is a formal example, not another elliptic L-function. No use of BSD, the main conjecture or a geometric comparison is needed for this reconstruction.

## 2. Level-specific precision and its sharpness for independent errors

Let pi_k=zeta_{p^k}-1, e_k=(p-1)p^(k-1), and normalize v_pi(pi_k)=1. The ring of integers is Z_p[pi_k]. The different exponent d_k=k e_k-p^(k-1), from the derivative of Phi_{p^k}(X)=(X^(p^k)-1)/(X^(p^(k-1))-1) at zeta: numerator derivative valuation k e_k, denominator valuation p^(k-1). For integer r the trace ideal of pi_k^r O_k is precisely p^floor((r+d_k)/e_k) Z_p: inclusion in p^a is equivalent to pi_k^(r-a e_k) O_k lying in the trace dual O_k^*=pi_k^(-d_k) O_k. Since the trace dual is an O_k-module, this equivalence follows directly from its definition. Multiplication by zeta does not change the ideal.

Thus to compute the kth trace modulo p^n it suffices to know F(zeta-1) modulo pi_k^((n-k)e_k+p^(k-1)+2). For division by the known full factor T²g with g from STRING-31, replace +2 by +4 because v_pi(T²g)=4 at all nontrivial roots for p=61. That variant assumes exact knowledge of the factor or a justified approximation; the higher digits of g are still unknown. These precision bounds are optimal for independent additive errors in the local evaluation fields, not necessarily for errors constrained by a common integral analytic function or functional equation. Trace-duality reference: Local fields, Ramification groups and the different, Section 3 https://openmaths.org/courses/NT-LOC/NT-LOC-09.html (actual HTML retrieved). The monogenic different formula is standard.

At k=n only precision p^(k-1)+2 in the uniformizer is needed for F, rather than p^n in the rational valuation. This is a real improvement in necessary local input precision, not a claim of lower asymptotic cost to acquire every character value.

## 3. Concrete second-digit formula

Take n=2. Let F_1 be the polynomial in T obtained from the level-p quotient of the measure (symbols at denominator p²), using coefficients modulo p²; write f_1,j for its coefficients, deg F_1<p. At primitive p-th roots it agrees with F modulo p². Its constant f_1,0=0 mod p² (total mass zero). In this cyclotomic field Tr(zeta/(zeta-1))=(p-1)/2 by pairing inverse roots; Tr(zeta T^i)=-1 for i=0, and zero for 1<=i<=p-2, by binomial expansion and the Ramanujan sum for nontrivial powers. Thus the first trace equals (p-1)/2*f_1,1-f_1,2 modulo p². Replacing F by F_1 incurs no error at that precision after taking the trace, by Section 2.

For k=2, Section 2 needs F modulo pi_2^(p+2). The true integral series can be truncated there at degree p+1, and its coefficients through that degree modulo p suffice since e_2=p(p-1)>=p+2. Exact c0=c1=0. In the trace of zeta*T^i, 0<=i<=p-1, all terms vanish except at i=p-1, where the trace is -p: indeed Tr(zeta^j)=0 for 1<=j<p, Tr(zeta^p)=-p. Consequently

    c2 = f_1,2 - (p-1)/2*f_1,1 + p*c_(p+1) mod p².

Only c_(p+1) modulo p is needed from the high layer. Lucas gives binom(j,p+1)=j_0*j_1 mod p, with j=j_0+p*j_1; the lower-level stabilization term cancels modulo p by sum_{j_1} j_1=0 for each fixed lower unit. The raw c_(p+1) is therefore the level-p³ raw symbol sum weighted by j_0*j_1, times a_p^(-3) mod p. All period factors are as in STRING-26 (raw 16 times the Neron-normalized symbol). Unlike the direct second-digit ordinary moment of STRING-26, this high-level calculation uses only mod-p unit root and weights.

Executed C replay (exact integer arithmetic; inherited 48-entry Manin vector from the earlier nullspace certificate):
 p=5,  ap=-2,  alpha=13,   F1=(0,10,8),     c6=4 mod5,   c2=8 mod25
 p=13, ap=-6,  alpha=137,  F1=(0,130,99),   c14=2 mod13, c2=21 mod169
 p=61, ap=-10, alpha=3345, F1=(0,2135,2928),c62=51 mod61,c2=1525 mod3721
The lower moment contribution was checked zero in all three cases. This independently reproduces the existing second-digit coefficients (not new digits). At 61 it confirms v_p(c2)=1, and the low-layer approximation alone would give a different result. All three tests ran locally. The initial compiler reported a misleading-indentation warning because free followed the loop on the same line; the saved version separates that line without changing the calculation.

## 4. What this does and does not normalize

Burns–Venjakob, On the leading terms of zeta isomorphisms and p-adic L-functions in non-commutative Iwasawa theory, Doc. Math. 2006, Conjecture 4.1 (Fukaya–Kato) and introduction, indexed text https://www.kurims.kyoto-u.ac.jp/EMIS/journals/DMJDMV/vol-coates/burns_venjakob.pdf#page=24 and publisher abstract https://ems.press/books/dms/254/5032 retrieved this turn. The conjectural canonical global zeta morphism interpolates complex leading coefficients through period and local comparisons; the ordinary scalar F used here is an already-defined analytic series, not a proof of that global morphism. The trace theorem fixes its augmentation scalar from full individual interpolation values but does not show that the complex determinant specializes to it. A common normalized zeta element or a genuinely independent complex/p-adic comparison is still required. No new Sha closure, no proof of q_p=q_infty, no BSD proof.

## 5. Handoff

Reproduce: cc -O3 -Wall -Wextra bsd/string-trace-leading-check.c -o /tmp/bsd-trace-check && /tmp/bsd-trace-check. The exact C algorithm was executed in the local container and passed all three fixture comparisons. No new independent construction of Manin vector, no full suite, no full audit of global zeta conjectures. No full PDF opened; only indexed excerpt and HTML sources above. Classical interpolation, Lucas and local trace-dual theory are prior art; specialized trace precision/reconstruction and second-digit identity novelty unverified. Next: seek a genuinely independent global zeta comparison, not further scalar extraction from the same analytic measure.
