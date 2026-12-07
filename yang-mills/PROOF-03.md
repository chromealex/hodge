# Stage 03 — SU(2) conditional covariance and spatial-slice influence

Scope and conventions: Stage 01 transfer operator and auxiliary periodic time ensemble, Stage 02 weighted comparison. Spatial extents >=2, periodic time >=3. All statements below are paper derivations in the fixed-spacing model. No novelty or Lean verification claim.

## 1. Uniform covariance of a tilted SU(2) Haar variable

Identify SU(2) with S^3 in R^4 and normalized Haar with normalized surface measure sigma. Every single-link conditional density in the auxiliary system is proportional to exp(h dot u) d sigma(u). Indeed every incident plaquette contains the link exactly once, and left/right multiplication by fixed unit quaternions and conjugation are orthogonal real-linear maps. A plaquette scalar part is therefore a unit linear functional of that link. Each temporal term is also a unit linear functional. A change of a different link sharing n_ij incident terms changes h by a vector of norm <= 2 beta n_ij.

Define Z(h)=integral exp(h dot u)d sigma(u), write r=|h|, and use rotational invariance. The marginal of the first coordinate of sigma has density (2/pi) sqrt(1-x^2) on [-1,1]. Its odd moments vanish, and the even moment divided by (2k)! equals a_k=1/[4^k k! (k+1)!], by the beta integral. Consequently Z(r)=sum_{k>=0} a_k r^{2k}. Differentiation is legitimate on compact r intervals by uniform absolute convergence (or boundedness of u).

For r>0 put m=Z'/Z and b(r)=m/r. The identity 2(k+1)a_{k+1}=a_k/[2(k+2)] shows that b(r) is the weighted mean of the decreasing sequence d_k=1/[2(k+2)], under weights proportional to a_k r^{2k}. In particular b<=1/4. Differentiating gives b'(r)=(2/r) Cov(k,d_k)<=0: for two independent draws K,L, twice the covariance equals E[(K-L)(d_K-d_L)]<=0. All the sums converge. By the radial Hessian formula, Hess(log Z(h)) has tangential eigenvalue b and radial eigenvalue m'=b+rb'<=b. The Hessian is precisely the covariance of u under the tilted distribution; at r=0 it equals I/4 by rotation symmetry. Thus, for every h in R^4,

    Cov_h(u) <= I/4

in positive-semidefinite order. The upper bound is attained at zero field.

For h'=h+v, interpolate h_t=h+t v. For any event A,
    |d/dt P_{h_t}(A)| = |Cov_{h_t}(1_A, v dot u)|
                       <= (1/2)(|v|/2) = |v|/4.
Integrating proves TV(P_h,P_h')<=|h-h'|/4, using TV=sup_A |P(A)-Q(A)|. Hence a valid influence majorant is

    c_ij <= (beta/2) n_ij.

This is specific to the SU(2) sphere geometry and improves Stage 01's beta n_ij and Stage 02's n_ij tanh(beta) throughout the interval of interest.

## 2. Conditional block: one entire spatial slice

Condition the auxiliary periodic time ensemble on the slices immediately before and after a slice of M links. All other slices drop out of the conditional. Its internal single-site influence matrix is majorized by C_s=(beta/2) A, where A_ij counts spatial plaquettes containing both distinct links i,j. A is symmetric, nonnegative, diagonal zero; every row and column sums to 12, by four incident spatial plaquettes per link and three other links per plaquette. Thus C_s has row and column sums 6 beta.

Suppose two boundary pairs differ in links indicated by vectors b_minus,b_plus of zeros and ones. The comparison discrepancy at each single site with its internal configuration fixed is bounded by d=(beta/2)(b_minus+b_plus). For beta<1/6, classical Dobrushin comparison bounds the change in expectation of any bounded function f of the slice by

    sum_i osc_i(f) [(I-C_s)^(-1) d]_i.

This is a genuine conditional whole-layer estimate, not the TV distance between entire arbitrary-volume slices. More explicitly it can be obtained by a coupled random-scan Gibbs sampler on the two conditional measures: start with each marginal stationary, choose the same uniformly random coordinate, update its conditional by a maximal TV coupling. Such couplings can be chosen measurably via the common density min(p,q) and residual densities relative to Haar. The mismatch probabilities v_k obey
    v_{k+1} <= [(1-1/M)I+C_s/M] v_k + d/M.
The nonnegative iteration matrix has row sums <1, so the limsup is bounded by (I-C_s)^(-1)d coordinatewise. Since the marginals never change, the desired comparison follows by telescoping over differing coordinates and taking the limit in the bound. There also exists a coupling attaining these componentwise upper bounds: on the compact product space take a weakly convergent subsequence of joint laws; mismatch indicators are lower semicontinuous (the off-diagonal is open), so their expectations are at most the liminf along this subsequence. Marginals stay fixed.

With Hamming distance on the slice, the expected mismatch count is bounded by

    kappa (dist(before,before')+dist(after,after')),
    kappa = beta/[2(1-6 beta)].

The factor is independent of M by the column-sum identity. Thus the conditional layer coupling contracts the sum of neighboring boundary discrepancies when 2 kappa<1, equivalently beta<1/7. A single block TV coefficient need not be small; replacing Hamming by whole-block TV without justification would invalidate the argument.

## 3. Spectral consequence, using the established time-path method

To avoid requiring measurable selection of an optimal whole-slice coupling for a second block Gibbs chain, use the Stage 02 weighted single-site comparison directly, with the improved SU(2) per-incidence majorant beta/2. Spatial row budget 6 beta and each temporal row budget beta/2. Its tilted row sum at 0<r<1 is
    s=6 beta+(beta/2)(r+r^{-1}).
The condition s<1 is equivalent to kappa(r+r^{-1})<1. The proof in Stage 02 (lifted paths on periodic time, N->infinity at fixed n and spatial volume, then n->infinity) applies verbatim because the same influence graph and only smaller valid coefficients are used. Thus every excited eigenvalue satisfies lambda/lambda0<=r. Taking the infimum of strictly admissible r, for 0<beta<1/7,
    B=2/beta-12,
    lambda/lambda0 <= 2/(B+sqrt(B^2-4)),
    a Delta >= acosh(B/2) = acosh(1/beta-6).

This is uniform in spatial volume; the proof uses Stage 01's trace-class transfer and eigenfunction argument and then restricts to the gauge-invariant sector. It is not a continuum result. The slab estimate is also valid for beta in [1/7,1/6), but does not furnish time contraction there.

## 4. Exact witnesses and spatial walk truncation

For rational beta=p/q>0 the code computes kappa exactly. For beta<1/7 it finds the first dyadic r=k/D, D=2^bits, satisfying p(k^2+D^2)<2(q-6p)kD. It reports 1-r<=-log(r) as a rational lower bound on a Delta. A coarse grid can return r=1, which provides a zero rational lower bound, explicitly marked as not positive. Failed certification makes no claim of gap closure. The checker recomputes the exact witness.

The explicit spatial incidence graph also supports a single-boundary-link source j. The truncated upper-comparison vector is
    w_K=(beta/2) sum_{k=0}^K C_s^k e_j.
These are partial sums of an upper majorant, NOT lower bounds on the actual mismatch probabilities. The omitted nonnegative vector has L1 norm bounded by
    (beta/2)(6 beta)^{K+1}/(1-6 beta).
For this regular graph the sum is exact for the chosen majorant. The code uses integer path counts A^k e_j and a common denominator (2q)^{K+1}. Each output per-link partial component plus the full tail bounds that link's mismatch; the total partial plus tail bounds the total mismatch. The scalar bound remains valid for arbitrarily large slices. This implementation uses a deliberately finite graph and is for arithmetic verification, not physical sampling.

## 5. Remaining obstruction

The threshold doubles relative to Stage 01, but beta(a)->infinity in the asymptotically free four-dimensional continuum scaling. Even the improved coefficient becomes useless long before this limit. No mass gap on that trajectory, continuum existence, or Clay solution is claimed. Next: gauge-invariant block observables and cancellation-aware estimates; investigate exact small-block integrals and representation expansion rather than simply multiplying these worst-case coefficients. Any proposed extrapolation must have uniform, rigorous bounds.

References: Rebeschini and van Handel, Comparison Theorems for Gibbs Measures, https://arxiv.org/abs/1308.4117 ; background on spherical conditional densities and covariance: https://www.mdpi.com/2075-1680/14/10/743 ; derivation of the uniform covariance bound here is self-contained.
