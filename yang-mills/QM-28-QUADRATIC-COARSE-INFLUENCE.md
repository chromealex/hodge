# QM-28 — quadratic coarse influence and information-loss budget

Baseline bfb9d7e3db592ef29825e95a5f955e449a51540b, 2026-12-10; mathematical predecessor QM-27 at a0e5668c. Use the actual straight-path decimation of QM-11. Prove a quadratic (rather than linear) bound on the conditional influence of its coarse coordinates, and a square-root-size information-loss estimate for its observable algebra. A positive induced coarse gap is NOT the original Wilson block gap or the physical mass gap.

## 1. Exact marginal mixture and quadratic influence

Retain the geometry and private separated link sets R of QM-11. For any chosen collection of m coarse straight paths with b>=4 fine links per path, their holonomies G_i, conditional on the complement Z of the selected private links, are independent with Haar densities p_i(z,g). We inherit the explicit bound
    1-eps <= p_i(z,g) <= 1+eps,
    eps=(D0-1) r^(b-4), D0=32(1+6 beta)^(3/2), r=4 beta/(4 beta+1).
Only the regime 0<=eps<1 is considered. At beta=0 the private links are exactly Haar. This estimate holds in the actual finite Wilson conditional law with any additional fixed exterior avoiding the chosen private links. It is an inherited analytic estimate, not rerun here.

The coarse marginal is a mixture of product measures over Z. Conditioning on any other coarse coordinates just replaces the latent prior by its Bayes posterior; the unobserved coordinates remain independent given Z. This is valid for almost all coarse exterior data and has a positive continuous version for the finite Wilson geometry.

For any distinct coarse indices i,j, freeze all other coarse coordinates (and, if desired, an arbitrary coarse exterior). Denote the resulting latent prior by lambda. Replacing the observed value of G_j from u to v changes the posterior law of Z by a likelihood ratio proportional to p_j(z,u)/p_j(z,v). Its max/min ratio is at most ((1+eps)/(1-eps))^2. The elementary likelihood-ratio TV bound of QM-26 gives posterior total variation at most eps. Also the channel z -> G_i has TV diameter at most eps: integrate the absolute density difference, bounded by 2 eps relative to normalized Haar, and divide by two. TV contracts under a Markov channel with its TV diameter as coefficient. For completeness, a zero-mass signed measure is the difference of two probability measures times its TV norm, and their output difference is an average of differences of two channel outputs. Thus
    C_ij^coarse <= eps^2.                                   (1)
This is uniform in the latent prior, in the chosen coarse exterior, and in the total volume. A two-coordinate binary model with latent S=+/-1 equally likely and p_i(s,x)=1+eps*s*x relative to uniform binary measure saturates (1). The actual Wilson holonomy channels need not attain this bound.

For the conditional marginal heat-bath generator of any patch of m coarse coordinates, in the unscaled sum-of-single-coordinate-projections convention, the Dobrushin interdependence matrix has row and column sums <=(m-1)eps^2. By the classical Dobrushin spectral-gap theorem (Wu 2006, Theorem 2.1, with discrete metric, so Wasserstein distance equals TV),
    gap(H_coarse_patch) >= 1-(m-1)eps^2                     (2)
whenever the right hand side is positive. In particular any patch with m eps^2 ->0 has a lower tending to one uniformly in its exterior, independently of total ambient volume. On the inherited logarithmic tuning, b proportional to 1/a makes eps smaller than any power of a, so this applies to any polynomially growing m. The gain over the global density comparison of QM-11 is that the relevant size budget here is m eps^2, not m eps. It is not a Wilsonian RG for the retained complementary fine fields.

## 2. Quantitative information loss at the same size scale

Let nu be the product Haar measure on the chosen m coarse coordinates, P_z their conditional product density relative to nu and mu_G their marginal. For any z,z', define A(z,z')=int sqrt(P_z P_z') dnu, the Hellinger affinity. The pointwise inequality
    sqrt(p_i(z,g) p_i(z',g)) >= sqrt(1-eps^2) (p_i(z,g)+p_i(z',g))/2
follows by minimizing 2 sqrt(t)/(1+t) over the possible ratios t in [(1-eps)/(1+eps),(1+eps)/(1-eps)]. Integrate each factor and multiply to obtain
    A(z,z') >= A0=(1-eps^2)^(m/2).
For any real or complex centered F(G) in L2(mu_G), put M_z=E[F|Z=z] and V=||F||_2^2. The elementary pairwise variance identity and weighted Cauchy-Schwarz give
    ||E[F|Z]||^2 = (1/2) E_(z,z') |M_z-M_z'|^2,
    |M_z-M_z'|^2 <= int |F|^2(P_z+P_z') dnu
                        * int (P_z-P_z')^2/(P_z+P_z') dnu.
The second factor is <= 2 int (sqrt(P_z)-sqrt(P_z'))^2 dnu = 4(1-A(z,z')). Averaging the first factor gives 2V. Therefore
    ||E[F|Z]||^2 <= Theta V,
    Theta=min(1,4[1-(1-eps^2)^(m/2)]).                    (3)
This is a prior-independent squared maximal-correlation upper for this observation channel. It is not sharp in constants, but has the same m eps^2 scale as (2). All integrals are legitimate: the finite product densities are bounded above and below by positive constants, so the L2 spaces agree as sets. Arbitrary coarse conditioning can be handled by changing the latent prior. No regularity of F is needed.

Now return to the original fine Wilson heat-bath generator H=sum_B (I-E_B), where the fine blocks cover the selected private links R and all conditional updates are in the free domain. By QM-11's exact conditional tensorization, assigning each private link to a covering block,
    ||f-E[f|Z]||^2 <= <f,Hf>                               (4)
for every f, independent of how many other coarse coordinates exist. For centered F(G) apply (3)-(4):
    <F,HF> >= (1-Theta)||F||^2.                            (5)
For a unit vector f in the spectral band [0,L] of H, split the inner product using the orthogonal conditional expectation onto Z:
    |<f,F>| <= sqrt(L)||F|| + ||E[F|Z]||
             <= (sqrt(L)+sqrt(Theta))||F||.
Taking the supremum over f gives
    ||Pi_[0,L](H) F|| <= min(1,sqrt(L)+sqrt(Theta))||F||.    (6)
The corresponding adjoint estimate bounds the norm of the orthogonal projection of any unit low-band state onto the centered coarse observable algebra. The constant component is not excluded. These estimates also hold for gauge-invariant coarse loop functions, by restriction. The H in (4)-(6) is the original unscaled Euclidean Gibbs block operator, not the physical transfer Hamiltonian.

Thus a near-product induced law and a nearly unit artificial gap can occur precisely while the centered coarse algebra becomes orthogonal to putative slow states. The bounds apply to a patch conditioned on a fixed fine exterior avoiding R; (5)-(6) do not identify conditioning on arbitrary coarse exteriors with the original fine dynamics. This sharpens the size dependence of the QM-11 information-loss warning without assuming that slow states exist. It supplies no coarse-to-fine observability lower. A uniform positive coarse projection lower for all original slow physical states would need separate proof, and cannot be inferred from (1)-(2).

## 3. Large-volume accumulation control model

There is a second limitation: the pairwise estimate (1) alone does not ensure a gap uniform in m at fixed eps. Take an equiprobable latent sign S and, given S, independent binary variables X_i with Pr(X_i=x|S)=(1+eps*S*x)/2, 0<eps<1. The hypotheses above hold exactly, with Haar replaced by uniform binary measure. The marginal is strictly positive and invariant under global sign reversal. For odd m=2k+1 the test f=sign(sum_i X_i) has mean zero and variance one. A single-coordinate heat bath changes f only when the other 2k spins tie. At a tie the latent posterior is balanced, so the remaining spin is uniform and the conditional variance equals one. The tie probability is binom(2k,k)((1-eps^2)/4)^k. Hence its Rayleigh quotient is exactly
    <f,H_m f>=m binom(2k,k) ((1-eps^2)/4)^k
              <= m (1-eps^2)^k.                           (7)
For fixed eps this tends to zero as m grows, and even for eps=m^(-1/4) it tends to zero. This finite mixture is NOT the Wilson ensemble. It refutes a dimension-free global gap deduction based solely on the private-channel density estimate or uniformly small pairwise influences. It does not refute (2) in its stated range, nor exclude genuinely spatially decaying influence for the actual Wilson latent field.

## 4. Decision and novelty audit

The specific raw straight-holonomy transform enters an artificial finite-patch Dobrushin regime at the physical cutoff trajectory. It does not accomplish the required RG entrance for the full physically observable theory. The main cost remains preservation and control of the residual low-energy degrees of freedom. Further optimization of eps alone will make (6) even stronger and cannot supply missing observability. The productive next target is a genuinely gauge-invariant coarse observable system with a quantitatively proved low-energy retention property (for example spatially smoothed or collective patch observables), plus a conditional mixing estimate for that SAME observable system or a joint residual/coarse comparison. No such estimate has been proved. Raw retained skeleton obstruction Stage219 and QM-11 remain in force. No BP, IR, SSC or historical continuum gate closure.

Prior art actually consulted: Liming Wu, Poincare and transportation inequalities for Gibbs measures under the Dobrushin uniqueness condition, Ann. Probab. 34 (2006), arXiv:math/0611635, theorem 2.1; Eckstein, Hilbert's projective metric for functions of bounded growth and exponential convergence of Sinkhorn's algorithm, DOI 10.1007/s00440-025-01366-9, theorem 2.1; Polyanskiy and Wu, Information Theory notes, chapter 33 Strong data processing inequality (intro, Hellinger diameter); Schlichting, Poincare and Log-Sobolev Inequalities for Mixtures, Entropy 21 (2019), 89, DOI 10.3390/e21010089 (abstract). Dobrushin/TV contraction, Hellinger product estimates and variance decomposition of mixtures are classical. Candidate technical application: the quadratic conditional influence and matched information-loss size budget in the actual QM-11 straight Wilson coarse map; the binary mixture control is elementary and no novelty is asserted for it. No exhaustive novelty audit or independent review.

## 5. Diagnostics

Actually executed deterministic JS finite binary-mixture controls (seed 20261210): 81,840 conditional pair influence checks, 1,680 product Hellinger affinity checks, 1,920 variance projection checks on centered random tests, 100 sharp two-coordinate examples, and 700 tie-bottleneck arithmetic controls. All 86,240 PASS; maximum recorded positive variance-bound violation zero. These are finite-channel model diagnostics, not SU(2) Wilson simulations, a computation of a physical mass or independent proof verification. No full repository suite run. qm28-test.mjs reproduces these controls.
