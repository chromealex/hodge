# Stage 126 — simultaneous local winding dressing and uniform variational improvement

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K=A-2t M of Stages43–45, single odd direction i, L=L_i>=64 and transverse extents >=5, real 0<=t<=1/10000. Use the actual Stage45 vacuum probability mu=h^2 Haar. Construct a product trial with simultaneous independent-support local dressings, and prove an energy upper with negative second-order correction and a length/volume-uniform cubic error per link. The constants are deliberately very conservative. This does not isolate a dressed spectral band, prove a length-uniform analytic disk, or reach weak coupling. Independent analytic review required.

## 1. Product trial and exact first-order cancellation

On one straight winding line choose longitudinal bases 0,3,...,3(m-1), m=floor(L/3), and at each choose the positive transverse j plaquette. Their four-link sets B_l are disjoint, each containing exactly one original line link. The remaining line links are singleton blocks. There is a cyclic separation of at least three between selected bases. No block intersects another; none of the detours uses a different original line link. Let U_l be the original link and S_l the oriented product of the other three edges from its source to target. Then s_p=Re(U_l S_l^-1). At selected blocks replace U_l by the quaternion

    X_l=U_l+t Y_l,   Y_l=S_l/21 - s_p U_l/42.

At singleton blocks use X_l=U_l, Y_l=0. All products use real t. Each X transforms by the same endpoint gauge maps as U, and has the same center seam parity for the corresponding path since the two alternatives differ by a contractible face. Thus f_t=2 Re prod_l X_l is a physical test of the chosen odd character. Moreover |Y_l|<=1/14, 1-t/14<=|X_l|<=1+t/14. All quaternion norms are multiplicative, even for these nonunit factors. The product includes every subset of selected first-order corrections, not just their linear sum.

Let D_r be the order-r coefficient of the actual vacuum drift D=-2 sum grad F dot grad, as in Stage125. Write D1_p=-(1/3) grad s_p dot grad, so D1=sum_p D1_p. The local free Laplacian A_B sums over the raw links of B. The label-zero/shared-edge and label-two parts of s_p U_l, as matrix-valued functions, have Casimir 9 and 17 respectively (the unshared three fundamental links cost 9; label two adds 8). The zero component is S_l/4 by the Haar second moment. Formula (1) of Stage125, now applied entrywise to U_l, gives D1_p U_l coefficients -1 and 1/3 on those components. The Y_l above is their combination with coefficients 1/6 and -1/42. Hence

    (A_B-3)Y_l + D1_p U_l=0

exactly as a quaternion-valued identity. This uses the free Laplacian product rule, not a local approximation to the vacuum. On singleton blocks A_B U_l=3U_l too. Since blocks are disjoint, A and D act on the product by summing single-block insertions, with no cross derivative between blocks. Thus (A+D-3L) f_t is a sum of traces in which one factor X_l is replaced by:
* t D1_p U_l for the incident faces p other than the chosen face at l (all four at a singleton), with the chosen-face term canceled exactly;
* t^2 D1_p Y_l summed over faces meeting the selected block;
* t^2 D2 U_l;
* higher terms t^3 D2 Y_l and D_{>=3} X_l.

This is an exact decomposition with the last tail using the convergent vacuum series. Other factors X remain at their actual t, not expanded into an exponentially large global sum. It is the central difference from the bare lift of Stage125.

## 2. Local conditional integration lemma for product traces

We detail the uniform remainder control; no global comparison of mu with Haar is used. Every first- or second-order insertion has declared support in at most two elementary faces and its original block (at most 12 links). Include every block meeting this support in a local set S, include the support itself, and add ONE singleton line link not in the resulting set as a reserve. The closure uses at most 4*12+1<=64 links. Such a reserve always exists: there are L-m>=43 singletons and the closure touches at most 12 blocks before adding the reserve. S contains entire intersected blocks. The other X factors therefore are fixed under conditioning on the raw exterior S^c. Their norms are nonzero. Put C_ext equal to the product of their squared norms. Divide each outside factor by its norm when calculating conditional integrals; the original trace squared and trace-pair numerator acquire the same scalar C_ext. The fixed factors can interleave with the integrated factors; no commutation is needed.

At t=0 for the local factors, the conditional Haar integral of f^2/C_ext equals 1, by integrating the reserve Haar link: its product with all the other fixed unit quaternions is Haar and E(2 Re q)^2=1. This still gives the exact integral over the reserve for fixed nonunit local factors, namely their product of squared norms. Consequently for actual local t and conditional mu the denominator is >= C_ext/4, using the density lower below and (1-t/14)^128>=1/2 for t<=1/10000. In particular the global trial has nonzero norm.

For clarity a reserve integration of two different trace products replaces their product by the Euclidean dot product of their quaternion factors after moving the reserve to the front by cyclicity. This is the identity int 4 Re(q A) Re(q B) dq=A dot B. If the two products differ by a single insertion and all other factors agree, their dot product equals the dot product of the two differing factors times the squared norms of all common factors. This follows by left/right multiplication scaling the inner product; cyclic ordering is identical in both products. At t=0 locally and with exterior normalized, the result is independent of every outside factor. This is the mechanism for local conditional coefficients.

Here are explicit loose uniform Taylor budgets used below. Let M_S be the sum of original plaquette traces meeting S (at most 4|S| terms), with other variables fixed. The conditional density w_t relative to product Haar on S has

    w_t=1+t ell_S+O(10^6 t^2),
    ell_S=(M_S-E_Haar M_S)/3, |ell_S|<=171,
    |w_t-1|<=400t, w_t>=1/2.                         (1)

Indeed F=tM/6+F_rest, rho<=43t and the Stage45 per-link gradient bound for F_rest is <=rho^2/8. The oscillation of 2F_rest on S is <= |S|rho^2 (geodesic diameter pi<4), at most 120000t^2. The oscillation of tM_S/3 is <= (8/3)|S|t<=171t. Subtract the value at any fixed local reference point from 2F, so its absolute value is <=183t for t<=1/10000. Expanding its exponential with the elementary Taylor remainder and normalizing the density gives (1): the unnormalized error relative to 1+t times the reference-subtracted M_S/3 is at most (120000+34000)t^2, normalization denominator >=exp(-.019)>1/2, and the normalization cross term is bounded by 2*171*183t^2. The stated 10^6 is larger than these costs combined. The oscillation bound directly yields the stated pointwise 400t bound after normalization. These are bounds at arbitrary exterior.

For an insertion Z supported in S with pointwise norm <=K and no explicit t dependence, write f_Z for the full trace with one factor replaced by Z, and I_Z(t)=E_mu[f_t f_Z | S^c]/C_ext. In this expression the local factors are linear in t; outside factors may vary with t but are treated as fixed normalized quaternions, at their actual values. Expanding only the local factors, with <=64 of them and derivative norms <=1, yields bounds 16K, 2048K, 262144K for the absolute value and first and second t derivatives of their trace-pair product, uniformly on the interval. For example each product of unremoved factors has norm <=(1+t)^64<2; the first derivative has at most 64 such terms and the second at most 64*63. The product rule on the two traces gives the displayed budgets. With (1) we may use the following bounds:
* after the local constant and linear terms of I_Z, remainder <=3*10^7 K t^2;
* after only its local constant term, remainder <=10000 K t;
* for J(t)=E_mu[f_t^2|S^c]/C_ext, |J(t)-1|<=10000t and J(t)>=1/4.

They follow by multiplying the bounded Taylor expansions and the density estimate; in the first case use 16*10^6+2048*171+262144/2 and the smaller higher-order products, and in the second use 2048+16*400. In J the same first-derivative and density bounds apply. If the constant and linear coefficients of I_Z vanish for EVERY normalized exterior, the conditional ratio I_Z/J has absolute value <=1.2*10^8 K t^2. If its constant coefficient is a scalar a independent of exterior, then |I_Z/J-a|<=10^6 K t, using |a|<=16K, J>=1/4 and the preceding estimates. These ratios integrate to the same global estimates: multiply the conditional comparison by the true conditional denominator and integrate over S^c. This avoids any factor exponential in L or V. The first- and second-order coefficients in this lemma are local expansions with exterior held fixed, not a Taylor expansion of a global density or of exterior factors.

## 3. Evaluation of the local coefficients

For a t D1_p U_l insertion the constant and linear coefficients of I_Z vanish. At the constant coefficient the trace pair has individual-link sign parity equal to the four-edge boundary of p, and at least one of its private links is in S. For the linear coefficient from a differentiated other local X or from f_t, the extra parity is the chosen face p_r (Y_r has that face parity relative to U_r). Since p was not chosen at l and no other chosen face touches that original line edge, p!=p_r. The symmetric difference has a private link in S unless a p_r is outside S, in which case that block is not differentiated. Distinct elementary faces share at most one edge on these extents, so a link of p not in p_r is always integrated. The term vanishes by Haar sign invariance. The density linear term is ell_S; for every other face p' the same parity argument using a link of p not in p' applies, and the constant part of ell_S vanishes with the constant coefficient. Only p'=p remains. Its integral is zero: integrating the reserve (which is outside p and the insertion) reduces the trace product to U_l dot D1_p U_l, pointwise zero because D1_p is a vector field on the raw group and U_l has constant norm. Equivalently Stage125's fusion calculation gives <s_p f,D1_p f>=-1/16+(1/3)*3/16=0. This argument proves vanishing uniformly for fixed exterior, not merely after a global Haar average.

For t^2 D1_p Y_l, only its constant local coefficient is needed. If p differs from the chosen face at l, its trace-pair parity is the xor of the two distinct face boundaries, all in S, so its Haar integral is zero. For p equal to the chosen face, reserve integration proves the coefficient is independent of exterior. It can therefore be evaluated as the full Haar pairing with the undressed winding trace. The two fusion pieces of s_p f have squared norms 1/16 and 3/16, excess Casimirs 6 and 14, and dressing coefficients 1/6 and -1/42. For the reverse drift pairing onto the original loop, the product rule (Stage125 formula (1)) multiplies by (3L-C-12)/6, which is -3 and -13/3 on those channels. Thus the exact coefficient is

    -3*(1/6)*(1/16) + (-13/3)*(-1/42)*(3/16) = -1/84.

For t^2 D2 U_l, the constant local integral is zero. Decompose F2 by the Stage45 connected two-face terms, and include the support of each term in S as above. Each resulting vector field applied to the original unit quaternion U_l is tangent to the sphere. Integrate a reserve singleton outside the support; its Haar second moment reduces the trace pair to U_l dot D2 U_l, which is zero. This uses only tangency, with no sign assumption on the second-order drift.

## 4. Explicit whole-trial remainder

We include conservative counting to make uniformity precise. Each first-order incident face insertion D1_p U_l has pointwise quaternion norm <=1/3, since grad s_p has norm <=1 per edge and the coordinate map U_l is isometric. There are at most 4L of these, so their total K budget is <=2L. Each selected block contains four links, each with at most four incident plaquettes, and the derivative of Y_l in any unit raw-link tangent has norm <=1 by direct differentiation of its displayed product formula. Thus the sum of norms for D1_p Y_l is <=16L/3<6L. The local expansion bounds of section2 give total remainder costs <= (1.2*10^8)(2L)t^3 and (10^6)(6L)t^3 respectively.

The Stage45 absolute term majorant gives ||F2||_*<228, so the sum of sup norms of its per-link gradients, with declared terms retained, is <=57 at each link. The D2 U_l insertions thus have total norm budget <=114L; their cubic remainder is <=10^6*114L t^3 by sections2–3. For t^3 D2 Y_l the bound on the derivative of Y_l and four raw links per selected block give norm budget <=456L. To estimate this or any later insertion absolutely, a reserve singleton at which no derivative is taken gives the true denominator lower C_ext/4 when integrating just its variable and the affected block with the rest fixed. It is not necessary to include the support of a high-order coefficient for an absolute pointwise estimate: use its per-link sup norm, then bound the trace pair by 4 times the common product of squared norms times |Z|/|X_l|. Equivalently compare to the integral of the product of squared norms of ALL X factors, for which integrating any singleton gives a denominator >= one half of that integral by the single-link conditional density bound. Thus an absolute insertion of norm K has global ratio <=16K, using |X_l|>=1/2. This remains true if its coefficient depends on that singleton. There is no factor depending on its support or the number of terms.

For the drift tail of order >=3 use the Stage45 geometric remainder with x=128t/3:

    ||F_{>=3}||_* <= (64/3)t x^2/(1-x) < 80000 t^3.

Each per-link gradient is <= one fourth of this, and the first-order derivatives of X_l have operator norm <=2. Summing over at most 4L raw links in the chosen blocks gives total tail insertion norm <= 320000 L t^3. The last two absolute costs are therefore bounded by 16*(456+320000)L t^3. Combining all costs, the deliberately loose constant C=10^10 suffices.

In the true vacuum, the dimensionless ground-subtracted form of the actual Hamiltonian is that of A+D in L2(mu). Integration by parts gives its Rayleigh quotient on f_t as 3L plus the normalized residual pairing just estimated. Hence

    | R_mu(f_t)-3L+(m/84)t^2 | <= 10^10 L t^3.              (2)

The trial is centered in mu by its odd character, so the actual sector bottom z_min satisfies

    z_min/L <= 3 - (m/(84L)) t^2 + 10^10 t^3.              (3)

For L>=64, m/L>=1/4. In particular for 0<t<1/(336*10^10) this certifies a strict improvement below 3 at arbitrarily large length and transverse area. The numerical interval is extremely conservative, and we do not claim improvement throughout t<=1/10000. Physical Hamiltonian energy per link is the dimensionless bound divided by 2 kappa. The known Stage59 lower remains only linear in t; (3) is a variational upper, not an asymptotic equality for the sector bottom. At fixed L the coefficient -m/84 is the part of Stage123's -L/21 accounted for by m selected independent faces; it is not the full band coefficient.

## 5. Remaining obligations

The product trial genuinely resums simultaneous selected local first-order deformations at fixed t, without needing a small correction in the norm of the entire bare state. The proof uses the actual vacuum, and all estimates per unit length are independent of transverse volume. But a single family of variational states does not control the complementary spectrum or provide an invertible dressed similarity transformation. The next step would be a local normal-form construction for a whole family of winding states including overlapping face dressings and the other internal modes, with control of the excess-resolvent drift. A nonperturbative entrance to weak coupling, the neutral mass gap, running scale and isotropic continuum construction are all open. No novelty or formal verification claim.

## 6. Implementation

collective-winding-dressing.mjs computes the exact local fusion cancellations, variational density budget and disjoint block geometry. The finite rational checks verify arithmetic and selected geometry, not the conditional analytic estimates or actual Wilson eigenvalues. The proof above is a paper derivation requiring independent review.
