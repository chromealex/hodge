# BSD — the quadratic large-sieve barrier and an exact projective Fourier transform

Follow-up to theory-constructive-genus-three-explicit-formula-criterion.md at 96aee27e. We prove that changing the nonnegative one-level test alone cannot lower the previous support threshold, derive the actual loss of the ordinary quadratic large sieve for the thin prime-tuple family, and obtain an unconditional growing-prime-range average for the *relaxed*, locally sifted lattice family. The last result exploits the degree-eight binary form rather than treating twists as arbitrary integers. It does NOT give the required weighted prime-tuple estimate, GRH, analytic-rank-two infinitude, or BSD.

## 1. Family and notation

Retain the rectangle
    sqrt(X)/4 <= m <= sqrt(X)/3,
    sqrt(X)/16 <= n <= sqrt(X)/12,
with m=210*a, a=47 mod 840, n=11 mod 840. Write
    D(m,n)=mn(m-n)(m+n)(3m-n)(3m+n)(3m^2+n^2).
On the rectangle D is positive and comparable to X^4. The actual family F_X consists of tuples for which a,n,m-n,m+n,3m-n,3m+n,3m^2+n^2 are seven distinct primes outside {2,3,5,7}. Each resulting D is squarefree with eleven prime factors and the previous algebraic certificate gives rank two and trivial 2-primary Sha. Its conductor is comparable to R=X^8. Let H_X=|F_X|. The prime-value asymptotic and its region extension used in the preceding notes give H_X comparable to X/(log X)^7. This size input uses the external Achenjang–Woo preprint; it is not independently proved here.

For odd primes p>=11 put a(p)=a_(E_1)(p), b(p)=a_(E')(p) for E_1:y^2=x^3-x and E':y^2=x^3+27x, A_C(p)=2a(p)+b(p), and d_p=p-6-(-3/p). The local model is B(p)=-a(p)*A_C(p)/d_p. As proved in the earlier notes, each fixed prime has limiting mean a_D(p)=B(p) on F_X, where a_D(p)=a(p)*(D/p) including the additive bad-prime convention.

## 2. Optimality of the support threshold among nonnegative one-level tests

Let phi be an even nonnegative real Schwartz function with phi(0)=1 and Fourier transform supported on [-sigma,sigma], using exp(-2*pi*i*u*x). Poisson summation on the lattice (1/sigma)*Z gives
    sum_(j in Z) phi(j/sigma)=sigma*sum_(k in Z) hat_phi(k*sigma)
                            =sigma*hat_phi(0).
The two boundary terms vanish by continuity and compact support. The left side is at least one, because the summands are nonnegative and phi(0)=1. Consequently
    hat_phi(0)>=1/sigma.
The same reasoning applies to the sinc-squared function used previously, by Poisson summation with absolutely convergent lattice sums (or approximation). Sinc-squared attains equality. Thus the previous choice was extremal for the conductor term in this class, not an arbitrary numerical choice.

For any such fixed phi, assume GRH on the family and assume that the first-prime discrepancy with weight hat_phi tends to zero as in the preceding explicit-formula note. The model first-prime and actual prime-square limits are respectively 2 and 1/2 for every phi: indeed the half-line integral of hat_phi equals phi(0)/2=1/2 by Fourier inversion and evenness. The partial summation arguments in the preceding note apply to smooth compactly supported hat_phi, whether or not its values are nonnegative. The conductor contribution is hat_phi(0), and higher powers and archimedean error tend to zero. Consequently the bound from this nonnegative one-level test is
    limsup mean_X r_an(D) <= hat_phi(0)+5/2.
No bound strictly below four can be derived from this expression for sigma<=2/3, since its right-hand side is at least 1/sigma+5/2>=4. This is a restriction on the stated method and model, not an impossibility theorem for all analytic methods, improved one-sided error estimates, sign-changing tests combined with additional zero information, or higher-level densities. In particular GRH is still an extra premise.

## 3. What the ordinary quadratic large sieve actually gives

For any dyadic prime interval P<p<=2P in the support, put
    c_p=a(p)*(log p)/p*hat_phi(log p/log R),
where phi is one fixed test as above (the sinc-squared test works as well). Hasse and the prime number theorem or elementary Chebyshev bound give
    sum_p |c_p|^2 <<_phi log(2P).
Each D occurs at most 110 times among the tuples: a and n are distinct prime divisors of D, so the ordered pair has at most 11*10 choices and determines m,n. Write w_d for the multiplicity of the odd squarefree number d=D/2. Then sum_d w_d=H_X and sum_d w_d^2<=110 H_X. Since (D/p)=(2/p)*(d/p), absorb (2/p) into c_p, and apply Cauchy–Schwarz and the Heath-Brown quadratic large sieve with d<=M, M comparable to X^4:
    |mean_X sum_(P<p<=2P) c_p*(D/p)|
    <<_(epsilon,phi) (MP)^epsilon * sqrt((M+P)*log(2P)/H_X).
Here reciprocity can put the symbols in either orientation, splitting into mod-4 classes if necessary; the squarefree odd d and prime p meet the hypotheses of the sieve. Reference: D. R. Heath-Brown, A mean value estimate for real character sums, Acta Arithmetica 72 (1995), 235–275, DOI 10.4064/aa-72-3-235-275, Theorem 1; publisher metadata https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/72/3/108575/a-mean-value-estimate-for-real-character-sums and the explicit statement quoted as Theorem 2.4 in Soundararajan–Young, The second moment of quadratic twists of modular L-functions, https://ems.press/content/serial-article-files/31734?nt=1 (web search text inspected). The exponent epsilon can absorb the square root of the usual (MP)^epsilon factor.

Even with the family-size input H_X comparable to X/(log X)^7, the right side is of size at least X^(3/2) up to logarithmic factors as a *bound*, before the extra P loss for P>X^4. Thus it cannot establish a vanishing normalized first-prime discrepancy or the one-sided tolerance of the preceding note. This is not a lower bound on the actual character sum. The result pinpoints the loss M/H_X from extending a very sparse family to all squarefree d<=M. Factoring D inside an application of this inequality alone does not remove that loss: the seven prime candidates are linked by the same two variables, so independent averaging over their factors would be an unjustified replacement. We make no claim that a more sophisticated bilinear estimate exploiting these links is impossible.

For comparison, David–Devin–Fazzari–Waxman, Average analytic rank for the L-functions of the elliptic curves y^2=x^3-dx, arXiv:2608.06286 (6 Aug 2026), abstract and introduction at https://arxiv.org/abs/2608.06286, obtain under GRH one-level support up to 3/5 for the family of odd fourth-power-free d, and up to 1 under a further quartic Gauss-sum conjecture. This is a different averaging family, not the even sparse square subfamily d=D^2 or our prime tuples. Neither its rank bound nor its support estimate can be restricted to our family merely by inclusion. This literature check is not a claim that the above is the best possible estimate for our family.

## 4. Exact Fourier transform of the binary form

A stronger structural identity is available without enlarging the parameter to an arbitrary squarefree integer. Work over F_p for p>=11 and define
    g_p(m,n)=(D(m,n)/p), j_p(m,n)=|g_p(m,n)|.
Both vanish at the origin and are constant on each nonzero projective direction because the binary form is homogeneous of even degree eight. For either such function h, write h(L) for its value on L minus the origin and T_h=sum_(L in P^1(F_p)) h(L). Then
    T_g=-A_C(p), T_j=d_p.
The complete unnormalized additive transform is
    H_h(A,B)=sum_(m,n mod p) h(m,n)*exp(2*pi*i*(Am+Bn)/p).
We claim the exact formula
    H_h(0,0)=(p-1)*T_h,
    H_h(A,B)=p*h(L_(A,B))-T_h     if (A,B)!=(0,0),
where L_(A,B) is the projective kernel of Am+Bn. To prove this, sum first over nonzero multiples of a representative of each direction. The additive sum on that direction is p-1 if the linear functional vanishes and -1 otherwise. Exactly one direction is in its kernel. The formula follows immediately.

Thus every nonzero frequency has absolute value O(p), uniformly, using |T_g|<=6sqrt(p) from the genus-three Weil bound and T_j<=p+1. The zero frequencies have the different sizes dictated by the exact arithmetic main terms. Unlike a generic incomplete polynomial-character estimate, this identity gives every additive coefficient with no unknown character sums beyond the projective direction values.

## 5. Growing-prime-range theorem for a locally sifted lattice family

Let q be a squarefree positive integer, coprime to 840, with q<=X^delta for a fixed 0<=delta<1/2. Define G_(X,q) by keeping *all* integer pairs in the same rectangle and original congruences, for which the seven prime candidates are units modulo q. Primality and distinctness are NOT required. q=1 is allowed. At each p|q there are (p-1)d_p admissible residue pairs; since p>=11 all these counts are positive. CRT makes the allowed q-residue classes a nonempty Cartesian product of these sets locally. Each such pair of classes in the two free variables u,v cuts out a subrectangle of a progression, with U,V comparable to sqrt(X)/q, uniformly once X is large. Its size differs from the common area-in-lattice-units by relative O(q/sqrt(X)).

Here the arithmetic quantity
    A_(m,n)(p)=a(p)*g_p(m,n)
is merely a quadratic-character-weighted fixed trace. It agrees with the prime-family coefficient on the actual squarefree parameters. For general composite or nonsquarefree D we do not identify it with the local coefficient of the twist by the squarefree part if p divides D to even order. This distinction prevents a false analytic-rank statement for the relaxed family.

For p not dividing q, reduce each progression rectangle modulo p. Because the affine step sizes are units modulo p, the nonzero-frequency bounds in section 4 are unchanged under the invertible diagonal linear substitution and translation. For an interval I of length U, its unnormalized transform satisfies
    |hat I(0)|=U,
    sum_(A!=0)|hat I(A)| << p log(2p).
The last estimate follows from the geometric progression formula: for frequency with least absolute representative r, |hat I(r)|<=min(U,p/(2|r|)), and sum over 1<=|r|<=p/2. The same holds for V. Fourier inversion on the product group and the O(p) nonzero-frequency bound now give, for h=g_p or j_p,
    sum_(rectangle) h = ((p-1)*T_h/p^2)*U*V
                        + O((U+V)*log(2p)+p*log^2(2p)).
Indeed the terms with just one frequency nonzero contribute O((U+V)log(2p)); the terms with both frequencies nonzero contribute O(p log^2(2p)). The constant is uniform in the locations of the intervals and their invertible affine step sizes. Summing over admissible q-residue classes and dividing by the total rectangle count proves
    mean_(G_(X,q)) g_p = -(p-1)*A_C(p)/p^2
                        + O(q*log(2p)/sqrt(X)+q^2*p*log^2(2p)/X)
for p not dividing q.

At p dividing q, the ideal measure uniform over admissible q-residue classes projects to the uniform admissible p-measure by CRT. Its mean g_p is exactly -A_C(p)/d_p. The relative variation O(q/sqrt(X)) of actual class sizes gives an empirical error of O(q/sqrt(X)), no Fourier completion required. At p not dividing q the full-residue main term differs from the conditional local model -A_C(p)/d_p by O(p^(-3/2)): the proportion of inadmissible pairs is O(1/p), and the conditional mean is O(p^(-1/2)). Multiplying by a(p), the main-term difference is therefore O(1/p), absolutely summable with weight log(p)/p.

Let Z=X^theta and take 0<theta< (2/3)*(1-2delta). The above estimates, Hasse, and Chebyshev plus partial summation give
    sum_(11<=p<=Z) (B(p)-mean_(G_(X,q)) A_(m,n)(p))*log(p)/p
    = O(1) + O(q*sqrt(Z)*log(2Z)/sqrt(X)
                + q^2*Z^(3/2)*log^2(2Z)/X)
    = O(1)+o(1).
The error estimate is uniform for all q in the specified range. Indeed theta< (2/3)*(1-2delta) makes both exponents negative: delta+theta/2-1/2<0 and 2delta+3theta/2-1<0. We used sum_(p<=Z) log(p)/sqrt(p) << sqrt(Z) and sum_(p<=Z) sqrt(p)*log(p) << Z^(3/2). The bound remains true in absolute value after taking the absolute discrepancy term by term, with the displayed O(1) accounting for the difference between the two local models. Consequently the normalized discrepancy is o(1) on this relaxed family with any bounded Fourier weight on this range. For q=1 this reaches Z=X^(2/3-epsilon); with R=X^8 its effective Fourier support is below 1/12. For a growing pre-sieve modulus q<=X^delta the available exponent decreases as specified. This is an unconditional theorem about parameter character sums, not about the analytic ranks of G_(X,q).

The relaxation is essential: if q includes small fixed or growing primes, the true prime tuples are eventually among these sifted tuples provided the candidate primes exceed every prime dividing q. The estimate on a superset does not control an average on its sparse subset. No statement that the actual prime tuples are representative of G_(X,q) has been proved. In particular this growing range is not a proof of the required support sigma>2/3 on F_X, nor even a growing-range theorem on F_X itself. Its value is the exact Fourier identity and a provable baseline for any future sieve-weighted or bilinear extension.

## 6. Handoff

- New symbolic results: optimal support threshold within the nonnegative one-level framework; explicit ordinary quadratic-large-sieve loss for the prime-value family; exact additive projective Fourier transform; unconditional growing-range estimate for locally sifted lattice tuples with modulus q<=X^delta.
- Verification: exact finite-field arithmetic on 21 primes 11..97, checking 87,047 cyclotomic histogram coefficients for both the character and the admissibility indicator, and 62 affine-rectangle residue-convolution identities. All PASS. The uniform results are symbolic, not inferred from tests. The standalone script bsd/genus-three-projective-fourier-check.mjs is included for reproducibility.
- No repository-wide test suite or formal proof checker was run. No estimate controlling the true prime tuples on a growing prime range was proved. No proof of GRH, new analytic rank certificate, infinitely many analytic-rank-two members, odd-primary Sha, or general BSD. No originality claim.
- Next: a genuine weighted character estimate for the actual seven-prime system would have to preserve the correlations between the linear factors and the norm form. The exact Fourier identity is available for this purpose; merely enlarging the parameter set or improving the nonnegative test function cannot close the remaining gap.
