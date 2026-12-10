# QM-33 — exact winding-strip integration and suppression of the induced holonomy Hessian

Baseline bc27e6a1b566b0237069dbc54e03b7c7efcc8667, 2026-12-10; mathematical predecessor QM-32. Analyze an exactly integrable conditional subregion of the actual four-dimensional Wilson measure. The resulting curvature is an induced Polyakov-holonomy action curvature, not a physical transfer energy or a collective mass. The calculation does not integrate the fluctuating four-dimensional exterior.

## 1. Conditional strip geometry in the actual Wilson measure

Use a periodic four-dimensional lattice with spatial sides >=4 and temporal side n>=4. Fix a positive spatial bond from x to x+E_1. Let q_t be this bond's spatial link at each time t modulo n. Freeze all spatial links except these n variables. In each time slice set the four spatial links opposite q_t in its incident purely spatial plaquettes to two +I and two -I, and all other fixed spatial links to I. These four private parallel links at x+/-E_j, j=2,3, are distinct and never belong to the strip. Each of the four spatial plaquettes contains exactly one strip variable; its real trace is +/- Re q_t, so the four contributions cancel identically. Each q_t also belongs to two temporal plaquettes, shared with q_(t-1) and q_(t+1). The strip's free-link-dependent action is therefore exactly
    beta sum_t Re(q_t B_t q_(t+1)^-1 A_t^-1),
where A_t, B_t are the temporal links on the columns at x and x+E_1. No independence approximation is made.

Define U=product_t A_t, V=product_t B_t in temporal order. Periodic independent changes of frames at the two columns preserve Haar measure on the q_t and gauge-fix A_t and B_t to identity except on their final seam, where the temporal holonomies remain (up to conjugation). Hence the integral over q_t depends only on the two conjugacy classes U,V.

If the two seam links are also allowed to vary, with every other nonstrip link frozen, all wholly exterior plaquette factors depending on these seam links split into one factor on each seam variable: the only elementary plaquette containing both is the seam plaquette of the chosen strip. Consequently the true joint conditional seam density after integrating q is the strip kernel times positive product weights; it need not have Haar marginals. The choice of spatial exterior above gives an explicit conditional fibre. Exact values of the fixed links are legal configurations, not an assertion of typicality. No global correlation statement follows by averaging these conditional fibres over other spatial exteriors.

## 2. Exact character kernel and uniform bound

Use normalized Haar and write Z(beta)=int exp(beta Re g) dg, f_beta(g)=exp(beta Re g)/Z(beta). The normalized central convolution operator T with kernel f_beta has eigenvalues
    lambda_d=I_d(beta)/I_1(beta), d=1,2,...,
on the d-dimensional irreducible matrix coefficients of SU(2). This standard identity follows from the sine character formula and the integer Bessel recurrence. At beta=0 only d=1 remains. At beta>0 lambda_1=1, 0<lambda_d<=r=4 beta/(4 beta+1) for d>=2, by the coefficient estimate inherited from BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.

Expanding the temporal-gauge strip into the trace of T^n composed with left U and right V translation, Peter-Weyl gives the exact normalized integral
    K_n(U,V)=sum_(d>=1) lambda_d^n chi_d(U) chi_d(V).
The trace of left/right action on the d^2 matrix coefficients is the product of the two characters (an inverse on either argument makes no difference for SU(2)). Equivalently this identity follows by successive Haar matrix-coefficient orthogonality. The normalization is Z(beta)^n. Positivity of the original integral proves strict positivity of K_n.

For n>=2 the character sum converges absolutely and uniformly by Parseval:
    sum_d d^2 lambda_d^2 = ||f_beta||_2^2 <= ||f_beta||_infty <= D_beta,
    D_beta=C0(1+beta)^(3/2), C0=3 pi^3 exp(1/2)/8,
using the cap bound of QM-9. Since |chi_d|<=d,
    sup_(U,V)|K_n(U,V)-1| = sum_(d>=2) d^2 lambda_d^n
                         <= D_beta r^(n-2) = delta_n.
The equality is attained at U=V=I, because every coefficient is positive.

If delta_n<1, the mixed log cross-ratio of K_n is at most 2 log[(1+delta_n)/(1-delta_n)]. The sharp arbitrary-product-tilt bound of QM-26/27 therefore gives maximal correlation <=delta_n, and the two exclusive seam-update gap is >=1-delta_n, for this integrated conditional fibre including its actual exterior product weights. This gap belongs to the two-variable marginal heat bath, not the full original generator. In the unweighted model with Haar marginals, the nonconstant class-function eigenvalues are exactly lambda_d^n and the maximal correlation is lambda_2^n; nonclass components are annihilated.

## 3. Exact induced quadratic response and its upper bound

Write U=exp(theta X) for a unit imaginary quaternion X, V=I, and Gamma_n(theta)=-log K_n(U,I). The character chi_d(exp(theta X))=sin(d theta)/sin(theta) has first derivative zero at theta=0 and second derivative -d(d^2-1)/3. Consequently
    Gamma_n''(0)
       = [sum_(d>=2) d^2(d^2-1) lambda_d^n]/
         [3 sum_(d>=1) d^2 lambda_d^n].
It is strictly positive for beta>0 at any finite n>=2. If both angles vary, the mixed derivative of Gamma at (0,0) vanishes because each character has zero first derivative there. These are curvature statements for the strip contribution, not for the arbitrary exterior product weights.

To justify differentiating and bound the curvature without truncating the character series, use the standard unit S^3 Laplacian: matrix coefficients of dimension d have eigenvalue d^2-1 for -Delta. Since |grad f_beta|<=beta f_beta, Parseval for its Dirichlet form gives
    sum_d d^2(d^2-1) lambda_d^2 = ||grad f_beta||_2^2
                                      <= beta^2 D_beta.
Along any one-parameter subgroup the character is the sum of exponentials with weights -(d-1),-(d-3),...,(d-1); its absolute second derivative is bounded by the sum of squared weights d(d^2-1)/3. This gives uniform convergence of the differentiated series for n>=2, as well as of the first derivative series. Bounding the denominator below by 3 yields
    0 < Gamma_n''(0) <= beta^2 D_beta r^(n-2)/3.
Thus at n>=ell/a for fixed ell>0 and beta=O(log(1/a)), both delta_n and the induced curvature bound tend to zero faster than any power of a: r<=exp[-1/(4 beta+1)]. This does not imply the curvature of the full interacting effective action vanishes. It does show that a positive finite-strip induced quadratic response can fail to survive even polynomial normalization at the physical cutoff trajectory.

The cancellation of local gauge rotations can also be seen directly. For any smooth Haar-preserving change of integrated variables q along a one-parameter family, writing S_theta(q) for the action after the change, the integral is constant and differentiation gives E[S_theta'']=Var(S_theta') (with Gibbs weight exp(-S_theta)). For genuine changes of external holonomy this identity need not hold. In general the exact free-energy Hessian is E[S'']-Var(S'), so retaining only a positive local quadratic response from the commutator interaction omits the potentially compensating fluctuation term. No estimate of this compensation for the full four-dimensional interacting physical sector is obtained.

## 4. Decision, provenance and diagnostics

The exact strip realizes the proposed fluctuation integration at a specific original Wilson fibre. Its all-character induced kernel is weak at physical temporal length and the positive induced Hessian vanishes superpolynomially along logarithmic tuning. This is a bare winding-holonomy effect, not an all-function physical block coercivity result. The exterior used for exact cancellation is specially chosen. The strip alone cannot bound the full reference collective gap, the Wilson good-fibre gap or transfer mass. The next acceptance target is a collective family of overlapping fluctuating plaquette surfaces with a quantitative connected correction beyond independent strips, together with control of the covariance subtraction in a gauge-invariant observable form. Do not equate bare Polyakov-loop stiffness with a physical particle mass. No BP, IR, SSC or historical continuum gate closure.

Prior art actually consulted this turn: Dittmann, Heinzl and Wipf, Effective lattice theories for Polyakov loops, JHEP 06 (2004) 005, DOI 10.1088/1126-6708/2004/06/005 (publisher abstract); Langelage and Lottini, Effective Polyakov-loop theory, PoS(Lattice 2010)196 (indexed discussion of leading winding plaquette graph; no full PDF review). Winding character interactions, Peter-Weyl, Parseval, and differentiation of a partition function are standard. Candidate technical contribution is the exact conditional-strip realization with cancellation of purely spatial staples in the four-dimensional Wilson law, plus its explicit arbitrary-product-tilt angle and all-character induced Hessian budget on the stated trajectory. No priority claim or independent proof verification.

Executed deterministic JS diagnostics (seed 20261210): 792 plaquette-incidence checks, 320 two-column frame-invariance checks, 1143 numerical coefficient checks, 18 truncated Parseval/gradient checks, 1350 sampled character kernel checks, 45 truncated Hessian upper checks. All 3668 PASS. Character integrals use midpoint quadrature and a finite representation truncation; these are numerical sanity checks, not certificates of the infinite series, actual Wilson Monte Carlo or an independent mathematical proof. Full repository suite not run. Companion qm33-test.mjs reproduces the controls.
