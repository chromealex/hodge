# BSD-STRING-26 — CM sigma simplification and the exceptional prime 61

Base a5889c92fec960d5e208ace7db4e410fd2bd16df. HEAT's theory-heat-sha-primary-census.md already certifies all 165 good primes through 1000, with a special calculation at 61. This is not a new primary closure. We remove its dependence on PARI for the exceptional ordinary regulator and make the modular-symbol period normalization explicit. We retain the algebraic rank-two result from the project and the published ordinary CM main conjecture as inputs.

## 1. All-good-split-prime simplification

For E:y²=x³-1156x and any good split ordinary p>=5, the automorphism J:(x,y)->(-x,iy) is defined over Q_p (i²=-1). The ordinary unit-root complement is canonical and respected by J. Katz's weight-two modular form E_2(E,omega) with this ordinary splitting scales as u^(-2) when omega is replaced by u*omega. Since J^*omega=i*omega, invariance under isomorphism gives E_2(E,omega)=-E_2(E,omega), hence exactly zero. Equivalently the Frobenius unit-root line in de Rham cohomology is spanned by x*omega: it is stable under J, which acts by opposite eigenvalues on omega and x*omega, and it is complementary to the Hodge line. No computation of Frobenius or E_2 is necessary in this special family.

Harvey, Efficient computation of p-adic heights, DOI 10.1112/S1461157000000528, section 2.1 equation (1), gives x(z)+c=-(log sigma)'' with c=(a1²+4a2-E_2)/12=0, z the formal logarithm. The canonical sigma has integral coefficients at good ordinary p>=5. In t=-x/y the automorphism acts by it and preserves the differential equation after the appropriate scaling; by uniqueness of the normalized sigma, sigma(it)=i*sigma(t). Thus its only nonzero degrees are 1 mod 4, so sigma(t)=t+O(t^5) with integral coefficients. Alternatively x(z)=z^(-2)+O(z²) and z=t+O(t^5) give the same missing coefficients. Consequently sigma(t)/t=1 mod p^4 for t in p Z_p, uniformly for good ordinary p. The normalized height H=log_p(sigma([N]R)/D)/(p N²) from STRING-25 may be evaluated modulo p³ using only the ordinary rational point coordinates of [N]R.

Write x([N]R)=a/D², y([N]R)=b/D³ with gcd(a,D)=gcd(b,D)=1. Assume nonsingular reduction at the bad primes and reduction to O at p. Put u=-a/b, w=u^(p-1)-1 mod p^4, w divisible by p. Then the exact formula is

    H(R) = (w/p - w²/(2p) + w³/(3p))/((p-1)N²) mod p³.

This follows from the Iwasawa logarithm of u, expansion log(1+w) mod p^4, and the sigma congruence. It needs N a p-unit. No ordinary E2 approximation or transcendental numerical recognition. The integrality argument for the whole free lattice in STRING-25 applies using 12*#E(F_p). Classical inputs: Katz weight-two scaling, canonical ordinary splitting, and Harvey's sigma formula; the 2026 preprint Sebbar–Besrour arXiv:2611.14502 also explicitly notes the extra-automorphism zero at j=1728. No general novelty claimed.

## 2. Independent exact regulator at 61

The Python standard-library replay bsd/string-61-height-check.py computes #E(F_61)=72 directly. It evaluates [72]R for P=(-16,120), Q=(-2,48), P+Q by exact Fraction arithmetic, and verifies all reduction/denominator hypotheses (including nonsingularity at both bad places), then repeats at 144. Outputs modulo 61³=226981:

    H(P)=100465
    H(Q)=182392
    H(P+Q)=200585
    B_H(P,Q)=185845
    det(B_H)=35990=61*590
    det(B_H)/61 mod 61=41.

Thus v_61(det B_H)=1, and the unnormalized p-adic regulator has valuation 3, independently confirming the earlier PARI result at the level of valuation. The pairing conventions differ by factors of 2 or sign; the valuation is invariant under those units. Dividing the unnormalized regulator by log_p(1+p)^2 subtracts 2 from the valuation. Since the normalized pairing is integral on the full free Mordell-Weil lattice and determinant scales by the square of a lattice index, valuation 1 also implies the subgroup spanned by P,Q has 61-unit index (otherwise its determinant would have valuation at least 2). Hence the normalized cyclotomic regulator of the full free lattice has valuation 1. This extends the independent saturation argument of STRING-25 to 61; it does not rely on its previously reported PARI value.

## 3. Exact analytic coefficient and normalization

A separate C replay uses the 48-entry level-32 Manin vector from theory-rank-two-ordinary-symbol-certificate.md, not the earlier PARI-exported 768-entry table. That vector was proved to represent the true plus symbol up to normalization by rational nullity one, and has S1(0)=1. We do not recompute the nullspace in this stage. For D=34, use the primitive even quadratic character mod 136 and B(r)=sum chi(u) S1(r+u/136). The twist identity by Gauss sums gives the precise scale: write F_j(r) for the real cusp integral of the normalized newform on E_j and Omega_j for the full Neron real period. Then S1=F_1/L(E1,1), and B=sqrt(136)*F_34/L(E1,1). The exact classical base ratio L(E1,1)/Omega_1=1/8 (LMFDB 32.a3, https://www.lmfdb.org/EllipticCurve/Q/32/a/3, analytic Sha explicitly labelled exact, not an assumption of BSD for E1). Both models have minimal differentials, by the STRING-25 minimality check and the minimal model of E1; the real change x=34*x1,y=34^(3/2)*y1 gives Omega_34=Omega_1/sqrt(34). Therefore B=16*F_34/Omega_34 exactly. The alternative connected-real-period convention changes this by 2, still a unit. The ordinary CM main-conjecture canonical period differs by a p-unit in the standard Neron normalization for these good split primes. In particular no numerical recognition of the factor 16 from higher twists is required here; the base exact modular-symbol L-ratio is a standard external computed input, not independently rederived.

For M=p^n, the integral ordinary measure at a mod p^(n+1) is alpha^(-n-1) B(a/p^(n+1))-alpha^(-n-2) B(a/p^n), alpha the unit root. The second moment weighted by binom(j,2), where <a>=(1+p)^j mod p^(n+1), gives c2 mod M by the finite moment lemma in theory-rank-two-cyclotomic-moments.md. This holds because binom(j,2) is unchanged mod M when j is changed by M. Exact replay, all c0,c1 residues zero:

    p   n  alpha  c2 (raw)
     5  2     13    8
    13  2    137   21
    29  1     19   23
    37  1     35   35
    41  1     31   18
    53  1     39    5
    61  1     51    0
    61  2   3345 1525

At 61 the raw coefficient has valuation exactly 1 (1525=25*61). Dividing by 16 preserves the valuation; the Neron-normalized residue c2/61 mod 61 is 25/16=13 mod 61. Exact c0=0 from the central twist symbol B(0)=0, exact c1=0 by the usual ordinary functional equation and positive root number (earlier certificate). Alternatively the algebraic-rank lower bound and characteristic-ideal divisibility imply both vanish exactly. Thus ord_T L_p=2.

## 4. Arithmetic consequence using published results

For good split ordinary p, the CM main conjecture of Rubin (Invent Math 103, 1991, 25–68) gives the ordinary cyclotomic characteristic-ideal comparison for the Neron-normalized L_p; see the introduction of Pollack–Rubin, Ann Math 159 (2004), which explicitly records the ordinary CM result over Q. We only need char(X)|L_p. No surjective mod-p representation hypothesis from the non-CM computations is used. Stein–Wuthrich, Algorithms for the arithmetic of elliptic curves using Iwasawa theory, Theorem 6.1 (Schneider/Perrin-Riou/Jones; indexed theorem text at https://wstein.org/papers/mcom2649-iwasawa-alg.pdf#page=20), gives ord_T char(X)>=r, equality iff primary Sha finite and the p-adic height nondegenerate, and the usual leading-term equality up to p-unit. For 61 the rank is 2 and the analytic order is 2, forcing equality. The Euler factor (1-alpha^(-1))² is a unit since alpha mod 61=51; Tamagawa orders and rational torsion (order 4) are prime to 61. The full normalized regulator has valuation 1 by section 2. Consequently

    1 >= v_61(lead char(X)) = 1 + v_61(#Sha[61^inf]).

Hence Sha(E34/Q)[61^inf]=0, without assuming its finiteness in advance. This independently strengthens the existing exceptional-prime calculation, not a prime outside the census. The same published formula together with the unit determinants of STRING-25 and the above unit c2 certificates proves the already known result at 5,13,29,37,41,53. All analytic/arithmetic equality claims here concern valuations, not a canonical scalar equality of complex and p-adic BSD quotients.

## 5. Handoff

Run python3 bsd/string-61-height-check.py and cc -O3 -Wall -Wextra bsd/string-ordinary-coefficient-check.c -o /tmp/bsd-ordinary-check && /tmp/bsd-ordinary-check. Both exact scripts were actually run locally, including repeat height calculation at 144. C run took about 1.7 seconds in the working environment. An initial JS attempt timed out, so Python Fraction was used. The C replay inherits the previously derived exact symbol vector; it is an independent implementation, not independent construction of the modular form or period. Indexed source excerpts from Harvey and Stein–Wuthrich, ordinary main-conjecture statement from Pollack–Rubin, and actual HTML of LMFDB 32.a3 and Sage's p-adic L-functions documentation were checked. No full PDF opened, no full repository suite or external referee review. No new primary closures, no uniform all-prime nonvanishing, no proof of complex BSD. Novelty of the specialized sigma-height replay unverified. Next target: uniform control of the valuation difference between the analytic coefficient and normalized regulator, not another proof for primes already in the census.
