# Stage 41 — tilted SU(2) diffusion, actual Wilson conditional mixtures and collective variance budgets

Scope: pure SU(2) finite periodic spatial Wilson model, round unit S^3 metric on each link, actual ground-state stationary and transition probabilities of Stage 25. New all-beta single-link diffusion and mixture inequalities, also a specified product-tilt color-group version with an explicit size cost. They do NOT establish the collective approximate tensorization constants or a weak-coupling physical transfer gap. UV assertions are conditional on H_UV of Stage 17. Analytic arguments below require independent review, not a novelty or formal verification claim.

## 1. A uniform, growing spectral lower bound for tilted Haar on S^3

Identify SU(2) with the unit sphere S^3 in R^4 and normalize Haar. The law nu_h has density proportional to exp(h dot q). Rotate h to H times the first coordinate vector, H=|h|>=0; write x=q_0, a(x)=1-x^2, and the other coordinates as sqrt(a) times a unit vector on S^2. The marginal of x has unnormalized density rho_3(x)=exp(H x) sqrt(a). The symmetric diffusion generator (weighted round Laplacian) is
    L = a d_x^2 + (H a-3 x) d_x + a^-1 Laplacian_(S^2).
Its Dirichlet form is the integral of the round gradient squared. For each fixed H the smooth positive density on compact S^3 defines a selfadjoint elliptic generator with discrete spectrum, smooth eigenfunctions and constants as its kernel. The formula follows from the round metric dx^2/a + a ds_(S^2)^2, or the sphere Laplacian and the gradient drift H grad x. The angular harmonics of S^2 have eigenvalues l(l+1) for the negative Laplacian. Rotation invariance about the first axis yields the orthogonal radial/angular decomposition of the form.

Define the auxiliary radial operator L_5=a d_x^2+(H a-5 x)d_x, symmetric for rho_5=a rho_3. In the radial sector (l=0), if f is a nonconstant smooth eigenfunction of -L with eigenvalue lambda, g=f' satisfies
    (-L_5+3+2 H x) g=lambda g.
This follows by differentiating the radial eigen equation. A smooth rotationally invariant function on S^3 is smooth in x through the endpoints: in coordinates perpendicular to the pole it is a smooth radial function, even in the radius, hence smooth in the squared radius; the squared radius is a smooth coordinate in x at the pole. Thus g is bounded with the needed derivatives at the endpoints. Integrating the differentiated eigen equation against g rho_5 has no boundary terms since a rho_5 vanishes at both endpoints. Equivalently differentiate the radial operator and use its integrated squared generator identity. Nonconstant f gives g nonzero.

For l>=1 use the form of the l=1 operator as a lower comparison, since l(l+1)>=2. Substituting f(x)=sqrt(a) g(x) into the l=1 form yields the operator
    -L_5+3+H x
in L2(rho_5). Indeed a (sqrt(a))''+(H a-3x)(sqrt(a))'-2 sqrt(a)/a =(-3-Hx)sqrt(a), and the first-derivative coefficient on g is H a-5x. The substitution preserves the squared norm with the transformed weight. These identities may first be used on functions compactly supported away from x=+-1. For smooth sphere functions in any angular mode, approximating by cutoffs near the poles is valid in the form norm: for a cutoff in x of width epsilon, the extra energy is O(sqrt(epsilon)) times a squared uniform bound, because a rho_3=O((1-|x|)^(3/2)); the original energy and norm on shrinking caps tend to zero. Extend by form closure. The constant radial mode is excluded only for the radial eigenvalue calculation. The angular sectors are already centered.

We now give explicit positive supersolutions for both transformed one-dimensional operators. Let k be 2 for the radial derivative and 1 for the l=1 angular operator. Choose 0<=c<=1/5 and define
    alpha(x)=k/5-c x,    w(x)=exp[-H (k x/5-c x^2/2)].
Then w'/w=-H alpha, and direct differentiation gives
    [(-L_5+3+k H x)w]/w
      =3+5 c H x^2+[H^2 alpha(1-alpha)-c H](1-x^2).
For the angular alpha its range is [t,2/5-t] with t=1/5-c. For the radial alpha the range is [2/5-c,2/5+c], contained in [1/5,3/5]. Both imply alpha(1-alpha)>=t(1-t). If
    H t(1-t)>=6 c,
the coefficient H^2 alpha(1-alpha)-cH is at least 5 c H. The displayed potential is therefore >=lambda0=3+5 c H for every x and both k. The ground-state quadratic form identity (expand g=w u and integrate by parts)
    int [a |g'|^2+(3+k H x)|g|^2] rho_5
       =int a w^2 |u'|^2 rho_5 + int [(-L_5+3+k H x)w/w] |g|^2 rho_5
gives the claimed form lower. Endpoint terms vanish for the radial derivative as above, and the angular form lower follows first for compact support then by closure. Hence the radial nonconstant eigenvalues and every nonconstant angular sector have eigenvalues >=lambda0. This proves the tilted Haar Poincare bound Var_nu(f)<=lambda0^-1 int |grad f|^2. Complex functions follow by real and imaginary parts. All constants are for the round metric; no physical time unit or transfer operator enters.

The choice c=0 works for every H and gives the sharp zero-field value 3 (the coordinate functions of S^3 attain it at H=0). For H>=6 take t=6/(5H), c=1/5-t. Then H t(1-t)=(6/5)(1-t)>=6(1/5-t), yielding lambda0=H-3. Thus
    lambda_tilt(H)>=max(3,H-3).
For H>=3 the choice c=1/20 is also admissible: t=3/20, H t(1-t)>=153/400>3/10=6c. It gives lambda>=3+H/4. The calculator finds a stronger rational feasible c by bisection of the monotone condition on [0,1/5], supplemented by explicit feasible choices to preserve the elementary bounds even at huge H. The choice t=6/(5H+24) when t<=1/5 is valid since H t<=6/5 and t(H+6-Ht)>=6/5. These certificates prove a lower bound, not an exact eigenvalue. The diagnostic evaluates several radial and angular trial Rayleigh quotients by floating-point quadrature; these are upper trial values and merely sanity checks of the analytic lower.

## 2. Poincare inequality for arbitrary correlated field mixtures

For a fixed m>=1, use product tilted Haar measures p_h on (S^3)^m, with field vector h=(h_1,...,h_m), and allow an arbitrary mixing probability sigma(dh). Suppose each h_i belongs to a radius-R ball about a fixed baseline h_i^0 with |h_i^0|>=H0>=0. No independence of sigma is assumed; it may be discrete or singular. Every straight interpolation h(s) between two support fields stays in these balls. Put Hmin=(H0-R)_+ and use any lambda from section 1 certified at Hmin. The same c remains feasible at every H>=Hmin and its lower 3+5cH is increasing, so every p_h and every interpolating law has product Poincare constant <=1/lambda by tensorization. Stage 03 proves the tilted ambient quaternion covariance <=I/4; product covariance is block diagonal. Also the Poincare inequality applied to a linear score gives covariance <=I/lambda since the tangent gradient of a linear functional has norm at most the ambient coefficient norm. Use s0=min(1/4,1/lambda) for both.

Let g(h)=E_(p_h) f, f smooth on the product sphere. Differentiating normalized integrals,
    d/ds g(h(s)) = Cov_(p_h(s))(f, sum_i (h'_i-h_i) dot q_i).
Then |g'|^2 <= s0 |h'-h|^2/lambda times E_(p_h(s)) sum_i |grad_i f|^2. To compare the interpolating density to the endpoint densities, let Z(h)=product one-link normalizers. The one-link log Z is 1-Lipschitz in the ambient field norm (gradient is E q). Hence
    (1-s)log Z(h)+s log Z(h')-log Z(h(s))
       <=2s(1-s) sum_i |h'_i-h_i| <=m R.
Using the exact log-linear interpolation of the exponential-family densities and weighted arithmetic-geometric mean,
    p_h(s) <=exp(m R)[(1-s)p_h+s p_h'].
Cauchy-Schwarz in the interpolation integral now gives
    |g(h')-g(h)|^2
       <= (s0/lambda) |h'-h|^2 exp(mR)
           * (E_(p_h) gradEnergy + E_(p_h') gradEnergy)/2.
Here gradEnergy=sum_i |grad_i f|^2. All integrals are finite for smooth f; the field balls are compact at fixed finite m. Integrating over two independent draws of sigma uses |h'-h|^2<=4mR^2. The exact variance decomposition for nu=int p_h sigma(dh) is
    Var_nu(f)=int Var_(p_h)(f) sigma(dh)+(1/2)int |g(h)-g(h')|^2 sigma(dh)sigma(dh').
Thus the mixture Poincare constant obeys
    C_mix <= [1+2m R^2 s0 exp(mR)]/lambda.
This holds for the entire product group, and includes rare configurations rather than only typical fields. The bound becomes weak when m grows; tensorization of each conditional product law does NOT tensorize the correlated field mixture. For m=1, H0=0, lambda=3 and s0=1/4, this is C_mix<=1/3+R^2 exp(R)/6.

If the actual normalized field-mixing probability sigma independently satisfies an ambient Poincare inequality Var_sigma(G)<=C_field int |grad_h G|^2 sigma(dh) on smooth ambient functions, a distinct bound removes the exponential mR cost:
    |grad_h g(h)|^2 <=s0 Var_(p_h) f
by directional covariance Cauchy-Schwarz, then
    C_mix <= (1+s0 C_field)/lambda.
This is explicitly CONDITIONAL. The sigma in this result is the actual probability after including the field normalizers, not an arbitrary unweighted prior of neighbor fields. Singular sigma need not satisfy such an ambient inequality. No volume-uniform C_field is supplied here for the Wilson conditional color group.

## 3. Application to the actual vacuum and transition conditional laws

Use the full auxiliary ground-state transfer of Stage 25, h_g(U)>0 its normalized vacuum, and w(U)=exp[(beta/2) sum_spatial s(U_p)]. The positive eigen equation gives
    h_g(U)=w(U) F(U)/lambda_top,
    F(U)=int exp(beta sum_e U_e dot V_e) w(V)h_g(V) dV,
up to the harmless kinetic normalization. Thus the stationary density is proportional to w(U)^2 F(U)^2, and the transition density given U is proportional to exp(beta sum_e U_e dot V_e) w(V)^2 F(V).

Fix all spatial output links except one link e, or a specified group of m distinct spatial links with no two in one spatial plaquette. Each incident spatial plaquette contains exactly one varying link; its scalar trace is linear in that quaternion, and so w^2 factorizes as a product of local exponentials with baseline fields of norm <=4 beta on the free links. In F, the integral over V can be disintegrated with the factors for the fixed exterior held in a positive measure independent of the free U_e. The dependence on the free links is precisely exp(beta sum U_e dot V_e), hence F is an unnormalized mixture of product exponentials with field shifts beta V_e, |V_e|=1. The square F^2 is the analogous positive mixture with two independent copies before normalizing, shifts beta(V_e+V'_e) in the radius-2 beta balls. After multiplying by the fixed baseline exponential, normalize the mixture by weighting the mixing measure by the product of its one-link partition functions. Positivity, compactness and fixed finite volume justify this normalization. This proves the exact product-tilt mixture representation, with possibly correlated normalized mixing fields.

For the stationary conditional on the exterior, use R=2 beta, baseline magnitude <=4 beta. For the transition conditional on the exterior of the output group and arbitrary input U, include its explicit input temporal field beta U_e in the baseline, so R=beta and baseline magnitude <=5 beta. These are actual conditional probabilities, not fixed-exterior proxies for the stationary orbit bridge. Since the inequalities hold for all functions of the raw links they hold in particular for gauge-invariant functions, with exterior transformed consistently. For a single link, using H0=0 in section 2 gives the unconditional-in-exterior local constants
    C_mu,e <= 1/3+(2/3) beta^2 exp(2 beta),
    C_nu_U,e <= 1/3+(beta^2/6) exp(beta).
These improve the coarse e^(12 beta)/2 comparison of Stage 25; if the known baseline magnitude is larger than the mixture radius, the Hmin bound gives additional improvement. These are conditional DIFFUSION Poincare inequalities, not Gibbs sampler mixing of the whole slice or a physical transfer gap. For m>1 the color condition is essential and the generic mixture inequality still has the explicit exp(mR) cost. The all-beta bounds of section 1 also apply directly to any individual raw link of the full 4D Wilson law or auxiliary Euclidean cylinder with all its other variables fixed, since that conditional is a single tilt with its six incident contributions (Stage 03). At H large its Poincare constant is O(1/H) with no exponential comparison loss.

## 4. Why the mixture exponential cost is not merely an artifact

In the larger class of arbitrary one-link mixtures consider equal weights of the opposite tilted fields +-R times the first coordinate vector, R>=16. Its density relative to Haar is cosh(R x)/Z(R), x=q_0, by rotation symmetry. This is not a Wilson conditional law claim. Take the centered Lipschitz trial f(x)=clamp(R x,-1,1), which can be approximated in the form norm by smooth functions. Its variance is at least 1-p for p=nu(|x|<1/R); its Dirichlet energy is at most R^2 p since |grad x|^2<=1. The cap of chord radius R^-1/2 has Haar mass >=1/(8 R^(3/2)) by Stage 18 and x>=1-1/(2R) on it. Therefore Z(R)>=exp(R-1/2)/(8 R^(3/2)). On the equatorial strip cosh(Rx)<=e, and the Haar coordinate density is <=1, so its numerator is <=2e/R. Consequently
    p<=16 exp(3/2) sqrt(R) exp(-R) <=96 R exp(-R).
Use e<3 and sqrt(e)<2, and sqrt(R)<=R. At R>=16 the last expression is <1/2 (check R=16 using e^16>2^16 and monotonicity of R exp(-R)). Hence the optimal mixture Poincare constant satisfies
    C_mix >= (1-p)/(R^2 p) >=exp(R)/(192 R^3).
In particular no bound polynomial in R is possible for arbitrary mixtures, even though each individual tilt has an increasing diffusion gap. The leading exp(R) of the mixture upper is therefore essentially sharp at exponential order for the generic class, not necessarily for the actual Wilson mixing distribution. Numerical quadrature of the trial function is a diagnostic only; the analytic cap argument gives the lower.

## 5. Conditional collective criterion and its UV budget

Let E_e be conditional expectation on the complement of link e. Assume the ACTUAL stationary law satisfies
    Var_mu(f)<=A_mu sum_e E_mu Var(f|outside e)
and the actual transition laws nu_U satisfy the same approximate tensorization with A_nu uniformly in U (and both constants uniform in the chosen spatial volumes). These are collective hypotheses; for mu it suffices to have the bound on smooth invariant functions. By section 3 and summation the stationary gradient Poincare constant of Stage 25 is <=A_mu C_mu,e with the common local upper at H0=0. For the transition tangent score sum_e v_e dot V_e, conditioning on all but e leaves just v_e dot V_e plus a constant. Its conditional variance is <=|v_e|^2 since |V_e|=1. The assumed A_nu therefore gives the Stage 25 full score covariance bound K<=A_nu without a dimension multiplier. Apply its exact derivative/variance argument:
    a Delta >=1/[2(1+beta^2 A_mu A_nu C_mu,e)].
In particular for target physical E>0 it suffices that a<=1/(4E) and
    A_mu A_nu <=1/[4 a E beta^2 C_mu,e].
Both A constants refer to full stationary/transition conditional variance decompositions, not independent group or single-link constants. Local conditional Poincare alone does not establish them (cf. Stage 25 mixture counterexample). The conditional field criterion of section 2 gives another possible collective target; none is proved at weak coupling.

Under H_UV of Stage 17, a/a0 is comparable to beta^(51/121) exp(-s beta), s=3 pi^2/11>2. Therefore a times either of the two actual local Poincare upper NUMBERS tends to zero, with exponential slopes s-2 and s-1 respectively (polynomial prefactors allowed). This does not equate diffusion time with physical transfer time. The sufficient allowance for A_mu A_nu above grows at exponential slope s-2 up to polynomial factors. It is an allowance for a collective upper, not an estimate of the actual product. If an actual physical excitation remains at finite nonzero energy, Stage 25 also shows that too small a collective product would be impossible: since r=exp(-a E_exc), its ratio bound requires beta^2 A_mu A_nu C_mu,e >=r^2/(1-r^2). An excessively strong uniform polynomial factorization could force a diverging physical gap along the chosen scaling, rather than a nontrivial continuum theory. No existence of such excitation is assumed here. The UV arithmetic uses outward log intervals and a symbolic dyadic exponential upper exp(mR)<=2^ceil(mR/log2_lower). Its asymptotic slopes use the conservative log2_upper/log2_lower ratio, not an unjustified exact rounded exponent. The collective gap calculator uses actual supplied hypothetical constants and never marks a physical gap proved.

## 6. Implementation and review

tilted-diffusion.mjs implements rational supersolution feasibility and potential evaluation, exact/outward mixture and Wilson conditional budgets, the conditional latent-field and approximate tensorization criteria, and a symbolic UV audit. Huge powers need not be materialized. Exact tests check potential lower bounds, parameter validity, explicit limits, and symbolic arithmetic; floating point trial Rayleigh and antipodal-mixture quadratures are separate checks, not computed exact spectra or a verification of the full Wilson model. The emitted module/test sources are replayed in the JS runtime. The actual all-beta improvement is local: neither the collective factorization hypotheses nor an independent gap of Stage 40's block reference is supplied. No extension of the earlier strong-coupling endpoint, nonperturbative physical scale, continuum existence/nontriviality or theorem for arbitrary compact simple gauge groups. Independent mathematical review and Lean formalization remain open.

References: PROOF-03.md (tilted Haar covariance and linear conditional fields), PROOF-17.md (conditional UV scaling), PROOF-18.md (Haar cap), PROOF-25.md (actual stationary/transition law and trace-free score criterion), PROOF-34.md (relative local fiber energy), PROOF-40.md (collective reference target). The weighted sphere supersolutions and mixture interpolation estimates are derived here.
