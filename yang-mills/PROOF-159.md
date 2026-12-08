# Stage 159 — full quaternion observation and nonflat hidden Hessian obstruction

Scope: actual spatial SU(2) configurations and isotropic Wilson action on compatible periodic tori, even b>=8, at least five blocks per spatial direction. Retain the full quaternion mean of Stage156, including its gauge-invariant magnitude, without normalizing. Prove smoothness and an exact observation/reflection property; construct physical tangents at the actual nonflat backgrounds of Stage158 which remain invisible modulo coarse gauge even with the FULL mean. Quantitative Hessian upper contradicts arbitrary-background uniform hidden coercivity at coarse scale. This is not a conditional variance or quantum Hamiltonian gap estimate. Independent analytic review required.

## 1. Exact full observation, global regularity, and the competing spectral requirements

For each coarse spatial edge retain M=b^-3 sum_u C_X(u)L_(X,mu)(u)C_(X+mu)(u)^-1 as a quaternion in the closed unit ball of R^4. This is the Stage156 observation before normalization. At each coarse time retain these spatial means and the ordinary temporal holonomies of Stage156. No division by |M| or fallback is needed to define this observation. As a finite sum of products and inverses of unit quaternions it is real analytic everywhere on the fine configuration manifold, including M=0. It is gauge equivariant: M transforms by g_X M g_Y^-1 and |M| is invariant. It commutes with coarse time shifts and site reflection, because the spatial map is slice-local and temporal paths reverse to inverses. Thus the exact fine stationary path conditional splitting and the reflection identity used by Stage154 continue to hold for bounded invariant coarse window observables. This does not imply a Markov process on the new coordinates.

There is also a deterministic global first-derivative budget. For a fine tangent in left-trivialized coordinates v, the derivative of a unit product has norm at most the sum of the tangent norms along its traversals; inversion preserves tangent norms. Each W has <=7b traversals and every fine raw edge occurs in <=7b^3 of all paths counted with multiplicity (Stage157 geometry, with the weighted coarse norm b^3 times the sum over coarse edges). The Jensen and incidence argument of Stage157 gives
    ||D M(U) v||_coarse <= 7 b² ||v||_fine
at EVERY fine configuration U, without a lower bound on |M|. Integrating along any fine path gives the corresponding Lipschitz estimate for the spatial map with the product Riemannian distance on its input and the weighted Euclidean distance on its output. This is an upper, not an inverse estimate.

The full mean determines its normalized direction almost surely in each finite Wilson law: the zero sets are null by Stage156's analyticity argument, which also applies to the actual finite-window stationary marginals. The original Stage156 fallback can therefore be ignored for L2 conditional expectations. If Z_dir and Z_full are the two windows of retained data, including the identical temporal data, then sigma(Z_dir) is contained in sigma(Z_full) modulo null sets. The conditional projection identity gives for any full physical slice observable f,
    E Var(f|Z_full) <= E Var(f|Z_dir).
Thus enlarging observations can only improve the omitted-state residual at a fixed window and fine operator. It need not improve the other half of Stage154: the maximal correlation between two observed windows is a supremum over larger function spaces and can increase. In particular no old entrance/correlation bound transfers automatically to the enlarged law. Its natural reference would involve ball-valued spatial variables, and its pushforward need not have an independent radial/angular product reference or a small interaction norm. These are separate missing estimates.

## 2. A nonflat background with strictly nonzero observed means

Use Stage158's commuting field with unit imaginary J and even b>=8. Write R=b/2, d(y)=min(y mod b,b-y mod b), theta_y=2 pi d(y)/R, h_y=theta_y-kappa sin(theta_y), where now 0<kappa<=1/8. Put U_x=exp(h_y J/b), other spatial and temporal links I. Fine periods L_x,L_y,L_z are multiples of b, and L_z=M_z b with M_z>=5. As proved in Stage158, all coarse spatial means M_x=m I, M_y=M_z(direction)=I are independent of their coarse sites, with
    kappa/2-kappa²/4 <= m=mean_y cos h_y <= kappa,
    mean_y sin h_y=0,
    max_p(1-Re U_p)<=128/b^4.
Here and below mean_y denotes uniform average over one period b. Every M_x is STRICTLY positive in magnitude, so the construction avoids the zero-mean exceptional set, and is nonflat. The coarse normalized links are all I. The direction index z should not be confused with the scalar number M_z of blocks.

Set
    A2=mean_y cos² h_y, c=m/A2, w_y=1-c cos h_y.
The phases h_y pair with 2 pi-h_y with the same multiplicities, so mean_y sin h_y cos h_y=0 as well. At kappa=0 the R-th roots of unity occur twice and mean cos² theta=1/2 for R>=4. Since the derivative of cos² x has absolute value <=1 and |h_y-theta_y|<=kappa,
    A2>=1/2-kappa>=3/8>=1/4.
In particular 0<c<=4kappa<=1/2 and w_y>=1/2. Direct multiplication gives the EXACT complex (quaternion in the commuting plane) identity
    mean_y exp(h_y J) w_y =0.                           (1)
Its real part is m-c A2 and its imaginary part is mean sin h-c mean sin h cos h. Both vanish. This corrects the otherwise visible uniform longitudinal shift by a small oscillatory profile, rather than taking the observation itself to zero.

## 3. Hidden physical tangent and coarse gauge quotient

Choose g(z)=cos(2 pi z/L_z), a real periodic nonzero scalar with zero mean. Let v_x(x,y,z)=w_y g(z) J, v_y=v_z=0, with zero temporal component, and use the exact commuting family
    U_x(epsilon)=exp((h_y/b+epsilon w_y g(z))J),
    U_y(epsilon)=U_z(epsilon)=I.
This defines an actual variation at the specified background. It is divergence-free in the ordinary linear sense. More importantly it is orthogonal to the infinitesimal fine vertex gauge orbit in the round link tangent metric at this background. In left-trivialized coordinates a gauge tangent at edge xy is omega_x-Ad_(U_xy) omega_y. Pairing with v_x, which commutes with U_x, changes the second term to the pairing with omega_y; summing telescopes in the x direction since v_x is independent of x. The other tangent components vanish. This proves physical transversality for ALL color gauge generators, not just the commuting subgroup. Its ordinary constant harmonic projection is zero by sum_z g(z)=0. In particular the direction is nonzero and not a pure gauge.

For clarity compute the exact derivative of the full coarse observation modulo the coarse vertex gauge orbit. The field along the variation is invariant under translation by b along x and y, but not necessarily z. For an x coarse edge the two tree connectors are identical, and all factors commute. Hence W_x(u;epsilon)=exp((h_(u_y)+b epsilon w_(u_y)g(z_X+u_z))J). Its derivative at zero averaged over u vanishes by factorization of the y and z sums and (1). For a y coarse edge the translated connectors are again identical and L_y=I, so W_y=I for the entire curve. For z the central segments are I, so W_z=C_X C_(X+z)^-1. At epsilon=0 the two connectors are identical; all connector products are in the same commuting plane. Write t_X(u) for the signed path sum of the variation v along C_X(u), in the imaginary quaternion plane, and T_X=mean_u t_X(u). Differentiation at zero gives
    D M_z(v)=T_X-T_(X+z).
The average T is independent of coarse x and y since the variation is independent of x and b-periodic in y. At this background the coarse gauge tangent generated by the site values T_X acts on a mean by T_X M_(X,mu)-M_(X,mu) T_(X+mu). It vanishes on x and y, because M_x=m I, M_y=I and T is invariant along those directions. On z it equals precisely T_X-T_(X+z). All temporal coarse means have zero variation and the gauge values T can be taken time-independent, so temporal tangents agree as well. Hence the derivative of the FULL spacetime observed field along v belongs to the coarse gauge orbit tangent. In particular every differentiable coarse gauge-invariant observable has zero derivative along v. This is a hidden tangent modulo coarse gauge, not a claim that the full nonlinear mean is constant for all epsilon, and not a construction of an actual interacting transfer eigenstate.

## 4. Actual Wilson action Hessian along the hidden tangent

Use the spatial Wilson defect action S_sp=sum_p(1-Re U_p). Along the commuting variation, only x-y and x-z plaquettes vary. Their phases are the oriented differences of h_y/b+epsilon w_y g(z), in y and z respectively. Differentiating the exact identity 1-cos phase twice along epsilon, the second variation is
    S_sp''(0) = sum_(x,y,z) [cos((h_(y+1)-h_y)/b) (w_(y+1)-w_y)² g(z)²
                              + w_y² (g(z+1)-g(z))²].
This is the intrinsic Hessian quadratic form, since each link follows a one-parameter geodesic (left multiplication by exp(epsilon v_e)). It also equals the second variation of the four-dimensional action divided by the time multiplicity for the time-independent curve. The cosine coefficient is nonnegative here by the Stage158 bound |h_(y+1)-h_y|/b<=16/b²<=1/4, and at most one. Dividing by ||v||² and separating y,z sums gives the upper
    <v,H_action v>/||v||²
      <= [sum_y (w_(y+1)-w_y)²/sum_y w_y²]
          + [sum_z (g(z+1)-g(z))²/sum_z g(z)²].
As in Stage158, |h_(y+1)-h_y|<=5 pi/b<16/b, with the cyclic seam included. Thus |w_(y+1)-w_y|<=16c/b<=64 kappa/b. Since w_y>=1/2, the first quotient is at most 16384 kappa²/b². The second is exactly 4 sin²(pi/L_z), by the elementary cyclic cosine eigenvalue, and is at most 40/L_z². Consequently
    <v,H_action v>/||v||² <= b^-2 [16384 kappa²+40/M_z²].       (2)
This uses the actual nonlinear Wilson Hessian, not an expansion in the background amplitude. No small-field limit in beta is needed; the bare action multiplied by beta has the corresponding multiplied bound. Since the background is not a stationary point of the action, (2) is specifically the ambient action Hessian on the tangent subspace, NOT the Hessian of the action restricted to an exact nonlinear fiber (which could contain additional second-fundamental-form terms). The hidden tangent criterion here is precisely first-order invisibility modulo gauge; it does not assert existence of a constant-observation curve beyond first order.

Fix any even b>=8 and let kappa approach zero through positive values and M_z grow. The right coefficient in (2) tends to zero while all means are nonzero and the curvature bound remains 128/b^4. One may also take b to infinity with these parameters, so the background curvature itself tends to zero. There can therefore be no universal lower c0/b² with c0>0 for the ambient bare Hessian over ALL these physical hidden tangents and backgrounds, even after retaining the full quaternion. At a fixed physical coarse length ell=b a_spacing the rescaled bare Hessian quotient is at most ell^-2 times the bracket in (2). The bound is compatible with Stage156's coercivity at the identity and Stage157's much smaller logarithmic chart. It is not a bound for a subset of typical backgrounds with |M| uniformly away from zero.

## 5. Decision for the continuum route

The full mean improves regularity and makes the old normalized direction a measurable function of the enlarged data, but arbitrary-background uniform bare Hessian coercivity fails. A proof of Stage154's actual posterior estimate would need more than this deterministic route. In particular it would need information on the actual stationary probability and relative conditional variances, or a different observation with independently controlled spectral and correlation inputs. The examples here do NOT refute a posterior estimate at typical Wilson exteriors, nor do they give a physical mass upper, a no-go theorem for renormalization, or a gap counterexample. No quantitative probability weight on the backgrounds of section2 has been obtained beyond the very small local support estimate of Stage158, which is not an estimate of their spectral relevance.

Do not attempt to turn (2) into an eigenvalue statement of a Wilson transfer or conclude that the enlarged observation loses actual low-energy states in the continuum. The next step is to evaluate whether the required two-window correlation and relative posterior bounds can be derived directly for a genuinely probabilistic coarse observation, or to change the sufficient route rather than iterate deterministic charts. All Stage153 gates remain open, including scale and continuum reconstruction. Independent analytic review required.

## 6. Implementation

continuum-full-mean-obstruction.mjs checks the moment-cancellation identity on exact symmetric rational unit-circle samples, rational Hessian and rescaling budgets, and nested posterior residual logic. Its tests are arithmetic checks of the derivation, not numerical Wilson integrals or independent proof verification. No continuum mass is computed.
