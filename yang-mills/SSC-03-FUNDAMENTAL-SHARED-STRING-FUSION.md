# SSC-03 — fundamental shared-string fusion and necessary intermediate spectral leakage

Baseline 95183a19b5f6fbd34189256423765b1eda764145, 2026-12-09. The remote branch advanced by a merge since 5d277f2f; preserve that merge and the accompanying PHYS survey/proofs. Follow SSC-03-HIGH-SPIN-LOW-WINDOW-SELECTION.md, but now use FUNDAMENTAL insertions, not a growing representation. Derive a vacuum-normalized two-end operator estimate for bare loops and a coherent fusion estimate for two loops with a long common segment. The surviving spin-zero channel has a nonvanishing coefficient even though the two individual loop compressions disappear. This demonstrates that early projection onto the physical low-energy window can destroy actual fusion. It is not a collective infrared lower or a mass-gap proof.

## 1. Exact two-end bridge comparison

Use the actual positive raw temporal-gauge Wilson transfer T_raw=M_b K M_b on normalized spatial product Haar, with b=exp[(beta/2) sum_spatial p Re U_p], beta>0, spatial periods at least four. Its top eigenfunction is strictly positive and gauge invariant, so A=T_raw/lambda_0 has raw operator norm one as well as physical norm one. Write E=E_tau for its physical spectral projection onto [tau,1], 0<tau<=1, including the vacuum. On its range A is invertible with inverse norm at most tau^(-1). Gauge-invariant multiplication operators are denoted by their multiplication functions where no ambiguity arises.

For a bounded function F(y), A M_F A has kernel
    integral A(x,y) F(y) A(y,z) dy.
Divide the integrand's positive weight by A^2(x,z) to get the actual middle-slice Wilson conditional law given endpoints x,z. At these fixed endpoints its density is proportional to
    b(y)^2 exp[beta sum_e (x_e dot y_e + y_e dot z_e)].
This is the original stationary bridge (the vacuum endpoint factors cancel when conditioned), not a change of signed spin-foam amplitudes. Suppose |E[F(Y)|x,z]|<=epsilon uniformly. Then
    |(A M_F A)(x,z)| <= epsilon A^2(x,z).
Taking absolute values inside the operator integral and using ||A^2||=1 gives ||A M_F A||<=epsilon. Since E commutes with A and A has a bounded inverse on E, we have
    ||E M_F E|| <= epsilon/tau^2.                       (1)
The same proof applies to two distinct incoming and outgoing windows, with denominator tau_in*tau_out. Positivity is used only for the original raw kernel. Neither signed spin-network matrix elements nor F are presumed nonnegative. The estimate is an operator norm on the entire physical window, not a vacuum expectation or a fixed pair of eigenvectors.

## 2. Conditional path harmonic contraction

Let alpha be a deterministic spatial path from u to v. Select k>=1 distinct underlying links S each appearing exactly once in alpha (allow inverse orientation), no two sharing an elementary spatial plaquette. Reveal all middle-slice links outside S as well as the two endpoints. The unrevealed link variables are independent tilted Haar quaternions with fields H_e<=6 beta by the actual conditional Wilson density (four spatial plaquettes and two temporal products). There is no assumption of unconditional independence of path variables.

Use the central tilted-Haar harmonic eigenvalues inherited from BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md: on S^3 degree l the normalized convolution eigenvalue is I_(l+1)(H)/I_1(H), with value zero for l>0 at H=0. For the degree-one and degree-two spaces these are nonnegative and at most
    r=4 beta/(4 beta+1)<1.
Indeed integer-order monotonicity of the modified Bessel functions bounds both by I_2/I_1, and 3 E_H cos(theta)=H E_H sin^2(theta)<=2H(1-E_H cos(theta)) gives the stated bound. These classical facts are inherited; no originality claim.

Given the revealed exterior, the path holonomy q_alpha is a product of the independent selected quaternions (or inverses) with fixed interleaved factors. Every tilted quaternion is a left translate of a central one; fixed multiplication and inversion are orthogonal transformations of S^3 preserving harmonic degree and the sup norm. Consequently for a function G on SU(2) consisting entirely of spherical harmonics of degree l=1 or 2,
    |E[G(q_alpha)|revealed]| <= r^k ||G||_infty.         (2)
To verify the multiplication of factors, integrate the selected variables one by one. For a fixed value of all others, the map from the chosen quaternion to the argument of G is left/right multiplication, possibly followed by inversion; it preserves the harmonic subspace. Integration against its tilted law replaces the quaternion by the tilt mode and multiplies by its central harmonic eigenvalue. The remaining function of the other links is still a harmonic of the same degree in each singly occurring variable. Repeat k times. The constants can be improved by using the product of the individual eigenvalues. We use r^k uniformly.

Let B be the holonomy of a return path from v to u that avoids all selected links. Define w_B=t(q_alpha B), t(q)=Re q=Tr_fund(q)/2. This is a gauge-invariant fundamental Wilson loop. Conditional on the exterior B is fixed; w_B is degree one in q_alpha with sup norm one. Apply (2), then average the revealed exterior conditional on x,z and use (1):
    ||E w_B E|| <= min(1,r^k/tau^2).                  (3)
Thus the long-bare-loop perimeter suppression extends to ALL matrix elements in the low-energy window, even between excited states. The earlier BP note treated P acting on a loop function as a state generated from the vacuum; (3) is a multiplication-operator compression, a distinct statement. No growing inserted spin is required.

## 3. Shared fundamental strings and the coherent spin-zero channel

Take a second return path C from v to u, also avoiding S. B and C may overlap each other or the unselected part of alpha. All three are deterministic paths with the stated endpoint and multiplicity conditions. Define w_C=t(q_alpha C), and v_BC=t(B C^(-1)), the trace of the closed contour from v with the shared path canceled. At fixed exterior, in real quaternion coordinates put b0=B^(-1), c0=C^(-1), both unit vectors in R^4. Then
    w_B w_C=(q_alpha dot b0)(q_alpha dot c0).
The normalized Haar second moment of q is I_4/4. Hence the degree-zero part in q_alpha is
    h_BC=(b0 dot c0)/4=v_BC/4.
The remainder is a homogeneous traceless quadratic on S^3, i.e. degree-two spherical harmonics, which is the adjoint/spin-one channel in 1/2 tensor 1/2=0 plus 1. Its sup norm is at most 3/4: for s=b0 dot c0, the symmetric quadratic matrix (b0 c0^T+c0 b0^T)/2 has extreme nonzero eigenvalues (s+1)/2 and (s-1)/2; subtract s/4 from its quadratic value on the unit sphere. Both resulting extreme magnitudes are <=3/4, also in the collinear cases by continuity. The constant term h_BC is independent of every selected link.

Apply (2) to this remainder, with B,C fixed by the revealed variables. Average over those variables conditional on the endpoints and apply (1) to F=w_B w_C-v_BC/4. This yields
    ||E (w_B w_C-v_BC/4) E|| <= 3 r^k/(4 tau^2).       (4)
This is a coherent, vacuum-normalized two-string fusion formula in operator norm, not an assertion that individual spin-foam signs are positive. The usual Mandelstam trace relation is pointwise exact even before averaging; the new estimate here quantifies suppression of the adjoint remainder after the ACTUAL transfer smoothing, uniformly over the physical spectral window and with no ambient-volume factor. The coefficient 1/4 is for normalized fundamental traces; for unnormalized traces both sides must be rescaled consistently.

Since
    E w_B w_C E=(E w_B E)(E w_C E)+E w_B(I-E)w_C E,
(3)-(4) give
    ||E w_B(I-E)w_C E-(1/4) E v_BC E||
       <= 3 r^k/(4 tau^2)+r^(2k)/tau^4.               (5)
In particular the fusion of long overlapping fundamental loops cannot in general be obtained by multiplying their individually compressed low-energy operators.

For C=B the residual contour is the identity. Then v_BB=1 and (5) gives the all-window leakage bound for every g in ran E:
    ||(I-E)w_B g||^2
       >= [1/4-3 r^k/(4 tau^2)-r^(2k)/tau^4] ||g||^2. (6)
If the coefficient is negative, use the trivial nonnegative lower. In this case the difference of the two operators in the norm estimate is selfadjoint and E w_B(I-E)w_B E is positive, which justifies (6). Centering w_B by its actual vacuum mean does not change the intermediate complement in (5)-(6), since E(I-E)=0. Thus the obstruction persists for connected loop operators. For B and C differing only by a small detour (e.g. rerouting one link around an elementary plaquette), the residual v_BC can be that small plaquette trace up to orientation and conjugation, not merely a constant. In the actual vacuum its expectation tends to one under the inherited bounded-entropy defect estimate at weak coupling (PROOF-53.md). This last statement uses that estimate with its own hypotheses; it is not needed for (4)-(6). No positive lower on the centered, nonconstant compression of v_BC is inferred.

There is also a coherent many-loop variant with no explicit number-of-loops loss. For a finite family of return paths B_i avoiding S, fixed complex coefficients alpha_i, put W=sum_i alpha_i w_B_i and
    H=(1/4)|sum_i alpha_i B_i^(-1)|^2
      =(1/4) sum_(i,j) conjugate(alpha_i) alpha_j t(B_i B_j^(-1)).
Here the norm is the Hermitian norm of a complexified real four-vector; H is a nonnegative gauge-invariant function. For fixed exterior, |W|^2 has Haar constant part H and degree-two remainder of sup norm <=3H, since 0<=|W|^2<=4H. The degree-one bound gives |E W|<=2 r^k sqrt(H), while the degree-two bound gives |E(|W|^2-H)|<=3r^k H on that fiber. Applying (1) with global sup norms therefore gives
    ||E W E|| <= 2 r^k sqrt(||H||_infty)/tau^2,
    ||E (|W|^2-H) E|| <= 3 r^k ||H||_infty/tau^2.      (7)
These bounds are uniform in the number of return paths in terms of their actual common-trunk Gram function H. They do not prove a uniform estimate of H in the coefficient Euclidean norm; cancellations and long-range correlations are not assumed away. No global summation over trunks with different private sets has been justified.

## 4. Physical scaling and decision

For a path segment of fixed nonzero physical length with no repeated underlying links, select at least ceil(length_in_links/13) links by the spatial plaquette conflict-graph coloring. Along a logarithmic coupling trajectory beta=O(log(1/a)) and a fixed energy window tau=exp(-a Emax), k grows at order 1/a, and
    r^k<=exp[-k/(4 beta+1)] ->0.
The fundamental compression in (3) therefore vanishes while the fusion contribution in (5) retains the spin-zero channel. Equation (6) has asymptotic lower 1/4 on the squared leakage norm of every unit incoming window state, including the true vacuum, at those geometries. This is ultraviolet perimeter noise and virtual intermediate propagation, NOT a proof of an infrared mass or an effective confining string tension. It also shows why projecting to a low-energy sector first and treating the resulting loop multiplication as a closed algebra is invalid. The same kind of fusion phenomenon can occur with Abelian conjugate charges; this result alone does not pass the stronger massless-singlet filter. In particular no dynamical time propagator is inserted in the complement in (5), and the estimate is not a lower of physical transition rates or a virtual-energy denominator bound.

Next concrete target: derive a controlled effective interaction retaining the intermediate complement with the actual transfer weights (or prove a relative estimate for genuinely local/renormalized fused loops); show that its connected collective form controls nonvacuum infrared states, not just the identity term or selected short loops. Do not iterate bare perimeter suppression as a mass mechanism. SSC-03, SSC-04 through SSC-07 and BP-03 remain open. No historical continuum gate closure or Yang-Mills mass gap.

Prior art: the classical SU(2) Mandelstam trace identity is documented in Foundations of Wilson Lines and Loops: From Basic Concepts to Gauge Field Reconstruction, DOI 10.1002/prop.70156, section 7.6.1 (public indexed text inspected); the familiar perimeter bound for Wilson loop expectation is Simon and Yaffe, Phys. Lett. B 115 (1982), 145–147, DOI 10.1016/0370-2693(82)90815-2 (publisher abstract inspected). Peter-Weyl harmonic coefficients and the tilted-Haar bound are inherited from BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md. These standard ingredients, the trace identity and the Clebsch-Gordan decomposition are not originality claims. The candidate technical extension is the vacuum-relative two-end operator bound for fundamental insertions, the common-trunk fusion estimate (4), the necessary intermediate-complement estimate (5)-(6), and the many-loop Gram variant (7). The preliminary literature check does not establish priority; independent correctness and novelty review remain open.

Diagnostics actually run in Python with NumPy and SciPy: 11 radial tilted-Haar quadrature checks of first and second harmonic factors for H in {0,.001,.1,1,3,6,12,24,64,128,512}, 264 random unit-quaternion checks of the exact spin-zero/spin-one decomposition and its sup norm bound, 240 finite weighted positive symmetric kernel spectral-window checks of (1). All passed, maximum moment identity error 4.44e-16; maximum checked compression/bound ratio .8098776152. These are control distributions and finite kernels, not Wilson simulations or computations of its mass gap. The reproducible script ssc-fundamental-fusion-check.py is included; full repository suite not run. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
