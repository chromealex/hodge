# BSD — dyadic Bernardi height certificates and the remaining additive-reduction comparison

Continuation of theory-rank-two-supersingular-kato-certificates.md at 03c3dc6a2a839a62941597ec52c245ff8d7588e7. This stage computes an exact Bernardi sigma height on the local-logarithm kernel for E34 and E210 at p=2, with explicit coefficient bounds. The computation is successful, but we do NOT claim that the dyadic global Bockstein comparison has been established. In particular e=1 at 2 is a conditional deduction, not an unconditional conclusion of this note.

## 1. Scope and actual sources

The earlier exact 2-descent certificates established algebraic rank two and trivial Sha[2^infinity] for E34 and E210. Thus their rational compact Selmer corank at 2 is two. The arbitrary-prime rational CM Kato main conjecture of Burungale–Tian supplies the cyclic localized module and lifting exponent under the hypotheses discussed in e4d95d17. The published Annals abstract was rechecked: https://annals.math.princeton.edu/2026/203-1/p01 (DOI 10.4007/annals.2026.203.1.1). Its complex converse concerns corank zero, not two.

For the sigma differential equation and height formula we use W. Stein and C. Wuthrich, Algorithms for the arithmetic of elliptic curves using Iwasawa theory, Math. Comp. 82 (2013), 1757–1792, printed p.1770 (Section 4), https://wstein.org/papers/mcom2649-iwasawa-alg.pdf . The actual PDF page 13 (zero-based) was visually inspected. Their algorithm explicitly excludes p=2 and additive reduction on printed p.1760 (PDF index 3, also visually inspected); hence we use only the displayed Bernardi differential-equation construction and the formula for a point deep in the formal group, not their algorithm or its comparison theorems at those primes. The series convergence used here is proved directly for our short models. The general p-adic sigma formalism is due to Bernardi.

The arithmetic comparison needed for the lifting exponent is Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, https://kurihara.math.keio.ac.jp/bks4.pdf , Lemma 5.8 and its proof, printed pp.888–889 (PDF indices 33 and 34 visually inspected). That proof treats ordinary and good supersingular cases. In particular it does not justify substituting an additive-prime sigma computation into the same diagram. Besser's p-adic heights and Vologodsky integration (J. Number Theory 239 (2022), 273–297, DOI 10.1016/j.jnt.2021.12.005) proves the Coleman–Gross/Nekovar comparison in the semistable case. Besser–Muller–Srinivasan, p-adic adelic metrics and Quadratic Chabauty I (J. Reine Angew. Math. 828 (2025), 223–305, DOI 10.1515/crelle-2025-0063), constructs heights at bad primes; its abstract and the source excerpt about the semistable comparison were checked. Bianchi–Kaya–Muller, arXiv:2402.00169v2, sections 3–4, discusses arbitrary-reduction height algorithms. These results suggest routes through a field of good reduction and functorial descent; a precise all-prime comparison with the global Kato Bockstein in our setting has NOT been verified here. No claim of a full independent proof audit is made.

## 2. Exact series with a uniform dyadic tail bound

Let E_D:y^2=x^3-D^2*x, D even squarefree, and t=-x/y near O. Set A=D^2, so v_2(A)=2. Solving the equation and taking the formal branch of the square root gives
    x=t^(-2)*(1+sqrt(1+4A*t^4))/2,
    omega=dx/(2y)=B(t) dt,
    B(t)=(1+4A*t^4)^(-1/2)=sum_{j>=0} b_j*t^(4j),
    b_j=(-1)^j binom(2j,j)*A^j.
These identities follow by substitution and differentiation. In particular the formal elliptic logarithm is
    lambda(t)=sum_{j>=0} b_j*t^(4j+1)/(4j+1).
For j>=1 the middle binomial coefficient is even (for instance binom(2j,j)=2 binom(2j-1,j-1)), so v_2(b_j)>=2j+1.

Use Bernardi's odd sigma solution with leading term t and -(d/domega)^2 log sigma=x. Since x*B(t)=t^(-2)*(1+B(t))/2, integrating once, with the constant zero by oddness of the logarithmic derivative, gives
    (d/domega)log sigma = 1/t - sum_{j>=1} b_j*t^(4j-1)/(2*(4j-1)).
Multiplying by B(t), subtracting 1/t and integrating again gives
    log(sigma(t)/t)=sum_{j>=1} c_j*t^(4j),
    c_j=(b_j-sum_{i=1}^j b_{j-i} b_i/(2*(4i-1)))/(4j).
The constant is zero by normalization. All coefficients are explicit rational numbers. The numerator has valuation at least 2j: each b_i with i>=1 has valuation >=2i+1, the odd factor 4i-1 is a unit, and b_0=1. Hence
    v_2(c_j)>=2j-2-v_2(j).
For v=v_2(t)>=2,
    v_2(c_j*t^(4j)) >= (4v+2)j-2-v_2(j) >= (4v+1)j-1.
This last inequality uses v_2(j)<=j-1. Thus the series is convergent, and keeping j=1..6 gives the sigma logarithm modulo 2^40: the omitted terms have valuation at least 62. The same six nonconstant terms suffice for lambda(t) modulo 2^48, since the omitted j>=7 terms have valuation >= (2j+1)+(4j+1)v >=73. The leading log term has valuation v, strictly smaller than every other term. The ordinary integral sigma-unit theorem at odd primes is NOT used here.

## 3. Executed exact rational-coordinate check

Use the previous independent point pairs defined by triangle parameters (m,n):
    E34: (9,8),(25,9);
    E210: (5,2),(6,1).
If m*n*(m^2-n^2)=D*s^2, use the actual point (D*m/n,D^2*s/n^2). The companion rank-two-dyadic-bernardi-check.mjs checks this equation, computes P,Q,P+Q and their exact multiples by M=8 by rational group operations, and verifies that the multiples reduce to nonsingular points (or infinity) at every odd bad prime. At 2 all the multiples are in the deep formal group v_2(t)>=2. For the square denominator d of x(MR) the code verifies v_2(d)=v_2(t). The chosen short model is integral and globally minimal as in the earlier notes; no application of an ordinary good-reduction theorem at 2 is made.

Let B_eta(R)=2/M^2*log_2(d(MR)/sigma(t(MR))) denote the Bernardi quadratic height expression, in the convention of Stein–Wuthrich p.1770. We compute L(R)=log_2(sigma(t(MR))/d(MR)) exactly modulo 2^40. In this expression the unit part u of t/d is taken modulo 2^40 and its sign is chosen so that u=1 mod4. This does not change log_2(u). Writing z=u-1, the ordinary series sum_{k=1}^{40} (-1)^(k+1) z^k/k is correct modulo 2^40: for k>=41, 2k-v_2(k)>=k+1>=42. Every term is computed by exact division by the 2-part of k followed by modular inversion of its odd part. The sigma correction uses Section 2; no approximation via floating-point arithmetic or a non-dyadic sigma formula occurs.

The matrix HH in the script is
    [[2L(P), L(P+Q)-L(P)-L(Q)],
     [L(P+Q)-L(P)-L(Q), 2L(Q)]]
modulo 2^40, i.e. -M^2 times the polarized Bernardi height matrix. Let v be the smaller valuation of lambda(t(MP)),lambda(t(MQ)) and let l=(lambda(t(MP)),lambda(t(MQ)))/2^v. It is an exact primitive row in Z_2^2. The script computes it modulo 2^40 using the log values modulo 2^48, with v<=4 in these two cases. The exact vector q=(l_2,-l_1) generates the local-logarithm kernel in the known point lattice (and certainly the rational line); the fact that the original points are independent over Q is an earlier input, and no global saturation at 2 is needed for nonvanishing.

Results (all matrix and vector entries below modulo 2^40=1099511627776):
    E34:
       v_2(t(MP)),v_2(t(MQ)),v_2(t(M(P+Q))) = 4,4,6
       L(P),L(Q),L(P+Q) = 705350807296,883391969792,340225984512
       HH = [[311189986816,950506462976],[950506462976,667272311808]]
       l = (791142019245,1007215431023)
       HH*q = (450595147520,5111123200)
       q^t HH q = 615430551552, valuation 11
    E210:
       v_2(t(MP)),v_2(t(MQ)),v_2(t(M(P+Q))) = 3,3,4
       L(P),L(Q),L(P+Q) = 1054696894912,962662713664,998300594432
       HH = [[1009882162048,80452613632],[80452613632,825813799552]]
       l = (761804429739,1001712431411)
       HH*q = (790442737792,365554968192)
       q^t HH q = 212612899328, valuation 9.
The two components of HH*q have valuation 8 each for E34 and 7 each for E210. Dividing by M^2=64 and applying the sign, the fine self-height of the displayed primitive q has exact valuation 5 for E34 and 3 for E210 in this Bernardi convention. In particular the sigma height expression restricted to the log-kernel is nonzero on both curves. A first, much coarser exploratory calculation modulo 256 was inconclusive for E34; the executed 40-digit binary calculation includes the higher sigma corrections and proves the stated nonvanishing. No PARI/Sage height call or independent CAS cross-check was made.

## 4. What is required to infer the dyadic lifting exponent

Let W=E(Q) tensor Q_2 and F=ker(lambda:W->Q_2). Earlier cohomology gives H^2 of the base global complex identified with F^*, and the localized rational Iwasawa H^2 is cyclic R/(T^e), e>=1. The first global Bockstein beta has rank one iff e=1 (the elementary DVR argument of e4d95d17). If one establishes, in this additive potentially good setting, a comparison
    beta(x)(q) = c * h_eta(x,q)   for q in F,
with c!=0 in the compatible convention, then the explicit fine self-height nonvanishing in Section 3 immediately proves beta!=0 and e=1 for both curves. It would also suffice to identify beta with the restriction of any compatible symmetric height differing from h_eta by a scalar times lambda tensor lambda, since that correction vanishes on F. This is precisely why evaluating the fine restriction is useful: the usual one-dimensional Hodge-splitting ambiguity does not affect it.

The required comparison is NOT a consequence merely of convergence of the sigma function or of the good-supersingular comparison in BKS. It must be proved at the actual bad prime, for example by a justified functorial descent from potential good reduction, checking the local finite conditions, the normalization of the cyclotomic direction and both height and global duality compatibilities. We have not completed this. Therefore the exact dyadic exponent remains open in this repository at the end of this stage; we do not label it as calculated or claim a new dyadic Sha result (its triviality was already known by 2-descent).

Even if this additional comparison establishes e=1, the implication from a nonzero first Kato derivative to the complex coefficient at algebraic order two is another unresolved theorem. The base complex ranks of E34 and E210 were independently known before this calculation; these examples do not prove a general rank-two converse.

## 5. Handoff

- Derived formal differential, logarithm and Bernardi sigma-log coefficient recurrences with exact uniform dyadic tail bounds for even squarefree D.
- Executed the new exact BigInt script for both actual pairs; nonzero fine self-height residues certified, with all relevant finite reductions, denominators, precision and valuations checked. No full repository test suite or formal proof checker was run.
- Rechecked actual PDF pages of Stein–Wuthrich and BKS and the publisher abstract of Burungale–Tian; other height references checked at statement/abstract level. Explicitly retained the additive reduction and prime-two comparison gap.
- No proof of the dyadic Bockstein identification, no unconditional value of e at 2, no new complex derivative or cross-realization formula, no proof of BSD. Next: verify the precise potential-good-reduction descent of the Bockstein/height comparison; do not mistake the successful sigma calculation for the missing comparison.
