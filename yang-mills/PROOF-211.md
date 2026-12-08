# Stage 211 — nonlinear residence bound near the stationary flux orbit

Scope: actual spatial SU(2) Wilson gradient flow and stationary restored physical path, compatible finite spatial periods Lx,Ly,Lz multiples of even b>=32, each at least 2b. Use Stage210's explicit negative direction. Prove a multi-direction classical Hessian bound and a nonlinear residence estimate in sufficiently small fixed-coordinate neighborhoods of the gauge orbit. The probability estimate uses the actual conditional Wilson density, not a Gaussian approximation. It is local in configuration space at fixed lattice; no uniform useful radius or prefactor at physical diffusion time, terminal-only preimage estimate, physical mass gap or continuum construction. Independent analytic review required.

## 1. Several independent negative directions at the same field

Let W be the exact stationary flux of Stage163/210, theta=2pi/b², action S without beta, product round metric. In Stage210 replace the strip center y=b by y=jb, j=1,...,Ly/b-1. The periodic gauge exp(theta jb x J) is admissible since Lx is a multiple of b. It changes the x phase to theta(y-jb), so the entire Stage210 calculation applies in each strip after that gauge rotation. Return each trial tangent to the original field W by the inverse gauge isometry. All have Rayleigh quotient <=-pi/(4b²)<=-kappa, kappa=3/(4b²).

Their supports are disjoint: nonzero x- and y-link tangents have base rows jb-b/2+1 through jb+b/2-1. Adjacent strip supports are separated by a missing base row. No elementary spatial plaquette meets two distinct supports, including seams. The Hessian of the sum of plaquette defects has zero mixed form between such supports. The tangents are orthogonal in the product metric. Thus every vector in their k-dimensional span, k=Ly/b-1, has Rayleigh quotient <=-kappa. By min-max the actual Hessian has at least k eigenvalues <=-kappa. The gauge tangent subspace is in its kernel at this stationary field; none of the negative eigenvectors is a gauge tangent. This is a lower on the number of negative directions, not an exact Morse index or a physical transfer eigenvalue.

## 2. A nonlinear expanding cone in a fixed chart

Write V=Lx Ly Lz, M=3V, D=3M, and use product normal coordinates z=exp_W^-1(U) in a ball of radius 2r<1, with counting Euclidean tangent norm. The coordinate vector field F of the actual flow dU/dt=-grad S is smooth, F(0)=0, and DF(0)=A=-Hess S(W), a real symmetric D by D matrix. The eigenvalues of A are bounded at each finite lattice; at least k are >=kappa.

Select a cut in [kappa/4,kappa/2] in the middle of a largest open interval avoiding the finitely many eigenvalues there. By subdividing the interval at those eigenvalues one obtains a gap of length at least g=kappa/[4(D+1)]. Decompose into orthogonal eigenspaces E_u above the cut and E_s below the cut. Let d_u=dim E_u>=k. The smallest eigenvalue lambda_u on E_u is >=kappa/4 and the largest lambda_s on E_s is <=lambda_u-g (if E_s is empty use the expanding estimate on the whole space). No uniform actual spectral separation beyond this conservative finite-dimensional bound is assumed.

Choose r>0 so that
    r<=1/(1000 b²),
    sup_(|z|<=2r) ||DF(z)-A|| <= g/8.                       (1)
Such an r exists by smoothness at the fixed finite lattice. We have NOT derived an explicit usable lower on r as the lattice grows. The normal coordinate domain is convex, and the same r and derivative estimate apply at any fixed gauge copy of W by equivariance and product isometry.

Consider two different initial points in this chart whose trajectories remain inside the ball |z|<=2r for all times [0,T]. Their difference h(t) solves
    h'=A h+E(t)h,   ||E(t)||<=g/8,
by integrating DF along the line segment between the two chart trajectories. Let u,s be its two projections. If the two initial points have equal E_s coordinates, the initial difference lies in the cone ||s||<=||u||. At a nonzero cone boundary, using the derivative of the norms,
    d||u||/dt >= lambda_u ||u||-(g/8) sqrt(2)||u||,
    d||s||/dt <= lambda_s ||s||+(g/8) sqrt(2)||u||.
The difference of the second and first derivatives is strictly negative there, because lambda_u-lambda_s>=g. Hence the cone is forward invariant for the difference of these two surviving trajectories. Uniqueness prevents their difference from becoming zero. Within the cone the first norm grows at least at rate
    lambda_u-(g/8)sqrt(2) >= kappa/8 = c_b,
where g<=kappa/4. The estimates also follow with one-sided norm derivatives; at a nonzero cone boundary both norms are positive. Thus
    ||u(T)||>=exp(c_b T)||u(0)||.                           (2)
This is a nonlinear two-trajectory comparison over the whole residence interval, not a linearization of the trajectories themselves.

For fixed initial E_s coordinates, the surviving set of E_u coordinates consequently has diameter at most 4r exp(-c_b T), since any two terminal points lie in the radius-2r ball. The stable coordinate projection has diameter <=4r. By Fubini in orthonormal coordinates, bounding the volume of each fiber by its coordinate bounding box, the D-dimensional Lebesgue volume of the whole survivor set is <=
    (4r)^D exp(-d_u c_b T) <= (4r)^D exp(-k c_b T).        (3)
This also establishes zero volume for the set that stays forever in the chart. The survivor sets for finite T are closed because the flow is continuous and the time interval compact. No assertion about a basin of attraction from outside the chart is made.

## 3. Actual conditional Wilson probability, including fixed gauge copies

Take the actual stationary restored three-slice law of Stage35 and fix its exterior of the central spatial slice (both neighboring spatial slices and intervening temporal links), denoted Z0. The vacuum boundary weights are fixed. The conditional law of each central spatial link at fixed other central links and Z0 is tilted Haar with field magnitude <=6beta, by Stage164. Its normalized density is <=16(1+6beta)^(3/2)<=L_beta=16(1+6beta)^2. The same density bound persists on conditioning on any smaller collection of central links together with Z0, by conditional expectation. Sequentially disintegrating all M central links therefore bounds the conditional density of the whole central slice with respect to product Haar by L_beta^M, uniformly in Z0. This is an upper only, not product independence of the central links.

In the radius-2r product normal chart the normalized sphere volume Jacobian per link is (sin |z_e|/|z_e|)^2/(2pi²)<=1. Thus (3) bounds the conditional probability of residence in this ball about any fixed gauge copy g.W by
    L_beta^M (4r)^D exp(-k c_b T).                        (4)
No external density estimate on the flowed distribution or inverse-flow Jacobian is used.

Define the gauge-invariant event D_T(r) of central initial configurations U for which THERE EXISTS ONE fixed vertex gauge g, such that dist(Phi_t U,g.W)<=r for EVERY t in [0,T]. The distance is the product round geodesic distance; the gauge may depend on U but is constant in flow time. This is not the larger event of staying within distance r of the orbit with a possibly varying gauge at each time. The event is closed by compactness of the gauge group and continuity of the flow.

For any U in D_T(r) with witnessing gauge g, vary each vertex gauge within chord distance delta=r/(4M) of g_x. On S^3 the round distance is <=2delta in this range, and left/right multiplication on a link is an isometry. Hence the change of the gauge copy in product distance is at most 4delta sqrt(M)<=r. Every such gauge g' witnesses residence within radius 2r. The product Haar measure of these gauges is >=(delta³/8)^V by the Stage18 cap lower, with no freeness assumption on the full gauge action. Integrate the indicator of fixed-gauge radius-2r residence over all gauges, and then condition on Z0. By (4) and Fubini,
    Pr(D_T(r)|Z0) <= p_res(T),
    p_res(T)=min(1, [8(4M/r)^3]^V L_beta^M (4r)^D exp(-k c_b T)).    (5)
This is an actual all-exterior bound at fixed finite lattice and admissible radius. It gives exponential decay in the flow duration at that lattice and excludes positive probability of infinite residence in one such fixed gauge chart. It is not a bound for arbitrary nonflat critical fields. The gauge integration is necessary; bounding the neighborhood of a single gauge representative would not suffice for a physical event.

The raw event C_b of Stage164 also contains D_T(r) because at time zero every plaquette in the specified block is within chord <=theta+4r of I, by the product telescoping bound and gauge invariance of the scalar defect. Since pi<22/7 and r<=1/(1000b²), (theta+4r)^2/2<20/b^4. Stage164 applies on these compatible periods. Its p_b can be taken as an additional independent upper: p(T)=min(p_b,p_res(T)). It is important that this is a residence event starting at the ORIGINAL configuration, not a terminal-only low-curvature event after long flow of arbitrary initial fields.

## 4. Physical band and relative increment versions

Because D_T(r) is a gauge-invariant slice event, the actual stationary physical transfer P satisfies P 1_D<=p(T), by tower conditioning on one neighboring slice using the uniform exterior bound. Reversibility and 2|uv|<=|u|²+|v|² give
    0<=1_D P 1_D<=p(T) I.
For spectral band E_[r0,1](P), P>=r0 E_[r0,1](P), therefore
    ||1_D E_[r0,1](P)||² <= min(1,p(T)/r0).
For normalized physical energy <=E this is at most min(1,e^(aE) p(T)), including arbitrary superpositions. No uniform physical gap is assumed. The argument is the Stage164 compression mechanism with a new residence event.

For any stationary finite physical path interval whose strictly interior slice is required to satisfy D_T(r), the endpoint increment is measurable outside that slice. The same exterior bound yields the relative energy estimate
    (1/2) E[1_D |f(X_B)-f(X_0)|²] <= p(T) <f,(I-P^B)f>
for every physical L2 function f. Here T is spatial gradient-flow duration, not B or physical Euclidean time. This transfer of the event estimate does not supply a lower bound for the full energy.

## 5. Quantitative limitation and stop rule

At T=c b², the exponential factor from the new nonlinear comparison is at most exp(-3kc/32). On a fixed physical box with a fixed number of coarse strips k, this factor does not tend to zero merely by taking b large. The prefactor in (5) depends on the full finite lattice, and (1) is only an existence statement for the radius. The explicit calculator deliberately treats its radius as an unverified input and the prefactor conservatively. Thus (5) does not give a new uniformly useful estimate at the physical smoothing time; its rigorous new content is the finite-lattice nonlinear residence decay and the k-direction negative Hessian bound. The raw Stage164 bound may already be much stronger in this small initial neighborhood at that time. The major unresolved event is entering a neighborhood after rough initial fields have flowed, or remaining near the orbit with a time-dependent gauge. Neither is bounded by the stated theorem.

Do not infer generic convergence to flat fields, statistical irrelevance of the entire coherent flux basin, physical-scale regularity, or a gap of the normalized quantum transfer from this saddle estimate. The next useful input is a bound for actual long-flow occupation/terminal preimages starting from rough Wilson configurations, with usable volume and scale constants, or a fundamentally different collective mechanism. Further classical saddle-local refinements without such input should not be treated as closing a continuum gate. No independent scale law, uniform RG entrance, retained spectral bridge, physical gap, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six global gates remain open. Independent review required, including Stage210 and Stage164.

## 6. Implementation

continuum-rg-flux-residence.mjs checks the disjoint strip geometry, an exact finite spectral-cut model, and rational conservative rate budgets. It uses kappa=3/(4b²), g=kappa/[4(D+1)], c_b=kappa/8. It rounds the positive prefactor up by dyadic factors, dropping factors below one, and converts the exponential decay using e^-x<=2^-floor(x). Materialization caps only weaken the reported upper. The supplied radius is NOT verified against the chart derivative hypothesis (1). Diagnostics are finite geometry/arithmetic, not actual eigenvalue or Wilson probability computations, nonlinear numerical flow integration, or independent analytic verification.
