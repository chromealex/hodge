# BP-03 — finite periodic physical channel, spectral witness and thermal-diagonal obstruction

Baseline d8ab3c1ffd98732eb70a4462f731d341b542f524, 2026-12-09. Follow BP-03-RAW-BOUNDARY-CHANNEL-OBSTRUCTION.md. The stationary central physical slice channel is exactly a ground-state transfer gap in another language. We derive an explicit finite-period spectral witness, a two-sided relative-gap comparison accounting for the return arc, and a product-chain obstruction to assuming a uniform thermal diagonal estimate from a spectral gap. This is a quantitative route audit, not a proof of the required infrared contraction.

## 1. Exact physical transfer on the periodic Wilson cylinder

Fix a finite periodic three-dimensional spatial lattice and beta>0. The fourth direction has T slices, with periodic boundary. Integrate every temporal link. The spatial-slice variables then have a nearest-neighbor periodic density formed from the physical Wilson kernel K(x,y), where x,y are the spatial link configurations modulo spatial gauge transformations. More explicitly the kernel is the product of half-spatial plaquette factors at each endpoint times the Haar integral over temporal links of the mixed-plaquette factors. The temporal link variables in distinct time steps are disjoint, and the spatial plaquette factors are counted once on multiplying the kernels. The integral is invariant under separate spatial gauge transformations of the two arguments, so it descends to the compact orbit space with reference measure the pushforward of product Haar. The physical transfer is selfadjoint and nonnegative by the standard Wilson transfer construction (Osterwalder–Seiler). Its kernel is continuous and strictly positive on the compact space. It has a simple top eigenvalue lambda_0>0 and continuous strictly positive normalized ground state psi_0; these follow from positivity improvement for the compact operator. These are finite-cutoff facts; no uniform bound on the ground-state minimum is assumed.

Use the Doob ground-state transform
    pi(dx)=psi_0(x)^2 Haar_quotient(dx),
    k_1(x,y)=K(x,y)/(lambda_0 psi_0(x) psi_0(y)).
The symmetric kernel defines a reversible Markov operator P on L2(pi), with nonnegative spectrum, top eigenvalue 1 and centered norm l=lambda_1/lambda_0<1 (if the centered operator is zero set l=0). Denote its powers' kernels by k_j. Mercer expansion on this compact full-support space, or the positive-operator kernel factorization, gives positive semidefinite kernels k_j-1 for j>=1. Their diagonals are finite at each fixed cutoff. Normalizing the top eigenvalue and telescoping the psi_0 factors in the original cyclic density gives exactly the periodic law proportional to prod_i k_1(x_i,x_(i+1)) prod_i pi(dx_i).

For the infinite-time stationary path, the joint law of slices s steps apart is pi(dx) pi(dy) k_s(x,y). The maximal correlation of arbitrary physical slice functions equals ||P^s|| on the centered space, namely l^s. With lattice spacing a, this is exp(-a s m_a) where m_a=-log(l)/a. This identity is standard reversible-chain spectral theory, not a new gap estimate. The finite-period law is NOT this stationary law.

## 2. Finite-period spectral witness without replacing the return arc

Let s,t>=1 and T=s+t. The exact two-slice probability law of the original periodic Wilson measure is
    J_(s,t)(dx,dy) = k_s(x,y) k_t(x,y) pi(dx) pi(dy)/Z_T,
    Z_T=Tr P^T = integral k_T(x,x) pi(dx).
The two marginals coincide and equal pi_T(dx)=k_T(x,x) pi(dx)/Z_T. In particular both joint and marginal depend on the return arc of length t. Define M_T=sup_x k_T(x,x)>=1 and r_(s,t)=maximal correlation under J_(s,t).

Claim:
    r_(s,t) >= l^s/M_T.                                  (1)
By interchanging s,t one can replace l^s by max(l^s,l^t). If l=0 the bound is trivial. Otherwise take a real centered normalized eigenfunction h for l, and c=E_pi_T h. The kernel k_s(k_t-1) is positive semidefinite by the Schur product theorem, since k_s and k_t-1 are positive semidefinite. This holds for continuous kernels, and hence their integral quadratic forms are nonnegative (approximation by finite sums or Mercer). Therefore
    Z_T Cov_J(h(x),h(y))
      = integral (h(x)-c)(h(y)-c) k_s(x,y)k_t(x,y) pi(dx)pi(dy)
      >= <h-c,P^s(h-c)>_pi
      = l^s+c^2.
On the other hand
    Z_T Var_pi_T(h) = integral (h-c)^2 k_T(x,x) pi(dx)
      <= integral h^2 k_T(x,x) pi(dx) <= M_T.
The first upper uses minimization over constants with the actual pi_T weight. The resulting correlation of the same eigenfunction at both ends proves (1). In fact the sharper denominator integral h^2 k_T pi suffices. No bounded-eigenfunction norm estimate, small-field localization or infinite-time limit is used in this witness.

The Schur argument also shows that the two-slice covariance is nonnegative for identical real centered probes: the joint kernel is positive semidefinite. The witness estimates the full physical-slice correlation from below; it does not prove a desired upper bound. Any upper bound r_(s,t)<=q implies the finite-cutoff necessary condition l^s<=q M_T.

## 3. Multiplicative return-arc comparison

Put delta_j=sup_x(k_j(x,x)-1). Kernel positivity gives |k_j(x,y)-1|<=delta_j by the two-point Cauchy-Schwarz inequality for k_j-1. For j>=2,
    delta_j <= l^(j-2) delta_2,                         (2)
by nonnegative spectral expansion (or P restricted to the centered space). All constants here may depend on the cutoff, spatial volume, and beta. When delta_t<1, the periodic joint law differs from the stationary s-step pair law by the density k_t/Z_T, bounded above and below by (1+delta_t)/Z_T and (1-delta_t)/Z_T. Apply the variance-ratio characterization from BP-03-GOOD-OVERLAP-ANGLE-COMPARISON.md to the two observed slices. With g_per=1-r_(s,t), g_stat=1-l^s:
    [(1-delta_t)/(1+delta_t)] g_stat <= g_per
        <= [(1+delta_t)/(1-delta_t)] g_stat.           (3)
This is a relative comparison of gaps; its error does not have to be smaller than g_stat itself. But delta_t must be controlled independently to use it toward a gap theorem. For fixed cutoff and spatial volume, l<1 is already known and (2) makes (3) converge to equality as t increases. This does not justify exchanging that limit with beta tending to infinity or increasing spatial volume. In particular using (2) with an assumed physical mass is circular for proving that mass.

## 4. How it applies to the actual physical shells and internal trimming

In the two-strip geometry of the previous note, take one strip with spatial-slice indices j=N/2,...,N/2+s0-1, s0>=2. The two facing shells contain all transverse spatial links at the first and last of these slices, respectively: every such link is on a plaquette in the 1i plane crossing the corresponding exclusive boundary. Thus the raw-independent, gauge-invariant shell classes include all physical functions of those full spatial slices. In the untrimmed periodic Wilson law the shell correlation is at least r_(s0-1,N-s0+1), to which (1) applies. This is a lower bound and does not equate the larger shell spaces to single-slice spaces. It does not involve a parent exterior; a fixed exterior introduces additional conditions not considered here.

If the good event G is constructed using separated private-link pairs strictly between these two observed slices, so that neither observed slice contains a private link, the inherited conditional rarity bound gives Pr(G|both slices)>=1-p. One can choose an internal cube if the strip is sufficiently thick. The two-slice marginal density changes by a factor a(x,y)/Pr(G) with 1-p<=a<=1, just as in the previous overlap comparison. It follows that
    1-r_good <= (1-r_(s,t))/(1-p),
    r_good >= max(0,(l^s/M_T-p)/(1-p)).                (4)
Here s is the number of steps between the observed slices, not the strip width. The good shell correlation is at least this good two-slice correlation. This argument requires the specified internal geometry; a good event depending on arbitrary observed private links does not automatically satisfy this comparison. No estimate of the original interacting correlation from above results.

## 5. Countercontrol: a spectral gap does not bound the thermal diagonal uniformly in dimension

Take m independent symmetric binary reversible chains with single-site stationary law uniform and nonconstant eigenvalue l in (0,1). The simultaneous product transition has centered norm l for every m. At a fixed period T the normalized diagonal of the product is exactly
    M_T=(1+l^T)^m.
This diverges exponentially with m although the centered spectral gap 1-l is fixed. Similarly delta_t=(1+l^t)^m-1. The periodic joint law itself factors into m independent binary pairs; by the product spectral decomposition of their conditional expectation operators, its maximal correlation equals the single-pair value, independent of m. Explicitly that value is (l^s+l^t)/(1+l^(s+t)), obtained by multiplying the two binary kernels. Hence the diagonal condition in (3) is sufficient, not necessary, and may be vastly too strong in a thermodynamic limit. This countercontrol is NOT a Wilson counterexample. It rules out a generic dimension-free diagonal bound deduced solely from a gap and prevents treating diagonal control as an automatic new mechanism.

## 6. Research decision

The one-strip stationary physical-channel route is exactly the transfer spectral problem. Finite-period return-arc control adds a genuine complication, not a shortcut. Equations (1)-(4) give finite-cutoff necessary tests and a precise conditional comparison. Do not iterate spectral reformulations or aim for a dimension-free pointwise thermal diagonal as the main target without an independent physical argument. A more promising next investigation is to seek a LOCAL relative comparison of periodic and stationary variance forms that can tensorize in the product control, and to test whether actual Wilson interactions permit such a comparison without assuming the sought gap. Alternatively find a genuinely new original-measure collective inequality that bounds the physical transfer Dirichlet form relative to variance rather than merely rewriting it. The present note does not prove either. No BP-03 completion, historical continuum gate closure, or mass gap.

Prior art: K. Osterwalder and E. Seiler, Gauge field theories on a lattice, Ann. Phys. 110 (1978), DOI 10.1016/0003-4916(78)90039-8 (publisher abstract inspected); D. Aldous and J. Fill, Reversible Markov Chains and Random Walks on Graphs, section 4.4, Lemma 4.28, https://www.stat.berkeley.edu/~aldous/RWG/Book_Ralph/Ch4.S4.html (inspected). The ground-state transform, periodic trace representation, maximal correlation identity, Schur product and bounded-density variance comparison are standard. The candidate technical audit is the explicit finite-period witness (1), relative comparison (3)-(4) and dimension countercontrol in the BP shell geometry; no general originality or priority claim, independent review open.

Diagnostics: 875 deterministic reversible two-state models with p in {.05,.2,.5,.75,.95}, l in {.01,.1,.4,.7,.95}, s=1..5, t=2..8. Checked (1) and (3) whenever delta_t<1; all passed. Minimum numerical slack for (1) 1.67e-17, for (3) zero. Maximum pair symmetry error 2.78e-17. Product diagonal log values at l=.5,T=4,m=10,100,1000 are approximately .606,6.062,60.625. Diagnostics check algebra on binary controls, not Wilson simulation or its gap. No executable files changed or full repository suite run. Archive this route audit in ORIGINAL-PROOFS.md as candidate technical/negative material without incrementing the proof-progress counter.
