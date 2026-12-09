# BSD heat program — arithmetic return diffusion through reductions

Continuation of 1c970efe, at the user's request to explore a different method rather than repeat local height computations. This is the first stage of a new direction within the same branch. We derive an unconditional two-scale arithmetic return estimate using actual reductions of rational points and compare it to a precise analytic heat energy. We do not derive an inequality relating the two energies; the comparison is an explicitly identified research target, not a proof of BSD.

## 1. Prior work and scope

The search for related work found Maisara Shoeib, A Topological Perspective on the Birch and Swinnerton Dyer Conjectures, arXiv:2505.19796, submitted 26 May 2025, revised 15 July 2026:
https://arxiv.org/abs/2505.19796
The actual abstract was checked. It explicitly describes the Mordell-Weil height torus, its theta and heat trace identities, and the still unresolved analytic-geometric bridge. Thus the use of a height torus and heat trace by itself is not a new approach. We have not audited the paper's complete argument or established priority for the reduction-return construction below.

For the familiar moment method for heat evolution, see Liu and Zuazua, Moments, time-inversion and source identification for the heat equation, Inverse Problems 42 (2026) 015009, https://doi.org/10.1088/1361-6420/ae3797 (actual journal abstract checked). We derive the needed asymptotic directly by Fourier transformation. No PDF was opened or analyzed at this stage. All theorems below use standard modularity, height theory, reduction at good primes, Poisson summation, and the prime number theorem. The new research direction is a combination of these ingredients, not a claim that none has been used before.

## 2. Analytic heat energy: exact leading coefficient

Let E/Q be an elliptic curve with conductor N and normalized weight-two newform f. Put
    Lambda(s)=N^(s/2)*(2*pi)^(-s)*Gamma(s)*L(E,s),
    K(x)=exp(x)*f(i*exp(x)/sqrt(N)).
The Mellin identity, by substituting y=exp(x)/sqrt(N), gives
    Lambda(1+z)=integral_R K(x)*exp(z*x) dx.
The integral extends to all z by the cusp decay at infinity and the Fricke functional equation at zero. In fact K(-x)=w(E)*K(x), where w(E) is the central root sign, so it decays faster than any exponential at both ends. This normalization includes the full conductor factor.

Use Fourier convention hat K(xi)=integral K(x)*exp(-i*xi*x) dx, so hat K(xi)=Lambda(1-i*xi). The heat evolution u(t,x)=(4*pi*t)^(-1/2) integral exp(-(x-y)^2/(4t)) K(y) dy satisfies hat u(t,xi)=exp(-t*xi^2)*Lambda(1-i*xi). Let a=ord_(s=1) Lambda(s) (the same as ord L), c=Lambda^(a)(1)/a!, a finite nonzero number. Plancherel yields the exact identity
    A_E(t) := sqrt(8*pi*t)*||u(t,.)||_2^2
       = sqrt(8*pi*t)/(2*pi) integral_R exp(-2*t*xi^2)*|Lambda(1-i*xi)|^2 dxi.
With v=sqrt(2t)*xi and the Taylor expansion near zero, dominated convergence gives
    A_E(t) ~ |c|^2 * Gamma(a+1/2)/(sqrt(pi)*2^a) * t^(-a).
For detail, on |xi|<=delta use |Lambda(1-i*xi)|<=C|xi|^a and dominate the scaled integrand by a Gaussian times |v|^(2a). Outside this interval the integral is exponentially small, since hat K is bounded by the L1 norm of K. The constant follows by the integral of |v|^(2a) exp(-v^2), equal to Gamma(a+1/2).

The unnormalized heat energy decays as t^(-a-1/2). The first nonzero moment of K is preserved by heat evolution, whereas higher moments need not be constant. The exact energy theorem is more convenient than counting sign changes in finite-time plots. This analytic construction does not use any arithmetic rank or BSD premise.

## 3. Arithmetic diffusion built from actual rational points

Let P_1,...,P_r be points independent modulo torsion, and A the subgroup they generate, so A is isomorphic to Z^r. It need not be saturated or equal to the full group. Fix Q(n)=n^t G n, the canonical quadratic height on their lattice, using the positive-definite height matrix G in the specified BSD regulator normalization (twice the half-height convention when needed). Define a discrete Gaussian at time t>=1 by
    Z_G(t)=sum_(n in Z^r) exp(-Q(n)/t),
    mu_t(n)=exp(-Q(n)/t)/Z_G(t).
This is a distribution with diffusion scale sqrt(t), not a claim that the discrete Gaussian family is an exact convolution semigroup. An actual discrete-time product random walk is checked separately in Section 6.

For a good prime ell let red_ell:A->E(F_ell) be the reduction homomorphism, and define the return probability
    R_ell(t)=sum_(n: red_ell(sum_i n_i P_i)=O) mu_t(n).
It is a finite-field observable involving the actual reductions of the rational points, not just #E(F_ell). Write H_ell=red_ell(A). The zero-vector return mass is R_infty(t)=1/Z_G(t).

There is an exact finite Fourier trace identity. For every character chi of E(F_ell) let theta_chi in (R/Z)^r have chi(red_ell(P_j))=exp(2*pi*i theta_chi,j). Character orthogonality on the finite group, followed by ordinary Euclidean Poisson summation, gives
    R_ell(t) = (1/#E(F_ell)) sum_chi sum_n mu_t(n) exp(2*pi*i n.dot(theta_chi))
       = ((pi*t)^(r/2)/(sqrt(det G)*Z_G(t)*#E(F_ell))) *
         sum_chi sum_(m in Z^r) exp(-pi^2*t*(m-theta_chi)^t G^(-1)(m-theta_chi)).
In particular every term of the latter sum is nonnegative. At FIXED ell the limit t->infinity is 1/#H_ell, because the terms with theta_chi=0 contribute once each and all nonzero theta_chi have positive distance to Z^r. The number of characters trivial on H_ell is #E(F_ell)/#H_ell. Thus a single finite group necessarily saturates and loses the rank exponent. A second scale is essential.

## 4. Quantitative return theorem with primes tending to infinity

Let P(X) be the set of good primes X<ell<=2X and M_X=#P(X). The prime number theorem gives M_X >= c X/log X for all sufficiently large X, depending on E only through its fixed bad primes. Define
    Rbar(t,X)= (1/M_X) sum_(ell in P(X)) R_ell(t).
For any nonzero n, R=sum n_i P_i is a nonidentity, nontorsion rational point. On a fixed globally minimal integral Weierstrass equation write x(R)=a_R/d_R^2 in lowest terms, d_R>0. At a good prime red_ell(R)=O exactly when ell divides d_R. This follows from the local formal-group criterion v_ell(x)<0 on an integral good model. Thus the number of primes in P(X) annihilating R is at most log(d_R)/log X, since their distinct product divides d_R. It is zero when d_R=1.

The standard bounded difference between the naive logarithmic x-height and the canonical quadratic height implies
    log d_R <= C_E + C Q(n)
for fixed constants (indeed 2 log d_R <= h(x(R)), with the height normalization adjusted if necessary). Summing the nonnegative Gaussian weights and using the prime-count lower bound proves
    0 <= Rbar(t,X) - R_infty(t)
       <= (C'/X) sum_n mu_t(n)*(1+Q(n)).
For all t>=1, the last weighted expectation is O_G(t). To see this without differentiating an asymptotic, use Q(n)*exp(-Q(n)/t) <= C t*exp(-Q(n)/(2t)) and Z_G(2t)/Z_G(t)=O_G(1), from the theta formula or elementary Gaussian comparison. Therefore
    0 <= Rbar(t,X) - 1/Z_G(t) <= C_(E,G) * t/X.         (1)
The constants do not depend on X,t or the individual primes. This is a joint two-scale estimate; not a claim that a finite number of primes determines the rank for arbitrary large t.

Poisson summation at theta=0 yields
    Z_G(t) = (pi*t)^(r/2)/sqrt(det G) * (1+O_G(exp(-c_G*t))),
since the nonzero dual lattice vectors have a positive minimal squared length. It follows that for any epsilon>0, choosing X(t)>=t^(1+r/2+epsilon) gives
    Rbar(t,X(t))
        = sqrt(det G)/(pi*t)^(r/2) *
          (1+O_G(exp(-c_G*t))+O_(E,G)(t^(-epsilon))).       (2)
In rank zero the trivial subgroup has return probability one identically (no need for the bounds); for rank two the sufficient prime scale is X(t)>=t^(2+epsilon). The square of the averaged return has an arithmetic t^(-r) asymptotic with leading constant det G/pi^r. No use of BSD is made. The exponent is the rank of the chosen subgroup. If it is the full free Mordell-Weil lattice, det G is the actual regulator in the chosen convention; otherwise its determinant includes the lattice index squared if the subgroup has finite index.

Equation (1) is the essential arithmetic link between diffusion and reduction. It is elementary and effective apart from the chosen prime-count/height constants. It cannot be obtained just by looking at the size of one finite field group. No claim of originality in lattice asymptotics or height estimates is made.

A useful variant is an actual discrete-time lazy walk: in each coordinate sum k independent increments with probabilities 1/4,1/2,1/4 for -1,0,+1. The probability of n_j=b is binom(2k,k+b)/4^k. For independent coordinate walks the second moment E Q(n)=(k/2) tr G, so the SAME proof of (1) bounds the averaged finite-field return excess by C(1+k)/X. The infinite-lattice return is (binom(2k,k)/4^k)^r ~ (pi*k)^(-r/2) by Stirling. This is an exact semigroup in integer time but depends on a chosen basis; its leading constant is not the regulator. Section 6 tests this version using exact integers.

## 5. What the new comparison does and does not give

For X(t) satisfying (2) we have the exact asymptotic relation between independently defined positive observables:
    A_E(t)/Rbar(t,X(t))^2
      ~ (|c|^2 * pi^r * Gamma(a+1/2) /
         (det G * sqrt(pi) * 2^a)) * t^(r-a).          (3)
This is a deduction from the two separate asymptotics. It is not a proof of any lower or upper bound for the ratio. If r is the known full algebraic rank and r=2 with positive sign, the classical analytic-rank-zero theorem and parity of the functional equation already give a>=2. A new proof of
    A_E(t) >= c_E Rbar(t,X(t))^2,  c_E>0,
uniformly for sufficiently large t, would then give a<=2 and prove equality. It would have to use genuinely new information, not assume a finite positive limiting ratio, which by (3) is already equivalent to rank equality. For general rank, two-sided bounds would give equality. This proposed inequality is a research target, NOT an additional theorem of this note.

The exact finite-character expression in Section 3 makes the open problem more specific: arithmetic returns are positive theta sums involving characters of the very groups E(F_ell) that supply the Euler coefficients a_ell=ell+1-#E(F_ell). But the character phases record reductions of marked rational points, whereas a_ell records only the order of the finite group. No identity has been obtained that couples those phases to the signed Fourier-Mellin coefficients of K or bounds its low-frequency energy from below. Merely having both quantities on the same family of finite fields does not justify such an inequality. Likewise positivity of the arithmetic trace cannot remove analytic cancellation by itself.

One exact warning for any attempted finite-prime comparison: given finitely many good primes S, replace every P_j by M P_j with M=product_(ell in S) #E(F_ell). All points remain independent modulo torsion, but the generated subgroup reduces trivially at every selected prime, and R_ell(t)=1 for every t there. Thus a point-reduction trace based on a fixed finite prime set and arbitrary choice of generators cannot distinguish ranks. A successful construction needs the joint limit and/or invariant full-lattice data, not a finite collection of coincidences. This does not contradict (1), whose constants change with the chosen points. This example also explains why we do not regard a fit at a finite list of primes as evidence of BSD.

Research decision: the next genuinely meaningful task is to derive a rank-sensitive inequality or coupling from the finite-character trace using arithmetic information not already encoded by a rank assumption. If all attempted constructions reduce to (3) or to a restatement of the desired inequality, reject them. No claim is made that the heat formulation alone proves anything new about complex nonvanishing.

## 6. Exact experiment and handoff

The new script heat-reduction-return-check.mjs uses the earlier independent point pairs on E34 and E210, with triangle parameters (9,8),(25,9) and (5,2),(6,1), respectively. It uses k=4 for each independent lazy coordinate walk. Each lattice weight has common integer denominator 4^8=65536. The rational group law is computed with exact reduced BigInt fractions, and the square/cube denominators of the resulting coordinates are verified. Every finite-field sum in the box [-4,4]^2 is compared against reduction of the exact rational sum. The script also checks that the product of distinct collision primes divides its actual denominator. The known global independence of the points is an earlier input; the finite box check is not a proof of it.

The exact executed result is PASS, 192618 reduction comparisons. The arithmetic return for the infinite lattice is 4900/65536 = 0.07476806640625 for both independent rank-two walks. The prime intervals [X,2X] used in the test have no prime endpoints, so they agree with the theorem's convention. Executed finite-field averages (decimals displayed only for readability):
    D      X      #primes    #with extra returns       average return
    34     100       21                9                0.07698131742931548
    34     1000     135                6                0.07494099934895833
    34     10000   1033                3                0.07477657469521418
    210    100       21                5                0.07490466889880952
    210    1000     135                2                0.07494529441550926
    210    10000   1033                5                0.07478162649178667
The exact fractions are emitted by the script. This is a check of the finite-field reduction and collision mechanism at one fixed walk time, not an experiment establishing a time asymptotic, a monotonicity theorem (the E210 averages are not monotone), or a comparison with the analytic heat energy. No actual numerical L-function evaluation, heat PDE solver, full repository suite, independent CAS verification or formal proof audit was performed. The two base ranks were known before this stage.

Handoff: literature overlap with the height-torus preprint explicitly recorded; analytic energy derived with its leading constant; arithmetic finite-character trace and joint-prime error proved; exact discrete walk replay executed; proposed coupling separated from all unconditional results. General BSD remains open. No priority claim or new rank-two converse.
