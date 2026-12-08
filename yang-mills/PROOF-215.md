# Stage 215 — holonomy-stabilized nonflat Wilson minima on anisotropic spatial tori

Scope: actual classical spatial SU(2) Wilson action S=sum_p(1-Re U_p), round product metric, periodic three-dimensional lattice with periods >=4. For a common-subgroup pure constant xy flux and arbitrary global holonomies, derive an exact charged axial Hessian reduction at noncentral z holonomy. Prove a sufficient condition for genuinely nonflat Morse-Bott local minima, and give explicit minimal-flux examples at fixed physical aspect ratio. This is a counterexample to a universal classical flat-limit claim, NOT to the quantum Yang-Mills mass gap. Fixed-lattice positive basin probability, no uniform probability bound at the continuum scale. Independent analytic review required.

## 1. Exact representative, criticality and holonomies

Let theta=2pi n/(Lx Ly) with nonzero integer n and 0<|theta|<pi/3. Choose a fixed unit imaginary quaternion J. A representative with oriented xy plaquettes exp(-theta J) is
    U_x(x,y,z)=exp((theta y+c_x)J),
    U_y(x,y,z)=exp(c_y J) if y<Ly-1,
    U_y(x,Ly-1,z)=exp((c_y-theta Ly x)J),
    U_z(x,y,z)=Z=exp(alpha J/Lz).
All other plaquettes are I. The seam consistency is exactly theta Lx Ly in 2pi Z. This representative permits arbitrary constant Abelian toron phases c_x,c_y,alpha. More generally any common-subgroup field with these pure constant plaquettes is Abelian gauge-equivalent to a representative of this form: the ratio to the zero-toron flux representative is flat in U(1); divide by constant link phases with the same three winding holonomies to obtain a flat field with trivial winding. The latter is a vertex coboundary by periodic path independence. No non-Abelian global gauge section is required.

The field is stationary for the full SU(2) action because its two opposite incident xy plaquette derivatives cancel, and perpendicular insertions have zero scalar part. Equivalently Stage213 gives d_1* sin(theta)=0. Its action is S0=V(1-cos theta)>0, V=Lx Ly Lz. It is not flat.

Use right-trivialized imaginary tangent vectors v_e via U_e exp(t v_e). Simultaneous global conjugation by exp(sJ) fixes the background, and its derivative is an orthogonal rotation of the perpendicular K,JK directions. Thus the real Hessian quadratic form decomposes orthogonally into the Abelian J component and the perpendicular (charged) components. The Hessian is complex-linear on the latter under their natural complex structure (rotation by pi/2). This is a classical local color decomposition, not a sector decomposition of the quantum transfer.

## 2. Remove the charged z component by infinitesimal gauge transformations

At the critical field, gauge invariance gives Hess S annihilating the gauge tangent space (Stage210). In right coordinates an infinitesimal vertex gauge omega has edge tangent
    (D omega)_e=Ad_(U_e^-1) omega_x - omega_y,  e=(x,y).
On charged z components at each fixed (x,y) this is the operator
    D_z omega(z)=Ad_(Z^-1) omega(z)-omega(z+1).
Identify the perpendicular plane with C so Ad_Z acts by exp(2i alpha/Lz). On the periodic z Fourier modes its eigenvalues, up to a unit modulus factor, have squared magnitudes
    delta_j=4 sin²((alpha+pi j)/Lz), j=0,...,Lz-1.
Their minimum is
    delta=4 sin²(dist(alpha,pi Z)/Lz).
If alpha is not in pi Z this operator is invertible on charged periodic vertex fields, separately at every transverse base. Given any charged tangent v, choose a unique charged omega such that v-D omega has z component zero. This subtraction leaves the Hessian quadratic form unchanged, since all gauge tangents lie in its kernel. It is an algebraic axial representative for TANGENT vectors, not an asserted global nonlinear axial gauge.

Thus the sign of the entire charged Hessian is determined by its restriction to charged tangents v_z=0, with arbitrary v_x,v_y. If this restriction is positive definite, the kernel of the entire charged Hessian is exactly the charged gauge tangent subspace. This implication does not compare the original tangent norm to the axial representative norm. In particular any axial lower below is NOT automatically a lower of that size on the full product-metric normal Hessian.

## 3. Exact charged Hessian on the axial representative

Let H_xy be the Hessian of the sum of xy defects in ONE periodic xy plane, acting on its x,y right tangent components only. It is the same at every z because the reference U_x,U_y do not depend on z. Restrict it to perpendicular charged components. For the other plaquettes the background holonomy is I. If v_z=0, direct expansion of the xz face gives its second variation
    |v_x(x,y,z)-Ad_Z v_x(x,y,z+1)|²,
and likewise for yz. To verify the first identity write its trace, up to conjugation by U_x, as Re[exp(t v_x(z)) Z exp(-t v_x(z+1)) Z^-1]. The linear variation is imaginary, and the negative scalar second derivative is exactly the displayed squared difference. There is no small-angle approximation or cross term between x and y from these vertical faces.

Consequently on charged axial representatives the exact quadratic form is
    sum_z <v_xy(z), H_xy v_xy(z)>
      +sum_(z,e in xy) |v_e(z)-Ad_Z v_e(z+1)|².             (1)
The complex Fourier transform along z diagonalizes the last term as delta_j, while H_xy is complex-linear by global subgroup symmetry. If lambda_xy is the least charged eigenvalue of the planar Hessian, the least Rayleigh quotient on this restricted axial space is EXACTLY lambda_xy+delta (the tensor eigenvectors attain it). In particular for noncentral z holonomy:
    entire charged Hessian is nonnegative iff lambda_xy+delta>=0,
    it is positive definite modulo charged gauge directions iff lambda_xy+delta>0.
The Abelian Hessian is sum_p cos(theta_p)|(d_1 v)_p|², hence nonnegative under the stated angle condition, with kernel equal to closed real one-cochains. At equality the charged axial form has an additional nullspace, and no claim of a local minimum is made. For central z holonomy the axial elimination argument fails because D_z has kernel; the statement is not extended to that case.

## 4. A rigorous sufficient stable nonflat regime

Use Stage52's exact transported-insertion Hessian identity on an xy plaquette with real trace cos theta>0:
    Hess e_p(v,v)=cos(theta)|sum_i x_i|²
                    - Re[U_p sum_(i<j)[x_i,x_j]].
The second term in absolute value is <=3|sin theta| sum_(e in p)|v_e|², since [x,y]=2x cross y and 2ab<=a²+b². Each x,y link belongs to exactly TWO xy faces, so for the planar Hessian
    lambda_xy >= -6 |sin theta|.
Therefore a sufficient strict positivity condition on charged axial representatives is
    delta > 6 |sin theta|.                                (2)
The margin delta-6|sin theta| is independent of c_x,c_y and of the unknown exact planar spectrum. It is a sufficient condition, not a sharp stability boundary. If (2) fails it proves neither stability nor instability.

We now show that (2) yields actual local minima, not merely a nonnegative Hessian. Vary the three constant subgroup phases and act by arbitrary periodic vertex gauges. This gives a smooth family of critical fields with the same constant plaquette scalar traces and the same action S0. At the reference, the tangent space to this family comprises all gauge tangents plus the three independent constant Abelian one-cochains. It is exactly the full Hessian kernel: on Abelian tangents the positive weighted curl squared has kernel the closed cochains, namely gradients plus the three harmonic constant modes by the Fourier cochain argument of Stage213; on charged tangents section2 and (2) identify the kernel precisely with gauge tangents. The gauge stabilizer is a common U(1): any gauge stabilizing the field is covariantly constant, determined by its value at a root, and must commute with the noncentral based flux holonomy. Conversely all common subgroup rotations stabilize the representative. Hence the orbit dimension is 3V-1, and its tangent together with the three independent harmonic variations has dimension 3V+2. The same rank holds for nearby toron parameters, because the plaquettes and noncentral flux are unchanged, and the subgroup stabilizer is the same. The strict condition (2) persists in an open interval of alpha.

For clarity a local embedded critical submanifold can be constructed by using a gauge-coordinate complement to the one-dimensional stabilizer near the identity, together with the three small toron variations. Its differential is injective at the reference; by the finite-dimensional immersion chart theorem, a sufficiently small parameter neighborhood has an embedded image. The tangent at every point of that image near the reference equals the Hessian kernel by the preceding argument and gauge isometry. The Hessian is strictly positive on the orthogonal normal complement at the reference, with a positive minimum eigenvalue at this FIXED finite lattice (no numerical value for that normal lower is claimed). By continuity, in a small normal coordinate neighborhood of this embedded critical manifold the normal Hessian remains positive. Taylor expansion in the normal coordinate, starting at its critical point on the manifold, gives
    S(U) >= S0 + c ||normal(U)||²
with c>0 in a sufficiently small neighborhood. This proves an actual nonflat local minimum and a local Morse-Bott critical manifold. No comparison to the global minimum S=0 is implied.

There is an open set of initial conditions at the fixed lattice whose long flow converges to nonflat fields in this manifold. Indeed in a small tubular coordinate patch the same positive normal Hessian and smooth metric give S-S0 comparable to squared normal distance and ||grad S||>=c' sqrt(S-S0). One may obtain the latter directly by differentiating in the normal coordinate and using uniform equivalence of the local metric and the Euclidean one. The dissipation identity then bounds the length before exiting the patch by 2 sqrt(S(U_0)-S0)/c'. Choose initial data sufficiently close to the reference that this length is less than the distance to the patch boundary. The path cannot exit, the energy excess decreases exponentially in the fixed-lattice local bound, and finite remaining length gives a limit on the local critical submanifold. This is also the elementary Morse-Bott special case of the Stage212 analytic convergence argument. The open set has strictly positive product Haar probability. The true Wilson slice law and the conditional law at any finite temporal exterior have strictly positive densities, so the set also has positive probability there. No lower uniform in beta or the periods is established.

## 5. Explicit minimal-flux family at fixed aspect ratio

Choose Lx=Ly=L=4l, Lz=l, l>=4, n=1, alpha=pi/2, and any c_x,c_y. Then theta=2pi/L²<pi/3, and
    delta=4 sin²(pi/(2l)) >=4/l²=64/L²
using sin x>=2x/pi on [0,pi/2]. Since 6 sin theta<=6 theta=12pi/L²,
    delta-6|sin theta| >=(64-12pi)/L² >=184/(7L²)>0
using pi<=22/7. This includes the smallest nonzero quantized xy flux n=1; it is not a large-flux box-fit construction. It supplies explicit exact nonflat local minima at every such lattice size. In units a with L a fixed, the plaquette angle theta/a² is nonzero and constant and the aspect ratios are fixed. The sign of the axial stability margin persists on this sequence, although the actual local basin sizes and the normal Hessian lower have not been estimated on it. The classical action along the sequence is not asserted to be the renormalized quantum energy.

The example is compatible with Stage214: the localization condition there cannot be met for this family with a short z direction. It does NOT settle the smallest flux on cubic tori, or the general mixed-curvature case. It establishes that arbitrary global holonomies cannot be disregarded in a general stability classification.

## 6. Consequence and research decision

Stage212 excluded strict saddle limits at fixed lattice. The present example proves that even complete strict-saddle avoidance does not imply almost-sure convergence of spatial Wilson gradient flow to flat configurations. At the specified finite lattices there is an open basin of nonflat local minima with positive probability under the original Wilson measure. Along the fixed-aspect-ratio sequence, the physical curvature of the exact minima is nonzero. The basin probability in the joint weak-coupling growing-volume limit may go to zero, remain nonzero, or require other estimates; this stage does not determine it. No estimate for its probability at time t of order a^-2 is supplied.

A successful physical RG map must retain or control these and other possible long-distance variables in the actual interacting law, rather than assuming deterministic flow makes all configurations flat. It must still provide full low-band observability and a collective centered contraction. Classical Hessian positivity or negativity is not the physical transfer mass. The Stage206/207 stop rule remains: do not continue a general classical classification as a substitute for an independent quantum spectral mechanism. No independent scale law, uniform RG entrance, retained spectral bridge, physical gap, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six global continuum gates remain open. Independent analytic review required.

## 7. Implementation

continuum-rg-holonomy-stabilized-flux.mjs takes a nonzero pure xy flux integer, periods and a rational alpha/pi. It uses 3<=pi<=22/7, |sin theta|<=|theta| and sin x>=2x/pi to compute a safe sufficient margin. With d=dist(alpha/pi,Z) in [0,1/2], the twist lower is 16 d²/Lz². A false certificate is not a stability classification. The finite diagnostics compare the vertical-face Hessian to independent exact rational quaternion product jets, verify the flux seams, and test the minimal-flux family and scope. No actual numerical Wilson spectrum, vacuum integration, basin measure or independent analytic proof verification.
