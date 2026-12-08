# Stage 214 — localized non-Abelian instability of pure constant Abelian flux with arbitrary global holonomies

Scope: classical spatial SU(2) Wilson action S=sum_p(1-Re U_p), round product metric, periodic three-dimensional lattice. A field is assumed gauge-equivalent to a common U(1) subgroup, with pure constant oriented xy curvature of magnitude theta=2pi |n|/(Lx Ly), n nonzero integer, and identity xz and yz plaquettes. Assume 0<theta<=1/256 and the explicit box-fit condition below. Extend Stage210's special periodic strip to a compactly supported trial independent of all global toron holonomies. Obtain a uniform-in-surrounding-volume negative Hessian bound and a lower on the number of such modes. This is not a classification of all constant fluxes or general critical fields, nor a quantum mass-gap result. Independent analytic review required.

## 1. Local reduction to Landau coordinates

All links are taken in the common subgroup in some vertex gauge. Since the pure xy curvature is constant, such fields are critical for the full SU(2) action by Stage213. Choose the sign of the fixed unit imaginary quaternion J so that the xy holonomy is exp(-theta J). On any contractible rectangular box without identifications, the reference links U_x(x,y,z)=exp(theta y J), U_y=U_z=I have exactly these plaquettes. The pointwise quotient of the actual subgroup link and the reference link has all plaquette products I. On a rectangular cubical box this flat subgroup field is an exact vertex coboundary, by path independence (or reduction of closed lattice paths using elementary squares). Hence a subgroup vertex gauge on the box brings the actual links to the reference form. Extend that gauge to all other vertices arbitrarily; it is a valid finite-lattice product isometry. The gauge need not bring the entire torus into this form. In particular no restriction on the three global holonomies has been imposed.

All test tangents below are supported strictly inside such a box, with a margin containing every incident plaquette. Thus the exact Hessian of the original field on the test tangent equals the Hessian computed in these local coordinates.

## 2. Unlocalized strip energy per unit xz area

Use coordinates centered at y=0, fix K orthogonal to J and L=JK. Let R be a positive integer satisfying
    2 <= theta R² <= 3,    theta R <= 1/8.
For 0<theta<=1/256, R=ceil sqrt(2/theta) meets these inequalities: theta R²<=2+2 sqrt(2theta)+theta<3, theta R<=sqrt(2theta)+theta<1/8. Write a_y=(1-|y|/R)_+, and formally define v_x(y)=a_y K tangent at exp(theta y J), v_y(y)=a_y L tangent at I, v_z=0, independent of x,z. The word formally means an infinite strip used only to compute a finite per-area energy; no infinite-dimensional norm of this vector is used.

The exact affected xy-face second variation from Stage210, with a=a_y, d=a_(y+1), and phi_y=theta y, is
    H_y = cos(theta)(a²+d²)-2ad
          +4 a² sin(phi_y) sin(phi_(y+1))
          +4 a [sin(phi_y) d-sin(phi_(y+1)) a].
The other faces contribute zero for the unlocalized strip. On the affected rows |phi|<=theta(R+1)<=1/8+1/256<1/4, so cos(phi)>=15/16. Monotonicity of the triangular profile on each half and the sign of sin(phi_y) give sin(phi_y)(d-a)<=0. The mixed term is therefore <=-(15/4) theta a². The first term pair is <=(d-a)², and the rotation term is <=4 theta² a² |y|(|y|+1).

The exact hat sums, also checked in Stage210, are S0=(2R²+1)/(3R), D0=2/R, M2=(R^4-1)/(15R), where these are respectively sum a², sum (a_next-a)², sum y² a². Thus D0/S0<=3/R² and M2/S0<=R²/10. Use sum |y|a²<=R S0. Then
    sum H_y/(theta S0)
       <= 3/(theta R²)+4 theta(R²/10+R)-15/4
       <= 3/2+17/10-15/4 = -11/20.
Since the per-area squared tangent norm is 2S0, the formal strip Rayleigh upper is <=-11 theta/40<=-theta/4. These are inequalities for the exact trigonometric second variation, not a continuum approximation.

## 3. Exact discrete localization identity and cutoff cost

Let H denote the intrinsic real symmetric Wilson Hessian, in the round tangent metric. Its off-diagonal link blocks have norms bounded by n_ef, the number of spatial plaquettes containing both distinct links e,f; sum_(f!=e) n_ef<=12, as in Stage51. This follows by mixed differentiation of the two unit quaternion factors and their linear inverses. The block matrix is local, with all base-coordinate offsets at most one in each direction.

For a real scalar multiplier chi_e on link tangents the exact discrete IMS identity is
    <chi v,H chi v> = sum_e chi_e² <v_e,(Hv)_e>
                       - (1/2) sum_(e,f) (chi_e-chi_f)² <v_e,H_ef v_f>.
It follows by expanding the square difference and using symmetry of H. For the infinite-strip reference the sums are finite after imposing a compactly supported multiplier, because H has finite range and v has finite y support. Thus this algebraic identity needs no infinite strip Hilbert-space argument.

Set f_T(x)=(1-|x|/T)_+, g_T(z)=(1-|z|/T)_+, and chi_e=f_T(x)g_T(z) on the base of each oriented link. With S_f=sum f_T², D_f=sum (f_T(x+1)-f_T(x))², and similarly S_g,D_g, the first sum in the IMS identity equals S_f S_g sum_y H_y. To see this, in the reference field the local Hessian coefficients, v, and Hv are invariant under x,z translation. The sum over y and orientation of the pointwise product per xz cell equals the per-area plaquette second variation, by expanding the finite-range link sums and shifting x,z indices for each face. The y summation is finite. The localized squared tangent norm is exactly 2S0 S_f S_g.

For offsets dx,dz of magnitude <=1, the difference of the cutoff products satisfies
    sum_(x,z)|f_T(x)g_T(z)-f_T(x+dx)g_T(z+dz)|²
       <=2(D_f S_g+S_f D_g).
Use the product difference identity, (a+b)²<=2(a²+b²), and translation invariance of the finite sums. By symmetry, |v_e||v_f|<=(|v_e|²+|v_f|²)/2 bounds the absolute IMS error by
    (1/2) sum_e |v_e|² sum_(f!=e) n_ef (chi_e-chi_f)².
Since v_e depends only on y and orientation and the relative neighbor pattern is fixed under x,z translations, summing x,z and using the degree bound proves the error is at most
    12 (D_f/S_f+D_g/S_g) ||chi v||²
    <=72/T² ||chi v||².
Take any integer T>=24/sqrt(theta) (equivalently theta T²>=576). The cutoff error is then at most theta/8 times the squared norm. Combining with the strip bound yields
    Hess S(chi v,chi v)/||chi v||² <= -theta/8.               (1)
This construction works for any reference box of side lengths at least 2T+4, 2R+4, 2T+4 in the x,y,z directions. The added margin ensures every affected plaquette is in the box and each nonzero link and its neighboring faces can be identified with the local reference. Interpret box lengths here as counts of vertices in a half-open aligned cell; only strictly interior vertices and links are needed. Coordinate translations of the reference gauge do not affect the argument.

## 4. Arbitrary holonomies and multiple separated modes

Suppose Lx>=2T+4, Ly>=2R+4, Lz>=2T+4. Choose one such rectangular box and gauge-reduce it as in section1; pull the compact trial back by the inverse product isometry. This is a legitimate tangent of the original periodic field. The variational bound (1) is independent of holonomies and surrounding volume. At a critical point the Hessian annihilates infinitesimal gauge orbit directions, so the negative spectrum is not a pure gauge artifact. The conclusion also applies after permuting the pure flux plane and reversing its orientation.

More generally partition each axis into disjoint intervals of these specified box lengths, dropping a remainder. In each resulting box use a separate trial supported away from the boundary. The support margins imply no elementary plaquette contains nonzero tangent entries from distinct boxes, including periodic seams. Consequently the tangents are orthogonal with zero Hessian cross terms, even though their local gauges need not coincide. The variational min-max principle gives at least
    floor[Lx/(2T+4)] floor[Ly/(2R+4)] floor[Lz/(2T+4)]
eigenvalues <=-theta/8. This is a lower bound, not an exact index. At a fixed nonzero sufficiently small theta on expanding compatible tori the sufficient lower on negative mode density is of order theta^(3/2); the integer quantization of theta must of course be respected.

With theta of order a², the negative Hessian scale is of order a². A corresponding eigenmode of the exact spatial gradient flow linearized at the stationary point expands by at least exp(theta t/8). For t of order a^-2 the factor need not vanish. This remains a classical spatial-flow statement, not an excitation energy of the physical transfer.

## 5. What is still missing

The box-fit criterion requires enough room for a patch on the magnetic length scale, and has deliberately generous numerical constants. In particular on an isotropic torus with |n|=1 the dimensionless L sqrt(theta)=sqrt(2pi) is far smaller than the sufficient transverse box requirement; (1) does NOT prove instability for every nonzero quantized flux or every global holonomy. Nor does it cover mixed constant curvature with all three components nonzero. Stage210 remains useful in its different specialized geometry. The proof makes no claim that failure of the sufficient criterion means actual stability.

The Stage212 fixed-lattice strict-saddle avoidance theorem applies to each of the critical fields excluded here. It does not yield uniform estimates of terminal neighborhoods at physical smoothing times for rough Wilson initial fields. No bound on actual Wilson probability of such flux neighborhoods, no classification of degenerate second-order critical points, no uniform physical-scale observability, no centered quantum transfer contraction, and no continuum gate is closed. In particular further localization constant improvements are not a substitute for the missing collective quantum bound. Independent analytic review required.

## 6. Implementation

continuum-rg-localized-flux-instability.mjs uses rational enclosures 3<=pi<=22/7, chooses integer R,T from the lower theta bound, and verifies all sufficient inequalities with the appropriate upper/lower endpoints. It may return no certificate even where the analytic conditions hold, due to the conservative enclosure. It reports a lower on the negative-mode count only for the specified class of commuting pure constant-curvature fields with verified fit. Diagnostics check the exact hat moments, IMS identity on a separate signed symmetric matrix, product-cutoff inequalities and periodic support separation. No numerical Hessian spectrum, Wilson integration, or independent analytic verification.
