# Stage 239 — Gaussian integration on growing Wilson cells with actual random boundaries

Baseline f969335e28ac1225f0b550a960eae6899a48ecec. Actual one-electric-bit twisted SU(2) Wilson law of Stage238 on compatible isotropic L^4 tori, L divisible by four, beta>=8. Use aligned closed cells of side b (b+1 vertices per coordinate), b divides L and 2<=b<=L/4, with all boundary links retained as in Stage87. Assume eta=Z_twist/Z_0>=eta0>0 and the Stage238 entropy factor B_ent<=B0. Establish a joint growing-cell estimate on the actual conditional interior measure and its boundary-dependent Gaussian integral. This is stronger than a deterministic local weak-field chart: it approximates the NORMALIZED conditional Gibbs law and the local free energy for typical ACTUAL boundary data, including the Haar factor. It is not a collective infrared estimate, a control of the full retained boundary marginal, or a physical-scale RG closure theorem. Independent review required.

## 1. Conditional factorization and a boundary-adapted exact tree gauge

By the original Stage87 geometry the conditional law of deleted interior links given the entire retained skeleton R factors into the original closed-cell integrals. Central twist signs do not alter this geometry. The cell action S_C includes only original faces that are not entirely on the boundary; a boundary-only face is independent of every deleted coordinate. The number of interior raw links m=4b(b-1)^3 is <=4b^4; the number of ALL faces in the closed cube is 6b^2(b+1)^2<=24b^4 for b>=2.

For each cell separately use a fixed Haar-preserving relocation of the temporal twist seam away from the cell, as in Stage238. This can be done because its temporal width is <=L/4. The retained boundary values are transformed by fixed signs, known from R. All corrected faces of this cell now have the ordinary Wilson form. This does not claim a single common seam-free transformation on the full torus. Local changes of variables are legitimate in each conditional integral and preserve their exact numerical values at the correspondingly transformed boundary data.

Choose the following fixed spanning tree T of the closed cube. Its boundary subtree T_B spans all boundary vertices using only boundary links; take a shortest-path tree rooted at the origin on that boundary graph. Every boundary vertex has a boundary path from the origin of length <=4b: if one coordinate is zero, use a monotone coordinate path on that face; otherwise some coordinate is b, first move along it to b and then move in the remaining coordinates with that coordinate fixed. Thus T_B paths have length <=4b. To attach the interior vertices, for each triple of strictly interior coordinates (x_2,x_3,x_4), use the direction-1 chain from x_1=0 through x_1=b-1, but not the last edge to x_1=b. These chains are disjoint except for their attachments to T_B and attach exactly (b-1)^4 interior vertices. The resulting tree T has root-to-vertex paths of length <=5b.

Fix the boundary gauge using its tree path products. At fixed boundary this gauge is determined before integrating any interior variable. The interior tree variables can then be removed by exactly fixing the interior tree links to I, using vertex transformations on interior vertices. As in Stage18, conditional on the original interior tree values the remaining non-tree interior links undergo fixed left/right translations, preserving independent Haar. The action is invariant under the interior gauge transformations; the tree variables integrate to one. In particular with n=m-(b-1)^4 the conditional law in the n remaining quaternion coordinates has exactly density proportional to exp(-beta S_C) against normalized Haar^n. There is no Faddeev-Popov determinant from this tree change. If desired the original raw coordinates are restored by independent Haar tree variables and inverse transformations. No global section of the torus or identification of distinct twist sectors is made.

## 2. A high-probability chart in this boundary-adapted gauge

Set delta=sqrt(K log(beta)/beta), with fixed K>0, and let G_C be the event that all corrected original faces of the closed cube have chord <=delta. With eta>=eta0 and B_ent<=B0, Stage238 section 3 and the union bound give
    Pr(G_C^c) <= p := min(1,24 b^4 eta0^(-1) exp(24 B0) beta^(-7K/64)).
This holds for every prescribed cell in the actual twisted law. No independence of G_C across cells is needed.

On G_C, first use the ordinary open axial tree of Stage18 as a comparison gauge. Its predecessor chains have length <=3b, so every open cube link in that gauge differs from I by at most 3b delta. Now switch to the chosen T gauge using its root path products in the axial gauge. Each such product differs from I by <=15 b^2 delta, by unit-product telescoping along at most 5b links. Left/right multiplication gives
    max_(all cell links) |U'_e-I| <=33 b^2 delta.
These statements are valid for the seam-relocated fields of section1. For 33 b^2 delta<=1 the principal imaginary logs exist and have length <=2 times their chord; hence every boundary and non-tree interior log on G_C has norm <=t0=66 b^2 delta. The tree links have zero log. In particular the boundary-good event B_C, defined by all T-gauged boundary logs having norm <=t0, depends only on R and contains G_C.

We will use a larger chart radius t=100000 b^6 delta, and require t<=1/2. Define A_C on B_C to be the event that every non-tree interior log has norm <=t, and define A_C empty on B_C^c. Principal logs outside their smooth domain can be assigned arbitrary measurable values at the null antipodes; these have zero conditional Haar probability. Then G_C is contained in A_C. If a(R)=Pr(A_C|R) in the exact Wilson conditional law,
    E_R[1-a(R)]<=p.                                       (1)
This is an averaged statement about actual boundary data, not a uniform arbitrary-boundary concentration theorem.

## 3. Untruncated Gaussian with prescribed boundary, and a tail estimate

For each boundary in B_C fix its T-gauged boundary logs, fix tree logs to zero, and let X in R^(3n) vary freely on the remaining interior links. Define Q(X;R)=(1/2) sum_(nonboundary p)|d_1 X_total(p)|^2, with d_1 the ordinary linear oriented curl, and X_total including the fixed boundary logs and zero tree logs. This is a quadratic function on a Euclidean affine space, not a linearization of the full torus connection in one common gauge.

We need a uniform positive lower on its interior Hessian H. For any additive full cell cochain v vanishing on T the linear version of the two-tree estimate above gives
    max_e |v_e| <=33 b^2 max_p |d_1 v(p)|.
Indeed gauge by additive vertex potentials first to the ordinary axial tree; its predecessor relation gives max axial-gauged link <=3b max curl. The additive potentials for returning to T have norms <=15 b^2 max curl, by the T path length. This proves the claimed bound directly for arbitrary real three-component cochains; no nonlinear smallness assumption is used here. When a variation has zero boundary values, boundary-only curls vanish and the number of nonzero free links is <=4b^4. Therefore
    ||v||_2 <=66 b^4 ||d_1 v||_2,
    H >= (4356 b^8)^(-1) I.                              (2)
In particular Q has a unique minimizer X_* on this fixed tree affine space.

For the total field at X_*, include the boundary-only faces in its curl norm. Their contribution is fixed and hence does not affect the minimization. A trial field with zero free interior values and the specified boundary logs has every link norm <=t0, so its full curl norm is <=4 sqrt(24) b^2 t0<=20 b^2 t0. The minimizing field has no larger full curl norm. Since it vanishes on T, the linear estimate gives
    max_e |(X_* total)_e| <=660 b^4 t0=43560 b^6 delta <t/2.
This bound includes all possible good boundaries, not only the identity boundary. It is intentionally conservative.

Let gamma_R be the untruncated Euclidean Gaussian proportional to exp(-beta Q(X;R)) dX, with mean X_* and covariance beta^(-1) H^(-1). By (2) each scalar coordinate variance is <=4356 b^8/beta. If a free quaternion log under gamma_R is outside the ball of radius t, at least one of its three scalar deviations from the mean is >t/(2 sqrt(3)). The elementary centered Gaussian tail and a union over at most 12b^4 scalar coordinates give
    gamma_R(A_C^c) <= g := min(1,24 b^4 exp[-beta t^2/(24*4356 b^8)]).   (3)
In (3) A_C means the same product of Euclidean log balls at this fixed good boundary. The bound is uniform on B_C. In particular it uses the true shifted Gaussian mean, not a centered Gaussian assumed appropriate to arbitrary boundary data.

## 4. Control of the normalized conditional law and of its effective action

Inside A_C the actual action differs from Q by <=32 p_faces t^3 using the Stage18 four-factor exponential Taylor bound, with p_faces<=24 b^4. In principal exponential coordinates the single normalized SU(2) Haar element is
    (2 pi^2)^(-1) (sin |X|/|X|)^2 d^3 X.
For |X|<=1/2 the absolute log of the variable factor is <=2 |X|^2, by the sine series lower and the elementary log bound near one. Multiplying over n free links therefore gives a uniform log-weight comparison on A_C:
    exp(-epsilon) <=
      [actual log-coordinate unnormalized density] /
      [(2 pi^2)^(-n) exp(-beta Q(X;R))]
      <= exp(epsilon),
    epsilon=768 beta b^4 t^3+8 b^4 t^2.                 (4)
The numerator uses the normalized Haar reference, including its constant. This is a total absolute action budget for an entire growing cell, not a per-link Taylor remainder.

At each boundary in B_C compare the actual gauge-fixed conditional measure restricted and normalized on A_C to gamma_R restricted and normalized on the same chart. Equation (4) makes their likelihood ratio lie in [exp(-2epsilon),exp(2epsilon)]. The TV distance (supremum of event differences) is at most min(1,(exp(2epsilon)-1)/2). Removing both restrictions costs at most (1-a(R))+g. On B_C^c use any reference probability on the interior coordinate space (for example a standard centered Gaussian); the TV bound 1 is then enough since a(R)=0. Thus the mean actual conditional TV error in principal log coordinates is bounded by
    E_R TV(pi_R,gamma_R) <= min(1,p+g+(exp(2epsilon)-1)/2).    (5)
Here gamma_R denotes the extended reference on bad boundaries. The actual conditional measure pi_R is the pushforward of the true gauge-fixed Wilson conditional on its full principal log domain, not a measure already conditioned to be good. The comparison can be pushed forward through exponentials and restoration of independent tree coordinates if raw-link sampling is desired; this does not increase TV. The reference does not replace the actual boundary law.

The same pointwise integration also gives a genuinely boundary-dependent effective free-energy approximation. In the SAME normalization as the exact conditional cell partition Z_C define
    Z_G(R)=(2 pi^2)^(-n) (2 pi/beta)^(3n/2) (det H)^(-1/2)
                         exp(-beta Q(X_*;R)).
H is the real 3n-dimensional Hessian, independent of R in the chosen coordinates. This is the exact Gaussian integral by completing the square. For good boundaries (4) gives
    exp(-epsilon) gamma_R(A_C) <= a(R) Z_C(R)/Z_G(R)
                               <= exp(epsilon) gamma_R(A_C).
For 0<p<1/4 and g<1/2, by (1) the set a(R)>=1-sqrt(p) has actual boundary probability >=1-sqrt(p); it is contained in B_C. On that set
    |log Z_C(R)-log Z_G(R)| <= epsilon+2 sqrt(p)+2 g.     (6)
The inequality follows by taking logs and using -log(1-x)<=2x for x<=1/2. This estimates the full finite-volume cell integral with actual typical boundary data, not just its Hessian at identity.

To specify the effective Gaussian action, write Q=(1/2)X^T H X+X^T l(R)+q_B(R) in free coordinates. Then X_*=-H^(-1)l(R), Q_min=q_B-(1/2)l^T H^(-1)l. Thus the Gaussian effective action is the quadratic Schur complement of the full curl form with prescribed boundary logs, plus the explicit boundary-independent determinant/normalization. In the original gauge variables it is evaluated via the stated boundary tree and seam choices; the estimate does not identify this quadratic with a gauge-independent global torus chart.

## 5. Growing blocks and simultaneous conditional comparisons

Assume a sequence beta->infinity, L->infinity satisfying the above eta0,B0 hypotheses. For any fixed 0<kappa<1/44 choose compatible b->infinity with b<=beta^kappa, b divides L and b<=L/4. Existence of such divisors is a restriction on the sequence, not asserted for arbitrary L. Fix K with 7K/64>4kappa+2. Then p=O(beta^(4kappa-7K/64))->0, and t<=100000 beta^(6kappa-1/2) sqrt(K log beta)->0. Equation (3) tends to zero, since beta t^2/b^8 is a positive constant times b^4 K log beta. By direct substitution,
    epsilon=O(b^22 (log beta)^(3/2)/sqrt(beta)
               + b^16 log(beta)/beta) ->0.               (7)
All O constants can depend on fixed K, eta0, B0 but not L or b. The condition kappa<1/44 ensures that even the FIRST, total-cell error tends to zero. The joint estimate is therefore not a fixed-b Laplace limit extrapolated to growing b. The exponent is conservative and not claimed optimal.

For any deterministic family of j distinct cells with common original skeleton R, actual conditional independence is exact by Stage87. Apply the specified reference kernel independently to those cells at fixed R, keeping the SAME joint law of R. The TV distance between the resulting joint probability and the original on R and those cell coordinates is <=sum_C E_R TV(pi_R^C,gamma_R^C), by the elementary product coupling or telescoping of product probability measures followed by integration. This is <=j times the right side of (5), capped at one. Thus simultaneously growing numbers of cells can be approximated whenever j(p+g+epsilon)->0. No joint independence of R or of its good-boundary events is needed. By a union bound, (6) also holds for every one of j specified cells with probability >=1-j sqrt(p), with the sum of their free-energy errors bounded by j(epsilon+2sqrt(p)+2g) on that event.

Neither comparison shows the normalized skeleton law is close to an all-Gaussian effective boundary measure. The actual skeleton contains an extensive number of cells; multiplying the small errors by (L/b)^4 need not give a small total error. Replacing the boundary law changes the weighting of bad boundaries, and a typical-boundary comparison under the original measure cannot automatically be iterated after doing that. The inter-cell correlations and transition data are still present. The cell coordinates are in different local gauges, with shared boundary values kept exact; we have not glued them into a single global low-mode Gaussian theory.

## 6. Handoff and limits

New result: on a compatible growing mesoscopic cell scale an actual averaged normalized Gaussian conditional comparison (5) and a high-probability boundary-dependent effective-action comparison (6), including the exact tree gauge and Haar normalization, with untruncated Gaussian tails controlled for nonzero typical boundary data. This goes beyond Stage238's local small-field event and Stage88's fixed-size identity-boundary asymptotic. It is a first controlled integration step, not a multiscale RG closure. Neither a fixed-shape divergent twist-matching sequence nor beta=Theta(log L) for such a sequence is proved; eta>=eta0 is automatic at its roots, beta divergence and bounded B_ent are additional hypotheses. At logarithmic beta the allowed cell size is only a small power of log L, not a physical-scale block.

Next genuine target: control the actual induced boundary interactions between cells under a second spatial-scale integration, including relative weighting of exceptional boundaries and the transition/holonomy degrees of freedom. An all-volume normalized approximation or collective correlation estimate cannot be inferred merely from (5)-(7). Avoid refining the small power kappa as a substitute for reaching physical scales. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed. Inherited Stage18, Stage87 and Stage238 arguments remain subject to review.
