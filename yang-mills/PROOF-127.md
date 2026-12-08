# Stage 127 — overlapping all-face winding dressing and a full-rank trial band

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K=A-2t M of Stages43–45, extents >=5, single odd direction i and L=L_i, real 0<=t<=1/10000, actual Stage45 vacuum probability mu=h^2 Haar. Extend Stage126 from separated chosen faces to ALL four incident faces at every winding link, including overlapping support. Obtain a uniform cubic remainder for each translated trial's energy with the FULL Stage123 second coefficient, and a full-rank trial space. We do not obtain a uniform Rayleigh bound on arbitrary superpositions or control the complementary spectrum. Independent analytic review required.

## 1. All-face product and the exact residual

Fix a straight winding line with ordered links U_l, l=0,...,L-1. Let P_l be the four incident spatial faces. Every p in P_l contains only this one link of the line. Let S_lp be the three-edge staple oriented from its source to target, and s_p=Re(U_l S_lp^-1). Define

    Y_lp=S_lp/21-s_p U_l/42,
    Y_l=sum_(p in P_l) Y_lp,
    X_l=U_l+t Y_l,
    f_x(t)=2 Re prod_l X_l.

This is a gauge invariant function with the single odd center character, for each transverse position x. A staple has the same endpoint transformation and center parity as the original link. A term Y_lp has individual-link sign parity equal to that of U_l plus the boundary of p, mod 2. Norm multiplicativity and the unit factors give |Y_lp|<=1/14, |Y_l|<=2/7, 1-t<=|X_l|<=1+t. Each raw-link unit directional derivative of Y_lp is bounded by 1/21+2/42=2/21 (differentiate the staple and scalar/link product, allowing the two summands in the latter); the sum of these derivative bounds over p in a fixed Y_l is <=8/21<1, also as an operator from a single link tangent to R^4.

The declared support B_l is the union of the four incident faces, with 13 distinct links. The original line link at l is private to B_l. Off-line longitudinal links belong to one support, transverse links at a line vertex belong to the two consecutive supports. Thus every raw link belongs to at most two supports, and exactly 4L links belong to two. This includes periodic wrap positions on extents >=5. In particular there are always root links outside a union of one or two such supports. Unlike Stage126, products now have overlapping raw supports, and the kinetic cross derivatives must be included.

Stage126's exact local cancellation for each face remains true:
    (A-3)Y_lp + D1_p U_l=0,
where D1_p=-(1/3) grad s_p dot grad, and A=-sum Delta on the original raw links. It follows by splitting s_p U_l into labels zero and two on the shared link, with Casimirs 9 and 17 and dressing coefficients 1/6 and -1/42. Summing over p gives (A-3)Y_l+D1 U_l=0.

For the exact vacuum drift D=t D1+t^2 D2+D_{>=3}, apply the negative-Laplacian and first-order product rules entrywise to the noncommuting quaternion product. The residual (A+D-3L)f_x is a sum of traces with single insertions
    t^2 D1 Y_l,   t^2 D2 U_l,
    t^3 D2 Y_l,  D_{>=3} X_l,
and pair insertions from A. In the latter replace X_l and X_m by their derivatives at a common raw link e, preserving the original ordering, with coefficient -2, summed over l<m and the three orthonormal link tangent directions. Since each common link is off the original line, both U derivatives vanish there. The pair term is therefore EXACTLY of order t^2 with derivatives of Y_l,Y_m in the two positions, not order t. There is no cross term from D. In particular the entire residual has zero first-order coefficient. The product derivative at t=0 matches the complete first-order high lift of Stage125 for every line, rather than only the selected fraction of faces.

## 2. Uniform local conditional comparison, including the absence of a bare reserve factor

We give details since expanding the entire normalized ground state or the entire product at once could cost a factor exponential in L. For any leading order t^2 insertion, let S contain its declared raw support and a reserve original line link outside that support. For D1_p Y_l the support lies in B_l union p; for a single declared D2 term applied to U_l it lies in its at-most-two-face union together with the original link; for a pair insertion it lies in B_l union B_m. A reserve exists: in the first case any p has at most one original line link, in the second at most two; in the third at most two. We can always use |S|<=27. All factors X_j whose declared supports meet S are called local; there are at most 54 by the incidence bound. All other factors are fixed under conditioning on S^c. Their supports may overlap outside S, which causes no problem. Divide each fixed factor by its norm, and denote their common squared product of norms by C_ext. It factors out of both trace-pair numerators and the trace-square denominator. The local factors are functions of the integrated variables with possible fixed arguments outside S. No enlargement by recursive closure of overlapping supports is needed.

At real 0<=t<=1/10000 the actual conditional density w on S relative to product Haar has
    1/2 <= w <=2,  |w-1|<=5000t.
Indeed Stage45 gives |grad_e F|<=rho/4<=43t/4, with rho=1-sqrt(1-128t/3). Varying the |S| coordinates sequentially along geodesics gives oscillation of 2F <=2*43*27 t=2322t using pi<4. Normalization bounds w between exp(-2322t) and exp(2322t). The stated estimates follow, since 2322t<=.2322 and exp(.2322)<2. This is the actual ground-state density conditional on the specified exterior, not a product approximation to mu.

Let I(t) be the conditional trace-pair integral divided by C_ext, with one or two insertions of no explicit t dependence whose pointwise norm product (including scalar coefficients) is <=K. For local comparison freeze the normalized exterior factors at their ACTUAL values, vary only the local factors U+tY, and take I0 to be the corresponding conditional HAAR integral at local t=0. The product of at most 54 local factors has norm <=(1+t)^54<2 and each derivative in t has norm <=1. The trace-pair integrand is bounded by 16K and its first derivative (with normalized exterior fixed) by 2048K: each product derivative has at most 54 terms, and there are two products. Thus
    |I(t)-I0|<= (2048+16*5000)K t <=100000 K t.
For the analogous normalized denominator J(t) the same bound gives |J(t)-1|<=100000t, since J0=1. To justify J0 and its positive lower, note that the reserve raw link enters only its own X_r. At local t=0 this is a Haar unit quaternion independent of all other fixed or locally frozen factors. Its trace-square Haar integral is the squared product of the other factor norms, which at local t=0 is one. At actual t the reserve is also dressed, but |X_r-U_r|<=t. For fixed other raw variables, the L2(Haar reserve) norm of the trace with X_r differs by at most 2t times the product of the other norms from the norm with U_r (by the triangle inequality). The latter equals that product. Thus the local conditional Haar denominator is at least (1-2t)^2(1-t)^108>=1/2, and the density lower yields J>=1/4. This argument does not require the other factors to be mutually independent, only that no other factor depends on the chosen original line link. It proves nonvanishing of the trial as well.

Whenever I0 is a constant a independent of exterior, with |a|<=16K, it follows that
    |I(t)/J(t)-a| <= 7*10^6 K t.                         (1)
The inequality integrates to the same global normalized pairing bound by multiplying by the true conditional denominator and averaging. No estimate uniform in the full volume of the density ratio mu/Haar is used.

For higher insertions an absolute estimate suffices. Condition only on one original line link. By the same reserve argument (now the actual one-link density is >=1/2), the total denominator E_mu f_x^2 is at least 1/4 of E_mu prod_l |X_l|^2; this follows by comparing the conditional numerator of the latter, <=(1+t)^2 times the other squared product, with the conditional trace square lower. This holds irrespective of the coefficient's support. Pointwise the trace pair with at most two insertions is bounded by 4 K prod |X_l|^2/(1-t)^2. Hence its absolute global normalized pairing is <=32K. All quaternion and gradient bounds are in the original round link metric.

## 3. Evaluation of the full quadratic coefficient

For a t^2 single insertion D1_p Y_l, expand Y_l as the four terms Y_lq. If p!=q its trace-pair parity at local t=0 is the xor of the two face boundaries. Since their supports are included in S and distinct faces share at most one edge, an integrated sign flip negates the integrand, so I0=0. The fixed normalized exterior factors cannot change under that flip by definition. For p=q the reserve is outside the insertion and its Haar integration gives the identity int 4 Re(U A) Re(U B) dU=A dot B. By quaternion norm multiplicativity and the left/right multiplication inner-product identity, the trace pair with a single changed factor then reduces to U_l dot D1_p Y_lp, with all other unit factors canceled. Thus I0 is independent of every exterior factor; it equals the full Haar pairing with the original winding trace. The Stage126 fusion calculation gives
    -3*(1/6)*(1/16)+(-13/3)*(-1/42)*(3/16)=-1/84.
There are exactly 4L such faces, giving -L/21.

For a declared D2 term applied to U_l, the same reserve identity reduces its constant pairing to U_l dot D2 U_l=0 by tangency. For pair insertions from the free Laplacian, expand the derivatives of the two Y factors. Their plaquettes p,q are necessarily different: no elementary face contains two distinct line edges. The parity of the trace pair at local t=0 is again the xor of the two face boundaries, entirely inside S. Invariant derivatives preserve link parity. It vanishes under an integrated sign flip as above, even if the two faces share the differentiated link. Therefore overlap cross terms are included but do not modify the second coefficient. In contrast with Stage126 there are no uncanceled order-t insertions requiring a density linear coefficient.

## 4. Uniform remainder

The summed sup-norm budgets, retaining the individual face/declared terms, are as follows. For D1 Y_l use at most 13 links each incident to four faces, with derivative sum <=1 and |grad s_p|<=1, giving <=52L/3<18L. For D2 U_l, Stage45 gives ||F2||_*<228 and hence sum of per-link gradient norms <=57, yielding <=114L after the drift factor two. For pair insertions the common-link incidence is 4L, three unit directions and factor two, giving <=24L with the summed derivative bounds <=1. Apply (1) to these leading t^2 terms: the total cubic error is <=7*10^6 (18+114+24)L t^3.

For t^3 D2 Y_l the sup-norm sum is <=114*13L=1482L. The Stage45 tail bound ||F_{>=3}||_* <= (64/3)t (128t/3)^2/(1-128t/3)<80000 t^3 gives per-link drift coefficient <=40000t^3. Since each factor X_l has derivative norm <=2 on each of its 13 declared links, the total tail insertion norm is <=1040000 L t^3. Use the absolute comparison 32K on both. The sum of the budgets is below 2*10^9 L t^3. All counts concern the original line and its local insertions, not the full spatial volume.

By the true ground-state transform the dimensionless Rayleigh quotient is therefore
    |R_mu(f_x(t))-3L+(L/21)t^2| <= 2*10^9 L t^3.           (2)
In particular the actual bottom z_min of the single-odd sector obeys
    z_min/L <= 3-t^2/21+2*10^9 t^3.
Physical Hamiltonian units are obtained by division by 2 kappa. The bound certifies strict improvement over the free per-link energy for 0<t<1/(42*10^9), a VERY small sufficient interval. It includes every incident face, and the coefficient agrees with Stage123, but it is only a variational upper for the actual sector bottom. The estimate holds at fixed t as L and transverse volume grow; it does not assert an asymptotic equality, a uniform isolated spectral band or a weak-coupling bound.

## 5. Entire translated trial space: exact rank, parity and fixed-volume Ritz coefficient

Define the linear map J_t from the complete free winding band of Stage123 by f_x(0) -> f_x(t) for all transverse positions. Unlike a truncated first-order lift this is a simultaneous polynomial dressing. We can prove full rank without a small total operator-norm perturbation. Set all transverse links and all longitudinal links to I except for one fixed longitudinal plane of i links. On that plane give each transverse line x an independent central sign sigma_x I. Then at each other plane X=(1+4t/42) I; on the chosen plane
    X_x=(sigma_x+(t/42) sum_(y neighbor x) sigma_y) I.
Consequently the restriction of f_x(t) to these configurations is
    2(1+4t/42)^(L-1) [sigma_x+(t/42) sum_(y neighbor x) sigma_y].
The independent sign functions are linearly independent on this finite set. The matrix I+(t/42) Adj_transverse is invertible by its row sum bound 4|t|/42<1. Hence a linear combination of the dressed trials vanishing everywhere has all coefficients zero. A zero L2(mu) combination vanishes everywhere by continuity and the strictly positive smooth vacuum density. Thus J_t has full rank A_perp=V/L throughout the stated real interval; no factor depending on L is needed for injectivity. This evaluation test does NOT provide a uniform lower bound on its L2 singular values.

At each fixed finite lattice use the analytic vacuum expansion, the polynomial trial map and its finite Gram matrix
    G_xy(t)=<f_x(t),f_y(t)>_mu,
    C_xy(t)=<f_x(t),(A+D(t)-3L) f_y(t)>_mu.
For real t these matrices are Hermitian, G positive definite, and their fixed-volume Taylor coefficients are well-defined. One can use the bilinear analytic extension of the real pairings and the vacuum density exp(2F)/int exp(2F) around zero; the denominator is nonzero near zero. As in Stage124, every order-n term in a trial or drift coefficient has parity equal to the original line plus the xor of n face boundaries (for a drift product combine input and drift orders). The same holds for the numerator weight exp(2F), without an initial line. The scalar normalizer only combines lower-order coefficients. Thus the Stage123 plane-wise argument applies to both matrices:
    [t^n] G_xy = [t^n] C_xy = 0 for x!=y and n<L d(x,y).
The residual has order >=2, and by sections3–4 C has diagonal second coefficient -L/21 and zero constant/linear coefficients. Since G(0)=I, every Ritz eigenvalue of the actual vacuum-subtracted Hamiltonian compressed to this full-rank trial space has expansion 3L-(L/21)t^2+O_lattice(t^3) by the finite Hermitian Gram-conjugation or min-max argument. This is a fixed-volume statement; the true operator's band coefficient was already established at fixed lattice in Stage123. The new construction realizes it with simultaneous overlapping local dressings and gives (2) uniformly for each translated trial.

We do not claim that (2) holds for the Rayleigh quotient of every superposition with a uniform remainder: off-diagonal matrix elements and the smallest Gram eigenvalue must be bounded RELATIVELY for such a result. The parity vanishing order is a coefficient statement, not an all-order estimate of those matrices on a length-independent disk. Nor is J_t a similarity on the entire odd sector. A next step is a relative Gram and residual form estimate for arbitrary superpositions, or an exact linked normal form controlling the complementary excitations. No weak-coupling mass gap, continuum construction, running scale or equivalence to the isotropic spatial continuum follows.

## 6. Implementation

overlapping-winding-band.mjs computes exact local coefficients and rational remainder budgets, checks the periodic support incidence including wrap overlaps, and checks the transverse sign-evaluation rank margin. The finite arithmetic and geometric checks do not evaluate the true Wilson eigenvalues or independently verify the analytic proofs. No novelty or formal verification claim.
