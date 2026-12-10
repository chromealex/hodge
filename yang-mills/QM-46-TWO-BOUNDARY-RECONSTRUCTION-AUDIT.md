# QM-46 — two-boundary reconstruction: sharp necessary bound, overlap criterion, and positive-transfer obstruction

Baseline cf07b4aa9194f8f6dc960222f9f4b4487ede42c7, 2026-12-10. Follow QM-45. This stage audits the proposed uniform midpoint conditional-variance criterion. It is sufficient for a physical gap but is strictly stronger in general, even for strictly positive reversible transfer matrices with strictly positive spectrum. We prove an exact posterior-pair form and an overlap lower bound for the actual Wilson cylinder, and give an abstract high-girth counterexample. No Wilson mass gap is established.

## 1. Exact optimal additive endpoint predictor

Use the stationary vacuum chain K and embedding J of QM-44/45. Let X=U_0, Y=U_-n, Z=U_n, R=K^n. Conditional on X the two endpoints are independent with the same transition law R(X,.), by stationarity and reversibility. Work with centered real f in L^2(nu); the complex case follows by splitting parts. Write

    B_n(f)=E Var(f(X)|Y,Z)=||f||^2-||E[f(X)|Y,Z]||^2.

The endpoint pair has law nu(dy) R^2(y,dz). For any centered g, direct conditional expectation gives

    E[f(X)(g(Y)+g(Z))]=2<f,Rg>,
    E[(g(Y)+g(Z))^2]=2<g,(I+R^2)g>.

Consequently g=(I+R^2)^(-1)Rf minimizes the mean-square error among predictors g(Y)+g(Z), and

    B_n(f) <= <f,(I-R^2)(I+R^2)^(-1) f>.

Allowing distinct g_-,g_+ does not improve the minimum: symmetry averages them, and squared error is convex. The full conditional expectation can have additional nonadditive predictive information; equality is not asserted. This is stronger than the QM-45 one-sided variance bound B_n<=<f,(I-R^2)f>.

On physical invariant f, R is unitarily equivalent to exp(-na H_a). Thus B_n(f)<=<psi,tanh(na H_a) psi>. For a normalized physical eigenstate with energy E this is tanh(na E). If B_n>=epsilon Var uniformly on the centered physical sector, for 0<epsilon<1, then gap(H_a)>=artanh(epsilon)/(na). The same conclusion follows from an epsilon lower bound on the QM-45 compressed sweep defect, since that defect is <=B_n. This is a finite-volume conditional implication; physical continuum and volume limits still require control. No uniform lower on B_n has been proved by this calculation.

## 2. Exact posterior-pair kernel and overlap criterion

At fixed finite Wilson cutoff the normalized vacuum transition R has a strictly positive continuous density r(x,y) relative to nu, symmetric by reversibility. Its square has density h(y,z)=integral r(x,y)r(x,z)nu(dx)>0. Then the joint law of (X,Y,Z) has density r(x,y)r(x,z) relative to nu^3. Given (Y,Z)=(y,z), the posterior density of X is r(x,y)r(x,z)/h(y,z).

Define the symmetric nonnegative kernel

    W(x,u)=integral integral r(x,y)r(u,y)r(x,z)r(u,z)/h(y,z) nu(dy)nu(dz).

It has row integral one: integrate u first, cancel h, then use the two Markov row integrals. The posterior variance identity (two independent posterior draws) gives

    B_n(f)=(1/2) integral integral W(x,u)|f(x)-f(u)|^2 nu(dx)nu(du).

The operator with kernel W is the positive Markov operator J*FJ, F being endpoint conditioning in QM-45. The formula is exact on the full temporal-gauge vacuum chain and restricts to physical invariant f. No independence of posterior variables without conditioning is asserted.

Let H(x,u)=integral sqrt(r(x,y)r(u,y)) nu(dy) be the Hellinger affinity of the two endpoint laws from x,u. Cauchy-Schwarz, with integral integral h nu^2=1, yields

    W(x,u) >= H(x,u)^4.

Indeed the numerator of W is a product of four densities, and the integral of its square root is H(x,u)^2. In particular a uniform positive lower on the Dirichlet form with kernel H^4 on centered physical f is sufficient for the desired gap. A stronger, simple sufficient condition is inf_(x,u) H(x,u)>=eta>0, giving B_n>=eta^4 Var. The latter is not necessary and may be very inefficient for local product systems. These statements isolate the two-endpoint nonlinear inference issue without assuming a spectral gap. They are classical conditional variance and Cauchy-Schwarz tools applied to this precise cylinder.

For an explicit but inadequate finite Wilson bound, let M=3N^3 be the number of spatial links. The one-step temporal kernel has log cross-ratio at most 4 beta M; the vacuum factors cancel from the cross-ratio exactly as in QM-44. For two normalized rows their density ratio p has E p=1 and essential range [l,u], u/l<=exp(4 beta M). By the concave chord inequality for sqrt, their affinity is >=(1+sqrt(lu))/(sqrt(l)+sqrt(u)). At fixed u/l=R0 the minimum over l<=1<=u is 2 R0^(1/4)/(1+sqrt(R0)); this follows by setting v=sqrt(l), minimizing (1+sqrt(R0)v^2)/((1+sqrt(R0))v). This is decreasing in R0>=1. Therefore the one-step affinity is >=sech(beta M). Affinity cannot decrease upon a common further Markov transition: conditional Cauchy-Schwarz for the square roots of the two densities proves the data processing inequality. Hence for every n>=1,

    B_n(f) >= sech^4(beta M) Var_nu(f).

The bound is positive at finite cutoff but deteriorates exponentially in beta times spatial volume. It does NOT give a physical mass scale on the inherited logarithmic trajectory. Replacing the pointwise all-pair estimate by a gauge-invariant coarse or energy-restricted Dirichlet estimate would require genuinely new Wilson information.

## 3. Counterexample: positive transfer with small one-sided correlation but nearly perfect two-sided reconstruction

Here the model is an abstract finite reversible chain, NOT a Wilson gauge model. It shows that the QM-46 criterion cannot be deduced from positive transfer and uniform spectral gap alone.

Use a finite connected nonbipartite d-regular Ramanujan graph with girth >8n and uniform vertex law. Let A be its simple random-walk matrix. Its centered spectral radius in absolute value is <=2 sqrt(d-1)/d. Such graphs are available with arbitrarily large d=p+1 (p prime congruent to 1 mod 4) and arbitrarily large girth at each fixed p via the classical Lubotzky-Phillips-Sarnak construction; choose the auxiliary prime large in a suitable residue class. See references below. We use this established graph theorem as input.

For 0<epsilon<1/2 set

    K=(1-2epsilon) A^2+epsilon I+epsilon Pi,

where Pi is uniform refresh. K is symmetric stochastic, has every entry strictly positive and all eigenvalues strictly positive. Its centered norm is at most r_d=(1-2epsilon)4(d-1)/d^2+epsilon. Thus its dimensionless gap -log(||K||_centered) is at least -log(r_d), which grows with d.

The stationary path (Y,X,Z) with n steps on each side can be generated by independent mixture choices for each of the 2n steps. With probability (1-2epsilon)^(2n) every choice is A^2, so the endpoint path is a length 4n simple random walk in the graph, X at its midpoint. Conditional on these choices, the probability of no immediate edge reversal is (1-1/d)^(4n-1): each subsequent step has exactly one forbidden inverse among d possibilities. If this event occurs, the path is the unique shortest path between its endpoints: any repeat creates a cycle of length <=4n, and any distinct path of length <=4n creates a cycle of length <=8n, contradicting the girth. Its midpoint is therefore determined by Y,Z.

Define an estimator Xhat(Y,Z) to be the midpoint if there is a unique shortest path of length 4n, and any fixed vertex otherwise. Its error probability is at most

    p_err <= 1-(1-2epsilon)^(2n)(1-1/d)^(4n-1)
           <= 4n epsilon+(4n-1)/d.

For any real f with |f|<=1, B_n(f) is at most the mean-square error of f(Xhat), hence <=4 p_err. Choose f taking values +/-1 with the two vertex classes as equal in size as possible. Its variance is >=1-1/|V|^2>=1/2. Centering f changes neither variance nor prediction error. Thus the infimum of B_n(f)/Var over centered functions is <=8 p_err. In fact the estimate holds for every bounded f with variance bounded below. No use of singular eigenvalues or zeros of the transfer kernel is made.

For fixed n and d->infinity, epsilon=d^-2 suffices to make the two-boundary gap tend to zero while the one-sided centered norm tends to zero. More strongly, take n->infinity, d/n->infinity along available degrees, girth >8n, epsilon=1/(n d^2). At physical spacing a=tau/(2n), the positive generator H=-log K/a has gap >=-log(r_d)/a, and the two-boundary gap tends to zero at fixed endpoint separation tau. This disproves a general uniform converse to section 1 even at fixed physical time for families of positive reversible Markov transfers. It does not show that the Wilson midpoint gap vanishes or that the physical mass gap fails. The graph matrices do not have Wilson plaquette locality or gauge symmetry. They demonstrate that positivity, reversibility, and a one-sided spectral estimate do not suffice to rule out nonlinear information synergy.

## 4. Implications for research

The exact B_n criterion remains sufficient, but insisting on a proof using only abstract positive-transfer identities is an unnecessarily strong route. The next acceptance target should exploit actual Wilson spatial locality and nonabelian structure to bound the overlap Dirichlet form on the relevant gauge-invariant low band, or switch to a one-sided physical correlation/coercivity estimate rather than demand two-boundary loss. In particular, ordinary conditional variance identities, fixed-endpoint heat-bath gaps, and one-sided spectral estimates alone cannot prove the desired uniform two-endpoint bound. No BP, IR, SSC, or historical continuum gate closure.

## 5. Prior art and controls

Classical background: D. Aldous and J. Fill, Reversible Markov Chains and Random Walks on Graphs, section 4.4.1 (HTML, Lemma 4.28 inspected, https://www.stat.berkeley.edu/~aldous/RWG/Book_Ralph/Ch4.S4.html); A. Lubotzky, R. Phillips and P. Sarnak, Ramanujan graphs, Combinatorica 8 (1988) 261-277, DOI 10.1007/BF02126799 (publisher abstract inspected); A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, theorem 7.3.12 (indexed excerpt inspected, nonbipartite case); related graph degree/girth construction statements in N. Alon et al., eigenvalue-limit work (indexed excerpt https://web.math.princeton.edu/~nalon/PDFS/eiglimit8.pdf). Graph existence, linear regression, Hellinger affinity, and conditional variance are standard. The candidate incremental material is the specific quantitative bridge audit and strictly-positive-transfer high-girth obstruction in the QM-45 setting. No exhaustive prior-art search or priority claim, no independent review.

Executed 4977 deterministic finite controls in an isolated JS runtime: 4720 finite symmetric positive kernel posterior/affinity/additive-predictor checks; 89 nonbacktracking probability checks including explicit four-step reduced-word enumerations; 168 mixture/spectrum-bound arithmetic checks. The graph existence theorem is imported, and no large Ramanujan graph was constructed or diagonalized. Tests do not constitute a Wilson simulation or an analytic proof. Companion qm46-test.mjs reproduces them. Full repository suite not run.
