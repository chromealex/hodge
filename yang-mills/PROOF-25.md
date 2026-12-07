# Stage 25 — localized high-representation bands and a trace-free variational transfer criterion

Scope: pure SU(2) Wilson theory on a finite periodic spatial 3-torus, all extents >=2. Two distinct results: (i) all-beta local estimates in actual spectral bands of the interacting transfer; (ii) a sufficient trace-free gap criterion based on stationary Poincare and conditional score covariance, with an unconditional strong-coupling verification. There is NO assertion of a new weak-coupling mass gap or continuum construction. Paper derivations requiring independent review.

## 1. Simultaneous high labels in actual low-energy spectral bands

Use the positive interacting normalized operator A=S/lambda0 from Stage 24, S=L^(1/2) W L^(1/2), on the physical Hilbert space, and its spectral projection E_r=1_[r,1](A), 0<r<=1. This band includes all eigenstates with dimensionless energy <=-log r, as well as arbitrary superpositions in that band. If the time spacing is a, the physical energy threshold is -log(r)/a. We do not assume that the individual link-label projections commute with S or E_r.

For any nonempty finite set F of distinct links, assign a cutoff N_e>=0 to each e. Let Q_F be the product of the commuting orthogonal link-label projections onto n_e>N_e. These are gauge-invariant projections by the Peter-Weyl label decomposition. Remove exactly the set of spatial plaquette factors that touch F, each factor once. Write P(F) for their number (P(F)<=4|F|), and W_rest for the remaining multiplication operator. It is independent of every link in F. The unnormalized S_rest factors on the full link Hilbert space into the product of the one-link kinetic operators on F and a positive operator on the remaining graph. Its full top eigenvalue lambda_rest is attained on a physical state: as in Stage 24 the positive-kernel transfer on the remaining graph has a simple strictly positive top eigenfunction invariant under the remaining vertex gauge action, including possibly isolated vertices. The AA*, A*A correspondence preserves gauge invariance, and tensoring with the constants on F yields an invariant top state on the entire original graph.

Since the removed Wilson weight lies between exp(-beta P(F)) and exp(beta P(F)), the positive form comparison gives
    S <= exp(beta P(F)) S_rest,
    lambda0 >= exp(-beta P(F)) lambda_rest.
The norm of the compression of S_rest to Q_F is at most lambda_rest times product_(e in F) r_(N_e+1) by factorization and monotonicity of the one-link eigenvalues. Restricting to physical states cannot increase the upper bound. With D_n=n(n+2)/(2 beta+2n+1) from Stage 24,
    ||Q_F A Q_F|| <= min(1, exp[2 beta P(F)-sum_(e in F) D_(N_e+1)]).
In particular for a common cutoff N the exponent is at most -|F| d, d=D_(N+1)-8beta. Unlike the simultaneous all-link cutoff bound from Stage 24, there is no prefactor equal to the spatial volume in this fixed-set comparison.

Now A>=r E_r by spectral calculus, whence Q_F E_r Q_F <= r^-1 Q_F A Q_F. The operator norm identity ||Q_F E_r||^2=||Q_F E_r Q_F|| gives, for every unit vector psi in ran E_r,
    ||Q_F psi||^2 <= min(1, r^-1 exp[2 beta P(F)-sum D_(N_e+1)]).
This also holds for any normalized mixed state supported in that spectral band, by averaging. This is a genuine statement about the full interacting spectral subspace; it is not an assertion that the band is spanned by low representations. Nor are these probabilities Gibbs plaquette-defect events. The operator S is unitarily equivalent spectrally to the usual transfer on physical states, but the specified Peter-Weyl projectors refer to the S representation, not automatically to their counterparts in the ordinary temporal-gauge transfer representation.

## 2. Regional and connected high-label probabilities

On a fixed finite torus, the commuting link-label projections define a joint classical distribution of the outcomes of a simultaneous projective measurement in psi (or a band density matrix). The preceding estimate for any specified k distinct links is at most r^-1 exp(-kd) when d>0. For the number X of high labels among m links in any specified region, a union over all k-element subsets gives
    Pr(X>=k) <= min(1, binomial(m,k) r^-1 exp(-kd)).
This is equivalent to the corresponding factorial-moment bound. No independence is assumed. The simpler inequalities binomial(m,k)<=2^m and <=m^k can be used without enumerating the region. All results are uniform in the size of the surrounding lattice for fixed region sizes and band threshold.

Two positive links are adjacent if their unoriented endpoints share a vertex. There are at most ten neighbors of an edge: two vertices, at most six link incidences each, subtract the edge itself at both. Period-two parallel links do not increase this count. A connected k-edge support containing a prescribed root has at most (4*10)^(k-1)=40^(k-1) possibilities by the rooted ordered tree encoding of Stage 10. A component of size >=k contains a connected k-element rooted subset. Hence
    Pr(root is in a high-label component of size >=k)
        <= min(1,40^(k-1) r^-1 exp(-kd)).
This is exponential in k when d>log 40. The calculator uses the stricter rational sufficient condition d>6 and dyadic bound 40<=2^6. It cannot certify absence of any high edge somewhere on an unbounded volume; a volume union would be required. Nor does an eigenstate in which every small region rarely has high labels necessarily have a large energy gap above the vacuum: extended low-frequency states can consist entirely of low representation modes. This local estimate can constrain the omitted degrees of freedom in a regional spectral analysis, but does not prove a spectral separation of the retained states.

For exact arithmetic let b=ceil(log2(1/r)), and floor the exponential rate only after multiplying by the number of edges. Since log 2<1, exp(-x)<=2^-floor(x) for x>=0. A sufficient probability exponent is max(0,floor(max(0,x))-b-union_exponent), where union_exponent is 0 for a prescribed set, 6(k-1) for the rooted component bound, or an exact or elementary upper ceil-log2 binomial for a finite region. Large integer powers remain symbolic. A separate support audit counts the exact touched plaquette factors with canonical BigInt periodic coordinates and permits heterogeneous N_e, improving the removal cost when nearby links share plaquettes.

## 3. A volume-free variational criterion for the actual physical gap

For this section use the ordinary temporal-gauge transfer T=w L w (the harmless scalar one-link normalization in L cancels), with positive continuous gauge-invariant ground eigenfunction h as in Stage 01. Let P be its ground-state Markov transform and mu(dU)=h(U)^2 dU, normalized. Its kernel is
    P(U,dV)=exp(beta sum_e U_e dot V_e) w(V) h(V) dV / Z(U).
The joint law mu(dU)P(U,dV) is symmetric. P preserves mu, is selfadjoint and positive on L2(mu), and its gauge-invariant restriction is unitarily equivalent to the physical normalized transfer. The density is smooth: the finite-volume transfer has a smooth kernel on a compact manifold, and its nonzero-eigenvalue eigenfunctions, including h, inherit smoothness by differentiation under the integral. The strictly positive h has positive minimum in each fixed volume.

Equip every SU(2) link with the round unit S3 metric, and the product with counting L2 tangent metric. Assume:
(A) the stationary measure satisfies a Poincare inequality Var_mu(g)<=C int ||grad g||^2 dmu, at least for smooth gauge-invariant g;
(B) the conditional law nu_U=P(U,.) has the uniform tangent score covariance bound
    Var_(nu_U)(sum_e v_e dot V_e) <= K sum_e |v_e|^2
for every U and tangent v at U, with C,K finite and positive.
These are two precise hypotheses on actual measures, not on independent link approximations.

For real bounded smooth f, differentiate the normalized conditional expectation along v:
    D_v(P f)(U)=beta Cov_(nu_U)(f(V),sum_e v_e dot V_e).
By (B), Cauchy-Schwarz, and duality of the tangent norm,
    ||grad(P f)(U)||^2 <= beta^2 K Var_(nu_U)(f).
Integration over mu and stationarity yield
    int ||grad(P f)||^2 dmu <= beta^2 K [||f||_mu^2-||P f||_mu^2].
For centered invariant f, P f is centered invariant, so (A) gives
    ||P f||_mu^2 <= C beta^2 K [||f||_mu^2-||P f||_mu^2].
Smooth invariant functions are dense by continuous approximation and gauge averaging; the bound extends to the centered physical L2 space by contraction/continuity. Thus, writing z=C beta^2 K,
    ||P|centered physical||^2 <= z/(1+z),
    a Delta >= (1/2) log(1+1/z) >= 1/[2(1+z)].
The last inequality is log(1+x)>=x/(1+x), x>0. There is no global excited trace or dimension factor. If C,K are uniformly bounded across spatial volumes at a given beta, this is a volume-uniform dimensionless gap. More generally, along a sequence of physical spacings a, a sufficient budget for Delta>=m is C K <=[1/(2 a m)-1]/beta^2 when the right side is positive. This condition is sufficient only, and the code never claims that it holds on an ultraviolet trajectory. In particular a local bound on the conditional density of a SINGLE link does not establish (A) or (B).

## 4. An unconditional verification by curvature at strong coupling

We verify both hypotheses when 0<beta<1/10, using the auxiliary temporal-gauge Euclidean measure, not an arbitrary fixed-exterior measure of the unfixed four-dimensional gauge theory. This is a separate proof with a weaker coupling range than Stage 09, not an expansion of the best proven range.

Use either the cyclic product of T kernels on N>=3 time slices, or a chain U_0=U fixed with m>=1 subsequent variable slices, density proportional to product_(j=1)^m K(U_(j-1),U_j) using the Stage 01 unnormalized kernel (using K for the kernel only in this paragraph). Its log density is the sum of spatial plaquette traces, with coefficient beta on interior/full slices and beta/2 on the last free slice of the open chain, and temporal dot products with coefficient beta. Terms in the fixed U slice are constants. Each variable link participates in four spatial plaquettes and at most two temporal pair interactions. Even at periodic spatial extent two all four links in a plaquette are distinct.

The Ricci tensor of round unit S3 is 2 times the metric, hence the product Ricci lower is 2. For a product of four oriented SU(2) links along a product geodesic, each quaternion derivative has norm equal to its tangent speed v_e, each second derivative has norm |v_e|^2, and multiplication by unit quaternions preserves norm. The absolute second directional derivative of its scalar trace is <=(sum_four |v_e|)^2<=4 sum_four |v_e|^2. The same calculation for a temporal two-link dot product gives <=2 sum_two |v_e|^2 (one fixed endpoint is permitted). Summing incidences bounds the Hessian norm of the spatial log potential by 16 beta and of the temporal part by 4 beta. Thus Ric + Hess(-log density) >=rho I, rho=2-20 beta>0, uniformly in spatial and time volume and the fixed chain starting field.

For completeness the weighted compact-manifold Bochner identity for generator L_diff=Laplace-grad(V) dot grad, V the negative log density, gives
    int (L_diff g)^2 >=rho int ||grad g||^2.
The symmetric elliptic generator on a connected compact product has constants as its kernel and a discrete spectrum; applying the inequality to each nonconstant eigenfunction yields spectral values of -L_diff at least rho. Expansion in its eigenbasis gives the Poincare constant <=1/rho (the Bakry-Emery criterion). This is an auxiliary Euclidean diffusion estimate, not the physical transfer gap.

Apply it to functions of one slice. For fixed spatial volume, the one-slice marginal in the cyclic chain converges to mu as N->infinity: for any bounded multiplication M_f, the marginal integral is tr(M_f T^N)/tr T^N and Stage 01 gives convergence of normalized powers in trace norm to |h><h|. Thus the Poincare inequality with C=1/rho passes to mu for smooth g, whose gradient squared is bounded at fixed volume. The first free slice of the chain with fixed U has density
    K(U,V)(T^(m-1)1)(V)/(T^m 1)(U)
relative to Haar. The normalized powers applied to 1 converge in L2 to h <h,1>; since T maps L2 to continuous functions uniformly by its bounded continuous kernel, after one additional application convergence is uniform for fixed spatial volume. The limit density is P(U,dV) for each U. Hence the same Poincare inequality passes to nu_U, uniformly in U with constant 1/rho. For g(V)=sum_e v_e dot V_e, the pointwise tangent gradient norm squared is <=sum_e |v_e|^2 by orthogonal projection of each constant ambient vector onto the tangent plane. Consequently (B) holds with K=1/rho. The result is the actual unconditional bound
    r_excited^2 <= beta^2 / [(2-20 beta)^2+beta^2],
    a Delta >= (1/2) log(1+(2-20 beta)^2/beta^2).
It holds on the larger temporal-gauge Hilbert space and therefore also on its invariant restriction. The limits above are taken at fixed spatial volume, so no interchange with infinite spatial volume is assumed. The final bound is spatial-volume independent. Its range beta<0.1 is smaller than the best earlier strong-coupling region (Stage 09); its purpose is a trace-free variational proof that identifies two possible targets for further weak-coupling analysis. No positive weighted curvature is asserted at large beta.

## 5. All-beta local conditional bound and a counterexample to a local-to-global inference

For a single spatial link e, changing U_e changes log w(U) by at most 4 beta in oscillation (four spatial plaquette factors with coefficient beta/2), and changes the logarithm of the positive integral in the ground-state equation h(U)=w(U) int exp(beta U dot V) w(V) h(V) dV /constant by at most 2 beta, from pointwise likelihood ratios inside the integral. Thus osc_e(log h)<=6 beta. The single-link conditional of mu has log-density oscillation <=12 beta. For nu_U, at one variable link V_e the contributions log w(V), log h(V), beta U_e dot V_e have total oscillation <=4 beta+6 beta+2 beta=12 beta. All these are unconditional comparisons for the actual ground-state transform at every finite volume and beta; they do not prove joint mixing.

The round Haar measure has Poincare constant <=1/2 by Ricci and the preceding Bochner argument. A density tilt of oscillation <=12 beta multiplies this constant by at most exp(12 beta): use the variational characterization of variance and compare the maximum and minimum densities in the numerator and gradient denominator. Therefore every such single-link conditional has constant <=exp(12 beta)/2, independently of volume, as the code records with an outward dyadic bound.

To show why this is not enough, consider on (S3)^m the equal mixture of the two product Haar tilts with one-site densities 1+epsilon q0 and 1-epsilon q0, 0<epsilon<1. These integrate to one since Haar mean q0=0. Every single-site conditional is a convex combination of the two tilts, and hence lies between 1-epsilon and 1+epsilon relative to Haar. Its Poincare constant is bounded by (1+epsilon)/[2(1-epsilon)], independently of m. However the conditional mean of f=sum_i q_(i,0) in each product component is +/-m epsilon/4, since the four ambient coordinates have Haar second moment 1/4. The law of total variance gives Var(f)>=m^2 epsilon^2/16, while ||grad f||^2<=m pointwise. Any joint Poincare constant must therefore be >=m epsilon^2/16. This example is not a Wilson measure; it rigorously refutes the general inference from uniformly controlled single-site conditionals to a uniform joint Poincare constant. A genuine collective correlation or mixing estimate is needed.

## 6. Implementation and remaining problem

localized-spectrum.mjs computes exact rational and symbolic certificates for band, support, rooted and regional estimates, the score criterion, the verified strong-coupling curvature criterion, single-link comparison and the mixture obstruction. It does NOT compute actual C,K at weak coupling. The conditional score criterion must not be promoted to an unconditional bound by supplying guessed values. Tests check arithmetic, support geometry, and elementary model examples; they are not machine verification of the analytic arguments. No finite global trace is needed for the score gap criterion. The Stage 24 trace and representation rank estimates remain valid in their stated finite-volume scopes.

Remaining: control collective low-representation physical states along a weak-coupling scaling trajectory, or prove alternative uniform physical correlation decay. In particular neither suppression of high representations nor bounds on single-link conditional Poincare constants prove (A) and (B) for large beta. No new unconditional weak-coupling interval, UV-to-IR entrance, continuum existence, or Clay solution. Independent mathematical review and formal verification remain open.

References: PROOF.md (ground-state transform, positivity and cyclic transfer), PROOF-04.md (one-link spectrum), PROOF-10.md (rooted animals), PROOF-17.md (conditional scaling), PROOF-24.md (representation damping and local operator removal). Classical weighted Bochner identity and Bakry-Emery curvature criterion.
