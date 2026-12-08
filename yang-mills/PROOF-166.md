# Stage 166 — exact staggered elimination and a volume-uniform perturbation of the collective action

Scope: actual finite periodic four-dimensional SU(2) Wilson measure, even temporal circumference >=4, spatial extents compatible multiples of even b>=8 and at least 2b. Condition every aligned spatial cube at every time to be good in the RAW sense of Stage164. Prove an exact local effective-action comparison on the remaining spacetime coordinates, with a volume-uniform small interaction norm on the correction. This is not a collective spectral gap or a theorem for the flowed fields. Independent review required.

## 1. Staggered reservoir: exact elimination across all time slices

Use Stage165's interior x-link color in each aligned cube: y=2,4,...,b-2 and z=0,2,...,b-2 in local coordinates; all longitudinal bases x. At even fine times select the even-x half, at odd times the odd-x half. The temporal period is even. Each cube/time has m=(b/2)^2(b/2-1) selected links, m even, m>=3b^3/32. The entire selected set F is plaquette independent in FOUR dimensions. The spatial argument is Stage165's parity geometry. A temporal plaquette can contain two selected spatial x links only if they are the same spatial coordinate at consecutive times, which is excluded by staggering. No temporal link is selected. This remains true across periodic seams. A selected link appears in exactly one cube/time xy-defect constraint, since the two incident xy plaquettes have bases at y and y-1 inside the same cube. Every selected base xy plaquette has exactly one selected edge.

Let Z denote ALL remaining raw spacetime links. With normalized Haar reference, conditional on Z every selected link has independent tilted Haar law exp(h_e(Z) dot q)/z(h_e(Z)), |h_e|<=6 beta. This is the original Wilson measure, not an assumed distribution of effective fields. Each original plaquette has zero or one selected edge. Integrating gives the exact log density of Z, modulo normalization,
    L(Z)=beta sum_(untouched p) s_p(Z) + sum_(e in F) log z(h_e(Z)).
Each term is local and gauge invariant (the staple vector transforms covariantly and the integral is invariant).

## 2. Condition every cube/time good: a local rather than extensive correction

Write C_j for the Stage164 event sum of xy defects in cube/time j <=20/b, and G=intersection_j C_j^c. At fixed Z the selected variables factor across cube/times and each C_j depends on just its own selected variables. Define p_j(Z)=Pr(C_j|Z). Stage165's half-reservoir argument applies even with the remaining links fixed: C_j forces >=m/2 of its distinct selected-base xy faces to have chord <30/b². Hence uniformly in Z,
    0<=p_j(Z)<=p=min(1,2^m u^(m/2)),
    u=min(1,16(1+6 beta)^(3/2)(30/b²)^3).
When p<1 the conditional probability of G is strictly positive and equals product_j (1-p_j(Z)). Therefore the exact retained log density of the Wilson law conditioned on G is
    L_G(Z)=L(Z)+sum_j phi_j(Z) + constant,
    phi_j=log(1-p_j(Z)).
All these statements are finite-volume identities. The difference is not bounded in global sup norm independently of volume; the normalization of the conditioned law is not discarded when comparing probabilities. Instead we estimate the interaction decomposition, allowing measurable bounded interactions since the constraint is an indicator. The p_j and phi_j are gauge invariant by Haar changes of the selected variables.

For each j, phi_j depends only on the retained links of the b³ xy faces of its cube/time and the staple supports of its m selected links. At most 4b³+18m <=7b³ retained raw variables occur. This includes temporal links and neighboring time slices, and is valid regardless of seam identifications. Every retained link belongs to at most six original plaquettes; via the constraint faces it can enter at most six j supports. Via staples it is incident to at most 18 other links in those plaquettes, each selected link assigned to one j. Hence at most 24 supports contain any retained link. The bounds overcount harmlessly. For p<=1/2,
    ||phi_j||_infinity <= -log(1-p)<=2p,
    max_e sum_(j:e in supp phi_j) 4^|supp phi_j| ||phi_j||_infinity
       <=48 * 4^(7b³) p.                                    (1)
If equal supports are grouped, the triangle inequality gives the same bound. The norm is the weighted sup interaction norm of Stage16, now on the retained coordinate set and bounded measurable functions; the Stage16 analytic blocking theorem on its original coarse torus is NOT being applied to this new geometry.

In particular beta=O(log b) implies log p<=-c b³ log b for some c>0 at sufficiently large b. The right side of (1) tends to zero, uniformly in the surrounding spatial volume and in the compatible temporal period. This is stronger than a union bound for G^c (which has a number-of-blocks factor). It controls the CHANGE in the collective interaction caused by excluding these rare raw regions, not the size of the original collective interaction L.

## 3. Exact conditional likelihood consequences

For any retained link e and fixed remaining retained values, the two single-link conditional densities (original retained law and conditioned retained law) differ by the factors of phi containing e. Other terms cancel. The logarithm of their unnormalized ratio has oscillation at most 48p for p<=1/2: every phi_j lies in [-2p,0] and at most 24 occur. Thus the normalized ratio is in [exp(-48p),exp(48p)]. The estimate holds for every exterior with the explicit conditional density formulas; no global density-ratio bound is asserted. For a finite retained set A the analogous bound is exp(+-48p|A|), which can be extensive if A grows.

For distinct retained links e,f the change of the four-point log cross-odds between L_G and L is bounded by 4 sum_(j:e,f in supp phi_j)||phi_j||_infinity. Its row sum over f!=e is at most 8p *24*(7b³-1). This bounds the additional log cross-odds, not the total influence of the original retained law. It follows directly by cancellation when a term does not involve both links. In particular a genuine uniform log cross-odds contraction margin for L would be stable under this perturbation in the asymptotic regime. Such a margin has NOT been proved at weak coupling. A comparison of the entire stationary measure or its spectral gap does not follow from these single-site likelihood bounds alone.

## 4. Why this is not yet a collective spectral inequality

The original retained action L contains the full dependence of the remaining fields, including temporal and neutral collective modes. Eliminating a staggered reservoir does not make these fields independent. For a slice function f, variance decomposition still contains Var(E[f|Z,G]|G), which the local refresh gap of Stage165 does not bound. Equation (1) now isolates the effect of the exclusion on the actual collective action in a local norm, with no loss proportional to spacetime volume. It does NOT prove that L has a small norm near Haar, that L_G has a uniform Poincare inequality, or that a transfer built from L_G preserves all original states. In particular conditioning ALL times good is not the fixed-time physical return chain of Stage115 and is not assumed to be reflection positive or to have the original stationary vacuum. Taking an infinite time limit of this conditioned ensemble requires its own argument. We make no such exchange of limits.

This result rules out a specific shortcut: it is not justified to assume that removing rare raw smooth blocks provides a new large collective mixing mechanism merely because the conditional half-refresh gap is large. After exact reservoir elimination the removed events contribute only the explicitly small local potential (1); the missing collective problem is already present in the original retained action. Stability of phase or spectral properties under this perturbation would require an independent theorem, so we do not claim that gaps of the two infinite-volume laws necessarily coincide.

Next: investigate actual collective coercivity of L or a direct physical transfer estimate, with the original temporal couplings retained. Do not spend further stages merely improving raw rarity constants. All Stage153 gates remain open, including scale setting, full weak-coupling physical spectrum and continuum reconstruction. No novelty or formal verification claim.

## 5. Implementation

continuum-staggered-exclusion.mjs checks finite periodic four-dimensional staggered geometry, support and incidence budgets, and computes a symbolic rational certificate for (1). For u use the outward square power in place of (1+6 beta)^(3/2); with u<=2^-k, p<=2^-(km/2-m) when the exponent is positive. Since 48<64, the weighted norm is bounded by 2^-(km/2-m-14b³-6) when this exponent is positive. The diagnostic reports failure when the bound is vacuous; it does not allocate exponentially large integers or compute actual Wilson integrals. Finite tests are algebra and geometry only.
