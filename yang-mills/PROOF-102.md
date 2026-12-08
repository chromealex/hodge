# Stage 102 — growing neutral low-energy spectrum from regular holonomy valleys

Scope: actual finite periodic untwisted four-dimensional SU(2) Wilson measure mu_beta, all extents L_i>=4, rate-one link heatbath H=sum_e Q_e. All extents are FIXED first as beta tends to infinity. Uses the fixed-torus partition order and regular-stratum Hessian/geometry of Stages83–84, tilted Haar Poincare of Stage41, center symmetries of Stage101 and finite-rank spectral bands below one of Stage98. This is a stochastic spectral UPPER and counting result, not a physical mass gap or a continuum theorem. Independent analytic review required.

## 1. Neutral holonomy coordinate and regular interval density

Fix the straight fundamental winding loop in direction 0 at one root. Let W be the half-trace of its holonomy and u=W^2. The function u is smooth, gauge invariant, and even under every center seam transformation (W changes sign only for direction 0). It takes the value 1 at every central flat minimum. Set I=[1/4,3/4]. On all flat configurations with u in I, direction 0 holonomy is noncentral, and every such flat minimum belongs to the regular commuting-holonomy stratum of Stage83. Its flat manifold locally has dimension 3V+3, and normal Hessian is positive definite with rank 9V-3. In the regular flat family one can vary the angle theta_0 of the direction-0 holonomy independently while holding the other commuting angles fixed; u=cos^2(theta_0), so |du/dtheta_0|=2 sqrt(u(1-u)) is bounded below on I. In particular u is a submersion on this part of the flat manifold.

Write nu for normalized product Haar, S for total plaquette defect, Z=int exp(-beta S) dnu, and A=(9V-3)/2. We prove constants c,C>0, depending on the fixed torus but not on beta or the subinterval J of I, such that for beta large,

    c |J|/log beta <= mu_beta(u in J) <= C |J|/log beta.       (1)

Here |J| denotes ordinary interval length; boundaries have measure zero. For the upper, take a slightly enlarged compact interval I' inside (0,1) around I. The flat minima above I' form a compact subset of the regular flat stratum. Around each point choose smooth tubular coordinates (v,z), with flat variables v and normal coordinates z, in which S is bounded above and below by positive multiples of ||z||^2, by the positive normal Hessian and compactly contained chart domains (Stages83–84). Since du along a flat tangent is nonzero, replace one flat coordinate by the ACTUAL u(v,z), keeping the others and z fixed; the inverse function theorem applies also at nearby nonflat fields. Shrink charts so the transformed smooth Haar Jacobian is bounded above and below by positive constants, and the same quadratic action comparison holds (the original z is unchanged). Take finitely many of these open coordinate boxes covering the compact flat set above I. In each, integration over u in J gives an upper constant times |J| beta^(-A) by the Gaussian normal integral and bounded other flat-coordinate ranges. On the compact part of {u in I} outside these open boxes, S has a strictly positive minimum s_*>0 (if empty this part contributes zero). Under product Haar the winding loop is itself Haar because it is a product of distinct independent Haar links. The density of u there is (2/pi) sqrt(1-u)/sqrt(u), bounded by 2 on I. The complement thus contributes at most 2 |J| exp(-s_* beta), which is O_L(|J| beta^(-A)). The bounds are uniform even for arbitrarily short intervals.

For the lower at each u_0 in I choose a regular flat representative with theta_0 such that cos^2(theta_0)=u_0 and the other holonomies identity. In the above coordinates take a product box with u in an open interval about u_0, other flat coordinates in a fixed positive-volume box and z in a fixed neighborhood of zero. It gives a lower c' |J intersect interval| beta^(-A) for all beta sufficiently large, by the positive Haar Jacobian and integrating a normal ball of radius proportional to beta^(-1/2). Finitely many such intervals cover I. The sum of their intersection lengths is at least |J|; hence at least one intersection has length at least |J| divided by their number. Taking the smallest of the finitely many lower constants yields the lower for the whole J. This does not require the boxes to be disjoint. Divide both unnormalized bounds by the two-sided Stage84 Z of order beta^(-A) log beta. This proves (1), including its uniformity in interval width. No uniformity of c,C in L is claimed.

For any loop link e, let R_e be its six-staple norm and D_e={R_e<3}. As in Stage101, S>3 on D_e. The same product-Haar density bound gives

    mu_beta(D_e and u in J) <= (2 exp(-3 beta)/Z) |J|
                              <= C_L beta^A exp(-3 beta)|J|/log beta.    (2)

Again this is an actual interval probability bound, not an independence assertion. The constants are uncomputed. The exact fixed-beta density-input calculator below does not fit them to spectral outputs.

## 2. A whole trial space, not separate trial Rayleigh quotients

For an integer m>=1, partition I into m equal adjacent intervals J_j of width w=1/(2m). Let phi be a C1 nonnegative bump on [0,1], zero with zero derivative at the endpoints and outside, one on [1/4,3/4]. On [0,1/4] set phi(x)=s(4x) with s(t)=3t^2-2t^3; on [3/4,1] use s(4(1-x)). Then |phi'|<=6. Write a_j for the left endpoint of J_j, f_j=phi((u-a_j)/w), and for arbitrary real coefficients v_j put F=sum_j v_j f_j. This is gauge invariant, center even, and depends only on the L_0 distinct winding links. The functions and their derivatives have disjoint nonzero supports. In particular no estimate on cross terms of the heatbath form is presumed; they will be controlled by the local diffusion form instead.

For any fixed beta assume certified probability inputs l>0, h>=l, b>=0, q in [0,1] such that for every J subset I,

    l |J| <= mu_beta(u in J) <= h |J|,
    mu_beta(D_e and u in J) <= b |J|  for every loop link e,
    mu_beta(u in I) <= q.

Set q_eff=min(q,1,h/2), b_eff=min(b,h). These are valid replacements. The plateau of f_j has interval length w/2. Hence E F^2 >= l w/2 sum_j v_j^2. Since F vanishes outside {u in I}, Cauchy-Schwarz yields |E F|^2 <= q_eff E F^2. In particular

    Var(F) >= (1-q_eff) l w/2 sum_j v_j^2.                       (3)

When q_eff<1, the m centered functions f_j-E f_j are linearly independent. Equation (1) ensures this at all sufficiently large beta.

A unit tangent derivative of W in any of its loop links has norm <=1 (unit quaternion multiplication is orthogonal), so |grad_e u|<=2. At any u at most one bump derivative is nonzero, including zero derivatives at common boundaries. Therefore

    |grad_e F|^2 <= (144/w^2) sum_j v_j^2 1_(u in J_j)

apart from endpoints of measure zero. Outside loop links the derivatives are zero. The tilted conditional Poincare inequality of Stage41 with field length beta R_e yields the bound on each link's energy after integrating over the exterior:

    E_mu Var_e F <= (144/w) [h/lambda_g + b_eff/3] sum_j v_j^2,
    lambda_g=max(3,3 beta-3).

Indeed split R_e>=3 from R_e<3 and use the actual probability inputs for each interval. The universal coefficient 1/3 alternatively bounds this by (144/w)(h/3) sum_j v_j^2. Summing the L_0 links gives

    E(F) <= (144 L_0/w) min(h/3, h/lambda_g + b_eff/3) sum_j v_j^2. (4)

Centering leaves this energy unchanged. Also E(F)<=L_0 Var(F), as at most L_0 orthogonal projection energy terms are nonzero and each is bounded by the squared centered norm. Combining (3) and (4), for ALL nonzero centered vectors in the m-dimensional trial space,

    Rayleigh <= min(L_0, 288 L_0 min(h/3,h/lambda_g+b_eff/3) /
                                [(1-q_eff) l w^2]).                (5)

The bound holds for every linear combination, not merely each f_j. The calculator declines a nontrivial ratio when q_eff=1. The input assumptions are actual interval bounds, not only bounds on the full I event; using the latter alone for every interval would lose the quadratic m rate.

## 3. Spectral count and fixed-volume scaling

Use (1)–(2) with l=c/log beta, h=C/log beta, b=C_L beta^A exp(-3 beta)/log beta and q=min(1,h/2). For sufficiently large beta, q_eff<=1/2 and lambda_g>= (3/2) beta. Also beta^A exp(-3 beta)=O_L(1/beta). In (5) all interval density logarithms cancel; there is a constant K_L>0 and a threshold beta_L, both independent of m, such that

    sup_(nonzero centered trial space) Rayleigh <= K_L m^2/beta.

The centered gauge-invariant all-even space reduces H. By the variational principle and Stage98, whenever K_L m^2/beta<1 the m-th positive eigenvalue there (counted with multiplicity) exists and satisfies

    lambda_m^(+) <= K_L m^2/beta.                               (6)

Indeed for any a<1 above the trial bound, if the spectral band [0,a] in the centered even space had dimension less than m there would be a nonzero trial vector perpendicular to it with Rayleigh >a, a contradiction. Stage98 makes that band finite rank; taking a down to the trial bound gives (6) by the spectral theorem. The kernel consists only of constants by positivity and equivalence to product Haar (Stage101), removed by centering. There is no matching lower or identification of the complete low-energy spectrum.

For each fixed a in (0,1), take m=floor(sqrt(a beta/K_L)), provided m>=1. Equation (6) proves at least m positive neutral eigenvalues in (0,a] at all sufficiently large beta. In particular that rank is unbounded, with a lower growth order sqrt(beta) at each fixed torus. This is not a uniform-in-L lower on rank or a statement about taking beta and L to infinity jointly.

There is also a precise limitation on the neutral bounded-degree local-sum approximation of Stage100. Fix L,d,R (or any specified finite-dimensional test space of centered local polynomials of dimension D, allowing the space and basis to depend on beta but with D bounded). The rank of the centered even spectral band (0,a] eventually exceeds D; more strongly, take m=D+1 in (6). In that band of energy at most K_L(D+1)^2/beta there exists a normalized vector perpendicular in L2(mu_beta) to the entire test space, by dimension counting. For energy orthogonality instead impose the D linear constraints <v,H g>=0; for both impose 2D and use m=2D+1. These are vectors in the low band, not necessarily individual eigenvectors, and no claim is made of orthogonality to the full infinite family of time evolutions or all local measurable observables. Unlike Stage101's odd-sector exact symmetry argument, this neutral obstruction uses a dimension count at fixed degree and volume.

## 4. Consequences and limits

Removing winding center charges is not sufficient for a beta-independent lower bound on the auxiliary heatbath gap. Regular, commuting noncentral flat holonomies supply slow neutral trial directions even though their probability is only O_L(1/log beta). Both the norm and gradient form of these trials scale with that probability; the additional conditional heatbath coefficient O(1/beta) produces the Rayleigh suppression. This makes precise another way in which probability suppression alone is insufficient for a spectral estimate. The neutral construction is independent of the fifteen center-odd plateau trials, whose different rate O_L(1/(beta log beta)) was obtained in Stage101.

The weak-coupling joint physical scaling may behave differently. All chart constants, thresholds and winding lengths depend on the fixed lattice. The heatbath update-time spectrum is not the physical transfer spectrum. There is no assertion of gaplessness, nonconfinement or a counterexample to continuum Yang–Mills. Further fixed-volume stochastic upper bounds alone cannot establish the Clay theorem. Next: return to the physical transfer, isolating the center-even holonomy contribution through a genuine transfer deficit/conditional law and asking for volume-uniform bounds along a separately justified physical-scale limit. Also consider independently checking the substantial Stage83–84 and Stage98 dependencies before extending them.

## 5. Implementation

neutral-holonomy-spectrum.mjs supplies exact rational bump/interval geometry, variance and energy budgets, the spectral-count implication conditional on supplied probability bounds, and an integer square-root count for a target strictly below one. It does not compute or certify the unknown lattice-dependent interval density constants. Test fixtures are arithmetic examples, not measured Wilson probabilities. No Wilson spectral diagonalization or formal verification; the analysis above needs independent mathematical review.
