# BSD — finite local conditioning amplifies the model central derivative

Follow-up to theory-constructive-genus-three-gaussian-differencing.md at 795cf06e. Instead of claiming that the pointwise subconvex upper bound controls a signed first moment, we use the parameter freedom to amplify the already established model double-zero constant. We give exact finite-conditioning moment identities, an unbounded amplification theorem, and two weaker sufficient transfer criteria (uniform one-sided error and a conditional second-moment test). None of these proves the needed estimates on actual central derivatives. No new analytic rank-two member, GRH result, or BSD proof is claimed.

## 1. Input and order of limits

Retain the rectangular prime-tuple family F_X, a=47 mod 840, n=11 mod 840, m=210*a, and the seven positive distinct prime candidates in the previous notes. Every tuple produces positive squarefree D comparable to X^4 with eleven prime factors, exact algebraic rank two, trivial 2-primary Sha, root number +1 and analytic rank an even integer >=2. Put Y_D=sqrt(C_D)/(2*pi), comparable to X^4.

The two fixed elliptic curves are E:y^2=x^3-x and E':y^2=x^3+27x, with traces a(p),b(p). For p>=11 put
    d_p=p-6-(-3/p), S_p=-2*a(p)-b(p), m_p=S_p/d_p.
The fixed-prime character distribution on F_X has sign e in {+1,-1} with probability (1+e*m_p)/2 in the limit X->infinity, independently at any FIXED finite set of primes. This is the earlier CRT consequence of Theorem A of Achenjang–Woo (arXiv:2611.16062v1, Nov 11 2026) and its stated convex-region extension. In this session the actual HTML theorem (1.4)-(1.6) and the concluding convex-region discussion in section 13.2 were checked at https://arxiv.org/html/2611.16062v1. Its error constant is explicitly dependent on the forms. Its proof and the extension remain external inputs, not independently established here.

For all p>=53, d_p>=p-7>6 sqrt(p)>=|S_p| by the genus-three Weil bound. Thus both signs have positive probability there. For each fixed finite set J of such primes and each prescribed sign vector e, the proportion of tuples in the restricted family F_X(e) tends to the strictly positive number
    w(e)=product_(p in J) (1+e_p*m_p)/2.
This follows directly from the previously proved fixed-prime independence. The rectangular prime-value asymptotic makes each F_X(e) nonempty for all sufficiently large X, depending on J and e. Taking X->infinity with J fixed is essential. There is NO assertion about the distribution of signs at primes growing with X.

Recall the limiting mean model A(s), whose local factor at p>=11 is
    A_p(s)=((1+m_p)/2) l_(p,+)(s)+((1-m_p)/2) l_(p,-)(s),
    l_(p,e)(s)=(1-e*a(p)*p^(-s)+p^(1-2s))^(-1).
The prior notes proved A(s)=K(s-1)^2+O((s-1)^3) near 1 with K>0, and the smoothed central model tends to 4K. These statements about the model use fixed Rankin–Selberg functions, not GRH for the varying family. They do not assert equality with the actual central mean.

## 2. Conditioned Euler product and its smoothing

For fixed J and e the limiting coefficient model of F_X(e) is
    A_e(s)=A(s)*product_(p in J) l_(p,e_p)(s)/A_p(s).
Indeed conditioning on the signs fixes the entire local sequence at p in J (all these primes are eventually good), while the fixed finite-prime independence leaves every other local distribution unchanged. This identity is initially on the absolute-convergence domain. In a neighborhood of 1 the local ratios are analytic and nonzero: both possible local denominators are positive at 1 by the Hasse bound, and so is their convex combination A_p(1). Consequently
    A_e(s)=K_e*(s-1)^2+O_e((s-1)^3),
    K_e=K*product_(p in J) r_p(e_p)>0,
    r_p(e)=l_(p,e)(1)/A_p(1).
The subscript e in the error permits dependence on the fixed set J.

The central-model-transfer theorem of the earlier note applies to A_e as well. To justify the contour step, a finite local replacement is rational in p^(-s) and nonzero/regular in a sufficiently narrow strip about the line Re(s)=1: for every fixed p the two good local denominators have roots only when Re(s)=1/2; the numerator of A_p(s) is 1+B_p*p^(-s)+p^(1-2s), with |B_p|<=2 sqrt(p), and similarly has all roots of modulus p^(-1/2) in the variable p^(-s) (allow equality of the two roots). Thus no new singularity is introduced in Re(s)>3/4, and the fixed finite factors and their reciprocals are bounded on narrower closed strips. Alternatively incorporate the finite factors directly in the same fixed-function contour argument. The smoothed model for the conditioned family has limit 4K_e, uniformly over Y_D comparable to X^4 for each FIXED prescription. This does not evaluate the actual derivative.

Let Delta_X(e) be the conditional mean of the same central discrepancy as previously, with A(k) replaced by A_e(k). Precisely, with V the smoothing kernel of the earlier derivative formula,
    Delta_X(e)=mean_(D in F_X(e)) sum_(k>=1) (a_D(k)-A_e(k))/k * V(k/Y_D).
Then the exact derivative identity and the model smoothing theorem give
    mean_(F_X(e)) L''(E_D,1) = 4K_e+4 Delta_X(e)+o_e(1).
All sums at finite Y_D converge absolutely. No assertion of uniformity in J or e is made for o_e(1); our later criteria take X to infinity FIRST.

## 3. Exact local ratios, amplification and suppression

For p>=53 write x_p=a(p)/p, v_p=1+1/p, and m=m_p. The two local inverse factors are 1/(v_p-e*x_p). Their convex mean is (v_p+m*x_p)/(v_p^2-x_p^2). Hence the exact ratio is
    r_p(e)=(v_p+e*x_p)/(v_p+m*x_p).
If a(p)!=0 the sign agreeing with a(p) uniquely maximizes the ratio and gives a ratio >1, while the opposite sign uniquely minimizes it and gives a ratio <1. If a(p)=0 both ratios are 1. This follows from |m|<1 and v_p>|x_p|. All these signs are realizable on infinite subfamilies by section 1.

Take J_Z={p prime:53<=p<=Z}. Write K_plus(Z),K_minus(Z) for the largest and smallest conditional coefficients, obtained by those respective choices at every p. Hasse and |m_p|=O(p^(-1/2)) give, uniformly for large p,
    log r_p(sign a(p))=|a(p)|/p+O(1/p),
    log r_p(-sign a(p))=-|a(p)|/p+O(1/p).
For a(p)=0 take either sign, giving zero exactly. Use the fixed diagonal Rankin–Selberg prime number theorem
    sum_(p<=Z) lambda(p)^2 log p = Z+o(Z),
    lambda(p)=a(p)/sqrt(p).
This is the same fixed-curve result as in the earlier explicit-formula note; see Liu and Ye, The prime number theorem for Rankin–Selberg L-functions, survey abstract retrieved at https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1511-6.pdf (no PDF analysis beyond search metadata). Together with Hasse |lambda|<=2 it implies
    sum_(53<=p<=Z) |a(p)|/p is comparable to sqrt(Z)/log Z.
For the lower bound use |lambda|>=lambda^2/2 on (Z/2,Z] and the displayed prime number theorem there; the upper bound follows from |lambda|<=2 and the ordinary prime number theorem by partial summation. The error sum O(sum 1/p)=O(log log Z) is lower order. Thus
    log(K_plus(Z)/K)=Theta(sqrt(Z)/log Z),
    log(K_minus(Z)/K)=-Theta(sqrt(Z)/log Z).
In particular model derivatives 4K_e are unbounded above over fixed finite prescriptions, and can approach zero. This uses no numerical search or GRH. It is not a statement that actual L'' takes arbitrarily large positive values, or that its conditional means have the model limit.

## 4. Exact conditional model moments

For each Z equip the finite sign patterns with probabilities w(e) of section 1, i.e. independent signs with means m_p. These probabilities are genuine limiting frequencies of FIXED patterns; no probabilistic assumption about varying conductors is introduced. Set R_Z=K_e/K. At a single prime
    r_p(e)-1=(e-m_p)*x_p/(v_p+m_p*x_p).
Therefore
    E r_p=1,
    E r_p^2=1+(1-m_p^2)*x_p^2/(v_p+m_p*x_p)^2.
Independence gives exact identities
    E R_Z=1,
    E R_Z^2=product_(p in J_Z) [1+(1-m_p^2)*x_p^2/(v_p+m_p*x_p)^2].
Using the same Hasse bounds, each factor equals 1+lambda(p)^2/p+O(p^(-2)). Partial summation of the fixed diagonal prime number theorem gives
    L_Z:=sum_(p in J_Z) lambda(p)^2/p = (1+o(1)) log log Z.
Consequently
    E R_Z^2=exp(L_Z+O(1))=(log Z)^(1+o(1)).
In particular the second moment diverges although the first is exactly constant.

A further useful distinction between the typical model and its average follows by elementary probability. For large p set t_p=r_p(e)-1; then |t_p|=O(p^(-1/2)), E t_p=0 and E t_p^2=lambda(p)^2/p+O(p^(-2)). Taylor's formula with uniform cubic remainder gives
    E log r_p=-lambda(p)^2/(2p)+O(p^(-3/2)),
    Var(log r_p)=lambda(p)^2/p+O(p^(-3/2)).
Finitely many small primes contribute bounded constants because both ratios are positive. Summing independent variables gives E log R_Z=-L_Z/2+O(1) and Var(log R_Z)=L_Z+O(1). Chebyshev's inequality now yields
    log R_Z/log log Z -> -1/2 in probability as Z->infinity.
This is a distribution theorem for the family of CONDITIONED MODEL CONSTANTS with the limiting product probabilities. It explains why one cannot assume that a typical conditional model coefficient is at least K: increasingly rare prescriptions sustain the constant first moment. It does NOT prove a distribution law for the central derivatives of E_D.

## 5. Two new sufficient nonvanishing criteria, without GRH

The existing pointwise derivative bound in the Gaussian differencing note is a polynomially growing upper bound. It gives neither of the following stronger estimates.

(a) Uniform one-sided error. If there exists a finite constant C independent of Z and e such that
    liminf_(X->infinity) Delta_X(e)>=-C
for the maximizing prescription e=e_plus(Z) for every fixed Z, then choose a fixed Z large enough that K_plus(Z)>C. Section 2 yields a strictly positive lower limit for the conditional signed derivative mean. Therefore infinitely many tuples have analytic rank exactly two. No GRH is needed: all actual members have analytic rank at least two, so nonzero second derivative forces equality. The same implication holds whenever the negative bound C(Z) for the maximizing prescription is eventually strictly below K_plus(Z) by a positive amount at some fixed Z. This relaxes the demand for a vanishing transfer error to a finite, prescription-uniform lower bound. Such uniformity has NOT been proved.

(b) Conditional L2 error. Define
    T_Z=limsup_(X->infinity) sum_e w(e)*|Delta_X(e)|^2,
where the sum is over the finite patterns on J_Z. If T_Z=o(E K_e^2) along unbounded Z, in particular if T_Z=O(1) with a constant independent of Z, there must be infinitely many rank-two members. Proof by contradiction: if only finitely many distinct members had analytic rank two, then for all sufficiently large X every member of every nonempty restricted family has zero second derivative, since D is comparable to X^4. For each FIXED Z and all its finitely many e, section 2 implies Delta_X(e)->-K_e. Therefore T_Z=E K_e^2=K^2*(log Z)^(1+o(1)), contradicting the assumed estimate. In fact a strict bound T_Z<E K_e^2 for even one fixed Z would suffice by the same reasoning. These are conditions on the error AFTER averaging within each fixed subfamily, not on the pointwise derivative or its second moment.

Neither implication depends on positivity of the actual derivatives under GRH. A nonzero mean, even if negative, forces existence of a nonzero derivative. No actual estimate for T_Z or for the uniform one-sided bound is given. The local pattern modulus grows rapidly with Z and its limiting mass may be tiny; the fixed-form error constants of the prime-value theorem can grow with the modulus. The preceding pointwise estimate, which grows as X^(3/2), does not give a finite bound even for a single pattern. Thus one cannot claim the two criteria have been met or substitute independence of growing prime sets. In particular neither finite sign selection nor the amplified model alone resolves the signed transfer problem.

## 6. Handoff

- New symbolic results: exact finite-conditioned Euler product, amplified/suppressed double-zero constants, exact first and second moments of the conditional constants, typical log-size in probability, two weaker sufficient transfer criteria without GRH. The proofs use the already established local mean and fixed Rankin–Selberg estimates.
- Executed independent exact rational checks on all 153 primes 53..997: 153 allowed-sign counts, 839 local ratio/mean/second-moment/extrema identities, and exhaustive 256 sign patterns for the first eight primes with nonzero trace. Checked total probability, first and second moments, and exact maximum/minimum against the product formulas. All PASS. Numerical approximations of the example ratios are illustrative only. Reproducible script included.
- In this session rechecked the actual HTML statement of Achenjang–Woo and its stated convex-region adaptation, not its full analytic proof. No growing-modulus uniformity is supplied by the quoted statement. The two fixed Rankin–Selberg inputs are standard and unchanged.
- The attempted transition from central-scale pointwise Gaussian cancellation to a signed average remains unsolved; no new cross-moduli correlation estimate was established. This stage takes the different finite-conditioning route and isolates sufficient bounds whose uniformity is the missing step.
- No repository-wide test suite or formal proof checker was run. No new actual central nonvanishing, no proof of analytic-rank-two infinitude, odd-primary Sha, full leading-term BSD or general BSD. No originality claim.
