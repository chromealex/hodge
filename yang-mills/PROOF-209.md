# Stage 209 — physical-band anti-concentration of bare block energy and an affine renormalization obstruction

Scope: actual finite periodic spatial SU(2) Wilson theory, beta>=8 and spatial periods divisible by four, stationary restored Euclidean path of Stages27/35, with Stage61's inherited spatial spectral-band tail. Use a FULL spatial block energy sum, not a sparse loop observable or Gaussian approximation. Derive a conditional independent noise lower and a small-interval upper for the actual block energy, also under arbitrary normalized physical band states. Show that naive affine renormalization by a^-4 on a fixed physical equal-time box is not tight along the stated conditional UV trajectory. This rules out a particular candidate coarse observable, not all renormalized energy observables or the mass-gap conjecture. No independent scale, physical gap or continuum gate is closed. Independent analytic review required.

## 1. Uniform tilted-Haar variance lower in every ambient direction

Let Q be a unit quaternion with probability proportional to exp(h dot Q) normalized Haar on S^3, H=|h|>=0, and let c be any real unit ambient vector. Rotate the ambient coordinates so that h=H(1,0,0,0), choosing any direction at H=0. Haar is the uniform sphere measure. Write q=(sqrt(1-|y|²),y) on the positive hemisphere. Stage18's scalar Haar integral z(H)=int exp[-H(1-q0)]dq satisfies z(H)<=min(1,H^-3/2) for H>0, hence z(H)<=3(1+H)^-3/2 also at H=0.

Restrict to the three-dimensional Euclidean ball |y|<=r=1/[2 sqrt(1+H)]. The exponent H(1-q0) is at most H|y|²<=1/4. The Haar density in these coordinates is 1/[2 pi² sqrt(1-|y|²)]. The tilted probability therefore dominates 1/200 times the probability obtained by pushing uniform Euclidean measure on that ball to the sphere. Indeed the lower density times the ball volume is at least e^-1/4/(36 pi)>1/200, using e^-1/4>=3/4 and pi<4. This is a measure domination on this small cap, not a comparison of the whole conditional law to uniform Haar.

In the uniform ball law rotational symmetry gives zero covariance between q0 and each y component, and E y_i²=r²/5. For R=|y|² the moments are E R=3r²/5, E R²=3r⁴/7 and Var R=12r⁴/175. The mean-value bound |sqrt(1-R)-sqrt(1-R')|>=|R-R'|/2 for independent copies proves Var q0>=3r⁴/175. Consequently every unit linear functional has variance at least 3r⁴/175 in the ball law. The variational formula Var(X)=inf_z E|X-z|² transfers this lower under measure domination. Thus
    Var_h(c dot Q) >= 1/[200000(1+H)^2].                  (1)
The rational constant is deliberately conservative; the intermediate lower is 3/[560000(1+H)^2]. Scaling c gives the corresponding bound for any real ambient coefficient, including zero. The result is pointwise for arbitrary h, without assumptions on exterior staples.

## 2. Conditional independent noise in the FULL block energy

Take an aligned half-open spatial cube of b³ base vertices in a fixed time-zero slice, even b>=4, with each spatial period at least b (compatible periodic geometry). Use coordinates 0,...,b-1 in the block. Include all three positively oriented spatial plaquettes based at each such vertex, even if a face touches the next block. Define
    S_b=sum_(p based in block) (1-s(U_p)),  E_b=S_b/(3b³).
This is a gauge-invariant arithmetic average of all these spatial plaquette defects, not an average of a selected sparse subset.

Select positive x-links with base x even in [0,b-2] and y,z even in [2,b-2]. There are m=(b/2)(b/2-1)^2>=b³/32 of them. No two share a spatial plaquette: opposite parallel sides of one face differ by one in a transverse coordinate, which is impossible for these selected transverse coordinates, including compatible periodic seams. All four spatial plaquettes incident to each selected link belong to the FULL sum S_b; their base coordinates are the link base or one step earlier along y or z. Every term in S_b contains at most one selected link. This statement remains true at b=4. In the actual stationary restored three-slice law, reveal both full neighboring spatial slices, the two sets of intervening temporal links, and all central raw links except these m links; call this exterior Z. The Stage35 endpoint vacuum factors are fixed. The exact conditional free-link law is independent tilted Haar, |h_e|<=6 beta, as in Stages73/103.

At fixed Z the block sum is exactly
    S_b = constant(Z) - sum_(e selected) A_e(Z) dot Q_e,
where A_e is the sum of the four unit quaternion coefficients from its four incident spatial half traces. Inversion is real linear on quaternions. In particular |A_e|<=4, and A_e depends only on Z. If |A_e|<2 then the sum of the four associated defects, 4-A_e dot Q_e, is >2 for EVERY possible selected Q_e. Therefore at least one of those defects is >1/2. Call an edge good if |A_e|>=2. At fixed Z, on the event G that at least m/2 selected edges are good, the conditional variance of S_b satisfies
    sigma_Z² = sum_e Var(A_e dot Q_e | Z)
              >= m/[100000(1+6 beta)^2].                  (2)
This uses (1) and four times the unit-direction variance for every good edge. Each summand is in [-4,4]. There is no assumption that A_e for different selected edges are independent as functions of the exterior; their values are fixed in the conditional argument.

## 3. Elementary conditional small-ball estimate

For independent real variables X_i in [-4,4], put sigma²=sum Var X_i. Their sum X has characteristic function phi. If |t|<=1/8 then |t(X_i-X_i')|<=1 for an independent copy. The elementary inequality 1-cos u>=u²/4 on [-1,1] gives
    |phi_i(t)|² = E cos[t(X_i-X_i')] <= 1-t² Var(X_i)/2.
Use 1-x<=e^-x and independence:
    |phi(t)|<=exp(-t² sigma²/4).
For any interval of radius w>=0 about d choose T=1/[8(1+w)]. The nonnegative test function
    k_T(x)=[sin(T x/2)/(T x/2)]²
          = (1/T) int_(-T)^T (1-|t|/T) exp(i t x) dt
has value one at zero and is >=1/2 when |x|<=w (then |T x/2|<=1/16). This identity follows by integrating the triangle Fourier weight; the lower follows, for example, from sin y/y>=1-y²/6 for |y|<=1. Thus, for sigma>0,
    Pr(|X-d|<=w) <= 2 E k_T(X-d)
        <= (2/T) int_(-T)^T |phi(t)| dt
        <= 4 sqrt(pi)/(T sigma) <=64(1+w)/sigma.
Adding a constant to X does not change this upper. This proof uses neither a limit theorem nor an independent Gaussian approximation; all estimates are at finite volume.

Apply it in the true conditional law of section2 on G. For every delta>=0 and every real interval center d (even a Z-measurable center),
    Pr(|E_b-d|<=delta | Z)
       <= s_b := min(1,21000 (1+6 beta)(1+3b³ delta)/sqrt(m))
       on G.                                             (3)
Indeed the radius for S_b is w=3b³ delta, and 64 sqrt(100000)<21000. This controls the probability of concentration, not merely a variance which might be caused by extremely rare outliers.

## 4. Transfer to actual physical spectral-band states

Let mu be the actual physical stationary slice law, P its positive normalized physical transfer, and let f be any normalized physical function in H_phys=-log(P)/a<=E, E>=0. Define f_t=f(U_t) on the restored path. By the exact physical stationary pair,
    q_f=<f,(I-P)f><=min(1,aE),
    E|f_0-f_1|²=2 q_f.
The inherited Stage61 result, valid at the spatial periods and beta stated in the scope, gives for every prescribed spatial plaquette p,
    E[|f_0|² 1_(1-s_p>1/2)] <= p_E,
    p_E=min(1,exp[aE+12 B_ent+1-7 beta/128]),
where B_ent=1+6 log2+(1/4)sum_i L_i^-1 log(beta/8) is the stated entropy upper. The same with aE=0 holds for f=1.

Every bad selected edge forces at least one of its four defect events as shown above. If G fails, more than m/2 edges are bad. A deterministic indicator bound and linearity, with the actual state weights, therefore give
    E[|f_0|² 1_(G^c)] <= 8 p_E.                         (4)
There is no independence of these defect events, and no union penalty proportional to m. For the vacuum f=1, G is Z-measurable; (3)-(4) immediately yield, for A={|E_b-d|<=delta},
    Pr_mu(A) <= min(1,s_b+8 p_0).                       (5)
If d depends on Z this is the corresponding stationary path event probability, not necessarily a multiplication event on the central slice alone.

For a general band state f, f_0 depends on the selected links and cannot be placed inside the conditional independent calculation as a fixed weight. Instead f_1 is Z-measurable. The inequality |f_1|²<=2|f_0|²+2|f_1-f_0|² and (4) yield
    E[|f_1|² 1_(G^c)] <=16 p_E+4 q_f.
Conditioning with the exterior-measurable weight |f_1|² in (3) then proves
    E[|f_1|² 1_A] <=s_b+16 p_E+4 q_f.
Finally use |f_0|²<=2|f_1|²+2|f_1-f_0|² to obtain the actual uniform all-band bound
    E[|f_0|² 1_A] <= min(1,2 s_b+32 p_E+12 q_f)
                  <= min(1,2 s_b+32 p_E+12 min(1,aE)).    (6)
For deterministic d this is a physical multiplication-event estimate in the true slice Hilbert space, uniformly over all normalized superpositions in the band, including neutral states. All probabilities in (4)-(6) use the actual Wilson law; Stage61 is an inherited paper argument requiring independent review. The one-step comparison retains its additive energy deficit rather than assuming a mixing estimate.

## 5. Failure of naive affine physical energy renormalization

For clarity take a fixed physical cube side length R>0 and even compatible b comparable to R/a. Let beta->infinity, a->0, and suppose beta b^-3/2->0, B_ent=o(beta), and aE->0. For any deterministic affine renormalization Z_b=z_b(E_b-c_b) with z_b nonzero (c_b may be the exact vacuum average or any other deterministic subtraction), a bounded interval of radius L in Z_b corresponds to delta=L/|z_b| in E_b. By m>=b³/32, (3) tends to zero if also
    (1+beta) b^(3/2)/|z_b| ->0.
The inherited spatial tail in (5)-(6) and the energy deficit then vanish. In particular the hypotheses hold for z_b=a^-4 times any fixed power of beta, if the independent Stage17 UV trajectory a comparable to beta^(51/121) exp[-(3 pi²/11) beta] is established. That scale law is NOT proved here. The same conclusion holds for any other trajectory satisfying the explicit inequalities above.

It follows that for each fixed L>0,
    sup_(d real) Pr_mu(|Z_b-d|<=L) ->0,
and (6) gives the analogous upper uniformly for normalized states in any fixed bounded physical band. The latter is vacuous if the centered band is empty. The vacuum bound is not vacuous. Hence this particular bare equal-time block energy family is not tight under the indicated affine renormalization, EVEN after subtracting its exact vacuum mean. The conclusion also allows arbitrary exterior-measurable centers in the path version of (5)-(6). It is stronger than divergent variance, but does NOT address a properly defined renormalized composite distribution with contact subtractions, different nonlinear observables, nonlocal smoothing, or a full spacetime renormalized construction. It does not show that Yang-Mills lacks a continuum limit or a mass gap.

A local noise subtraction is available exactly: E[S_b|Z] is constant(Z) minus sum_e A_e dot E[Q_e|Z], and E[Q_e|Z] is the mode quaternion times the scalar mean of the corresponding tilted Haar density (zero at H=0). This removes the selected independent fluctuations in the conditional mean. It is an exterior-dependent path observable, not a proof that a renormalized finite coarse spatial law exists. The remaining fluctuation after this subtraction or after physical-scale flow is not controlled by (1)-(6).

## 6. Consequence for the RG research route

Stage208 excluded relying on near-Haar bare straight-path marginals as evidence of physical retention. Stage209 excludes another particular simple alternative: full bare block energy with deterministic subtraction and classical a^-4 rescaling at fixed physical spatial size. These are distinct negative results, using respectively convolution damping and conditional anti-concentration in the actual interacting law. No candidate observation has yet been shown both to retain the entire low-energy physical band and to enter a uniformly controlled collective coarse measure.

A next genuinely different candidate would be a spatially nonlocal, physically smoothed or multiscale conditional observable with an independently justified renormalization; one must first prove tightness or controlled correlation moments and then relative observability for the full band, rather than equate selected smoothed correlators with a spectral bound. Stages159--164 already demonstrate the limits of fixed-depth or short-flow arguments. Do not iterate bare local averages or report a new gate closed from this obstruction alone. The scale relation, thermodynamic RG entrance, full spectral bridge, neutral weak gap, continuum reconstruction and all groups remain open. No novelty or formal proof verification claim. Independent analytic review required.

## 7. Implementation

continuum-rg-block-energy-noise.mjs evaluates safe rational versions of (3), (5), (6), replacing sqrt(m) by its integer floor and exp(-x) by a capped conservative dyadic upper. The entropy upper is supplied, not verified by the calculator; geometry and Stage61 assumptions must be checked. Tests verify the explicit ball moment constant, integer root, full-block incident-plaquette geometry and rational error budgets. They are not actual Wilson integrations, spectral calculations or independent verification.
