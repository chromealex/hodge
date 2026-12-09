# Stage 256 — parity-improved induced Hessian and a relative transverse soft-mode estimate at identity

Baseline 35818a36fffdcb770ac0f409bbae1663d5ebd67c. Actual isotropic SU(2) Wilson conditional ribbon integrals of Stages253–255, evaluated at identity retained exterior. Improve the previous absolute O(beta^(-1/2)) rescaled Hessian error to O(beta^(-1)) in an exponentially weighted row-sum norm, by an exact imaginary-parity cancellation in the actual conditional measure. Use a local gauge identity to gain two powers of momentum on a transverse retained direction, and derive a separate exact signed response for a commuting transverse background. This concerns the quadratic response at identity, not a control of the full nonlinear infrared measure or a mass-gap proof. Inherited analytic inputs, correctness and priority reviews remain open.

## 1. Reference, geometry, and the weighted norm

Use the original affected-face partition W=-log int exp(-beta S_C) dHaar_I for one deterministic two-layer ribbon C of Stage255, with path or even cycle of m columns, free direction-1 spatial links at the two middle times. Every retained link entering this integral is set to I unless a derivative in that variable is taken. In particular identity exterior is aligned. Assume beta is above the inherited Stage253 threshold and m<=exp(c_* beta), with its fixed positive c_*. The conclusions below are uniform in this range. They do not assert that actual random exterior data are all identity or lie in a common weak-field gauge.

Set epsilon=beta^(-1/2). Write the free quaternions q_i=s_i+epsilon z_i, z_i imaginary, and prescribe retained links U_x=exp(epsilon b_x) when differentiating. Stage255 uses the exact Gaussian reference
    Q(z,b)=1/2 ||D_I z+D_B b||^2,
    H=D_I^T D_I=(6 I-A_G) tensor I_3,
    K=D_I^T D_B, J=D_B^T D_B,
    J_eff=J-K^T H^-1 K.
Here D_I,D_B are signed face-edge incidence matrices, tensor the scalar matrices with the identity on the three real imaginary colors, and A_G is the scalar ladder adjacency. Its degree is <=3. The Gaussian integration and Schur complement are standard, not new.

For coordinate indices (one link/site and one color), use d_2(i,j) equal to periodic graph distance of their positive-link base coordinates along the spatial x_2 axis. This may be a pseudometric on all coordinates but satisfies the triangle inequality. Fix
    0<a<min(log 2, -log(1-gamma)), gamma=1/68000,
for example a=gamma/2. Define the rectangular-matrix norm
    ||M||_(a)=max_i sum_j exp(a d_2(i,j)) |M_ij|.
Triangle inequality makes it submultiplicative for compatible index spaces. The incidence matrices and their transposes have bounded weighted row sums independent of m: every affected face has four sides, each edge at most six incident faces, and bases within a face differ in x_2 by at most one. Also
    ||H^-1||_(a)<=1/(6-3 exp(a))
by its positive-entry geometric expansion. For each ribbon, the number of free and affected retained link/color indices at any given x_2 base is bounded by an absolute constant, independently of m and the surrounding volume. This follows because the ribbon has at most two free sites per x_2 column and an affected face touches a free link; all its retained edges have base in that column or a neighboring column. On a segment the distance along the column graph is at least the periodic x_2 distance; on the full cycle they coincide.

At identity, every free-variable interaction is a dot product q_i dot q_j or an external term s_i (with coefficient the number of external staples), by the exact original plaquette geometry. All external staples are I. The full conditional probability pi is therefore invariant under the simultaneous quaternion conjugation q_i -> q_i^* (imaginary inversion) of ALL free variables. This is a symmetry of this particular identity-exterior conditional law, not an assertion that the full non-Abelian Wilson action at arbitrary exterior has that symmetry. We call functions odd/even with respect to it. Odd functions have zero mean, and every odd-even covariance vanishes exactly. This is the cancellation exploited below.

Use the inherited Stage255 uniform full-law local moments at R=0:
    max_i ||z_i||_p<=C_p,   max_i ||s_i-1||_p<=C_p epsilon^2
for every fixed finite p. Use also Stage254's actual full-law covariance bound, with column support distance d:
    |Cov_pi(F,G)|<=(1-gamma)^d sqrt(Var_pi F Var_pi G).
These are inherited conditional results under the indicated growing-length and alignment hypotheses; no new unconditional field regularity is assumed.

## 2. Parity-improved exact Haar integration by parts

For site i and imaginary unit basis X_alpha, let D_(i,alpha) be the left-invariant derivative q_i -> exp(t X_alpha)q_i. Haar divergence is zero. At identity exterior put
    h_i=6-d_i+sum_(j adjacent i) s_j,
    Z_i=sum_(j adjacent i) z_j.
The exact unscaled field is h_i I+epsilon Z_i. Quaternion multiplication gives X_alpha q_i=-epsilon z_i,alpha+s_i X_alpha+epsilon X_alpha cross z_i. Differentiating the original conditional log density yields the exact scaled score
    epsilon D_(i,alpha) log pi
      = -(Hz)_(i,alpha) + R_(i,alpha)^odd + R_(i,alpha)^even,
    R^odd=-(h_i-6) z_i,alpha+(s_i-1) Z_i,alpha,
    R^even=epsilon (X_alpha cross z_i) dot Z_i.           (2)
In this formula H is the Gaussian Hessian above, d_i is the internal ladder degree, and no principal logarithm is differentiated. All functions are smooth on the compact group at each fixed beta, even at antipodes. The odd remainder has L2 norm <=C epsilon^2 by the local moments and Holder's inequality with p=4. The even remainder has L2 norm <=C epsilon. Their column supports lie within one of i. The point is not that every score error is quadratic: the linear-in-epsilon error is present but is even.

Write C_z for the actual covariance matrix of the real z coordinates. E z=0 by parity. Exact integration by parts against z_(j,delta) gives
    (H C_z)_(i,alpha;j,delta)
       = E[epsilon D_(i,alpha) z_(j,delta)]
          +Cov(R_(i,alpha)^odd,z_(j,delta)).
The omitted even covariance is exactly zero. The first term vanishes for different sites. At the same site it is delta_(alpha,delta) E s_i, since the cross-product part has zero mean. Its difference from the identity has weighted row-sum norm O(epsilon^2).

For the remaining covariance use Stage254 with variance bounds from (2) and the uniform moments. Its individual absolute value is <=C epsilon^2 (1-gamma)^dist, where dist is the column support distance. Each row has only boundedly many indices per column, and the first support is within one column of its central index. Hence summing with exp(a d_2) is bounded by a fixed geometric series, since exp(a)(1-gamma)<1. This proves
    ||H C_z-I||_(a)<=C epsilon^2,
    ||C_z-H^-1||_(a)<=C epsilon^2.                       (3)
In the second line use the weighted bound on H^-1 and submultiplicativity. This improves Stage255's absolute covariance estimate at the special identity exterior, including its dependence on beta and spatial separation. It does not claim that all third-order fluctuation terms vanish in the presence of arbitrary retained fields.

## 3. Improved Hessian of the full conditional free energy

For any retained link/color coordinate x put A_x=partial_(b_x)(beta S_C) evaluated at b=0. This is a scaled boundary score. An affected plaquette has at most TWO free factors, and all other factors at this exterior are I. At b=0 a first derivative of a retained factor is exactly epsilon times the relevant signed imaginary generator (including inverse orientation); a second derivative on the same link is epsilon^2 times the symmetrized product, or the corresponding inverse expression. It follows directly by expanding the scalar part of the ordered quaternion product that
    A_x=(K^T z)_x + T_x^odd + T_x^even,
    ||T_x^odd||_2<=C epsilon^2,  ||T_x^even||_2<=C epsilon.             (4)
For detail, the beta epsilon prefactor is epsilon^-1. A term with all free factors replaced by their scalar parts has zero scalar trace with a single imaginary generator. Terms with exactly one imaginary free part supply the linear K^T z term; if a second free factor is present its scalar part changes the leading term by (s_i-1) times that imaginary coordinate, giving O(epsilon^2) in L2. Terms with two imaginary free parts are even, have an extra epsilon after the prefactor, and are bounded in L2 by the local fourth moments. The identification of the linear coefficient as K^T is exactly the second variation of the original plaquette action at identity. Inversion is the linear quaternion conjugation on the unit group and preserves this parity counting. At most six affected faces enter any boundary score. Each remainder has support on the free columns of those faces.

Likewise
    E[partial_(b_y) A_x]=J_xy+E_xy,
    ||E||_(a)<=C epsilon^2.                             (5)
Indeed beta epsilon^2=1; each second derivative is an ambient polynomial in at most two free factors, whose value at all identity factors gives the corresponding J entry. A term linear in imaginary free coordinates has expectation zero by parity. Scalar deviations are O(epsilon^2) in L1 and terms with two imaginary free parts are O(epsilon^2) in L1 by Cauchy-Schwarz. This includes two derivatives on the same retained link. The direct second derivative vanishes if x,y do not occur in a common affected face, and each row has a bounded number of such coordinates with bounded d_2 distance. Therefore the weighted row bound follows with no m factor.

The exact free energy identity is
    (Hess_b W)_xy=E[partial_(b_y) A_x]-Cov_pi(A_x,A_y).
By (4) the linear-odd-remainder covariance and its adjoint have weighted row sums O(epsilon^2) by Stage254 locality. The odd-odd remainder is O(epsilon^4) and even-even remainder O(epsilon^2), by the same argument. Every cross term between an odd and an even part vanishes identically; in particular a potentially O(epsilon) linear-even covariance is zero. For summability, each affected retained coordinate meets only a bounded number of columns within bounded d_2 distance, and a column meets a bounded number of retained coordinates. Sum the geometric kernel over those columns, using exp(a)(1-gamma)<1. The covariance of the linear part is K^T C_z K, and (3) plus the weighted incidence norms compares it with K^T H^-1 K. We obtain the uniform identity-background estimate
    ||M_C||_(a)<=C/beta,
    M_C=Hess_b W|_(b=0)-J_eff.                           (6)
The constant depends on fixed geometry, a, and the inherited conditional estimates; it does not depend on length m, beta above the threshold, or surrounding volume. The bound is at identity only. At general bounded weak-field retained b the proven Stage255 bound remains O(beta^(-1/2)); no O(beta^-1) improvement there is claimed.

For a deterministic separated array, each affected retained link belongs to at most six ribbon factors. Sum (6) on the common retained index space, extending each factor matrix by zero outside its support. The weighted row bound of the total difference is <=6C/beta. The same holds locally for the adaptive mask when all chosen ribbons are aligned in a neighborhood of identity. Direct original retained plaquette terms have exactly their Gaussian Hessian at identity; they make no contribution to this difference. The unknown vacuum endpoint factors are not included in this assertion.

## 4. Local gauge cancellation supplies a relative soft-mode bound

Consider the direction-3 retained links. For one ribbon their bases occur at only two transverse x_3 levels, the ribbon row and the preceding row. The incident vertices of all its affected faces lie within the ribbon row and its two neighboring x_3 levels. These levels have a consistent integer lift in direction 3, since the spatial periods are at least eight; this remains true if the ribbon winds along x_2. At every vertex of this support set a real scalar potential equal to the lifted x_3 coordinate, independent of the other directions. Extend it arbitrarily elsewhere on the original finite lattice. A vertex gauge transformation exp(t potential X) for any fixed imaginary unit X yields, at identity, the tangent (up to an irrelevant overall sign) which is constant X on every direction-3 retained edge of this support and zero on every other affected edge. In particular all free links are direction 1, so their tangent is zero.

The exact affected-face integral is invariant under gauge transformations of the retained links, accompanied by the induced changes of integration variables on the free links. This follows from original face gauge invariance and Haar measure preservation, with no global gauge section. Its first derivative at identity vanishes by simultaneous conjugation: the derivative on a given link would have to be a rotation-invariant linear functional of an imaginary quaternion. Differentiate gauge invariance along the gauge orbit and then along any retained direction. The term from differentiating the gauge tangent is multiplied by the zero first derivative. Consequently Hess_b W at b=0 annihilates the constant direction-3 tangent on this support. The Gaussian J_eff also annihilates it: D_B applied to this vector is zero on every affected face, because it is a gradient with no free component. The difference M_C therefore obeys the exact row cancellation on the direction-3, fixed-color submatrix,
    sum_(y direction 3 in support, color X) (M_C)_xy=0
for each row of that submatrix. It is real symmetric. This use of a local lifted coordinate is important: an arbitrary constant direction on a winding support need not be a gauge gradient.

Now use a real or complex test tangent supported on direction-3 links of fixed color X, independent of x_3 and time, and varying in x_1,x_2 as a plane wave v_x=exp(i(p_1 x_1+p_2 x_2)) at allowed periodic momenta |p_j|<=pi. Restrict it to a ribbon's affected retained coordinates. The difference form on this submatrix has the exact identity
    v^* M_C v = -(1/2) sum_(x,y) (M_C)_xy |v_x-v_y|^2
by symmetry and row cancellation. Every affected direction-3 link of this ribbon has x_1 base equal to the fixed longitudinal base or that base plus one (with consistent lift). The phase difference thus satisfies
    |v_x-v_y| <= |p_1|+|p_2| d_2(x,y)
for the allowed momenta, using the shorter periodic x_2 path and the common longitudinal lift. Since sup_(d>=0) exp(-a d)(1+d^2) is finite, the weighted row bound (6) yields
    |v^* M_C v| <= (C'/beta)(p_1^2+p_2^2) N_C,
where N_C is the number of direction-3 retained link indices of this color in the ribbon support. Equivalently scale by the squared amplitude if it is not one. Summing the array and using bounded incidence gives
    |v^* (sum_C M_C) v|
        <= (C''/beta)(p_1^2+p_2^2) ||v||^2              (7)
on the entire direction-3 test support. Here ||v|| is the counting norm over those links in the finite window, and one may include the other retained direction-3 links with the same wave; doing so only enlarges the norm. Real and imaginary parts are ordinary real tangent tests; their quadratic forms add to the complex expression.

For comparison include the quadratic action of the original four-slice window's spatial plaquettes, weighted one on the two middle slices and one-half on each outer slice, and the original three temporal bonds, but NOT the endpoint vacuum h factors. Extend v to all original direction-3 spatial links of the window, zero on other directions. It is independent of time and x_3, hence its temporal curls vanish. The spatial curl squared per slice is V_s lambda(p), where V_s is the spatial vertex count and lambda(p)=4[sin^2(p_1/2)+sin^2(p_2/2)]. Gaussian elimination of direction-1 ribbons leaves this full quadratic response unchanged: for any free direction-1 link the only nonzero possible mixed term comes from its two (1,3) faces, whose boundary curls cancel in the adjoint incidence D_I^T D_B v because the wave is independent of x_3. Thus K v=0 and the minimizing free tangent is zero. The Gaussian effective quadratic Hessian form on this wave is 3 V_s lambda(p), with counting norm 4 V_s on the four slices. On |p_j|<=pi, p_1^2+p_2^2 <=(pi^2/4) lambda(p). Combining (7) with the untouched direct action gives
    |v^* (Hess of exact induced-plus-direct action
                        - Gaussian effective Hess) v|
          <= (C'''/beta) v^* (Gaussian effective Hess) v.             (8)
All exact Hessians here are evaluated in scaled retained coordinates at identity. If p=0 both sides are zero for this particular wave and action; no division by a zero mode is used. For nonzero p this is a true relative estimate uniform even as p tends to zero and the surrounding lattice grows. It applies to this specified polarization and class of windows, not every transverse gauge field, the full stationary vacuum free energy, or the spectral energies of the physical transfer.

## 5. Exact signed response on a commuting transverse background

There is a direct identity for a real direction-3 variation in one fixed imaginary direction X. At each retained direction-3 link set U_3=exp(epsilon t B(x_1,x_2,time) X), where B is any real profile independent of x_3. Set every other retained link I. Consider the affected-face integral of one isolated ribbon or one member of the separated array. Its two spatial (1,3) staples at each free site are inverse quaternions exp(+- epsilon t Delta_1 B X), with Delta_1 B=B(x_1+1,x_2,time)-B(x_1,x_2,time), because their neighboring direction-1 links on the rows immediately above and below are retained and equal I. The two oriented transverse sides of each face contribute these phases. Their sum as ambient vectors is 2 cos(epsilon t Delta_1 B) I. All other affected faces are unchanged: they have directions (1,2) or (1,0) and no direction-3 links. Thus, for the ACTUAL compact conditional integral,
    W(t B)-W(0)
        = -log E_pi exp[-2 beta sum_i
                          (1-cos(epsilon t Delta_1 B_i)) s_i].        (9)
The expectation uses the exact identity-exterior conditional law, not a Gaussian. The identity works even for a nonuniform B and arbitrary finite t. Differentiation at t=0 is legitimate at each finite cutoff by compactness, and the first derivative of the inserted exponent vanishes pointwise. It gives the exact directional Hessian
    (d^2/dt^2) W(tB)|_0 =2 sum_i (Delta_1 B_i)^2 E_pi s_i.
The Gaussian Schur complement gives 2 sum_i (Delta_1 B_i)^2, because the two opposite transverse staples have zero net linear field on the free variable. Since s_i<=1 pointwise and E(1-s_i)<=C/beta by the local moments of section 1, it follows that
    0 <= Gaussian directional Hess - exact directional Hess
          <= (C/beta) Gaussian directional Hess.         (10)
This is a signed response, not merely an absolute perturbation norm. For sufficiently large beta the exact response is nonnegative, and if Delta_1 B=0 the induced partition is exactly unchanged by the entire variation. Formula (10) provides a second direct check of relative control for this selected channel, including profiles not limited to plane waves. It is not a statement that all induced nonlinear interactions have this sign.

## 6. Research decision and provenance

The independent incremental results are (3) and (6), the parity-improved weighted Hessian comparison of the actual conditional integrals, and (7)-(10), a relative soft transverse response at identity together with its exact signed commuting-profile identity. This addresses a specific weakness of Stage255's absolute O(beta^-1/2) error: for this channel the error is O(beta^-1 p^2), rather than a momentum-independent perturbation that swamps a long-wavelength quadratic energy.

Gauge Ward identities, Schur complements, quaternion algebra and local spectral decay are established tools. Targeted literature search on 2026-12-09 found T. Balaban, Propagators and renormalization transformations for lattice gauge theories. I, CMP 95 (1984), 17–40, https://doi.org/10.1007/BF01215753, and Renormalization group approach to lattice gauge field theories. I. Generation of effective actions in a small field approximation and a coupling constant renormalization in four dimensions, CMP 109 (1987), 249–301, https://doi.org/10.1007/BF01215223. The bibliographic abstracts confirm substantial prior art in localized small-field effective actions and Gaussian gauge references; no theorem-by-theorem comparison or certification of novelty for (3)-(10) has been performed. Compare internal Stages23,88,254-255. The local gauge identity itself is not a claimed original result.

These results DO NOT establish a nonlinear dynamical mass mechanism. In fact (8)-(10) show why this fixed-exterior quadratic sector cannot be used to manufacture a positive momentum-independent transverse mass term. This is entirely compatible with a positive mass for gauge-invariant quantum composites in the interacting theory. No inference about their long-time correlations follows from this classical quadratic response, even if its small-field estimates are uniform in ribbon length. The retained random fields, their nonlinear accumulation across scales, the true endpoint vacuum factors, possible nontrivial holonomy sectors and the independent physical scale remain uncontrolled. The next genuine target must address the actual color-singlet nonlinear dynamics beyond this identity-background quadratic estimate; more local Hessian refinements alone will not close the gap. All six global continuum gates remain open. No numerical tests or formal/independent proof verification were performed. Inherited Stages253-255 remain subject to review.
