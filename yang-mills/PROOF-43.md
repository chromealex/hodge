# Stage 43 — weighted Lipschitz comparison, anisotropic temporal blocks and Hamiltonian time limit

Scope: pure SU(2) on finite periodic spatial tori with extents >=2. Distinguish spatial coupling beta_s>=0, temporal coupling beta_t>0, temporal spacing a_t>0. This stage improves the Stage 42 gap rate on its isotropic interval and supplies a separate volume-uniform strong-spatial-coupling criterion that allows beta_t to diverge. At fixed spatial lattice this criterion passes to the continuous-time Hamiltonian. This is not the isotropic weak-coupling UV trajectory or a continuum four-dimensional Yang-Mills construction. All paper proofs, including inherited lemmas, require independent review; no external novelty or formal verification claim.

## 1. Anisotropic physical transfer and comparison machinery

Use w(U)=exp[(beta_s/2) sum_(spatial p) s(U_p)], the normalized kinetic product L_beta_t of the one-link convolution k_beta_t(q)=exp(beta_t s(q))/z(beta_t), and T=w L_beta_t w. The positive trace-class, injective, strictly positive kernel, simple positive vacuum and gauge-invariant restriction arguments of Stage 01 apply without change. The auxiliary cyclic time law, on full raw spatial links, has log density beta_s sum_spatial s plus beta_t sum_temporal U_(t,e) dot U_(t+1,e). It generates traces of T, not the unfixed trace with gauge projectors. For fixed spatial volume first let the cyclic circumference tend to infinity at any fixed separation n, then n->infinity; the Stage 01 spectral argument applies to bounded smooth excited eigenfunction observables f=psi/h and gives autocorrelation r_exc^n. Any exponential time covariance estimate with a finite prefactor independent of n proves the corresponding excited-ratio upper for the full auxiliary transfer and hence its physical restriction.

We give a self-contained update comparison useful for both parts of this stage. In a finite cyclic ensemble with measure mu, let H be the mean of conditional expectation updates on a family of equally weighted blocks. Each raw variable i is covered exactly m0 times by B_total blocks; put gamma=m0/B_total. For each updated block B and exterior variable j, suppose a nonnegative response R^B_ij bounds the influence of changing j on expectation of a function f: the contribution is at most sum_(i in B) R^B_ij o_i(f), where o_i is the one-coordinate oscillation or Lipschitz seminorm, as appropriate. For oscillation one may prove this by a coupling; for Lipschitz one may prove it by differentiation. Outside the block the direct change of f adds o_j(f); for j in B the conditional expectation is independent of j. Set R_ij=(1/m0) sum_(B containing i) R^B_ij, with zeros for j in B. For the column vector of seminorms,
    o(H f) <= [(1-gamma)I+gamma R^T] o(f).
If the row norm of R is <1, sum_i o_i(H^k f) tends geometrically to zero and H^k f converges uniformly to mu f, since H preserves mu and oscillation on the whole finite product is <=sum_i o_i(f) (times the sphere diameter for Lipschitz). All estimates below use bounded functions, smooth ones for Lipschitz.

To bound covariance, perturb the exact law by exp(u g) for a bounded real g supported on slice n. Let mu_u be that law and H_u its conditional update average on the same blocks. They have the same positivity and mu_u is stationary for H_u. Only blocks meeting the support of g are changed. Interpolation in u gives
    |(H_u^B-H^B)F| <= |u| osc(g) osc_B(F)/4
for such a block, by Cauchy-Schwarz and the variance bound osc^2/4, uniformly in exterior. Here osc_B(F)<=sum_(i in B) o_i(F) for oscillation, or pi times that sum for round Lipschitz. Write C_diam=1 or pi respectively. By stationarity and telescoping,
    mu_u f-mu f = sum_(k>=0) mu_u (H_u-H) H^k f.
Indeed the finite sum leaves mu_u H^K f-mu f, which tends to zero by the preceding contraction. Each i occurs in at most m0 changed blocks, and only in a time buffer J around n of width equal to the maximal block temporal span. Thus
    |Cov_mu(f,g)| <= (C_diam osc(g)/4)
          sum_(i) o_i(f) [(I-R)^-1 1_J]_i.
We used gamma sum_(k>=0) [(1-gamma)I+gamma R]^k=(I-R)^-1 and differentiation at u=0. This argument does not require a coupling of entire perturbed Gibbs measures. Local coupling bounds are enough for the oscillation comparison.

If an edge i->j has a lifted time increment d_ij on the cyclic time axis, and both weighted matrices R_ij r^(+d_ij), R_ij r^(-d_ij) have row <=s<1, with 0<r<1, the sum of all path weights with lifted displacement of absolute value >=D is <=2 r^D/(1-s). This follows by the two matrix geometric series, weighting by the sign of the displacement as in Stage 02. If an entry contains several increments, treat the corresponding terms as separate edges. For f on slice zero and J near slice n choose circumference larger than 2n plus twice the buffer width, so every path to J has absolute displacement at least n minus that width. The covariance estimate is then C_f,g r^n, with prefactor possibly depending on fixed spatial volume and beta_s,beta_t, but independent of n and circumference. Section 1's trace limit proves a physical ratio upper r. The same proof works with m0=1 for individual-link updates.

## 2. Stronger isotropic and separate-coupling weighted Lipschitz rate

The Stage 42 score derivative argument with the Stage 41 all-field tilted Haar Poincare constant <=1/3 and Stage 03 linear quaternion covariance <=I/4 gives, for the conditional of one link i and a unit tangent variation at an exterior link j, a derivative contribution <= (sum of coefficients of their common terms)/sqrt(12) times Lip_i(f). When f itself depends on j, differentiating its conditional expectation adds the direct derivative bounded by Lip_j(f). Thus the update comparison of section 1 holds with coordinate round Lipschitz seminorm and R_ij equal to the sum of common coefficients /sqrt(12). Each spatial row has at most 12 beta_s/sqrt(12), and the forward and backward temporal rows each beta_t/sqrt(12). Multiplicity and repeated neighbors at spatial extent two are counted. The weighted row criterion is
    [12 beta_s+beta_t(r+r^-1)]/sqrt(12)<1.
For 12 beta_s+2 beta_t<sqrt(12), take the infimum of strictly admissible r (the endpoint is a limit, not use of a divergent geometric series). Consequently
    a_t Delta >= arcosh[(sqrt(12)-12 beta_s)/(2 beta_t)].
For beta_s=beta_t=beta the interval is the Stage 42 interval beta<sqrt(3)/7. Its root ratio is no larger than the Stage 42 ratio beta/(sqrt(12)-13 beta), since for B=(sqrt(12)-12 beta)/beta>2, the smaller root r satisfies r=1/(B-r)<1/(B-1). Hence this improves the rate throughout that interval, not its endpoint. The exact rational certificate encloses sqrt(12) from below and bisects the dyadic grid using the STRICT weighted row test. It reports 1-r as a rational lower, which can be zero if the grid cannot distinguish the upper endpoint. No external novelty claim.

## 3. Long temporal kinetic blocks at large beta_t

The weighted single-link condition cannot handle beta_t->infinity. Instead let beta_t>=1, ell=ceil(12 beta_t). By Stage 24 the normalized one-link kinetic eigenvalues satisfy r_n<=exp(-D_n), D_n=n(n+2)/(2 beta_t+2n+1), n>=1. Since beta_t>=1,
    beta_t D_n >= n(n+2)/(2n+3) >= n/2.
Hence r_n^ell<=exp(-6n)<=2^(-6n). The absolute character bound |chi_n|<=n+1 and the normalized character expansion then give
    |k_beta_t^{*ell}(q)-1|
        <=sum_(n>=1)(n+1)^2 (1/64)^n
         =(1+1/64)/(1-1/64)^3-1 <1/8.
The series identity follows by differentiating a geometric series (including n=0 before subtracting one). The bound is uniform on SU(2), not just an L2 or trace estimate. It is an actual all-beta_t>=1 kinetic mixing bound on a number of bonds proportional to beta_t.

Fix all raw links outside one temporal column on a finite interval, with the column's two endpoints fixed. Conditional on the exterior the column is a one-dimensional chain of SU(2) variables: each spatial plaquette involving the column contributes a site weight, and each column variable has at most four such terms. Thus its positive site weights W_j satisfy exp(-4 beta_s)<=W_j<=exp(4 beta_s), with temporal bonds k_beta_t. The unnormalized ell-bond segment kernel H(x,y) including its ell-1 interior site weights obeys
    (7/8) exp[-4 beta_s(ell-1)] <= H(x,y)
         <= (9/8) exp[4 beta_s(ell-1)].
This follows by pointwise comparison with the ell-fold convolution. Site weights at the segment endpoints can be assigned to neighboring conditional weights. A conditional transition from one skeleton endpoint to the next within a bridge has density proportional to H(x,y) F(y) against Haar for a positive F depending on the future weights and the fixed right endpoint, but not on x. Hence every row has a common minorant of mass
    epsilon >= (7/9) exp[-8 beta_s(ell-1)].
Whenever beta_s ell<=1/1024, epsilon>= (7/9)(1-8 beta_s(ell-1))>1/2. The same argument works from right to left, regardless of spatial exterior. This is a coarse conditional coupling of an actual Wilson column, not a perturbation of a full spatial-volume transfer.

Choose m=16 ell-1 free consecutive column sites, between fixed endpoints 0 and m+1=16 ell. For two left boundary conditions and a common right boundary, sequentially sample the skeleton at times ell,2ell,...,15ell using the conditional bridge rows. Couple each pair of rows with common mass at least 1/2 (e.g. maximal coupling from their positive densities); after equality use identical draws. The probability of disagreement at skeleton j is <=2^-j. Given both skeleton sequences, fill each segment from its conditional bridge law, using identical draws whenever both endpoints coincide. Because the intervening segment laws factor given skeleton and retained exterior, this is a valid coupling of both conditional chains. For an interior site t=1,...,m the mismatch bound is <=2^-floor(t/ell): if the preceding skeletons at j=floor(t/ell) agree then all later ones agree, and the segment can be filled identically. The common fixed right endpoint is included. For changing only the right boundary the reflected bound is <=2^-floor((m+1-t)/ell). These explicit bounds on mismatch imply the expectation oscillation response of section 1. No need to assert that different spatial columns are independent unconditionally.

## 4. Overlapping column cover and an actual uniform lattice gap

On a time circle with circumference N>2m, take every translated length-m block in every spatial-link column. Every raw variable is covered exactly m times; a block's only direct temporal exterior variables are its two endpoint links. Use the preceding response bounds for their individual changes. For an individual spatial exterior variable at a time inside the block, change of a shared plaquette term changes the conditional log potential with oscillation <=4 beta_s. Stage 02's bounded likelihood estimate bounds the whole-block conditional TV by beta_s times the number of shared terms (summing terms before comparison is also valid). In particular the response to that variable for expectation of f is at most this coefficient times sum_(i in block) osc_i(f). Summing over the other links of the four spatial plaquettes at each free time gives a spatial response row <=12 m beta_s for each inside site. When changing more than one variable use telescoping; for the update seminorm inequality only single-variable changes are needed. The exterior field weights are arbitrary throughout.

Average the temporal boundary response over the m translated blocks containing a given site: each relative position t=1,...,m occurs exactly once. Therefore the temporal row is bounded by
    (2/m) sum_(t=1)^m 2^-floor(t/ell) <= 4 ell/m.
It does not grow with spatial volume. The normalized total response row R is <=
    12 m beta_s+4 ell/m <=3/16+4/15=109/240<1/2
when beta_s ell<=1/1024, using m<16ell and m>=15ell. Every response edge has lifted temporal displacement of absolute value <=m: temporal endpoints are at most m bonds from an inside site, and a spatial exterior response may occur anywhere in the same m-site block. With r=2^(-1/m), either weighted row is <=2(109/240)<1. For the source comparison of section 1 the affected-block buffer J is contained within m-1 time steps of the target slice. For n large choose N>2n+2m; the path bound then gives the required covariance upper with rate r. Taking the fixed-volume trace limit and then n-th roots proves
    r_exc <=2^(-1/m), a_t Delta >= log(2)/m >=1/(2m).
Since ell<=12 beta_t+1<=13 beta_t and m<=208 beta_t, a convenient uniform sufficient condition and lower bound are
    beta_t>=1, beta_s beta_t<=1/13312
        => beta_s ell<=1/1024
        => Delta>=1/(416 a_t beta_t).
This is a nonperturbative, volume-independent lattice bound in a strong-SPATIAL-coupling anisotropic regime, including arbitrarily large beta_t. The constants are deliberately conservative and no statement is made about their sharpness. It does not extend the isotropic interval to beta->infinity. The physical gauge-invariant restriction uses the same positive transfer as in section 1.

## 5. Continuous-time Hamiltonian at fixed spatial lattice

Fix a finite spatial torus and constants kappa>0, lambda>=0. Set a=a_t->0, beta_t=kappa/a and beta_s=a lambda. Use normalized one-link kinetic convolution as above. In the round SU(2)=S^3 metric, the negative Laplacian has eigenvalue n(n+2) on the Peter-Weyl block labelled n. We show the spectral limit for the actual transfers, not only a formal expansion.

For each fixed positive integer nu, Stage 24's ratio R_nu=I_(nu+1)(beta_t)/I_nu(beta_t) is the mean of x with tilted density proportional to exp(beta_t x)(1-x^2)^(nu-1/2). Substitute y=beta_t(1-x). The unnormalized density after canceling a common constant is
    exp(-y) y^(nu-1/2) (2-y/beta_t)^(nu-1/2) 1_[0,2 beta_t](y).
For fixed nu>=1, dominated convergence (also with factor y) applies using the integrable upper 2^(nu-1/2) exp(-y) y^(nu-1/2). The limiting gamma mean is nu+1/2 by integration by parts. Hence beta_t(1-R_nu)->nu+1/2. Since r_n=product_(nu=1)^n R_nu, at every fixed n,
    beta_t(1-r_n)->n(n+2)/2.
For the product L_beta_t on the fixed finite number of spatial links the analogous limit on each fixed representation tensor is the sum of these single-link eigenvalues. In particular L_beta_t -> I strongly (finite representation spans dense, uniform contraction).

Put A_a=(I-L_beta_t)/a, H0=sum_e (-Delta_e)/(2 kappa). They are diagonal on the common Peter-Weyl decomposition, H0 nonnegative with compact resolvent at this fixed volume. To prove norm convergence of their resolvents at z>0, use the simultaneous finite-label cutoff with all labels <n. On that finite rank space convergence is from the preceding fixed-label limits. On its orthogonal complement at least one label >=n; monotonicity and Stage 24 give L<=exp(-D_n) there. Thus
    A_a >= [beta_t/kappa] (1-exp(-D_n))
        >= [beta_t/kappa] D_n/(1+D_n)
on the complement. This lower tends, for fixed n, to n(n+2)/(2 kappa), which tends to infinity as n increases. For H0 the same limiting complement lower holds exactly. Consequently first taking limsup a->0 at fixed cutoff and then n->infinity proves norm convergence (A_a+z)^-1 -> (H0+z)^-1. No cutoff depending on the spatial volume is needed for this fixed-volume proof.

Let V=lambda sum_spatial s(U_p), a bounded real multiplication operator at fixed volume, and T_a=exp(aV/2) L_beta_t exp(aV/2). Define W_a=(T_a-L_beta_t)/a. Expansion of the bounded multiplication exponentials in norm with O(a^2) remainder gives W_a=(V L_beta_t+L_beta_t V)/2+O(a); hence W_a are uniformly bounded for sufficiently small a, selfadjoint, and converge strongly to V. Since R=(H0+z)^-1 is compact, uniform boundedness plus strong convergence gives ||(W_a-V)R||->0 by finite rank approximation. With R_a=(A_a+z)^-1 converging in norm, W_a R_a -> V R in norm. Choose z larger than the uniform norms of W_a and V. The Neumann inverses of I-W_a R_a and I-V R exist and converge in norm. It follows that
    [(I-T_a)/a+z]^-1=R_a(I-W_a R_a)^-1
          -> R(I-V R)^-1=(H0-V+z)^-1
in norm. All operators commute with the spatial gauge projection; the same convergence holds on the physical Hilbert space. The limit H_Ham=H0-V is the selfadjoint bounded-potential perturbation of the product Laplacian, with compact resolvent at fixed spatial volume. A field-independent magnetic constant may be added without affecting gaps.

By the min-max principle the two largest eigenvalues (variational values) of the positive resolvents converge in norm comparison, and hence the two bottom physical energies (1-t_(j,a))/a, j=0,1, converge to E_j of H_Ham, where t_(0,a),t_(1,a) are the two largest physical eigenvalues of T_a with multiplicities. At fixed a, the essential accumulation value for the deficit is 1/a, but its lowest variational values correspond to the positive compact transfer eigenvalues. The limit resolvent is compact; its two top values are strictly positive. Thus the limits of these energies are finite. Using t_(j,a)=1-a E_(j,a), elementary logarithmic expansion gives
    -log(t_(1,a)/t_(0,a))/a -> E_1-E_0.
If kappa lambda<=1/13312, the uniform lattice estimate of section 4 applies for every sufficiently small a and every finite spatial torus, with a beta_t=kappa. Taking the time limit at each fixed spatial volume therefore proves
    E_1(H_Ham)-E_0(H_Ham) >= 1/(416 kappa).
In particular the gap is uniform across those finite spatial tori, and the bottom physical energy is simple there by this inequality. This is a continuous-TIME lattice Hamiltonian statement, not an infinite-volume construction, a spatial continuum limit or a weak-spatial-coupling theorem. The norm-resolvent convergence itself is only claimed at fixed spatial volume, and for any finite lambda. No exchange of limits is used.

## 6. Implementation and review

anisotropic-transfer.mjs provides exact BigInt rational certificates for the weighted grid, kinetic character tail, anisotropic block criterion, Hamiltonian sufficient gap and free resolvent tail. The overlap count and binary bridge diagnostics check actual finite combinatorics and a rational conditional response analogue with arbitrary site weights; the fixed-label Laplace quadrature is explicitly numerical only. No full interacting Wilson eigenvalue computation is claimed. Test replay checks the emitted modules. The results are paper derivations requiring independent review, including the Stage 41 local inequality used in section 2. Sections 3–5 use the Stage 24 kinetic estimate and the Stage 01 positive-transfer spectral bridge, not an assumed weak-coupling collective factorization. The prior isotropic UV obstruction remains. Neither a uniform isotropic weak-coupling mass gap, nonperturbative physical scale, continuum relativistic QFT, nor a theorem for every compact simple group is established. No novelty or Millennium solution claim.

References internal to the project: PROOF.md (positive transfer and cyclic limit), PROOF-02.md (time weights and likelihood comparison), PROOF-03.md (tilted covariance), PROOF-04.md and PROOF-24.md (kinetic character ratios and damping), PROOF-41.md and PROOF-42.md (tilted Poincare and Lipschitz derivative). The block comparison, anisotropic bound and fixed-spatial Hamiltonian limit are derived above.
