# Stage 174 — collective quasi-invariance and energy-relative auxiliary momentum control

Scope: actual finite spatial SU(2) Wilson theory with stationary restored Euclidean path, beta>0, Stage173's slab [0,T+1] and exterior-measurable transported link variations. Establish uniform conditional finite-shift relative entropy and Renyi bounds, all-observable response estimates, and high-frequency spectral suppression for the exact density-compensated shift group on the path Hilbert space. This controls a class of collective modes without requiring that the test observable be an action score. It is not a full neutral spectral inequality or continuum construction. Independent analytic review required.

## 1. Conditional finite-shift change of law

Use Stage173's selected parallel spatial links, common-root transports, real weights w_j and alpha_t, fixed unit root color n. Fix the complete exterior Z including both full spatial endpoints and all temporal links. The free variables have the actual normalized conditional Wilson law nu_Z proportional to exp(-beta S) against product Haar, with endpoint factors constant. Let R_s be the simultaneous left multiplication by exp(s alpha_t w_j Ad_(C_(j,t)^-1)n) of the selected links. It preserves Haar and Z, and R_s R_t=R_(s+t). This is a coherent shift group, not the gradient flow of Stage162. Its derivative D has Haar divergence zero. Stage173 proves for all free fields and exteriors
    Y=DS, E_nu Y=0, E_nu Y^2<=L/beta,
    |D^2 S|<=L=(sum_j w_j^2)[8 sum_t alpha_t^2+sum_(t=0)^T(alpha_t-alpha_(t+1))^2],
    E_nu exp(u Y)<=exp(u^2 L/(2 beta)), u real.
The same second derivative budget applies along the entire shift trajectory since it is an all-field bound. In particular
    |S(R_s x)-S(x)-sY(x)|<= L s^2/2.
Write nu_s=(R_s)_*nu (at fixed Z). Its exact normalized likelihood relative to nu is
    rho_s(x)=exp(beta[S(x)-S(R_-s x)]).
No extra normalization or extensive density comparison is used, since the map preserves Haar. Its relative entropy is
    KL(nu_s||nu)=beta E_nu[S(R_s x)-S(x)]<=beta L s^2/2.
The reverse KL has the same upper by replacing s by -s and taking expectation under nu. Both are nonnegative. For real p>=1, a change of variables gives
    E_nu rho_s^p=E_nu exp((p-1)beta[S(R_s x)-S(x)]).
Apply the Taylor bound and Stage173's actual conditional sub-Gaussian score estimate to obtain
    log E_nu rho_s^p <= p(p-1) beta L s^2/2.             (1)
In particular chi^2(nu_s||nu)<=exp(beta L s^2)-1. These estimates hold at arbitrary beta and every exterior; no assumption on correlations of selected links is made.

For arbitrary complex or real H in conditional L2(nu), write h=E_nu H. The shift may change its law but not its mathematical domain: at fixed finite lattice rho_s and its reciprocal are bounded for each finite s. By Cauchy-Schwarz,
    |E_nu[H(R_s x)-H(x)]|^2
       =|E_nu[(rho_s-1)(H-h)]|^2
       <= (exp(beta L s^2)-1) Var_nu H.                (2)
This is a finite-response inequality for arbitrary observables, not just for DS. It is a lower bound on variance if the actual response is known. It does NOT bound Var H above by the response; observables invariant under a particular shift have zero response regardless of their variance.

## 2. Transfer of finite responses to the actual physical path

Let X_t be complete spatial slices and P the original positive reversible physical transfer in stationary L2(mu). Fix an interior t and put j=min(t,T+1-t)>=1. For a physical L2 function f, H=f(X_t) on the slab. Since Z includes both endpoints, conditional projection and the exact physical Markov identity give
    E Var(H|Z)<=||f||^2-||P^j f||^2
               =<f,(I-P^(2j)) f> = q_(2j)(f).          (3)
For example if the closer endpoint is earlier, reversibility and the Markov property give its conditional mean P^j f. For the later endpoint use time reversal. These identities hold for invariant functions on the restored path; no Markov property of the selected coordinates alone is assumed.

Let g be any L2(Z) function, including any test of both physical endpoints. Integrate (2) against g using Cauchy-Schwarz, with the uniform constant L, and obtain
    |E[conj(g)(f((R_s X)_t)-f(X_t))]|
       <= sqrt(exp(beta L s^2)-1) ||g|| sqrt(q_(2j)(f)). (4)
The expression f((R_s X)_t) is well defined by evaluating the full transformed central spatial slice. A fixed color n may be used for this estimate on the raw restored path, even though its transformation is covariant rather than invariant if n is not also rotated. The physical observable f before transformation remains invariant. For a physical energy band H_phys=-log(P)/a<=E, the last square root is at most sqrt(1-exp(-2jaE))||f||. Thus finite responses correlated with arbitrary exterior tests are energy-controlled. This is not a bound for the unweighted L2 norm of pointwise composition f(R_s X)-f(X); no such inference is made from the chi-square estimate.

## 3. Exact auxiliary unitary group and all-function frequency control

Work on the ordinary full stationary slab path Hilbert space L2(lambda), including the exterior Z. The conditional measures nu_Z disintegrate lambda, and R_s fixes Z. Formula (1) therefore supplies the exact full Radon-Nikodym derivative rho_s for (R_s)_*lambda. Define
    U_s H(x)=sqrt(rho_s(x)) H(R_-s x).
It is unitary by change of variables, and forms a group because rho_(s+t)(x)=rho_s(x) rho_t(R_-s x). At fixed finite geometry the coefficients and action derivatives are uniformly bounded, and the specified transports are continuous products of the exterior coordinates. For bounded continuous H, dominated convergence gives strong continuity at s=0, then density and unitarity give it for the complete Hilbert space. Let K be the selfadjoint Stone generator with U_s=exp(i s K). This is an AUXILIARY collective derivative generator on path space, not the physical Hamiltonian or a Peter-Weyl label projection of Stage25.

For h any L2(Z) function, U_s h=sqrt(rho_s) h since the exterior is fixed. The derivative at zero is (beta/2)Y h. The score is bounded at fixed finite lattice (the weights and finite face incidences bound it for all exterior assignments), so the derivative exists in L2 even for an unbounded square-integrable exterior function. By (3) of Stage173 for the fixed component,
    ||K h||^2=(beta^2/4) E[|h|^2 Y^2]
              <= (beta L/4)||h||^2.                    (5)
No assertion that h is invariant under U_s itself is made: the density compensator changes it. Alternatively Jensen applied to the affinity E sqrt(rho_s) and reverse KL gives ||(U_s-I)h||^2<= (beta L s^2/2)||h||^2, which also proves a continuity bound. Equation (5) is the sharper derivative estimate. For fixed color n, K need not preserve gauge-invariant functions; its projection is an auxiliary diagnostic of physical f embedded in the full path Hilbert space. The bounds hold uniformly in the choice of unit n.

Let Q_Lambda=1_(|K|>=Lambda) for Lambda>0. The spectral theorem and (5) imply ||Q_Lambda h||<=sqrt(beta L)/(2 Lambda)||h||. For H=f(X_t) decompose H=h+(H-h), h=E[H|Z], and apply (3):
    ||Q_Lambda f(X_t)||
      <= sqrt(q_(2j)(f)) + sqrt(beta L)/(2 Lambda)||f||. (6)
In particular for every normalized f in the FULL physical energy band <=E,
    ||Q_Lambda f(X_t)||^2
      <= min(1,[sqrt(1-exp(-2jaE))+sqrt(beta L)/(2 Lambda)]^2)
      <= min(1,4jaE+beta L/(2 Lambda^2)).                (7)
This estimates high frequencies of arbitrary physical states under the specified coherent shift, including superpositions and center-even functions. It does not merely bound the distribution of Y. No assumption of commutation between the auxiliary spectral projection and the physical transfer is used or needed. It also does not calculate the true probability or spectrum of any continuum field.

Conversely, if a normalized physical test f is independently known to have auxiliary high-frequency weight ||Q_Lambda f(X_t)||^2>=m, then positivity of P implies q_(2j)(f)<=2j q_1(f), where q_1=<f,(I-P)f>. Thus (6) implies
    q_1(f)>=(sqrt(m)-sqrt(beta L)/(2 Lambda))_+^2/(2j)
            >= max(0,m/2-beta L/(4 Lambda^2))/(2j).     (8)
The second inequality follows from 2ab<=a^2/2+2b^2 (or directly expanding the positive-part square). Dividing by a gives the same lower on <f,H_phys f> when finite, since -log(P)>=I-P by spectral calculus. This is a genuine conditional physical energy test: its input m must be proved for the particular state or state space. No claim is made that every centered physical state meets such a lower, or that (8) establishes the physical mass gap.

## 4. Explicit coherent profile and scaling limitation

For a simple nonzero shift at every interior slice, choose w_j=1/N, alpha_t=1 for t=1,...,T, with zero weights on endpoints. Stage173's budget becomes L=(8T+2)/N, since only the two boundary time differences are nonzero. A shift parameter s rotates each selected link by angle s/N in its transported color; this normalization is essential. For a fixed number of slices and large N/beta, finite s produces a small conditional relative entropy even at increasing beta. The bound also holds when T grows, as long as beta(8T+2)/N is controlled. At fixed j and a->0, (7) tends to zero if beta L/Lambda^2->0. This is an actual all-band suppression in the stated auxiliary variables.

It does NOT show that a macroscopic physical collective field is invariant under a finite rotation of every link. Rotating every link by a fixed angle requires s growing like N in this profile, and (1) may then be large. Similarly j may grow with the physical scale and ja need not vanish. Nor does an auxiliary momentum threshold have a known cutoff-independent relation to all long-wavelength neutral physical excitations. A function of unselected yz plaquettes, for example, is exterior-measurable with zero finite-shift response (2), and its entire conditional residual in (3) is zero even when its stationary variance is positive. Such functions exist because the stationary Wilson slice has a positive continuous density. The estimate cannot bound that remaining exterior variance by a positive lower on physical energy. An analogous auxiliary control for a collection of shifts requires a collective completeness and quantitative norm inequality; a per-generator upper cannot simply be summed without examining that issue.

## 5. Status and next question

Stage174 extends the score argument into finite quasi-invariance and all-function auxiliary spectral control. It gives an explicit energy lower for a state with a certified collective high-frequency component, but no proof of such a component for every centered state. The missing mechanism is to control the common low-frequency part across a family of covariant shifts, or derive an independent collective variance/correlation estimate on that part. The latter is precisely the difficulty in the neutral sector rather than in the finite-shift constants. No independent bound of the Stage169 window correlation below one at physical separation, nonperturbative cutoff law, or continuum reconstruction is proved. All six Stage153 global gates remain open. No all-group extension, novelty claim or formal proof verification. Independent analytic review required.

## 6. Implementation

continuum-collective-shift-response.mjs computes exact rational entropy, log-moment and outward squared momentum budgets, with the uniform-interior profile L=(8T+2)/N. It checks the unitary likelihood cocycle, norm and affinity identities in a finite four-state cyclic shift with rational square-root likelihoods, and arithmetic for the derived bounds. The diagnostic is not an actual Wilson spectral computation or verification of the analytic proof; the supplied momentum weight in (8) is an independent hypothetical input unless separately certified. No numerical Wilson integration.
