# Stage 129 — full dressed-trial residual norm and actual spectral concentration

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K=A-2t M of Stages43–45, periodic extents >=5, single odd direction i, L=L_i>=16, real 0<=t<=10^-6. Use the actual Stage45 vacuum and all normalized Stage127 translated product trials, with the Gram bounds of Stage128. Obtain an off-trial operator norm and a spectral projection injection on a length-extensive energy window. This is stronger than Ritz energy alone, but is not a complementary gap estimate or a length-uniform isolated spectral band. Independent analytic review required.

## 1. Residual and absolute norm

Let mu be the actual normalized vacuum probability h^2 Haar/int h^2. Write H=A+D for the dimensionless vacuum-subtracted Hamiltonian in L2(mu), selfadjoint by the exact ground-state transform. Let f_x=2 Re product_l X_(x,l), X=U+t Y with the four-face dressing of Stage127. The positive common squared norm g is the same at every transverse position by translation symmetry. Stage127–128 give

    g >= (1/4) E_mu product_l |X_(x,l)|^2 >= (1/4)(1-t)^(2L).

Let J send the Euclidean coordinate vector at x to f_x/sqrt(g); G=J*J and Pi the orthogonal projection onto ran J. Stage128 proves G>=I/2 in the stated regime. Define R_x=(H-3L)f_x. The exact Stage127 product rule cancels every first-order residual term; the remaining single/pair insertions into the ordered product are t^2 D1 Y_l, t^2 D2 U_l, t^2 kinetic cross terms (two Y derivatives on a shared off-line link), t^3 D2 Y_l, and D_{>=3} X_l. All are in the same odd center sector. Smoothness at finite volume follows from the actual ground elliptic equation and the finite polynomial trials.

For any real t in the stated interval, sum the sup-norm products of insertion factors including scalar coefficients, but excluding the unchanged X factors. The exact Stage127 counts give an upper

    K_t <= L [156 t^2 + 1041482 t^3] <= 158 L t^2.

Indeed the leading three budgets are 18,114,24 per link; the last two are 1482 and 1040000 per link, respectively. These are absolute bounds on the sum of individual declared terms, including the actual convergent drift tail, not averages. Each insertion removes at most two factors, with |X|>=1-t. Multiplicativity of quaternion norms therefore gives

    |R_x| <= 2 K_t product_l |X_(x,l)|/(1-t)^2
            <= 632 L t^2 product_l |X_(x,l)|,
    sup |R_x| <= 400 L t^2 (1+t)^L.

The second inequality uses the direct insertion count, without dividing by the removed factor norms. The first implies

    E_mu |R_x|^2/g <= 2*10^6 L^2 t^4.                  (1)

The reserve bound for g is crucial; a pointwise bound alone divided by the crude norm lower would produce an exponential in L even on the diagonal.

## 2. Sign parity gives the off-diagonal estimate, including the residual

Define B_xy=E_mu R_x R_y/g, the residual Gram matrix. For x!=y condition on all raw variables except the central signs of the L original line-x links, fixing their projective representatives. Repeat Stage128's sign disintegration of the actual vacuum weight. An order-n term in R_y has parity equal to that of the bare line-y trace plus a sum mod 2 of n plaquette boundaries: A preserves parity and each order-k drift term adds k plaquette boundaries by Stage45's recursion. This remains true for R_x, and for all individual terms of their products. No assumption that the interacting vacuum is invariant under individual raw-link flips is made.

Each plaquette touches at most one original line-x link. Thus after expanding the product of the two residuals and the conditional sign weight exp(2F_sel), all orders n<L vanish upon uniform sign integration. Here F_sel contains the terms of F that depend on the selected signs, exactly as in Stage128; its absolute series majorant at r=1/1000 is <=L rho(r)/4, and its real conditional sign normalizer is >=exp[-L rho(t)/2]. These follow from the Stage45 absolute row majorant and L(label)>=4 on the invariant vacuum terms.

The same absolute coefficient insertion budget as section1 holds at the series radius r, with the right side before simplification L(156r^2+1041482r^3)<=1200 L r^2. To justify use at r (slightly larger than Stage127's real comparison interval), the algebraic residual decomposition is exact as a power series. The Stage45 coefficient tail is bounded by (64/3)r (128r/3)^2/(1-128r/3)<80000 r^3 at this radius, and the factor derivative majorant is <=1+r<2. The remaining counts are independent of radius. For each insertion the unaffected factors have absolute quaternion coefficient majorant <=1+r, and each trace gives factor two. Thus the absolute series majorant of R_x is <=2500 L r^2 (1+r)^L. In this calculation one uses the sum of norms of the real Taylor coefficients, not a quaternion norm multiplicativity assertion for complex quaternions.

By the vanishing orders and the same conditional denominator and g estimate as Stage128,

    |B_xy| <= 25*10^6 L^2 r^4 (2000t)^L
            <= 5*10^8 L^2 t^4 (2000t)^(L-4).          (2)

The first bound uses [(1+r)/(1-t)]^2 exp[(rho(r)+rho(t))/2]<=2 (Stage128). The conditional numerator estimate is uniform over the other raw variables and hence passes to their actual marginal. No whole-volume partition function Taylor expansion is used. At t=0 residuals vanish identically, so the rewritten bound has no division by zero. Equation (2) alone is not summable uniformly over arbitrary transverse volume.

## 3. Far spatial decay of the actual residual, using drift truncation

For k>=2 let R_x^[k] be the same residual with the vacuum drift D restricted to its first k Taylor orders, keeping the exact product X and A. It is still center odd and hence has zero mu mean even though the expectation uses the true, untruncated vacuum measure. It is supported within conflict-graph distance k of the declared tube B_x of f_x: each order-n drift contribution differentiates at a common active link and its declared connected n-face union has link diameter <=n (Stage45/128). A conflict step moves a raw link base by at most two coordinate units in each direction. The tube has <=13L links, so the enlarged support has <=39 L (4k+1)^3 links, by covering each base with a coordinate cube of radius 2k and allowing three orientations. Its transverse bases are at distance <=1+2k from x, using the stronger Manhattan step bound of Stage128.

From the actual vacuum tail,
    ||F_{>k}||_* <= (64/3)t x0^k/(1-x0),   x0=128t/3.
Each per-link drift derivative coefficient has sup norm sum <= half this majorant. The total factor-link incidences are 13L, each factor derivative <=2. The trace factor is two and other factors bounded by 1+t. Therefore
    sup |R_x-R_x^[k]| <= 26 L [(64/3)t x0^k/(1-x0)] (1+t)^L
                       <= 2 L t^2 (1+t)^L x0^(k-2).
The last constant follows at t<=10^-6 (exact rational check below); it also holds at zero by direct vanishing. In particular sup |R_x^[k]|<=500 L t^2 (1+t)^L by section1.

For transverse distance d=d(x,y)>=32 take k=floor(d/16)>=2. The distance between the two enlarged supports in the raw conflict graph is >=(d-2-4k)/2>=d/4, so they are disjoint. The actual vacuum weighted Dobrushin comparison of Stage128 applies to bounded functions of disjoint raw supports, with weighted row alpha<=1/16. In particular for the centered truncated residuals, their covariance is bounded by twice the product of sup norms times the support count of one of them times 2^(-d/4) alpha/(1-alpha). Divide by g>=(1-t)^(2L)/4, and use ((1+t)/(1-t))^(2L)<=2^L. This gives
    |E_mu R_x^[k] R_y^[k]|/g
        <= 5.2*10^6 L^3 t^4 2^L (d+1)^3 2^(-d/4).
This comparison uses the full actual measure and its original conditional interaction, not the truncated drift as a new dynamics. The error on replacing either of the two residuals is bounded by the sup-tail times the other sup bound. After dividing by g, its total is <=7200 L^2 t^4 2^L x0^(k-2). Since x0<=1/16 and k-2>=d/16-3, this is <=7200*4096 L^2 t^4 2^L 2^(-d/4). Consequently the simpler bound
    |B_xy| <= 10^8 L^3 t^4 2^L (d+1)^3 2^(-d/4), d>=32       (3)
holds uniformly in the torus. This is a true far decay despite the infinite support of the actual vacuum drift. The truncation is only used in the covariance estimate.

## 4. Summation and actual off-trial norm

The transverse shell of radius d has at most 4d vertices, as in Stage128. Split at D0=128L. For 1<=d<=D0 there are <=4 D0^2 vertices. Applying (2) gives an off-diagonal row sum in this part <=
    L^2 t^4 [65536 * 5*10^8 L^2 (2000t)^(L-4)] <= L^2 t^4.
The bracket is <1 at L=16 and t=10^-6 and decreases with L thereafter: its successive ratio is <=(17/16)^2/500<1. The finite rational test verifies the endpoints. This is independent of the actual number of vertices on the torus.

For d>D0, d>=2048. The elementary inequality (d+1)^4<=2^(d/8) holds there: it holds at 2048 using 2049<4096, and the derivative of (d/8)log 2-4 log(d+1) is positive for d>=2048. Thus summing (3) over shells yields at most
    4*10^8 L^3 t^4 2^L sum_(d>D0) 2^(-d/8)
    <= 6.4*10^9 L^3 t^4 2^(-15L)
    <= L^2 t^4.
Use 2^(-1/8)<15/16 (raise to the eighth power) and again check the decreasing bracket at L=16. With (1), the symmetric residual Gram matrix has absolute row sums <=3*10^6 L^2 t^4. Hence for any coefficient vector c,
    ||(H-3L) J c||_mu^2 = c* B c <=3*10^6 L^2 t^4 ||c||^2,
    ||J c||_mu^2 >= (1/2)||c||^2.
The row estimate follows from the quadratic inequality 2|c_x c_y|<=|c_x|^2+|c_y|^2; no dependence on the number of transverse positions. Consequently
    ||(H-3L) Pi|| <=2500 L t^2,                         (4)
since 6*10^6<2500^2. In particular ||(I-Pi) H Pi||<=2500 L t^2. The operator here acts on the entire Hilbert space with Pi restricting to the finite smooth trial span, so the norm is well-defined even though H is unbounded. This is an actual norm bound on coupling to all omitted states, unlike the Ritz comparison of Stage128. It still grows linearly with L at fixed t.

## 5. Spectral consequence for the actual Hamiltonian, without an isolation hypothesis

Choose z_* =3L-Lt^2/21, using the proven second-order coefficient. The triangle inequality and (4) yield ||(H-z_*)Pi||<=3000 Lt^2. For t>0 let E_w be the actual spectral projection of the selfadjoint H in the selected odd sector onto [z_*-w,z_*+w], w>0. The spectral theorem gives
    ||(I-E_w)Pi||^2 <= min(1,(3000 Lt^2/w)^2).
For any unit trial vector, its actual spectral mass in the window is at least one minus this upper. In particular with w=6000 Lt^2, at least 3/4 of its mass lies in the window. Since the operator norm of the outside projection is strictly less than one, the restriction of E_w to ran Pi is injective. The actual full Hamiltonian in this sector therefore has at least V/L eigenvalues in the specified window, counting multiplicity. At finite spatial volume compact resolvent is inherited by the ground-state similarity, and physical units are obtained by division by 2 kappa. At t=0 the exact free band has residual zero and the singleton window contains it.

This is not just the upper counting result below the Ritz threshold of Stage128: it locates at least that many actual eigenvalues in a two-sided interval, and controls overlap uniformly on the entire trial space. It does NOT prove that these are the lowest eigenvalues, that there are no other eigenvalues in this interval, or that the projection has no extra modes. In particular for fixed nonzero t the interval grows like L; the free separation 6 cannot be used as an interacting complement gap. A spectral residual of order L t^2 is not enough for an isolated band at arbitrarily large length. No relative error of higher than quadratic order is claimed for the actual eigenvalues inside the window; (5)'s width can be much larger than the second-order coefficient. Equation (4) supplies the norm control without any presupposed complementary coercivity, but does not close that remaining task.

## 6. Implementation and next obligation

winding-residual-window.mjs computes exact rational insertion, near/far row, normalized residual and spectral-window budgets. The finite spectral diagnostic illustrates the elementary second-moment projection inequality on a two-level example. These are arithmetic checks of the stated constants, not numerical Wilson eigenvalues or independent verification of the analytic proof.

Next: improve the extensive residual using centered local insertions and linked cancellation, or build a dressed complement comparison that accounts for the energy of kink excitations relative to the dressed winding background. The present result applies solely in the Stage45 strong-spatial-coupling disk with a stricter explicit small-t interval. No weak-coupling mass gap, continuum existence, running scale or equivalence of the spatial continuum with the isotropic Wilson transfer is established. No novelty or formal verification claim.
