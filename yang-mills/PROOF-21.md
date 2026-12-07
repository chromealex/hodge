# Stage 21 — local nonlinear divergence gauge and the Faddeev–Popov / Haar Jacobian

Scope: pure SU(2) on a finite OPEN rectangular four-dimensional lattice with vertex extents L_i>=2, open positive links, normalized product Haar. This is a local coordinate theorem near the trivial orbit, with explicit volume-dependent radii. We choose the Euclidean lattice Landau-type condition d0* Im(U)=0 (often called the lattice divergence/Coulomb-type condition; all four directions are included here). It is NOT the principal-log condition d0* log(U)=0, nor a global gauge section or a temporal-gauge construction. The proof does not identify a physical mass gap. No novelty or Lean verification claim.

## 1. Quantitative local gauge existence

Use real quaternion multiplication and write a unit link U_e=c_e+X_e, with scalar c and imaginary vector X in R^3. An open oriented edge e=(x,y) has d0 omega_e=omega_y-omega_x. The adjoint d0* is the signed incidence sum (minus at x, plus at y). The scalar vertex Laplacian D=d0*d0 has kernel constants, and on mean-zero vertex fields its least eigenvalue is 4 sin^2(pi/(2 L)), L=max L_i, by the tensor path spectrum of Stage 20. Use the elementary rational lower bound ell=4/L^2. The operator norms of d0 and d0* are <=4: the maximum vertex degree is eight, and sum_edges |v_y-v_x|^2<=2 sum_edges (|v_x|^2+|v_y|^2)<=16 ||v||^2. Likewise the edge map v -> (v_x+v_y) has norm <=4. These facts apply componentwise to real three-color fields.

Let W be the mean-zero real vertex algebra space with counting L2 norm. Define g_x(omega)=exp(omega_x) for imaginary quaternions omega in W, and
    F(omega)=-d0* Im(g(omega).U).
Its values are in W because the sum of an incidence divergence is zero. At U=1, omega=0 the derivative is D on W. For max_e ||U_e-1||<=u and ||omega||_2<=r, the product derivative of exp(omega_x) U_e exp(-omega_y) differs from v_x-v_y by at most
    (u+|omega_x|+|omega_y|)(|v_x|+|v_y|).
Indeed D exp at imaginary omega has norm <=1 as a map on imaginary directions, and its difference from D exp(0) is <=|omega| by the second derivative integral bound of Stage 20. Also ||exp(omega)-1||<=|omega|. Expand the two product-rule terms, compare each to its value at identity, and use unit multiplication and the triangle inequality. Taking the imaginary part is norm nonincreasing. The edge plus-map norm bound just proved, followed by ||d0*||<=4, yields
    ||DF(omega)-D|| <=16(u+2r).
Furthermore ||F(0)||<=4 sqrt(E) u, where E is the number of open positive links. Let C=ceil sqrt(E), r=ell/128 and consider on W the map G(omega)=omega-D^-1 F(omega). If
    q=16(u+2r)/ell <=1/2,
    z=4 C u/ell <=r/2,
then G is a contraction on the closed ball ||omega||<=r and maps it into itself: its derivative norm is <=q there and ||G(0)||<=z. Both inequalities hold whenever
    u <= min(ell/64, ell^2/(1024 C)).
By the contraction mapping theorem there exists a unique fixed point omega in THIS ball, satisfying F(omega)=0 and ||omega||<=z/(1-q). This is uniqueness of the mean-zero exponential parameter within the certified ball, not a proof of global gauge uniqueness. The transformed links obey
    ||U'_e-1|| <= u+2||omega|| <= t=u+2z/(1-q)
by unit quaternion product telescoping. In the certified region t<=ell/32<=1/32 (ell<=1), so all transformed scalars are positive. Constant global color rotations preserve the slice; they are not included among the mean-zero parameters. All statements are local; other distant gauge copies are not excluded.

## 2. Faddeev–Popov operator on the slice

At a slice configuration U with d0*X=0, infinitesimal LEFT gauge variation exp(s v).U gives
    delta X_e=c_e(v_x-v_y)+(v_x+v_y) cross X_e.
This follows directly from quaternion multiplication of imaginary vectors, whose scalar part is minus the dot product and imaginary part is their cross product. The Faddeev–Popov operator for F=-d0*X is therefore
    M_U v=d0*[c_e d0 v_e-(v_x+v_y) cross X_e].
Here the notation d0 v_e means (d0 v)_e. M_U maps W to W. Constant v gives zero because d0*X=0. On this slice M_U is selfadjoint: the difference of the two cross-term bilinear forms with test fields phi,v is, up to sign,
    2 sum_e X_e dot (phi_y cross v_y-phi_x cross v_x)
       =2 sum_x (d0*X)_x dot (phi_x cross v_x)=0.
The c-weighted gradient term is manifestly symmetric.

Assume max_e ||U_e-1||<=t<1, so |X_e|<=t and 0<=1-c_e<=t^2/2 exactly by the unit-quaternion chord identity. For phi,v in W the cross bilinear term has absolute value at most
    t ||d0 phi|| ||(v_x+v_y)_e|| <=4t/sqrt(ell) ||d0 phi|| ||d0 v||.
Here ||v||<=ell^-1/2 ||d0 v||. Write D also for the three-color Laplacian restricted to W, and B=D^-1/2 M_U D^-1/2-I. The relative norm bound is
    ||B|| <= eta=t^2/2+2 L t,
using sqrt(ell)=2/L. In particular if eta<1 then M_U is positive definite on W, with
    (1-eta)D <= M_U <= (1+eta)D.
There is no claim of positivity everywhere on the nonlinear slice. At the output radius of section 1 the criterion always succeeds: t<=ell/32, so eta<=1/(2048)+1/(4 L)<1 for L>=2. The separate jacobian certificate uses the generally less restrictive eta condition.

The linear-in-X part of B has trace zero. In fact each edge contribution before the normalization is a scalar vertex matrix (incidence transpose times the endpoint-sum row) tensored with a three-color skew matrix v -> v cross X_e. Its color trace is zero. D^-1/2 is a scalar vertex matrix tensored with the color identity, so this remains true after normalization. The remaining c-1 part lies between -(t^2/2)I and 0 by its gradient quadratic form. Thus, for m=dim W=3(V-1),
    -m t^2/2 <= tr B <=0.
For each eigenvalue b of B, |b|<=eta<1 and
    b - b^2/[2(1-eta)] <= log(1+b) <= b
by the power series (sum absolute powers of degree >=2 bounded by the geometric series with coefficients <=1/2) and log(1+b)<=b. Summing gives
    -m[t^2/2+eta^2/(2(1-eta))] <= log(det_W M_U/det_W D) <=0.
This is quadratic in t for every fixed block and controls the actual finite-dimensional relative determinant, not merely its first derivative. Its constant grows with block size; it is not a uniform thermodynamic estimate.

## 3. Exact local Haar volume element in imaginary coordinates

On the positive hemisphere U=(sqrt(1-|X|^2),X), |X|<1, normalized SU(2) Haar is
    (2 pi^2)^-1 (1-|X|^2)^-1/2 d^3 X.
Indeed the graph of the square root has surface-area factor (1-|X|^2)^-1/2 and the unit three-sphere area is 2 pi^2. On the slice S=ker d0*, equip the imaginary link vectors with induced Euclidean measure. Parametrize nearby fields by (omega,X) -> exp(omega).U(X), with omega in W and X in S, near a slice point where the section-2 determinant is positive. The dimensions add up to 3E, and the derivative is invertible: in the orthogonal gradient complement ran(d0), use the isometric embedding d0 D^-1/2:W->ran(d0). The gauge derivative in imaginary coordinates, K_U v=delta X, has normal component
    (d0 D^-1/2)* K_U v = -D^-1/2 M_U v.
Slice-coordinate derivatives span S identically. Thus at omega=0 the absolute Euclidean determinant of this chart in imaginary coordinates is det_W M_U/sqrt(det_W D), irrespective of the tangential component of K_U. By the inverse function theorem a local diffeomorphism exists near each such point. We do not assert that a single product chart is injective on the entire slice or covers the entire group orbit.

Product Haar is gauge invariant. At nonzero omega within a sufficiently small local chart, pull the derivative back by the fixed inverse gauge g(omega)^-1. The group-coordinate tangent becomes the left-trivialized tangent v=g^-1 dg applied to the parameter variation (a smooth finite-dimensional map). Its mean-zero part contributes the same normal determinant as above; its constant part is tangential since uniform color conjugation preserves S. Thus the volume density in this chart separates as the preceding slice density times a factor J_g(omega)=|det(P_W (g^-1 dg)_omega)| depending only on omega, with J_g(0)=1 and positive near zero. This argument uses a local parametrization of gauge directions modulo constant rotations; W need not be a Lie subalgebra and no global quotient measure is assumed. The residual global rotations act on the slice, not on the removed coordinates.

Consequently, up to factors constant in X, the exact local gauge-fixed density relative to Euclidean slice coordinates has the Jacobian
    J(X)/J(0) = (det_W M_U / det_W D) product_e (1-|X_e|^2)^-1/2.
Multiplying by the gauge-invariant Wilson weight gives the local weighted density. This is the formula in the specified imaginary-coordinate chart, not a formula for the log-coordinate slice of Stage 20; converting between those charts requires additional analysis. No absolute determinant or global Gribov counting is claimed outside the certified neighborhood.

Since -log(1-t^2)<=t^2/(1-t^2) for t<1, the Haar contribution to log J is between 0 and E t^2/[2(1-t^2)]. Combining with section 2 yields the exact rationally certifiable interval
    -m[t^2/2+eta^2/(2(1-eta))] <= log(J(X)/J(0)) <= E t^2/[2(1-t^2)].
In particular the first-order trace cancellation is not lost by the Haar Jacobian. The bound is extensive and grows with L; it does not alone give a convex effective probability measure, a bound on Jacobian derivatives, or a gap for a fluctuation integration.

## 4. Entry from actual weak-coupling plaquette estimates

On the open rectangular block Stage 18's explicit axial tree yields, if all E-V+1 selected independent plaquettes have chord <=delta, an axial gauge with max open-link chord <=S delta, S=sum_(nu>0)(L_nu-1). The bound is also capped by two. Thus the fixed point theorem applies to that axial field whenever the corresponding input chord certificate succeeds, in particular for delta<=u_max/S. The new mean-zero gauge parameter is measured relative to the axial field, not the original unconstrained coordinates; the combined transformation remains a legal gauge transformation.

Embed the block in a surrounding periodic torus with all extents divisible by four as in Stage 19. Its unconditional one-plaquette bound is P(bad)<=exp(-R), where bad means chord>=delta and R is the Stage 19 certified rate. The union bound gives probability at most (E-V+1) exp(-R) for failure of the selected-face good event. For exact arithmetic exp(-R)<=2^-floor(R); an additional factor N=E-V+1 can be bounded by 2^ceil(log2 N), with probability capped at one. Thus the bad-event exponent is max(0,floor(R)-ceil(log2 N)). When the axial gauge certificate succeeds this proves a high-probability entry into a local gauge chart on that block, under the UNCONDITIONAL periodic Gibbs measure, with no arbitrary-exterior suppression assumption. It gives no joint gauge atlas, compatibility of different blocks, control of the free energy conditioned on bad regions, or infinite-volume chart. In particular the required input and plaquette radii decay rapidly with L, and the estimate can be vacuous even for large beta. It cannot be extrapolated to physical-scale blocks of exponential lattice diameter using only the preceding bounds.

## 5. Implementation and remaining proof obligations

All existence, Faddeev–Popov and local Jacobian inequality certificates use BigInt rational arithmetic and exact volume counts. The gauge norm uses the elementary scalar-gap lower bound, not the transverse one-form gap. The code includes a matrix-free mean-zero Poisson solve and fixed-point iteration on finite open lattices, a finite-difference check of the gauge derivative, and a dense determinant diagnostic in an orthonormal mean-zero basis for <=81 vertices. These diagnostics are floating point; they do not prove existence or a determinant enclosure. The theorem covers arbitrary finite extents with the stated hypotheses, independent of the diagnostic budgets. The conditional entry from Stage 19 uses its analytic probability bound, not a numerical sampling claim.

Next: perform controlled integration on local slices (including Jacobian derivatives and boundary terms), retain and estimate the exceptional sectors, and seek an actual multiscale bound for the full interacting low-energy transfer. Local positive Faddeev–Popov determinant, finite-volume gauge solvability and rare large plaquette defects do not imply a physical mass gap. No new unconditional physical-gap interval, infrared entrance, weak-coupling beta-function remainder theorem, continuum construction, or Millennium solution is established. All analytic arguments, including their dependence on earlier paper lemmas, require independent review and formal verification.

References: PROOF-18.md (open axial tree and selected plaquettes); PROOF-19.md (unconditional bad-field probabilities); PROOF-20.md (path spectrum and exponential derivative bound); standard finite-dimensional contraction mapping, local Faddeev–Popov change of variables, and inverse function theorem.
