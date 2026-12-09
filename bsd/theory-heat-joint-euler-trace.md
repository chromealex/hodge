# BSD heat — simultaneous reduction, Euler-normalized trace, and a one-sided rank criterion

Continuation of theory-heat-reduction-return-diffusion.md at 66c771e9. The user asked to seek a genuinely different construction rather than continue finite rank certificates. This stage replaces separate prime returns by one diagonal random walk on a product of reduction groups. It proves an exact trace identity involving the central partial Euler product, stronger simultaneous-reduction bounds, and a sufficient one-sided trace-bound criterion implying RH for the elliptic L-function and an analytic-rank upper bound. The required trace bound is NOT proved. In particular we are not proving BSD or RH here.

## 1. Sources and scope

Arshay Sheth, Euler Product Asymptotics for L-functions of Elliptic Curves, International Mathematics Research Notices 2025(14), rnaf214, DOI 10.1093/imrn/rnaf214, https://doi.org/10.1093/imrn/rnaf214 . Actual publisher abstract and retrieved statements of Corollaries A and B were checked in this turn. Under RH the partial product of nonsingular point counts divided by primes has asymptotic C(log X)^a outside a set of finite logarithmic measure, where a is the actual analytic order. The original BSD product asymptotic over ALL large X implies RH and modern rank equality by the theorem of Goldfeld reviewed there. We use only the conditional partial-product result as a consistency check below, and do not assume it in the new sufficient upper-bound implication.

For Landau's singularity theorem for the Mellin transform of a nonnegative function, see the statement at https://mathworld.wolfram.com/LandausOscillationTheorem.html (actual webpage retrieved). A short proof for the case needed here is also given below. The remaining analytic inputs are modularity, the functional equation, the good-prime Euler factor and Hasse bound. No PDF was analyzed, no full literature priority or independent proof audit is claimed. In particular a one-sided partial-product criterion may well be known in analytic number theory; the purpose here is to derive it exactly for our new operator and delimit its strength.

## 2. Diagonal product walk and exact Euler-normalized trace

Let P_1,...,P_r in E(Q) be independent modulo torsion, and let G be their positive definite canonical-height matrix, with Q(n)=n^t G n. All point reductions in this note are at good primes. For a finite prime set S put
    A_S=product_(ell in S) E(F_ell),
    red_S:Z^r -> A_S, n -> (red_ell(sum_i n_i P_i))_ell,
    N_ell=#E(F_ell).
We use the FULL product, not merely the subgroup H_S=im red_S. The distinction is essential: a walk started at O remains in H_S, but its operator on all of A_S has one identical return probability at every state, including all cosets of H_S.

For each coordinate let the one-step increment have probabilities 1/4,1/2,1/4 on -1,0,+1. Simultaneously choose these increments independently across coordinates, then translate every prime component by the reduction of the SAME rational combination. This defines a convolution Markov operator P_S on functions on A_S. It is not the product of independent prime-wise random walks. With T_i translation by red_S(e_i), the commuting factors are (2I+T_i+T_i^(-1))/4. Hence P_S is self-adjoint and positive semidefinite (each factor has eigenvalues cos^2(pi theta) on characters), with spectrum in [0,1]. It need not be irreducible.

At integer time m, the lattice distribution is
    nu_m(n)=product_(i=1)^r [binom(2m,m+n_i)/4^m]
on [-m,m]^r and zero elsewhere. Define
    R_S(m)=sum_(n: red_S(n)=0) nu_m(n),
    R_inf(m)=nu_m(0)=[binom(2m,m)/4^m]^r.
Translation invariance gives the exact operator identity
    Tr(P_S^m)=#A_S * R_S(m).
Since at a good prime L_ell(E,1)^(-1)=1-a_ell/ell+1/ell=N_ell/ell, we obtain the single-object link
    T_S(m):=Tr(P_S^m)/product_(ell in S) ell
          = R_S(m) * product_(ell in S) L_ell(E,1)^(-1).       (1)
It is a finite-dimensional trace on a positive operator, with normalization by the size of the product of additive groups of the residue fields. This is not a trace normalized by the dimension of its own Hilbert space. In particular the elementary operator bound ||P_S||<=1 cannot give T_S<=1.

The same translation argument holds for a Gaussian convolution K_{S,t} with increment distribution exp(-Q(n)/t)/Z_G(t) (the preceding note). Its normalized trace is R_S^G(t) times the same partial Euler product. It is positive semidefinite by the Poisson formula already proved. The Gaussian family is not asserted to be an exact semigroup.

A second exact character description of (1) is
    Tr(P_S^m)=sum_(chi in A_S^hat) product_i cos^(2m)(pi theta_(chi,i)),
where chi(red_S(e_i))=exp(2*pi*i theta_(chi,i)). Thus it is a joint character trace with phases from actual marked rational points, rather than a construction from the group orders alone.

## 3. Simultaneous reductions lower the required prime scale

Let S_X be the good primes X<ell<=2X, M_X=#S_X, and let c_X(n) be the number of these primes annihilating the lattice vector n. For n!=0 the rational point sum_i n_i P_i is nonidentity and nontorsion. On an integral minimal model write its x-coordinate as a_n/d_n^2 in lowest terms, d_n>0. Good reduction to O occurs iff ell divides d_n. The product of its distinct collision primes divides d_n. By the naive/canonical height bound and the prime number theorem, for all sufficiently large X,
    c_X(n)/M_X <= min(1,C(1+Q(n))/X),  n!=0.                 (2)
For n=0 the fraction is exactly one. This is the denominator mechanism established in the previous note.

Choose k DISTINCT primes uniformly among S_X (k<=M_X), and run the joint diagonal walk on their product. For any lattice distribution mu, nonnegative interchange of sums gives the exact factorial-moment formula
    E_S R_S(mu) = sum_n mu(n) * binom(c_X(n),k)/binom(M_X,k).
The quotient is zero when c_X(n)<k and otherwise <=(c_X(n)/M_X)^k, because each successive factor (c_X-j)/(M_X-j) is <=c_X/M_X. If primes are sampled independently with replacement the corresponding formula uses the exact kth power. Repeated primes provide no additional independent reduction condition, but the latter averaging identity is still valid. No independence of the actual point reductions is assumed.

For the Gaussian distribution at t>=1 the moment generating bound
    E_mu exp(Q/(2t)) = Z_G(2t)/Z_G(t) <= C_G
holds uniformly by Poisson summation or elementary Gaussian comparison. Consequently for fixed k>=1, using x^k<=k! exp(x) for x>=0,
    E_mu (1+Q)^k <= e^(1/2) C_G (2t)^k k!.
It follows from (2) that the average joint-return excess above 1/Z_G(t) is O_(E,G,k)((t/X)^k). For any fixed k and epsilon>0 the sufficient prime scale is X>=t^(1+r/(2k)+epsilon), improving the single-prime exponent 1+r/2 in the preceding note.

To allow k to grow, split the nonzero lattice vectors at Q(n)=X/(4C), taking X>=4C. On the lower portion the collision fraction in (2) is <=1/2; on the upper portion Markov's inequality for the displayed exponential moment gives
    0 <= E_S R_S^G(t)-1/Z_G(t)
       <= 2^(-k)+C_G exp(-X/(8Ct)).                         (3)
Thus one can choose k=ceil(A log t), X>=B t log t, with A and B fixed sufficiently large depending on r,epsilon and the height constants, to make the error O(t^(-r/2-epsilon)). There are enough distinct primes, since M_X is asymptotic to X/log X. The return then retains the same leading coefficient sqrt(det G)/(pi t)^(r/2). No effective claim about the best A,B is made.

For the actual lazy walk one obtains the same fixed-k and growing-k conclusions with t replaced by m. Indeed each coordinate is the sum of m independent mean-zero increments bounded by one; the usual exponential Markov bound (Hoeffding, or directly the product of cosh bounds) gives P(|n_i|>=u)<=2 exp(-u^2/(2m)). Since Q(n)<=lambda_max(G) r max_i n_i^2, this gives a uniform exponential tail of the form P(Q>=y)<=2r exp(-c_G y/m), which supplies both the fixed-k moment bound and the high-portion bound in (3) with changed constants. Its infinite return is asymptotic to (pi m)^(-r/2). This construction requires only O(log t) primes of order t log t rather than the earlier prime range t^(1+r/2+epsilon). The bounds are on an AVERAGE over choices of subsets, not on every subset; positivity also yields existence of a subset with no greater error. They do not prove a global Euler-product bound.

## 4. Dense products have an exactly known small-time return

Now use the different deterministic set S(X) of ALL good primes <=X. Their logarithmic product theta_E(X) is asymptotic to X by the prime number theorem. If a nonzero lattice vector reduces to O at every one, the denominator height inequality forces
    Q(n) >= c_E X - C_E
for all large X, since log d_n>=theta_E(X). Thus for Gaussian increments
    0 <= R_{S(X)}^G(t)-1/Z_G(t) <= C_(E,G) exp(-c_(E,G) X/t).
This follows from the same exponential moment bound, with constants adjusted. For the discrete walk, every reachable displacement lies in [-m,m]^r and Q(n)<=lambda_max(G) r m^2. Hence for m<=c_(E,G) sqrt(X), choosing the constant sufficiently small and X sufficiently large, there is NO nonzero reachable displacement annihilated simultaneously at all good primes <=X. We have the exact equality
    R_{S(X)}(m)=[binom(2m,m)/4^m]^r.                        (4)
This is exact in that regime, not just a local central limit theorem. It does not assert the reduction map is injective on the whole group; even injectivity on the full displacement box would require checking differences in a box of twice the radius, which is not needed for (4).

Take m_X=max(1,floor((log X)^2)), with natural logarithm. It satisfies the small-time regime for all sufficiently large X. Write
    Pi_E(X)=product_(ell<=X, good) N_ell/ell,
    T_E(X)=Tr(P_{S(X)}^(m_X))/product_(ell<=X,good) ell.
By (1),(4) and Stirling,
    T_E(X)=Pi_E(X)*[binom(2m_X,m_X)/4^m_X]^r
          ~ Pi_E(X)/(pi^(r/2)(log X)^r),                    (5)
where the meaning of the asymptotic is that the ratio to the right-hand expression tends to one irrespective of any behavior of Pi_E. For the Gaussian convolution at t=(log X)^2, its corresponding trace is asymptotic to sqrt(det G) times the right-hand expression. These are unconditional reductions of the trace to the partial Euler product.

If RH for L(E,s) is assumed, Sheth's theorem gives, outside a set of finite logarithmic measure,
    T_E(X) ~ C_E*pi^(-r/2) (log X)^(a-r),
where a=ord_(s=1)L(E,s) and C_E is the positive Sheth constant with the finitely many bad factors omitted. Therefore on that complement the trace tends to zero if a<r, has a positive finite limit if a=r, and grows unboundedly if a>r. There is no claim of this asymptotic for every X under RH alone. In particular RH plus rank equality is NOT shown to imply uniform boundedness over all X. A positive finite limit over all X would give the original BSD product asymptotic and hence RH and rank equality by Goldfeld.

## 5. A one-sided sufficient criterion WITHOUT assuming RH

We prove the following directly, rather than assuming a central Euler-product asymptotic.

Proposition. Suppose for a fixed rational elliptic curve E there are real b and C>0 with Pi_E(X)<=C(log X)^b for all sufficiently large X. Then every nontrivial zero of L(E,s) is on Re(s)=1 and a=ord_(s=1)L(E,s)<=b.

Proof. Write ell_p=log(N_p/p) at good primes, a real logarithm of a positive number. Let L_bad(s) be the finite product of bad local factors. The good-prime Frobenius roots alpha_p,beta_p have absolute value sqrt(p); set c_(p,j)=alpha_p^j+beta_p^j. The Euler logarithm expansion at each individual prime is absolutely convergent at s=1. For Re z>1/2 summing it yields
    sum_(p good) ell_p p^(-z) = -log L(E,1+z)+D(z),
where
    D(z)=log L_bad(1+z)
       +sum_(p good)sum_(j>=2) c_(p,j)/(j p^j)
                       * (p^(-j z)-p^(-z)).
The logarithm branches in the initial half-plane are those of the Euler series, real at positive real z. The correction D is holomorphic on Re z>0: the j>=2 terms converge absolutely locally uniformly by the Hasse bound, and the finitely many bad factors have no zero/pole there. Also D(delta)=O_E(1) as real delta decreases to zero. For j>=3 the uniform absolute bound is a convergent prime sum of order p^(-3/2). For j=2 the absolute bound is
    sum_p (p^(-1-delta)-p^(-1-2delta))
       <= log zeta(1+delta)-log zeta(1+2delta)=O(1),
by the nonnegative prime-power expansion of log zeta and its simple pole at one. This bound is why no separate prime-square cancellation or Sato--Tate theorem is needed.

Enlarge a real constant B so that g(x)=B+b log log x-log Pi_E(x)>=0 for every x>=2, not just large x. This is locally integrable. Hasse gives log Pi_E(x)=O(sqrt(x)) (sum over integers suffices), so its Mellin transform G(z)=integral_2^infty g(x)x^(-z-1) dx converges absolutely for Re z>1/2. Let
    B_0(z)=z integral_2^infty (B+b log log x)x^(-z-1) dx,
holomorphic on Re z>0. Interchanging the absolutely convergent prime sum with the integral, one has
    z integral_2^infty log Pi_E(x)x^(-z-1) dx
        =sum_(p good) ell_p p^(-z).
Hence
    zG(z)=B_0(z)+log L(E,1+z)-D(z).                         (6)
Exponentiation and the identity theorem give
    L(E,1+z)=exp(zG(z)-B_0(z)+D(z))                         (7)
throughout Re z>max(sigma_c,0), where sigma_c is the abscissa of convergence of the nonnegative Mellin integral. If sigma_c=-infinity this already suffices. Otherwise the integral is holomorphic in Re z>sigma_c, by positivity and dominated convergence on compact subsets.

Assume sigma_c>0. By (7), L is nonzero and positive on the real axis z>sigma_c. If L(E,1+sigma_c)=0, its real logarithm tends to minus infinity as real z decreases to sigma_c. Then (6) makes zG(z) tend to minus infinity, impossible for the nonnegative integral. If L(E,1+sigma_c)!=0, take an analytic local logarithm near sigma_c matching the real logarithm from the right. Equation (6) analytically continues G across its real abscissa, impossible by Landau's theorem. For the latter fact, if G were analytic in a neighborhood of sigma_c, choose a real z_0 just to its right so the Taylor disk at z_0 extends a positive distance to the left of sigma_c. The Taylor coefficients of G(z_0-u) for u>=0 are integrals of g(x)x^(-z_0-1)(log x)^k/k!, all nonnegative. Tonelli and convergence of the Taylor series at some u>z_0-sigma_c would imply convergence of the defining integral left of sigma_c, a contradiction. Differentiation is valid by absolute convergence slightly to the left of z_0. Thus sigma_c<=0.

Consequently (7) proves nonvanishing throughout Re(s)>1, and the completed functional equation proves RH for the nontrivial zeros. The absolute Mellin integral of log Pi_E also converges for all real delta>0 because it is a difference of the integrable baseline and nonnegative g. Now (6) and the bounded correction D imply
    delta integral_2^infty log Pi_E(x)x^(-delta-1) dx
       = -log L(E,1+delta)+O_E(1)
       = a log(1/delta)+O_E(1)
as delta decreases to zero. Here the local Taylor coefficient of the entire L-function at its first nonzero order is positive since L(E,1+delta)>0. On the other hand the assumed upper bound and u=delta log x give
    delta integral_2^infty log Pi_E(x)x^(-delta-1) dx
       <= b log(1/delta)+O_(B,b)(1).
Indeed the integral of log u against exp(-u) on (0,infinity) is finite and the lower endpoint delta log 2 tends to zero. Comparing the logarithmic coefficients proves a<=b. This completes the proposition.

In particular, (5) gives the unconditional implication
    sup_(X sufficiently large) T_E(X)<infinity
      ==> RH for L(E,s) AND a<=r.                          (8)
More generally T_E(X)=O((log X)^d) implies a<=r+d and RH. The result uses an all-large-X bound; a bound only along a subsequence or outside an exceptional set does not automatically give the nonnegative Mellin function above. In our rank-two positive-sign setting the classical analytic-rank-zero theorem and functional equation already imply a>=2 when the rational rank is two. Thus a proof of the bound in (8) would prove a=2 and RH for that curve, without postulating GRH. The upper bound has NOT been proved. Its strength is greater than just the desired rank-two converse. Nor does (8) provide the leading-term BSD formula or Sha finiteness.

## 6. Exact finite check

The new script heat-joint-euler-trace-check.mjs uses the earlier independent point pairs on E34 and E210 and m=4. It independently enumerates every group element of the small product groups, constructs the nine one-step translations with integer weights, and computes all diagonal entries of the fourth power by exact sparse convolution. This checks (1) against a binomial displacement enumeration, not against an approximate eigenvalue calculation. For E34, primes 3,5,7 have group sizes 4,8,8, giving 256 states; Tr(P^4)=1327104/65536, simultaneous return=81/1024, normalized trace=27/140. For E210, primes 11,13 have group sizes 12,20, giving 240 states; Tr(P^4)=1189440/65536, simultaneous return=1239/16384, normalized trace=18585/146432.

For the same time m=4 and the 21 good primes in (100,200], the script also enumerates all distinct subsets of size k=1,2,3 and compares the directly averaged return to the exact factorial-moment formula. For each curve it checks 21+210+1330=1561 subsets. The infinite-lattice return is 1225/16384. The exact EXCESS above that return is:
    D    k=1               k=2              k=3
    34   1523/688128       1/860160         0
    210  47/344064         29/6881280       0
All checks passed. In these particular finite boxes three distinct primes eliminate every extra return, which is not claimed to hold at arbitrary times or curves. This test verifies trace normalization and correlation of simultaneous reductions, not a bound for T_E(X) as X tends to infinity. The earlier global independence certificates are inputs.

## 7. Handoff and next research test

- Exact diagonal product operator, character trace and Euler normalization proved. Simultaneous-reduction averaging improves the prime scale to O(t log t) with O(log t) primes; the dense product walk is exactly collision-free at its chosen logarithmic time.
- Proved the one-sided criterion (8) by a Landau/Mellin argument, using only modularity, the Euler factors, Hasse and functional equation. Checked Sheth's published abstract and corollaries and Landau's theorem statement; no novelty or full literature audit.
- Executed exact finite trace and subset-moment checks for two curves (496 diagonal entries, 3122 distinct subsets in total), PASS. No full repository suite, independent CAS verification, formal proof checker or large-X trace asymptotic experiment.
- The crucial missing step is an INDEPENDENT upper bound on the positive normalized operator trace. The trivial norm bound only gives T_E<=Pi_E, which is insufficient; by (5) the desired bound is equivalent to a one-sided original BSD product estimate. It is not evidence that the estimate holds. Do not silently assume independent prime reductions, or interpret the normalization by product ell as a normalized trace by dimension. A useful next test would derive a comparison with an arithmetic or geometric reference operator at the same normalization, rather than insert the desired growth through Euler products. If that is impossible without assuming BSD or RH, reject the proposed comparison.
- No proof of the trace bound, RH, general rank-two converse or BSD. The two example ranks were already known before the heat program; no new rank is certified here.
