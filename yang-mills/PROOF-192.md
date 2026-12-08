# Stage 192 — three-posterior-replica temporal tails and actual two-sided random-field control

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, exact stationary temporal-gauge Gaussian augmentation of Stages183,191 and invariant physical restriction. Establish a new exponential temporal-defect moment via three posterior replicas, with no spatial entropy or extensive volume factor for specified link sets. Transfer it to the actual two-sided random field in low-energy states and to a good-exterior pair angle of the local posterior. The spatial-defect corollary uses the inherited Stage61 estimate under its separate assumptions. No actual collective lower or continuum mass-gap theorem. Independent analytic review required.

## 1. Three posterior copies and a temporal defect moment

Let xi=sqrt(beta)(U+V)+G be the actual Stage183 augmentation of a stationary bond, with U,V conditionally independent and identically distributed given xi, and G standard Gaussian independent of the original endpoint pair. At fixed xi draw a THIRD independent posterior copy W with the same law pi_xi. Every distinct pair of these copies, together with xi, has precisely the original augmented pair law. In particular
    G_1=xi-sqrt(beta)(U+W), G_2=xi-sqrt(beta)(V+W)
are each standard Gaussian and individually independent of W. They are NOT asserted jointly independent, either unconditionally or given W.

Let F be any deterministic set of m distinct spatial links. Write D_F(U,V)=sum_(e in F)(1-U_e dot V_e), the exact sum of the corresponding temporal plaquette defects in the restored physical path. Then
    beta D_F(U,V)=|G_(1,F)-G_(2,F)|²/2
                <= |G_(1,F)|²+|G_(2,F)|².
Conditional Cauchy-Schwarz given W and the exact Gaussian squared-norm integral give, for every 0<t<1/4,
    E[exp(t beta D_F(U,V))|W]
         <= (1-4t)^(-2m).                             (1)
This uses the independence of EACH G_i from the common third copy, not independence between G_1 and G_2. It is an actual uniform conditional estimate on the three-copy augmentation; it is NOT a uniform conditional bound for the original pair given its own endpoint. With t=1/8 the right side is 4^m. Thus for A={D_F(U,V)>=u m}, 0<u<=2,
    Pr(A|W)<=p=min(1,4^m exp(-beta u m/8)).             (2)
In particular (2) bounds the vacuum probability without the entropy factor of Stage53, at arbitrary finite spatial geometry. No assumption on the unknown ground-state h or a weak-coupling trajectory is used.

For any physical f in L2(mu), write g=Jf, N=||f||², q=<f,(I-P)f>=E|f(U)-g(xi)|². Since W is independent of (U,V) conditional on xi, and A involves only U,V,
    E[1_A |g(xi)|²]
       <= E[1_A |f(W)|²] <= p N.                    (3)
The first inequality is posterior Jensen and the conditional independence; the second is (2) integrated against the third-copy weight. The same reasoning gives the full exponential moment with |g|² in place of its indicator. For the actual endpoint weight a triangle inequality yields
    ||1_A f(U)|| <= sqrt(p N)+sqrt(q),
    E[1_A |f(U)|²] <= min(N,2pN+2q).                  (4)
The identical statement holds for V. The first, sharper square-root form is also valid. These are all-function estimates. In particular for a normalized physical band H_phys=-log(P)/a<=E, the last upper is min(1,2p+2aE). The temporal event lives on the original stationary pair even though its proof uses an auxiliary third copy. No probability in a low-energy state has been identified with the vacuum probability. The additive q in (4) matters; it does not yield small relative energy suppression of an arbitrary exceptional physical gradient.

## 2. Actual two-sided external field

In Stage191's stationary path let U=X_0, U_-=X_-1, U_+=X_1, and let L=xi_-1,R=xi_0 be the two adjacent Gaussian observations. Use H_e=sqrt(beta)(L_e+R_e) for the actual external field coefficient in the LOCAL conditional spatial density
    pi_(L,R)(dU) proportional to exp(beta S_spatial(U)+sum_e H_e dot U_e) Haar(dU).
Its exact realization in the original augmented path is
    H_e=beta(2U_e+U_-,e+U_+,e)+sqrt(beta)(G_-,e+G_+,e).
The two standard noises are independent of the complete original path and of each other. Write D_-=D_F(U_-,U), D_+=D_F(U,U_+). Directly,
    sum_(e in F) H_e dot U_e
       = beta(4m-D_--D_+)+sqrt(beta) Z_F,
    Z_F=sum_(e in F)(G_-,e+G_+,e) dot U_e.
At fixed original path Z_F is centered normal of variance 2m. Hence for every nonnegative integrable weight A of that path, the negative-noise event Z_F<=-sqrt(beta) delta m/2 has weighted probability at most exp(-beta delta² m/16) E A. This is a true uniform conditional Gaussian tail.

For 0<delta<=4 consider the latent-only, gauge-invariant event
    B_F={sum_(e in F)|H_e| <= (4-delta) beta m}.
Since H_e dot U_e<=|H_e|, occurrence of B_F implies
    D_-+D_+-Z_F/sqrt(beta) >=delta m.
Therefore either D_->=delta m/4, D_+>=delta m/4, or Z_F<=-sqrt(beta) delta m/2. For each of the two temporal events apply (4) in the corresponding one-bond marginal, with central U as one endpoint; the additional path variables do not change that marginal. Put
    p_t=min(1,4^m exp(-beta delta m/32)),
    p_g=exp(-beta delta² m/16).
Then for all f,
    E[1_(B_F)|f(U)|²] <= min(N, 4p_t N+4q+p_g N).       (5)
There is no independence assumption on the two defect sums or on the external fields. The union bound suffices. Since B_F is measurable in L,R, conditional Jensen gives the same upper for the weight |E[f(U)|L,R]|². For normalized physical band states the upper is min(1,4p_t+4aE+p_g). At fixed delta>0 this tends to zero when beta->infinity and aE->0, uniformly for specified sets F of any size (once the per-link exponential rate is positive). This statement does not assume a scale law. A union over all possible F or a field-dependent selected F needs a separate counting or energy argument. In particular (5) controls low total external magnitude, not all forms of unfavorable spatial alignment.

## 3. Actual good-exterior pair angle in the two-sided posterior

Choose two distinct spatial links e,j sharing exactly one elementary spatial plaquette. On periods >=4 a pair shares at most one face. At fixed L,R and all other spatial links, absorb the orthogonal shared-face bilinear matrix into one coordinate. The exact conditional pair law has the form
    exp(A dot u+B dot v+beta u dot v),
with A and B including the external fields H and the THREE remaining spatial staples per link (coefficients beta). Their norms are independent of the orthogonal coordinate change. The raw central fields U_e,U_j and original spatial plaquette traces provide, pointwise in the full augmentation, for either link,
    A dot U_e = beta(7-d_- - d_+ - S_e)+sqrt(beta) Z_e
in its original coordinate, where S_e is the sum of defects of the three other spatial faces incident to that link and d_-,d_+ are its two temporal defects. The analogous identity for B is identical in original leaf coordinates. Here Z_e is the scalar noise projection of section2 with m=1. There are exactly three spatial terms because the shared face is omitted. Consequently for 0<delta<=3, |A|<=(7-delta)beta implies at least one of
    d_->=delta/6, d_+>=delta/6,
    S_e>=delta/3,
    Z_e<=-sqrt(beta) delta/3.
Indeed if all these inequalities fail the sum of the two temporal defects, spatial defects and negative noise contribution is strictly less than delta. The noise tail is at most exp(-beta delta²/36) conditionally on the entire original path. The temporal events have bounds from (4) with m=1 and u=delta/6.

For the spatial event alone use the actual stationary spatial-band estimate of Stage61, based on Stage53, with beta>=8 and spatial periods divisible by four. In its notation set
    B_ent=1+6 log 2+(1/4) sum_i L_i^-1 log(beta/8),
    alpha=7 beta/64, C_ent=12 B_ent+1.
For any normalized physical band state H_phys<=E,
    E[1_(S_e>=delta/3)|f(U)|²]
       <= p_s=min(1,exp(aE+3 C_ent-alpha delta/3)).
This invokes the inherited three-spatial-face weighted tail, not a conditional probability at arbitrary fixed exterior. Any certified upper on B_ent is sufficient. Independent review of the inherited result is required. With
    p'_t=min(1,4 exp(-beta delta/48)),
    p'_g=exp(-beta delta²/36),
we obtain, in that physical band, an upper
    p_bad=min(1,4p'_t+4aE+p'_g+p_s)
for the mass of either low-field event; the union of the two has upper min(1,2p_bad). Since the bad exterior event depends only on L,R and the frozen spatial complement of the pair, Jensen transfers the bound also to the conditional mean of f on that exterior. No factor equal to the spatial volume has occurred for this prescribed pair.

On the good exterior both |A|,|B|>(7-delta)beta. For every value of the other free link each conditional one-link field magnitude is at least (6-delta)beta. The true tilted Haar gradient Poincare lower of Stage41 gives lambda=max(3,(6-delta)beta-3). The derivative argument of Stage96 then gives
    rho_good <= min(1,beta/lambda).
For precision, the conditional-mean channel derivative of a Lipschitz test in a unit tangent direction is covariance with beta times a unit linear functional of the other coordinate. Applying the tilted Poincare inequality to both functions bounds its Lipschitz constant by (beta/lambda) times the original Lipschitz constant. The adjoint channel has the same bound. Iterating their positive selfadjoint product and using compact diameter, the spectral theorem and density of centered Lipschitz functions gives the displayed all-L2 maximal correlation upper. Thus the sum of the two conditional heatbath projection deficits has gap >=1-rho_good at each such exterior, by the two-range argument of Stage178. This is a genuine conditional pair lower under a criterion whose failure has an ACTUAL low-energy state-weighted probability bound, not a uniform assertion for every Gaussian field.

## 4. Honest collective limitation

Even as delta is made small and beta grows, the sufficient pair angle above approaches 1/6, and the spatial plaquette conflict degree upper 12 does not give a row sum below one by this estimate. This result is therefore not a Dobrushin or anticommutator proof of collective mixing on the local posterior. The bad-exterior mass estimate is NOT a relative estimate for the exceptional part of an arbitrary conditional heatbath energy. In particular (4)-(5) have additive physical deficit errors and (3) controls a latent conditional mean, not the energy of arbitrary functions of all spatial coordinates at fixed latent field. The favorable-field condition also does not by itself control extended neutral modes. The dependence of the actual latent path measure on spatial volume and beta remains unresolved.

The genuine new probabilistic input is (1)-(2), based on exact three-copy Gaussian conditioning, and the resulting volume-free field-alignment estimates. These do not resolve Stage190's missing blanket variance, the collective weak-coupling Stage176 lower, or the Stage169 independent finite-physical-time contraction. No independent scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Next seek an actual collective comparison exploiting the joint law of favorable fields and the gauge-invariant spatial directions, rather than sum the present pair-angle estimates. Independent analytic review required.

## 5. Implementation

continuum-three-replica-field-tail.mjs calculates outward exact rational dyadic upper budgets for the temporal moment tail, the two-sided field tail and the good pair criterion, using exp(-x)<=2^-floor(x) for x>=0. For a signed exponent a nonpositive rate is capped at the trivial one. The entropy input for the spatial estimate is supplied, not verified by the program. Materialized probability exponents may be capped at 4096, always weakening an upper. Diagnostics verify the three-copy difference and conditional independence algebra on a finite rational model, spatial pair incidence, and exact rational budgets. They do not integrate the actual Wilson law, evaluate its spectrum or independently verify the analytic proofs.
