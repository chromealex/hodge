# Stage 187 — qualitative radial completeness versus quantitative horizontal frame obstruction

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, exact latent measure and physical channel J of Stage183, adaptive directions of Stage186. Establish qualitative separation on the actual range of J without a physical gap assumption, and prove that the radial and elementary plaquette gradients do not supply a uniform pointwise horizontal frame lower, even for smooth center-even invariant observables. These two statements concern different notions of completeness. No weak-coupling mass gap or continuum construction. Independent analytic review required.

## 1. Exact range of the physical channel and analytic uniqueness

Use Stage183 notation on X=(S^3)^M, M=3V spatial links, b=w h from the actual interacting vacuum, mu=h² Haar, and Z(xi)=integral b(U) exp(sqrt(beta) xi dot U) dHaar. For any physical f in L2(mu),
    g(xi)=Jf(xi)=N_f(xi)/Z(xi),
    N_f(xi)=integral f(U)b(U) exp(sqrt(beta) xi dot U) dHaar.
At a fixed finite lattice h is strictly positive and continuous on compact X, and w is positive bounded. Thus f b is integrable (write f h times w, apply Cauchy-Schwarz). The numerator and denominator extend to entire functions of the complexified ambient coordinates by the compact support of U and domination on compact parameter sets. Z is strictly positive on real xi, so g is real analytic there, including at the origin. No claim of a uniform analytic radius for 1/Z in complex xi is made.

Consider the Stage186 radial field v with all weights w_e=1/sqrt(M),
    v_e(xi)=xi_e/[sqrt(M) sqrt(1+|xi_e|²)].
It is smooth, gauge covariant, horizontal, bounded-dependency with d=4 and k=1. Suppose its response v dot grad g vanishes nu-almost everywhere. The actual latent density is everywhere strictly positive and the response continuous, so it vanishes everywhere. Follow the negative flow dx_e/dt=-v_e(x). At finite initial xi each component norm decreases, and its limit must be zero: a positive limiting norm would force a strictly negative derivative bounded away from zero. The smooth bounded vector field gives global flow, with every coordinate tending to zero. Along the flow g is constant by the chain rule. Continuity at zero implies g(xi)=g(0) for EVERY xi. The same implication holds for complex f.

If Jf=c identically, the entire transform of (f-c)b vanishes for all real xi. Differentiating at zero gives all ordinary polynomial moments zero (beta>0). Real coordinate polynomials separate points of X and contain constants, and hence are uniformly dense in continuous functions on X by Stone-Weierstrass. The finite signed or complex measure (f-c)b Haar is consequently zero, and b>0 gives f=c mu-almost everywhere. In particular J is injective at beta>0. We have proved
    v dot grad Jf=0 in L2(nu)  =>  f is constant.           (1)
This is qualitative completeness on the ACTUAL physical channel range with no assumption about the spectrum of P. It is not a quantitative coercivity bound: a positive quadratic form with trivial centered kernel need not have a positive uniform lower on unit vectors. In particular the flow toward xi=0 runs into a region whose latent density need not be appreciable. The Stage186 upper bound on this response cannot be inverted using (1) alone.

## 2. Pointwise dimension obstruction to a horizontal frame

Let A_g be the skew infinitesimal generator of a vertex gauge acting on the 4M ambient coordinates. At xi define the horizontal space H_xi as the orthogonal complement of the orbit tangent spanned by A_g xi. The vertex gauge group has dimension 3V, so
    dim H_xi >= 4M-3V=9V
at every xi, with equality at points with discrete stabilizer. No quotient smoothness is assumed at singular points.

The Stage186 direction family consists of independent radial weights on M links, and arbitrary fixed coefficients of the 3V elementary spatial plaquette gradients of the regularized variables a_e=xi_e/sqrt(1+|xi_e|²). Its pointwise span has dimension at most M+3V=6V, even if the coefficients are allowed to depend on xi for the purpose of testing span. All generators are horizontal. Therefore its orthogonal complement inside H_xi has dimension at least 3V. This is a linear algebra obstruction to an ambient horizontal frame estimate. It is not by itself a proof that every vector in that complement is a gradient of a global invariant observable at a singular orbit.

At regular points, however, such gradients exist locally. To see the regular situation explicitly, restrict to xi_e!=0, use polar coordinates xi_e=r_e U_e with r_e>0, and a fixed spanning tree gauge as in Stage23. The residual variables are r_e and M-V+1 rooted SU(2) holonomies up to common conjugation. When two imaginary parts of the rooted holonomies are linearly independent the residual stabilizer is just the center, and those two imaginary vectors define a smooth oriented orthonormal frame via Gram-Schmidt. This gives local smooth quotient coordinates and every horizontal covector is the differential of a local invariant smooth function there. Equivalently a tubular neighborhood of a free orbit modulo its finite center gives the same conclusion. Such regular configurations form an open nonempty subset. To make a global smooth invariant test with the prescribed differential, multiply a local quotient coordinate by a smooth cutoff supported inside the quotient chart and equal to one near the point. A center-even test can also be constructed at points where no nontrivial spatial seam transformation fixes the orbit: choose disjoint quotient neighborhoods of the finite seam translates and average the cutoff test over the finite group, scaling its differential back at the chosen point. Such points exist, for example choose nonzero traces for the three fundamental winding holonomies and a noncommuting pair of rooted holonomies; these are compatible open conditions, since seam flips negate the corresponding nonzero winding trace. The dimension obstruction therefore is not confined to gauge-dependent tests or only to center-odd functions.

## 3. Explicit neutral witness at an exactly flat angular background

Here is a direct quantitative pointwise obstruction without relying on general quotient coordinates. Choose periodic longitudinal x length L>=4 and transverse area A, with V=LA. Let I be the real unit quaternion and J_0 a unit imaginary quaternion. Fix a positive ambient radius R and put
    xi_e=R exp(J_0 theta/L) for every positive x link,
    xi_e=R I for the remaining directions,
where theta=pi/4. The unit angular field is exactly flat because all link values are constant commuting in space, but its x winding holonomy is exp(J_0 theta). Along the smooth one-parameter family changing theta, every elementary angular plaquette is I, all link radii stay R, and every regularized elementary plaquette scalar F_p of Stage186 is the same constant (R/sqrt(1+R²))^4. Therefore all radial and elementary plaquette differentials vanish along this family.

The normalized tangent at this point is the vector a with components
    a_e=J_0 exp(J_0 theta/L)/sqrt(V) on positive x links,
    a_e=0 otherwise.
Its ambient norm is one. It is horizontal: a gauge tangent at positive edge (u,v) is X_u xi_e-xi_e X_v for arbitrary imaginary X_u,X_v. Pairing with a_e gives R/sqrt(V) times the J_0 component of X_u-X_v, by bi-invariance of quaternion inner product and commutation of J_0 with exp(J_0 theta/L). Summing over all x edges telescopes by periodicity. Radial and every plaquette gradient are perpendicular to a, as just shown by the explicit family.

Consider a single straight x winding line and the globally smooth invariant observable
    F_w(xi)=[Re product_(e in that line) a(xi_e)]²,
where a(x)=x/sqrt(1+|x|²) is the same regularization as Stage186. The product transforms by conjugation at its base. Squaring makes it even under every spatial center seam transformation. At the specified background,
    F_w=(R/sqrt(1+R²))^(2L) cos²(theta).
The norm of the tangent of the theta family is R sqrt(V)/L, so its derivative in the unit direction a is
    a dot grad F_w = -[L/(R sqrt(V))] (R/sqrt(1+R²))^(2L)
at theta=pi/4. In particular its squared magnitude is
    (L/(R² A)) [R²/(1+R²)]^(2L) > 0.                   (2)
This gives an actual smooth center-even invariant covector with nonzero response in a missing horizontal direction. The ambient latent density of Stage183 is positive around this configuration, so the geometry is not excluded by its support. We make no claim of a uniform probability for its neighborhoods, or that F_w itself belongs to the range of J.

For an even sharper frame failure at this specific background, differentiating any regularized plaquette scalar in an angular direction gives zero: its unit angular product is I, and the derivative of the real part along a curve on the unit sphere at I vanishes. Hence all elementary plaquette gradients at this background are radial. The winding test F_w has nonzero angular gradient, and its angular component is orthogonal to the entire local family. This is a statement about pointwise covector reconstruction, not about the integrated energy of F_w. By continuity, a positive uniform pointwise lower frame bound on the full horizontal space cannot hold even almost everywhere under nu (the tangent spaces need not be continuous at the flat orbit; the dimension argument on the regular open set independently gives failure). No physical mass upper follows.

## 4. Consequences and the next obligation

Equations (1) and (2) are compatible. Exact analytic uniqueness of Jf makes the common nullspace of the radial family trivial on the centered channel range, but does not yield a quantitative lower for a near-null state. Pointwise reconstruction of all invariant gradients from elementary plaquette and radial gradients is actually false, including neutral observables. It would be invalid to combine the Stage186 upper estimate with qualitative uniqueness and conclude a cutoff-independent physical gap. Nor can a pointwise frame inequality on the full horizontal bundle be supplied by these families just by improving their constants or taking more coefficient combinations.

The unresolved question is a quantitative estimate on the actual channel RANGE, potentially using the analytic structure, global invariant directions and the actual latent distribution together. Alternatively one needs the collective invariant covariance-weighted Poincare estimate of Stage183, or an independent physical correlation bound at finite physical separation. No such inequality is obtained here. The exact kernel statement is new qualitative information, not a proof of a physical mass lower, and the geometry rules out one naive sufficient approach rather than all approaches. All six Stage153 continuum gates remain open, including independent scale and continuum construction. No all-group extension, novelty claim or formal proof verification. Independent analytic review required.

## 5. Implementation

continuum-horizontal-completeness.mjs computes exact dimension counts and the rational squared response (2) for supplied integer geometry and rational R. It checks commuting-quaternion flatness and tangent orthogonality using exact rational quaternion algebra and a finite Euler-monomial diagnostic illustrating radial uniqueness. The actual analytic argument is section1, not the finite diagnostic. No Wilson integral, actual latent spectrum, or independent analytic proof verification is performed.
