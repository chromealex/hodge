# QM-30 — irreducible six-link stiffness and a Laplace-adapted correlated reference

Baseline e380ef1799678c8b426b29104c2a90fb7385cc11, 2026-12-10; mathematical predecessor QM-29 at f8b5b0ab. The reference is constructed for the actual checkerboard temporal marginal, not a fully smoothed physical RG. It absorbs the leading multi-link interaction, with a controlled local residual. No independent reference gap or continuum gate is proved.

## 1. An exact six-coordinate obstruction to finite-order reference truncation

Use QM-29's periodic lattice, even spatial side lengths >=6 and time period >=4. Fix every spatial link to identity, and freeze all retained temporal links except the six even neighbors of an eliminated odd site at one time. Set the six variables to central quaternions q_i=s_i I with s_i in {-1,1}. The central eliminated star contributes V_beta=log Z(beta |sum_i s_i|), where Z(t)=int exp(t q0) dHaar(q)=2 I_1(t)/t, Z(0)=1. No other eliminated star depends on all six variables: the opposite neighbors of any one axis have the chosen center as their unique common nearest neighbor on these tori. More explicitly any different star meeting the six selected neighbors has at most two of them (the possible displacement from the center is twice a unit axis or the sum of two different signed axes). Terms at other times and spatial plaquette terms are constant in these signs.

Define D_J L=sum_{s in {-1,1}^J} (product_i s_i) L(s), freezing all other coordinates. Any term missing a variable in J cancels by summation over that variable. Hence the full marginal log density has the exact six-fold difference
    D_6 = 2 log Z(6 beta) - 12 log Z(4 beta) + 30 log Z(2 beta).
The twenty terms of zero sum contribute zero. By the compact Laplace limit beta^-1 log Z(k beta)->k for fixed k>=0 (upper by the maximum and lower by any fixed positive Haar cap), D_6/beta->24.

Likewise choose the four neighbors +/-E_1,+/-E_2, freezing the other two to opposite central values. All noncentral stars miss a chosen coordinate. The exact four-fold difference is
    D_4 = 2 log Z(4 beta) - 8 log Z(2 beta),
    D_4/beta -> -8.
These are differences of the FULL log marginal, not just of an arbitrary decomposition into interactions. Constant normalizations cancel.

For any strictly positive reference with finite log density on this sign cube and log interactions missing at least one of the selected six temporal variables in every term (in particular any reference with at most five retained temporal variables per term, allowing arbitrary spatial dependence), its D_6 is zero. This statement assumes a finite or absolutely convergent interaction sum; it is also valid for any function on the cube whose full six-variable Fourier coefficient vanishes. For the residual R=log p-log p_ref, each of the 32 positive and 32 negative sign weights has absolute value one. Therefore osc_cube R>=|D_6|/32=(3/4+o(1)) beta, and sup_cube |R-constant|>=|D_6|/64. For references of order at most three in the chosen temporal variables, the four-coordinate cube similarly gives osc R>=|D_4|/8=(1+o(1)) beta. No pairwise or finite-order-through-five reference of this restricted type can yield a uniformly small pointwise residual. This is a raw-coordinate restriction with fixed spatial links, not a theorem about all possible changes of variables or reference dynamics. For continuous positive reference densities the supremum also persists as an essential supremum in neighborhoods. The central signs are legal Wilson configurations; no assumption of typicality is made.

## 2. A correlated reference that absorbs the leading interaction

For t>=0 define c=sqrt(2/pi) and Z_ref(t)=c exp(t)/(1+t)^(3/2). On the retained graph use the strictly positive gauge-invariant reference
    p_ref(U_R) proportional to exp(beta F_spatial) product_{e in S} Z_ref(beta |A_e|).
All six-staple dependence is retained. The unnormalized local log correction is
    r(t)=log Z(t)-log Z_ref(t).
We prove |r(t)|<=2 for t>=0 and |r(t)|<=3/(2t) for t>=2. For t>0 substitute y=t(1-x) in the exact Haar scalar integral
    Z(t)=(2/pi) int_{-1}^1 exp(tx) sqrt(1-x^2) dx.
This gives
    Z(t)=c exp(t) t^(-3/2) E sqrt((1-Y/(2t))_+),
where Y has the Gamma(shape=3/2, rate=1) law. Pointwise sqrt((1-u)_+)>=1-u for u>=0 and <=1. Hence the expectation lies in [1-3/(4t),1]. For t>=2,
    r(t)=(3/2) log(1+1/t)+log E sqrt((1-Y/(2t))_+).
The upper is <=3/(2t); the lower is >=log(1-3/(4t))>=- (3/(4t))/(1-3/(4t))>=-6/(5t). For 0<=t<=2, symmetry/Jensen and the trivial maximum give 0<=log Z(t)<=t. Thus -2-log c<=r(t)<=1.5 log 3-log c, both within [-2,2]. The residual is local, uniformly bounded at all couplings, and small on configurations with |A_e|>=s>0 and beta s>=2. For a finite set of k such regular stars its unnormalized residual sum has absolute value <=3k/(2 beta s). This is only a restricted local estimate; it does not yield a uniform global density comparison when the number of stars grows like a^-4.

## 3. Actual equilibrium average bound and limitation

In the periodic isotropic original Wilson law let d(beta)=E(1-Re U_p), independent of plaquette by symmetry. For an eliminated link q_e, the sum of its six plaquette real traces equals q_e dot A_e. Since |q_e|=1,
    6-|A_e| <= 6-q_e dot A_e.
Average in the actual Wilson law, equivalently in the retained marginal for the left side, to obtain E(6-|A_e|)<=6 d(beta). Markov gives Pr(|A_e|<3)<=2 d(beta). With beta>=2/3, the regular-star estimate for |A_e|>=3 is <=1/(2 beta), and the exceptional-star estimate is <=2. Consequently
    E_mu |r(beta |A_e|)| <= 1/(2 beta)+4 d(beta).
This is a genuine original-measure average estimate and does not assume that the reference law has a positive gap. With the inherited Stage220 upper d(beta)=O(1/beta) in the specified periodic weak-coupling regime, the average local residual is O(1/beta). It is not a relative form estimate on arbitrary normalized low-energy states or on arbitrary fixed exterior fibres. Summing over a physical volume gives an extensive upper, not an o(1) bound. A rare or small-mean residual may still have large effect on collective modes; no comparison of the reference heat-bath gap to A=PHP has been proved. A global bounded-perturbation comparison would charge the full residual oscillation, and no small global bound is available here.

## 4. Decision and novelty audit

The exact checkerboard reduction retains the slow band as in QM-29. A correlated reference with all six-link terms removes the leading local stiffness from the correction, and the remaining per-star log error is small on regular staples. Neither proves infrared contraction of the reference, nor a uniform residual-energy bound, nor the reverse marginal/compressed form comparison (QM-22). The six-fold obstruction uses center configurations and is not an intrinsically non-Abelian gap mechanism. It only rules out a restricted truncation; richer gauge-invariant reference measures remain viable. Next target: a quantitative collective comparison for this reference that controls exceptional weak-staple regions under low-energy state weights, together with a separately proved reference gap or a direct physical block-angle estimate. Avoid declaring the leading saddle action Gaussian or massive merely because its local fluctuations are stiff. No BP, IR, SSC or historical continuum gate closure.

Prior art actually consulted this turn: Vairinhos and de Forcrand, Lattice gauge theory without link variables, JHEP 12 (2014) 038, DOI 10.1007/JHEP12(2014)038 (abstract); Burkhardt, Applications of an exact duality-decimation transformation for two-dimensional spin systems on a square lattice, Phys. Rev. B 20 (1979) 2905, DOI 10.1103/PhysRevB.20.2905 (abstract). Exact link integration and generated multi-spin interactions are established; discrete Fourier differences, Laplace asymptotics and the Gamma integral are elementary. Candidate technical contribution is the isolated exact six-variable difference for the actual temporal checkerboard marginal, the resulting restricted reference obstruction and the explicit regular-staple residual estimate. No exhaustive novelty audit or independent review.

## 5. Diagnostics

Executed deterministic JS controls: 95 local incidence/isolation checks, 6080 sign-cube incidence checks, 20 scalar quadrature cases (including large t), and 22 mixed-difference formula checks. All 6217 PASS. Numerical quadrature illustrates but does not certify the analytic bounds. At beta=1000 the evaluated ratios D_4/beta=-7.932315258438211 and D_6/beta=23.77663328526827 approach the proved limits -8 and 24. No Wilson Monte Carlo or full repository suite run. qm30-test.mjs reproduces these controls.
