# Stage 124 — vacuum-relative all-order winding-band bounds uniform in transverse volume

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian of Stages43–45, periodic extents >=5, single nonzero center bit i and winding length L=L_i. Apply the actual Stage45 vacuum series and Stage47 coefficient-space Schur method to the COMPLETE winding band of Stage123. Derive a sharp free complementary separation, analytic all-order bounds uniform in the transverse area at fixed L, and relative locality of the scalar transverse momentum branches. The analytic radius shrinks as 1/L. Strong spatial coupling only; no continuation to the spatial continuum or proof of the weak-coupling mass gap. Independent analytic review required.

## 1. Exact free complementary threshold

Write A=-sum_e Delta_e, M=sum_p s_p, K(t)=A-2t M, t=kappa lambda. Dimensionless physical excitation energies are z=2 kappa(E-E_vac). In the chosen odd direction i, Stage59's plane parity says the number of odd-labeled edges in each direction-i plane is odd. In each other direction plane it is even. These plane edge sets partition the raw links. An odd label costs at least 3 in the Casimir n(n+2); the next odd label costs 15, and a nonzero even label costs at least 8. Therefore every physical label pattern not attaining the free minimum 3L has an excess at least 6: either some plane has two additional odd edges (cost >=6), an odd label exceeds one (cost >=12), or some nonzero even label occurs (cost >=8). Otherwise there is precisely one fundamental i-edge per longitudinal plane and no other nonzero labels, and gauge invariance gives a straight winding loop exactly as in Stage123. Each such pattern has a unique invariant contraction.

Let Pi project onto all straight winding loops, with basis f_x=2s(W_x) indexed by transverse positions x, and Q=I-Pi within this center sector. We conclude Q A Q>=3L+6. This is attained: deform one straight loop by replacing one edge by the other three edges of an incident plaquette. On extents >=5 it is a simple loop of length L+2, with fundamental labels and the same center character. Thus the FREE next energy is exactly 3L+6, not merely the integer lower 3L+1 of Stage123. No interacting separation independent of L is asserted.

## 2. Analytic vacuum-relative high inverse with no transverse-volume factor

Use the actual Stage45 positive vacuum h=exp(F(t)) at real t and its analytic power series at complex t. The exact similarity yields

    h^-1 (K(t)-e0(t)) h=A+D(t),
    D(t)=-2 sum_(e,j) (X_(e,j) F(t)) X_(e,j),

where e0(t)=2 kappa E_vac in the convention without a constant defect term. The odd sector has no constant component; multiplication by h preserves it. As proved in Stage47, in the absolute sum of Peter-Weyl nuclear coefficient norms, on the domain of A,

    ||D(t) A^-1|| <= eps(t)=rho(|t|)/2,
    rho(r)=1-sqrt(1-128 r/3).

This bound uses the absolute Catalan majorant of Stage45 and is independent of every spatial extent. At fixed finite lattice actual eigenfunctions are smooth and belong to this coefficient domain; the reconstruction of domain eigenvectors gives actual physical solutions by the same ellipticity/domain argument as Stage47. The coefficient norm is not the Haar or stationary L2 norm.

Set a0=3L, Hmin=3L+6, and choose

    T=1/[128(L+2)],   |t|<=T,   |z-a0|<=3.

Since rho(r)<=128r/3 for 0<=r<=3/128, eps<=1/[6(L+2)]. For the high free inverse, ||A_Q(A_Q-z)^-1|| <=1/b with b=1/(L+2), since |z|<=3L+3 and all high Casimirs >=Hmin. Thus the high Neumann ratio is at most eps/b<=1/6. The actual high inverse R=(A_Q+D_QQ-z)^-1 exists on the coefficient domain, analytically in the polydisk and a neighborhood thereof. The exact vacuum-relative Schur equation is

    [(a0-z)I+G(t,z)] u=0,
    G=D_PiPi-D_PiQ R D_QPi.

The usual block elimination is legitimate on this domain (Stage47). The uniform estimate is

    ||G|| <= a0 eps + a0 eps^2/(b-eps)
           <= 3L/[5(L+2)] < 1.                           (1)

On the winding band the coefficient norm is a common multiple of the absolute coefficient sum in f_x: distinct lines are distinct tensor label patterns of the same nuclear norm by translation. The operator norm in (1) is hence exactly the absolute column-sum matrix norm, denoted ||.||_1. It is not a selfadjoint L2 argument.

The leading drift D1 derives from F1=M/6. Individual-link sign parities of a differentiated product are the xor of the plaquette and input loop parities, because invariant derivatives commute with central sign flips. No plaquette xor can turn one straight winding loop into another, or leave its parity unchanged. Hence Pi D1 Pi=0. The Schur memory starts at order two, so G has vanishing orders zero and one identically in z. Banach-valued Schwarz (apply bounded linear functionals and maximum modulus) gives

    ||G(t,z)||_1 <= (|t|/T)^2 = u^2.                      (2)

The full high inverse and all its corrections, not just a finite truncation, are controlled in this disk. The radius is independent of transverse area but not of L.

## 3. Analytic scalar branches and whole-series energy remainder

The actual vacuum F is invariant under spatial translations by uniqueness of the Stage45 recursion. The band and complement are translation invariant; G is therefore a transverse convolution matrix, diagonalized by the finite transverse Fourier characters p. Its scalar symbol g_p(t,z) has absolute value <=||G||_1. For each fixed t in the disk, the equation

    a0-z+g_p(t,z)=0

has exactly one root inside |z-a0|<3, counted with multiplicity, by Rouche on its boundary (|g_p|<1 there). It is simple, varies analytically with t (implicit theorem, uniqueness of the root), and obeys |z_p(t)-a0|<=u^2 by (2). The arguments work on a neighborhood of the closed disk, with strict high-inverse and contour margins. For real t, the reconstructed eigenvectors are actual physical eigenvectors by the ground-state similarity and hence the roots are real. Conversely all physical eigenvalues in the specified window reconstruct in this way. The Stage47 spectral inclusion also shows that no lower eigenvalue in the chosen odd sector is missed: minimum Casimir a0, next Hmin, and high free intervals start at least Hmin(1-eps)>=a0+11/2, while the possible lowest-band interval lies inside |z-a0|<=1/2. In particular these are exactly the lowest winding band in this sector for the stated real interval. No count for other center sectors is being changed.

The fixed-lattice second coefficient for these same physical branches is the vacuum-subtracted -L/21 of Stage123. Indeed both Schur descriptions reconstruct the same simple branch in each transverse momentum for real t close to zero; uniqueness and analyticity identify their Taylor coefficients. Their linear coefficient vanishes. The analytic disk estimate |z_p(t)-a0|<=1 on |t|=T and Cauchy's inequality give, uniformly in momentum and all transverse extents,

    |z_p(t)-3L+(L/21)t^2| <= u^3/(1-u),  u<1.            (3)

This is the entire remainder of the physical energy branch, not an estimate of a finite collection of coefficients. The physical units are obtained by division by 2 kappa. The bound is conservative and may exceed the second-order term. The mean over the finite transverse momenta, denoted z_bar(t), is analytic with the same bound |z_bar-a0|<=1. Stage123's leading hopping coefficient for nearest transverse neighbors is J_L=binomial(2L-2,L-1)/(2^L 6^(L-1)). Since the mean of each nontrivial momentum cosine on a torus of extent >=5 is zero, the branch differences z_p-z_bar vanish below order L and have leading term -2 J_L t^L(cos p_j+cos p_k). Cauchy's estimate for their analytic difference bounded by 2 yields the whole higher-order dispersion error

    |z_p-z_bar+2 J_L t^L(cos p_j+cos p_k)|
      <= 2 u^(L+1)/(1-u).                               (4)

No claim that the leading term dominates at all couplings in the disk.

## 4. Parity selection after the exact vacuum transform

For each order r of the Stage45 recursion for F, track the individual plaquette occurrences before fusion. The order-one term has parity equal to its face boundary. Each gradient contraction multiplies two factors whose parity is preserved by differentiation, hence adds their parities mod 2. The Haar-constant projection and the free inverse preserve parity sectors. By induction every order-r contribution has parity equal to the mod-2 sum of its r face boundaries. This argument uses the order and parity of each individual contribution, not a claim that the interacting vacuum is invariant under arbitrary individual-link flips. The same parity addition holds when an order-r drift acts on a vector of known parity. All high inverse free factors and band projections commute with individual-link signs. At fixed finite lattice the Taylor coefficient of each order is a finite sum (as in Stage45); the analytic Neumann construction gives exactly these coefficients.

Therefore the plane-wise boundary argument of Stage123 applies to the ground-transformed G itself: an order-n term from f_x to f_y requires at least L d(x,y) plaquette occurrences, where d is the transverse periodic graph distance. For each longitudinal plane, the i-directed edge parity at its input and output gives the boundary of a transverse edge chain. A path connecting x,y in that plane costs at least d(x,y); sum over the L distinct planes. The result holds at every complex z in the disk. In particular the matrix obtained by masking G to entries with d(x,y)>R, denoted G_far, has Taylor coefficients zero below order L(R+1). Masking is a contraction in ||.||_1, so (1) and the higher-order Banach Schwarz bound imply

    ||G_far(t,z)||_1 <= u^[L(R+1)].                       (5)

If R exceeds the torus diameter the tail is exactly zero; (5) remains an upper. No count of transverse destinations is needed. This is an all-orders estimate on the actual vacuum-relative energy-dependent Schur matrix.

## 5. Physical branch error from finite transverse range

Let G_near retain entries at distance <=R. It is still translation invariant and has norm <=u^2 by entrywise masking and (2). Its momentum equation has one simple analytic root z_p^(R) in the same disk by the same contour argument, with |z_p^(R)-a0|<=u^2. This is the root of the truncated matrix, not an independently constructed physical transfer. The derivative in z of its scalar symbol is bounded by u^2/2 on |z-a0|<=1, by Cauchy's inequality on a radius-two circle inside |z-a0|<=3 (take limits on touching boundaries if needed). Both roots lie in that convex smaller disk. Subtract their equations and integrate the derivative along the line segment to get

    |z_p-z_p^(R)| <= u^[L(R+1)] + (u^2/2)|z_p-z_p^(R)|
                  <= 2 u^[L(R+1)].

In the last display the first inequality implies the final bound after rearranging, since u<=1. This estimate is on the physical eigenvalue branch, not merely the matrix element. It does not require the truncated root to be a selfadjoint spectral value. For R=0 it controls the difference from the common scalar diagonal branch; increasing R bounds the error of adding distant collective winding moves. For t real the reflection and reality symmetries imply real momentum symbols, but no such fact is needed for the estimate.

## 6. Limitations and implementation

Compared with the radius 1/(24V) in Stage123, the new radius 1/[128(L+2)] is independent of transverse area at fixed winding length. It comes from the actual vacuum transform and the complete free-band separation, not from an extensive comparison of raw potential norms. The shrinking radius at large L is a real limitation of the relative Casimir estimate: the perturbation bound grows with the free energy while the free separation is 6. Equations (3)-(5) do NOT reach a fixed coupling as L tends to infinity, still less the weak-spatial-coupling or isotropic continuum regime. They do not establish positive physical string tension at the required weak coupling, the centered neutral mass gap, the scale law or a continuum theory. The next obligation is a relative estimate in the excess energy above an EXTENSIVE winding background, or a genuinely nonperturbative mechanism; the present disk cannot be extrapolated. No novelty or formal verification claim.

winding-band-all-orders.mjs computes exact rational radius, resolvent, Schur, coefficient-remainder and range-truncation budgets. It conservatively caps exponent materialization at 4096 (weakening the decay bound, recording the true exponent). It checks the elementary label-plane excess and ribbon/detour geometry by finite arithmetic. These diagnostics do not evaluate the physical eigenvalues or independently verify the analytic argument.
