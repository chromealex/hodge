# Stage 84 — critical quartic constant modes and full fixed-volume partition orders

Scope: actual SU(2) finite periodic FOUR-dimensional Wilson integrals at fixed extents >=2, beta->infinity; the electric twists are those of Stages81–83. Establish two-sided orders for the untwisted integral by controlling singular central minima and the quartic integral, without treating its zero modes as Gaussian. No simultaneous physical scaling, uniform weak-coupling mass gap, continuum construction or novelty claim. Independent review required.

## 1. Critical quartic integral in twelve dimensions

For four vectors X_i in R^3 let Q4=sum_(i<j)|X_i cross X_j|^2 and I(B)=int_{max|X_i|<=1} exp(-B Q4) d^12 X, B>=1. We prove
    2^-19 B^-3 (1+log B) <= I(B) <= 2^15 B^-3 (1+log B).
Split the domain into four possible choices of a largest vector (overcount ties harmless). For X_0=r u, |u|=1, use X_j=a_j u+y_j with y_j perpendicular to u, j=1,2,3. The volume is r^2 dr dOmega(u) product da_j d^2y_j, because this change for fixed X_0 is orthogonal. The pivot terms alone give Q4>=r^2 sum |y_j|^2. In the largest-vector region |a_j|<=r, |y_j|<=r. Integrating a_j and bounding each two-dimensional Gaussian by either its disk area or its full integral gives
    I(B)<=128 pi^4 int_0^1 r^5 min(r^6,B^-3/r^6) dr
        =128 pi^4 B^-3 [1/12+(log B)/4].
The radial split is at r=B^-1/4. With pi<4 this implies the stated upper.

For the lower take the single pivot X_0 with B^-1/4<=r<=1, |a_j|<=r/2, |y_j|<=1/(4 sqrt(B) r)<=r/4. Then |X_j|<=r and all four vectors are in the domain. For each pair j,k>0 the cross norm is <=r(|y_j|+|y_k|) by expansion of the cross product and the displayed bounds. Squaring, summing the three pairs, and adding the pivot terms gives Q4<=5 r^2 sum |y_j|^2. Hence B Q4<=15/16<1 on this region. Its integral is at least
    (pi^4/(4096 e)) B^-3 log B.
Also take all four |X_i|<=B^-1/4/4. On that set B Q4<=6/256<1; its volume is (4pi/3)^4 4^-12 B^-3. The integral is at least 2^-18 B^-3 by pi>3, e<3. The maximum of the two lower bounds is at least half their sum; pi^4/(4096 e)>2^-18. This proves the claimed lower. The same two-sided order holds on any fixed product ball of positive radius by scaling X=R Y, replacing B by B R^4 and multiplying by R^12. For B sufficiently large (constants allowed to depend on R), log(B R^4) is comparable to log B.

This calculation includes all rank-one valleys and the fully zero vector. It is an elementary radial proof, not a Gaussian determinant at a single commuting background. The outer radial integral is proportional to int dr/r, and the logarithm is forced by the dimension of the commuting directions and their transverse fluctuations. The dyadic diagnostic integrates the radial proxy exactly up to outward log2 bounds; no Monte Carlo approximation of I is used.

## 2. A genuine local coordinate chart near a central untwisted flat orbit

Let V denote the four-dimensional vertex count and E=4V the number of positive links. Consider first the all-identity field. On the real tangent space of imaginary quaternions on links, take the ordinary gradient d0 and curl d1. The periodic Fourier identity of Stage83 gives the orthogonal decomposition into im d0 (dimension 3(V-1)), the constant direction fields X=(X_0,...,X_3) (dimension 12), and the mean-zero divergence-free hard space Y (dimension 9(V-1)). On the latter, d1*d1 is positive definite with smallest eigenvalue >=16/L_max^2, by the nonzero periodic momenta and the sine lower. The zero-mode count agrees with Stage83.

Choose vertex Lie algebra fields g with mean zero and exponentiate them to a vertex gauge transformation G(g). Define the smooth finite-dimensional map
    (g,X,Y) -> G(g).U(X,Y),
    U_e(X,Y)=exp(Y_e) exp(X_mu), e in direction mu.
At the origin its derivative is the direct sum of the three complementary linear subspaces above (up to the harmless sign of d0). It is invertible, so the inverse function theorem supplies a local smooth coordinate chart, with pullback Haar density bounded above and below by positive constants on a sufficiently small compact product neighborhood. This is a local coordinate theorem on the raw field manifold, not a global gauge section or a division by an orbit volume. The action is independent of g by exact gauge invariance.

At Y=0 the field is translation invariant for every X, including noncommuting constant fields. Hence its action derivative in any mean-zero hard direction is zero, since the derivative covector is translation invariant, constant by direction. At (0,0) the hard Hessian is positive by the Fourier bound. Continuity of the Hessian in these fixed Euclidean hard coordinates on the finite lattice gives constants c,C>0 and sufficiently small product neighborhoods of X,Y with
    S_0(U(X,0))+c||Y||^2 <= S_0(U(X,Y))
                           <= S_0(U(X,0))+C||Y||^2.
Integrate the hard Hessian along the line tau Y, using the zero hard derivative at zero. The neighborhood can be chosen convex in Y and the estimate holds uniformly within that fixed neighborhood. No dependence of its size or constants on V or L is asserted.

The homogeneous Wilson action is exact:
    S_0(U(X,0))=2V sum_(i<j)|X_i cross X_j|^2 sinc^2(|X_i|) sinc^2(|X_j|).
This is Stage64's unit-quaternion commutator identity applied to four instead of three directions. Choose the constant-field radius <=1; sinc has a positive uniform lower and is <=1. Thus S_0(U(X,Y)) is comparable on the chart to ||Y||^2+Q4(X), with positive fixed-lattice constants. In particular there is no cancellation between the hard fluctuation energy and the leading quartic constant potential. This comparison concerns the actual unshifted nonnegative Wilson action, not an effective quantum Hamiltonian.

The same charts apply near every point of the central flat gauge orbits by gauge translation, and by the exact center seam symmetries in ALL FOUR directions of the untwisted cyclic Wilson integral. Each such symmetry multiplies wrap links by -I and preserves every plaquette trace. By the flat classification of Stage83 there are only finitely many central holonomy choices, each a compact gauge orbit. Finite chart covers suffice; all constants may depend on the fixed four-torus. No smooth coordinate chart for the entire singular minimum set is assumed.

## 3. Full untwisted and twisted integral orders

Write Z_t^def=int exp(-beta S_t) dHaar with S_t the action-minimum-subtracted Wilson action of Stage83. In a sufficiently small central chart, integration in g contributes a fixed positive bounded factor, in Y gives order beta^(-9(V-1)/2) by Gaussian upper and integration over a ball of radius proportional to beta^-1/2 for the lower. In X use section1 with B a positive constant multiple of beta and the fixed product radius. The chart thus contributes order
    beta^(-9(V-1)/2) beta^-3 log beta
       = beta^(-(9V-3)/2) log beta.
A single such chart gives the global lower; a finite cover gives an upper for a neighborhood of all central orbits.

For the remainder of the minimum set away from that neighborhood, the commuting holonomy classification of Stage83 yields a smooth embedded local family of regular flat minima, dimension 3V+3; its tangent is precisely the Hessian kernel by the ranks there. The closed remainder is compact and disjoint from the central strata. A finite cover by local regular tubular charts, using positive normal Hessian and bounded Jacobians on smaller patches, gives an integral upper of order beta^(-(9V-3)/2). One can choose the cover together with the central neighborhoods to cover all minima by open sets. On the compact complement the action has a strictly positive minimum, yielding an exponentially small upper. Consequently the entire actual untwisted integral satisfies the two-sided order
    Z_0^def as beta->infinity is comparable to beta^(-(9V-3)/2) log beta.
This is stronger than the regular patch lower of Stage83. In the nonzero electric twist case Stage83 already proved two-sided order beta^(-9V/2) because the normal Hessian is positive at the finite union of compact twisted gauge orbits. Combining the actual integral bounds gives
    Z_t/Z(0) is comparable to beta^-3/2 / log beta  (t!=0).
All comparisons are for fixed extents, with positive constants uncomputed and allowed to depend on extents and t. Neither a full asymptotic coefficient nor an asymptotic expansion is claimed. The common action-minimum normalization cancels in the ratio.

## 4. Consequences and strict limits

By the exact Fourier identity of Stage83, for each nonzero character chi and fixed time circumference >=3 the projected trace ratio R_chi satisfies
    1-R_chi=2 sum_(chi dot t=1) Z(t)/Z(0) / [1+sum_(t!=0) Z(t)/Z(0)].
All four terms of the numerator for chi!=0 have the order just derived. Hence 1-R_chi is comparable to beta^-3/2/log beta at fixed four-torus. This refines the fixed-volume opposite-order limit of Stage83; it is not a bound for N->infinity at fixed beta, nor for growing physical four-volume. It does NOT prove collapse of the physical gap or positive mass. In particular the hard Hessian lower deteriorates with L_max, the chart radii and Jacobians are not uniform, and the complementary positive-action lower can shrink as volume increases. Along a UV trajectory beta logarithmic in 1/a, fixed-dimensional Laplace bounds cannot simply be interchanged with the growing-lattice limit. The all-even centered spectrum is not controlled by these sector traces.

The module implements outward rational bounds for the explicit quartic integral, exact polynomial pivot identities, radial dyadic proxy, and the actual fixed-four-volume exponent and logarithm budget. Tests check arithmetic and finite polynomial identities, not the numerical Wilson integral, local differential-geometric proof or formal verification. The derivations require independent review. Need a genuinely uniform nonperturbative physical-scale estimate and continuum construction; improving fixed-volume asymptotics further is not by itself a path to the missing gap.
Internal references: PROOF-17.md, PROOF-62.md, PROOF-64.md–PROOF-66.md, PROOF-81.md–PROOF-83.md.
