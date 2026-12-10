# QM-77 — Noisy physical observation and exact posterior block reconstruction

Baseline cc5e37a0d10c4b7339b01e13ae7a970c2e5cfca4 (QM-76).
Replace backward Wilson flow by exact posterior reconstruction of the original field. The positive result is a dimension-free comparison of the reconstruction form with the original block form, including a weighted good-set version. This is a general probability argument, not an interacting mass-gap mechanism.

## 1. Actual Wilson block and observation channel

Let mu be the finite SU(2) Wilson law with normalized Haar reference. Freeze the exterior E of a deterministic link block B. For almost every exterior e let pi=mu(dU_B|E=e). The argument below holds for any such conditional probability, and hence for actual Wilson conditionals at all finite beta. Use a measurable finite-dimensional real observation F_e(x), where x=U_B, and observe

    Y=F_e(x)+sigma Z, sigma>0, Z standard normal in R^k.

The observation may be gauge invariant, for example a weighted vector of normalized traces of contractible loops evaluated after a forward Wilson flow. Such an observation need not be microscopically local: the exterior is frozen in the conditional experiment. If F is gauge invariant and the block is a fixed set of links, the conditional construction is gauge equivariant by uniqueness of the conditional law (or directly by the positive Wilson density and gauge-invariant Gaussian likelihood).

For fixed exterior, denote the Gaussian density by q_x(y), and p(y)=int q_x(y) pi(dx)>0. Reconstruct x' by the exact posterior pi_y(dx')=q_x'(y) pi(dx')/p(y). One sweep x -> Y -> x' defines a reversible positive Markov kernel R on L2(pi), since its joint two-end measure is int p(y) pi_y(dx) pi_y(dx') dy. It leaves the exterior unchanged. This is an existence statement for the kernel, not an efficient sampling algorithm. It uses no inverse flow.

For real f in L2(pi) define D_R=<f,(I-R)f>_pi and V=Var_pi f. Exact conditional variance and Bayes identities give

    D_R=E_Y Var_piY(f)=V-Var_Y(E[f|Y]),
    D_R=1/2 int pi(dx) pi(dx') (f(x)-f(x'))^2 K(x,x'),
    K(x,x')=int q_x(y)q_x'(y)/p(y) dy.                    (1)

All squared-difference identities extend by Tonelli; the forms are finite since D_R<=V. The posterior mean operator is a contraction and R=C* C. Thus both stationarity and comparison with the original conditional block heat bath are exact.

## 2. Pairwise reconstruction lower and uniform block comparison

Cauchy-Schwarz with p(y) dy a probability gives

    K(x,x') >= [int sqrt(q_x(y)q_x'(y)) dy]^2
             = exp(-|F_e(x)-F_e(x')|^2/(4 sigma^2)).       (2)

The Gaussian affinity formula follows by completing the square at the midpoint of the two means: sqrt(q_x q_x') is a normalized Gaussian of covariance sigma^2 I times exp(-|F_e(x)-F_e(x')|^2/(8 sigma^2)). This is pointwise pairwise minorization, stronger than a single variance bound. It holds in arbitrary finite observation dimension and for any prior.

If ess diam_pi F_e<=d, then R(x,dx')>=c pi(dx') for pi-almost all x, with c=exp(-d^2/(4 sigma^2)). In particular

    c Var_pi(f) <= D_R(f) <= Var_pi(f).                   (3)

Integrate over the original exterior marginal to obtain c D_B(f)<=D_recon,B(f)<=D_B(f), provided the same d bound holds almost surely. The inequalities sum over any family of blocks with nonnegative weights. No independence of blocks is assumed.

Example: F=(sqrt(w_j) f_j)_j for normalized gauge-invariant loop traces f_j in [-1,1], with deterministic nonnegative weights summing to at most one. These may be measured on the forward-flowed field or directly on the original field. Then d<=2 independently of the number of loops, lattice size, beta, exterior or flow time, hence c>=exp(-1/sigma^2). This observation is bounded but is not assumed to be a complete family of renormalized probes. Normalizing the weights can dilute sensitivity to individual probes; the estimate does not guarantee their retention or continuum convergence.

For any block family the full reconstruction form is sandwiched between the original block form and its fixed positive multiple when d/sigma is bounded. Consequently a uniform original-block Poincare inequality would imply one for reconstruction; conversely a uniform reconstruction Poincare inequality would imply the original one. This is an equivalence up to explicit constants, not a way to prove either inequality by (3) alone.

## 3. Weighted good-set refinement for unbounded renormalized observations

Fix the exterior as before, center f by its conditional mean, and let G be any measurable good set on which the observation diameter is <=d_G. Write p_G=pi(G) and L_bad=int_(G^c) f^2 dpi. Restrict (1) to good pairs and apply (2). The exact good-pair variance is

    1/2 int_G int_G (f(x)-f(x'))^2 dpi(x) dpi(x')
        =p_G int_G f^2 dpi-(int_G f dpi)^2
        >=p_G Var_pi(f)-L_bad,

because int_G f=-int_Gc f and Cauchy-Schwarz bounds its square by (1-p_G)L_bad. Hence

    D_R(f)>=exp(-d_G^2/(4 sigma^2))
             [p_G Var_pi(f)-L_bad]_+.                     (4)

Integrating over exterior produces the corresponding weighted lower bound, including exterior-dependent good sets. For example, if p_G>=1-epsilon and d_G<=d uniformly, one obtains

    D_recon,B(f) >= c[(1-epsilon)D_B(f)
        - E_mu(1_bad (f-E[f|outside B])^2)].

For bounded f, rare events can control the error via its oscillation squared times their probability. For arbitrary normalized physical states, small probability alone does not bound the weighted error. Equation (4) makes the missing weighted estimate explicit. No physical-band bound for that error is proved here. Nor does a variance lower for selected probes imply all-function collective coercivity.

## 4. Free Gaussian filter and retention tradeoff

To see why (3) cannot by itself prove a mass gap, use the massless Gaussian block comparison from BP-01-02. The same positive posterior reconstruction form is dominated by the full original Gaussian block form, for every observation and noise choice, even unbounded observations for which (3) is not uniform. Thus any family of normalized soft modes whose original block Rayleigh quotients vanish also has vanishing reconstruction quotients. The previous free color-singlet control is not removed by changing the reconstruction method. This uses only domination, without claiming that the interacting Wilson law equals the Gaussian comparison.

For a separate exact illustration of the information tradeoff, let a scalar coarse coordinate X be centered Gaussian of variance v>0 and let Y=X+sigma Z with independent standard normal Z. Completing the square gives posterior variance v sigma^2/(v+sigma^2), and posterior mean vY/(v+sigma^2). On the linear mode f=X the ratio D_R/Var f equals sigma^2/(v+sigma^2); the retained fraction Var(E[f|Y])/Var f equals v/(v+sigma^2). In the general model these two fractions sum to one by (1). Thus highly accurate retention of a particular fluctuating mode means small reconstruction energy on that mode. With low noise the observation may be good for retaining information, but conditional reconstruction alone then need not relax that physical mode. With high noise the reconstruction approaches ordinary block refresh for bounded observations; this does not prove a block gap or physically faithful coarse dynamics.

## 5. Decision, prior art, handoff

The inverse-flow instability of QM-76 is avoided as an algorithmic definition: the exact posterior kernel needs only forward observation and sampling from the actual conditional law. The price is that this sampling can be as hard as the original interacting block problem. No quantitative speed of sampling, physical transfer bridge, or original-block gap follows. The useful precise refinement is the pairwise comparison and its good-set version for weighted errors. To proceed, distinguish ultraviolet reconstruction from a genuinely contracting coarse dynamics. Require an actual Wilson-law estimate of the retained neutral coarse source channel or a physical-scale block inequality, with a mechanism failing the Gaussian control. Do not count posterior stationarity or artificial independent refresh as evidence of a quantum mass gap. No BP, IR, SSC or continuum gate closed.

Prior art: ordinary data augmentation, conditional variance, Hellinger affinity and Cauchy-Schwarz are standard. Related input-constrained Gaussian channel contraction results: Polyanskiy and Wu, Dissipation of Information in Channels With Input Constraints, IEEE Trans. Inf. Theory 62 (2016), 35-55, https://doi.org/10.1109/TIT.2015.2482978; Strong Data-Processing Inequalities for Channels and Bayesian Networks, https://doi.org/10.1007/978-3-319-55347-4_7 (indexed abstracts inspected). Standard Gaussian channel contraction bounds already imply dimension-independent variance comparisons; no novelty claim for the general probability mechanism. Candidate technical material is the explicit pointwise posterior-pair lower, the weighted conditional good-set formula, and their application to the original Wilson physical-block reconstruction problem with the free-mode and retention limitations. Preliminary prior-art review only, no independent correctness or priority certification.

Tests: qm77-test.mjs, 8659 deterministic auxiliary checks PASS in isolated JS runtime, including numerical pair kernels for 160 finite discrete priors with scalar Gaussian observation, posterior variance and total variance identities, good-set bounds, and Gaussian linear-mode arithmetic. Maximum scaled numerical residual 9.14e-15 (rounded upward). These do not simulate the Wilson Gibbs field, prove continuum estimates or independently verify the analytic argument. Full suite not run. Reproduce: node yang-mills/qm77-test.mjs.

Changed files: this proof/handoff, qm77-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
