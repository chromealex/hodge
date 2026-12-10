# QM-52 — exact vacuum one-link mode cone and residual transverse mixture obstruction

Baseline 63a1dbf5d0e3e7bc23aa6384120da431325de8ec, 2026-12-10. Follow QM-51. We extract an exact constraint on the actual Wilson one-link conditional density from the vacuum eigenfunction equation, then derive mode localization and a physical low-band bound. A transverse bimodal example shows that this constraint alone does not ensure polynomial angular coercivity, even at maximal aligned spatial field. The example is not an actual Wilson vacuum construction. No physical mass gap or continuum gate closure.

## 1. Exact self-consistency identity

Use the positive temporal-gauge transfer T0=M C M and its positive normalized ground state Omega from QM-44, with A=M Omega, M=exp(-beta E_sp/2). At finite cutoff Omega=lambda0^-1 M C A. Fix the middle-slice exterior e of one link q. Let h be the sum of its four spatial staples in the endpoint convention, |h|<=4. All are fixed by e. Separating the target temporal factor in the convolution gives, exactly,

    Omega(e,q) = const_e exp(beta h dot q/2) F_e(q),
    F_e(q)= integral exp(beta q dot w) rho_e(dw),

where rho_e is a normalized strictly positive probability density relative to SU(2) Haar sigma, obtained by integrating the other links of the endpoint with weight A and all the temporal factors except the target one. Constants independent of q, including exp(-beta) factors, cancel. The conditional vacuum density relative to sigma is therefore

    p_e(q)=Z_e^-1 exp(beta h dot q) F_e(q)^2.

The two identical endpoint factors are important: in the stationary three-slice law the endpoints are independent and identically distributed conditional on the midpoint by reversibility. Neither the full vacuum nor the rho_e density is assumed to be spatially factorized. The rho_e law is a mixture of tilted Haar densities of field norm <=5 beta by the earlier eigenfunction argument of QM-50. The following mode constraint needs only that rho_e is a probability on S^3. It is an actual identity for Wilson, but does not encode every remaining compatibility condition between rho_e at different exteriors.

## 2. Differential mode cone and exact reflection inequality

Extend L(q)=beta h dot q+2 log F_e(q) smoothly to R^4. Differentiating under the compact integral gives

    grad L = beta (h+2 m(q)),
    Hess L = 2 beta^2 Cov_q(w) >=0,

where m(q) is the mean of w under the tilt proportional to exp(beta q dot w) rho_e(dw), so |m|<=1. For beta>0 and H=|h|>2, set n=h/H. The vector B(q)=h+2m(q) never vanishes, and lies in the ball of radius 2 around h. Its direction is within alpha=arcsin(2/H) of n: geometric tangent from the origin to that ball, equivalently minimize |r b-h| over r>=0 for b=B/|B| to get H sin(angle)<=2, while h dot B>0.

At a stationary point of L restricted to S^3, B(q) is parallel to q, so q=+-B/|B|. Along a unit tangent z, the spherical second derivative is

    Hess_S L(z,z)=2 beta^2 Var_q(w dot z)-beta B(q) dot q.

At the negative branch q=-B/|B| this is strictly positive in every direction; such a point cannot be a local maximum. Consequently EVERY local maximum of p_e lies in the closed cap of angular radius alpha about n. This includes degenerate stationary maxima and does not assume uniqueness. The direction derivative along the polar geodesic q(theta)=n cos(theta)+z sin(theta) is <=beta(-H sin(theta)+2), strictly negative for alpha<theta<pi-alpha.

There is also an exact reflection estimate without a stationary-point condition. For t=n dot q>=0 set q_ref=q-2t n. Each possible endpoint has |w|=1, hence |log F_e(q)-log F_e(q_ref)|<=beta |q-q_ref|=2 beta t. It follows that

    p_e(q_ref) <= exp[-2 beta (H-2)t] p_e(q).

The inequalities are endpoint-gauge covariant, since all target quaternions transform by the same orthogonal left/right action. They concern density modes and not eigenstates of the physical transfer.

## 3. Uniform outer-cap probability and physical low-band exclusion

The exact p_e is also a mixture of normalized tilted Haar laws with fields B=h+w+v, |B|<=6 and |B|>=H-2. The mixing law on the endpoint pair includes the conditional normalizer; it is not assumed to be the original product rho_e times rho_e. All component axes lie within alpha of n. For theta0>=alpha, q with angle(q,n)>=theta0 satisfies

    |B|-B dot q >= (H-2)[1-cos(theta0-alpha)].

Use the QM-9 cap normalization exp(beta |B|)/Z(beta B)<=D_6, D_6=C0(1+6 beta)^(3/2), C0=3 pi^3 exp(1/2)/8. Integrating over the outer cap (Haar mass <=1) and over the normalized mixture gives the bound

    Pr_nu_e(angle(q,n)>=theta0) <= min(1,D_6 exp[-beta (H-2)(1-cos(theta0-alpha))]).

In particular for H>=h0>2 and theta0=pi/2 it is <=p_beta=min(1,D_6 exp[-beta (h0-2)^2/h0]), since (H-2)^2/H increases for H>2. At h0=3.9 the exponent is 0.925641...; the angular mode cap radius is 30.851886 degrees. More generally the same uniform tail with H replaced by h0 and alpha by arcsin(2/h0) holds for a fixed theta0 greater than that last angle.

Let B_l denote the event that link l has H>=h0 and lies in the opposite closed hemisphere relative to h. Its conditional probability in nu given the exterior is <=p_beta, since on bad exteriors its indicator is zero. Let E_l be the true vacuum conditional expectation. For any f in L^2(nu),

    ||1_B_l f|| <= ||1_B_l E_l f||+||1_B_l(I-E_l)f||
                <= sqrt(p_beta)||f||+||(I-E_l)f||.

For physical psi=Omega f in the normalized band [0,Lambda], QM-44 therefore gives the exact volume-independent estimate

    ||1_B_l psi||^2 <= [sqrt(p_beta)+cosh(beta) sqrt(1-exp(-2a Lambda))]^2.

This bound holds on every single link for the specified event, not on all links simultaneously. Along the inherited beta=(kappa+o(1))log(1/a), kappa=11/(3 pi^2), both terms vanish for fixed Lambda. At h0=3.9 the vacuum probability bound is a^(0.343886...+o(1)), and the conditional-energy term squared is at most O(Lambda) a^(0.256978...+o(1)). No lower on the true gap is used.

For completeness, use the QM-39 simultaneous good-line domain with paired-plaquette threshold s=(2 C_beta+u)/beta and exceptional projection bound d exp(a Lambda) as in QM-47. For any one spatial direction the deterministic fraction of links with H<h0 on that domain is <=min(1,2s/(4-h0)) for 2<h0<4. Consequently the average over the N^3 translates of the squared norm on the event 'H<h0 OR q in the opposite hemisphere' is bounded by

    min(1,2s/(4-h0)) + d exp(a Lambda)
     + [sqrt(p_beta)+cosh(beta) sqrt(1-exp(-2a Lambda))]^2.

The opposite hemisphere is defined only for H>=h0 in the last term. The bad-staple fraction is averaged with respect to the actual state's squared norm; no translation-invariant-state assumption is necessary. For power-of-two N>=W_min/a this vanishes on the inherited trajectory. It does not show simultaneous pointwise confinement or exclude collective slow states inside the good hemisphere. QM-39's prior proof is used with its original hypotheses and review status.

## 4. Strong-field transverse bimodal obstruction

The above results remove the antipodal-maxima geometry of QM-51 on aligned fields but not the general mixture issue. Construct a second abstract fibre, now with maximal spatial field h=4 e_0 (or H e_0, 2<H<=4). Let e_1 be a unit real axis perpendicular to e_0. Take identical independent reference endpoints with density proportional to cosh(5 beta e_1 dot w). This is again a strictly positive smooth mixture of allowed tilted Haar laws with tilt-field magnitude 5 beta, and the midpoint density has precisely the algebraic form exp(beta h dot q)F(q)^2 in section 1. It is not shown to satisfy the full Wilson eigenfunction equation across different exteriors; the reference axis is not an asserted gauge-invariant physical mode.

In the corresponding augmented joint probability with independent latent signs s,t, the unnormalized density is exp(beta G_st), where

    G_st=H q_0 +5s w_1+5t v_1+q dot(w+v).

The midpoint law is symmetric under reflection of the e_1 coordinate. Thus f(q)=sign(q_1) is centered of variance one (equator null). Predict its sign from w_1+v_1 as in QM-51. On the wrong-sign event, the same latent-sign estimate as QM-51 applies in the e_1 direction, and H q_0<=H, hence G_st<=H+2 sqrt(26). Explicitly for q_1>=0 and w_1+v_1<=0 the ++ sign case has temporal and latent contribution <=2, the -- case <=2|q-5e_1|<=2 sqrt(26), and opposite signs are bounded by concavity of sqrt. Reflection handles the other half.

For a lower bound on the normalizer, use s=t=+1 and choose

    q_*=(sqrt(3)/2,1/2,0,0),
    w_*=v_*=(5e_1+q_*)/sqrt(31).
    G_++(q_*,w_*,v_*)=H sqrt(3)/2+2 sqrt(31).

Reflect in e_1 for the -- component. In product geodesic caps of radius 1/beta about these three points, beta>=1, the energy changes by at most 18/beta: H<=4 for the first term, 10 for the two latent terms, and 4 for the temporal pair terms, using Euclidean distance <= geodesic distance and the unit-vector dot-product difference bound. Each Haar cap has mass >=c0 beta^-3 with c0=8/(3 pi^3). Keeping these two latent components, with combined weight 1/2, gives

    Z >= (1/2)c0^3 beta^-9 exp[beta(H sqrt(3)/2+2 sqrt(31))-18].

The prediction error bounds the Rayleigh quotient of the marginal angular generator and even the full midpoint conditional refresh from above, exactly as QM-51. Consequently

    gap(A) <= min(1,8 exp(18)c0^-3 beta^9 exp[-beta lambda_H]),
    lambda_H=2(sqrt(31)-sqrt(26))-H(1-sqrt(3)/2).

For all 2<H<=4, lambda_H>=lambda_4=0.4015913136...>0. Thus a polynomial lower does not follow even from maximal alignment, identical endpoint factors, the exact one-link algebraic square representation, and the mode-cone result together. The sign mode is transverse, not antipodal relative to the spatial field. This example does not show that the actual Wilson vacuum has such modes or that an order-a lower is impossible; its exponent times kappa is below one. It merely rules out the proposed inference from the listed local properties.

## 5. Next acceptance target and prior art

Need information relating the endpoint reference law rho_e to the actual spatial exterior, beyond its field norm and the one-link square identity. In particular a genuine Wilson estimate of transverse reference-mode weights or a low-band collective estimate could avoid the abstract transverse obstruction. Proving merely the absence of opposite-direction maxima, or better cap concentration, does not imply a polynomial marginal angular gap. The volume-uniform collective coercivity problem also remains independent. No BP, IR, SSC or continuum gate closure. The density differentiation and cap arguments are also adaptable to Abelian directional models and are not an independent nonabelian mass mechanism.

Prior art: the ambient/tangential derivative formulas for directional mixture densities are standard; Yikun Zhang and Yen-Chi Chen, Kernel Smoothing, Mean Shift, and Their Learning Theory with Directional Data, JMLR 22 (2021), 1-92, https://jmlr.csail.mit.edu/papers/v22/20-1194.html (indexed abstract and section 2.2 excerpt inspected). Mixture metastability is classical, see Andre Schlichting, Poincare and Log-Sobolev Inequalities for Mixtures, Entropy 21 (2019), 89 (abstract inspected, https://pubmed.ncbi.nlm.nih.gov/33266805/). No full PDF analysis. Candidate incremental material: application of the exact Wilson vacuum equation to the all-mode cone and low-band hemisphere exclusion, and the explicit strong-field transverse obstruction in the same abstract class. No exhaustive novelty audit, priority claim or independent review.

Executed 53451 deterministic JS controls in an isolated runtime: 33703 field, cone, tail and reflection inequalities, 19717 latent-sign/barrier comparisons, 31 scale arithmetic checks. Unit quaternions sampled by normalizing cube vectors for algebra checks only, not Haar sampling. Tests do not simulate the actual Wilson vacuum or solve its spectrum. Companion qm52-test.mjs reproduces the controls. Full repository suite not run.
