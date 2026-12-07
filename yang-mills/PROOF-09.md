# Stage 09 — overlap-normalized comparison and a sharpened global transfer-gap bound

Scope: pure SU(2) Wilson temporal-gauge auxiliary ensemble of Stage 01, spatial periodic extents >=4, periodic time N>=3. The physical transfer is the restriction to gauge-invariant states. We obtain a volume-uniform fixed-spacing gap bound, still at strong coupling. Unlike Stage 08's local heat-bath estimate, the conclusion uses Euclidean-time correlations and the transfer spectral bridge. No continuum or novelty claim; paper derivations not independently reviewed or Lean-checked.

## 1. Sharpen the single-incidence coefficient using the actual lattice field bound

Every single-link conditional has tilted Haar density exp(h dot u)/Z(h) on S^3. There are four incident spatial plaquettes and two time interactions, each contributing a vector of norm beta, hence |h|<=H=6 beta for EVERY configuration of the other links. Interpolation between two such fields also stays in this ball. By the Stage 03 uniform covariance result, Hess(log Z)<=I/4. Since Z(0)=1 and grad(log Z)(0)=0, integration on the radial line yields log Z(h)<=|h|^2/8. In particular the density relative to Haar is at least exp(-H-H^2/8)=ell, uniformly in the conditional field.

Fix any unit vector v and let X=v dot u, m=E_h X. The tilted variance is <=1/4 (Stage 03). For Haar, X has density f(x)=(2/pi)sqrt(1-x^2) on [-1,1], E_0 X^2=1/4 and E_0 |X|=4/(3 pi). Define
    F(m)=E_0[(|X-m|-1/2)^2] = 1/2 + m^2 - E_0 |X-m|.
For -1<m<1, F''(m)=2-2 f(m)>0, and F is even. By continuity its minimum on [-1,1] is at zero. Thus F(m)>=1/2-4/(3 pi)>3/40 (for example pi>3.14>160/51). Since the integrand is nonnegative, the density minorant gives
    E_h[(|X-m|-1/2)^2] >= (3/40) ell.
But this expectation equals Var_h(X) - E_h |X-m| +1/4. Combining,
    E_h |X-m| <= 1/2-(3/40)ell.
For a path of fields h_t=h+t delta h with |h_t|<=H, the derivative of an event probability is Cov_(h_t)(1_A,delta h dot u). For a real mean-zero random variable Y, sup_A |E(1_A Y)|=E|Y|/2. Therefore the conditional TV distance is bounded by
    |delta h|/2 * (1/2-(3/40)ell).
Changing only one other link sharing n terms gives |delta h|<=2 beta n, as in Stage 03. We obtain the valid per-incidence influence majorant
    c_ij <= x(beta) n_ij,
    x(beta)=beta(1/2-(3/40)exp(-6 beta-(9/2)beta^2)).
This uses the actual lattice field bound, not an arbitrary unbounded external vector. The field includes all internal and external terms during a block update. Since only endpoints with norm <=H are interpolated, no assertion about interpolating configurations on the sphere is needed.

In particular the Stage 02 time-weighted single-site proof already applies with spatial budget 12x and each temporal budget x. Below we derive the same criterion from an actual overlapping-block cover, so the role and limitation of gluing are explicit.

## 2. A complete translation-periodic overlapping cover

At each time choose every pair of adjacent coplanar spatial elementary faces, counted once by the first face and the positive in-plane direction of the second. There are six blocks per spatial site (three planes, two directions). Each is the seven-link block of Stage 08. Spatial extents >=4 guarantee distinct seven links and the exterior-face incidence property. Each oriented positive link occurs as the shared link in exactly two blocks, one for each of the other two spatial axes. It occurs as an outer link in twelve blocks: each of its four incident plaquettes can be paired with the coplanar face across any of its three other edges. These twelve blocks are distinct, since a block containing the link in both faces would make it shared, not outer. Thus every link has cover multiplicity 14. This argument does not require the torus to have equal extents.

For a fixed block B, write A_B for the internal spatial adjacency (two K4 sharing one vertex). Put C_B=x A_B. Its row degrees are 6 for the common link and 3 for the six other links. Define D_B, indexed by internal rows and exterior columns, as x times the incidence counts of Stage 08 for spatial and temporal terms. When 14x<1, rho(C_B)<1. The Stage 08 coupling comparison gives the block response matrix
    R_B=(I-C_B)^(-1) D_B.
It bounds componentwise mismatch probabilities after a coupled resampling of the block, for any pair of fixed outside configurations, applied to the vector of their exterior mismatches. To use it in a Markov update with random boundaries, no unproved measurable choice of an optimal whole-block coupling is needed. Initialize the two local chains with independent draws from their respective conditional laws, and perform k coupled single-link heat-bath steps, choosing the same random link and using the measurable maximal coupling of the conditional densities (common density and residuals). Each marginal remains the correct block conditional. The mismatch iteration in Stage 08 shows the resulting vector is <=R_B b + epsilon_k 1, with epsilon_k tending to zero uniformly in the outside configurations, because the fixed nonnegative iteration matrix contracts and the initial mismatch probabilities are <=1. For a finite cover we can choose a common k to make the error arbitrarily small. This produces an explicitly measurable approximate coupling kernel.

## 3. Weighted comparison for the full system, including overlap

Fix a whole time slice at two arbitrary configurations, and consider the conditional Gibbs measures on all other slices. The permitted block updates are exactly the blocks on those other slices; each free link is still covered 14 times. Let J be the full set of free links, M the number of permitted blocks, and gamma=14/M. Choose the same uniformly random block in both systems, use the approximate conditional coupling just described, and leave all other links unchanged. Start with the correct stationary conditional marginals, so they stay correct after every update.

Let z be the vector of free-link mismatch probabilities. Average the response rows over the 14 blocks containing each row link i, with zero columns for links inside the updated block. Call this nonnegative matrix R, with columns for both free links and the frozen boundary. If R_J denotes the free-to-free columns and b is the contribution of the frozen-boundary discrepancies, then
    z_next <= ((1-gamma)I+gamma R_J) z + gamma b + gamma epsilon 1.
Here gamma<=1 since a free link is in exactly 14 of the M blocks. The actual choice probability is important; treating every overlap as an independent full update would give an incorrect normalization.

An R edge changes time by at most one: the internal inverse in R_B only connects links in the same time slice. For 0<r<=1 consider either time tilt, weighting each exterior column at time increment d in {0,+1,-1} by r^(+d) or r^(-d). The total exterior weighted budget per internal row is x(6+r+r^-1) for the common link and x(9+r+r^-1) for the outer links. Both tilts have identical row budgets. Write s=x(12+r+r^-1). Because the internal degrees are 6 and 3, respectively,
    weighted row vector of R_B
      = (I-C_B)^(-1) (s 1-C_B 1)
      = 1+(s-1)(I-C_B)^(-1)1.
The latter inverse-on-ones has shared coordinate u0=(1+4x)/(1-2x-6x^2) and outer coordinate u1=(1+x u0)/(1-2x). These follow by solving u0=1+6x u1, u1=1+x u0+2x u1. The normalized cover has constant tilted row sum
    sigma=1+(s-1)(2u0+12u1)/14.
For 14x<1 the inverse is nonnegative. Thus sigma<1 exactly when s<1. This explicitly identifies the obstruction: this particular linear positive-influence cover cannot extend the criterion if x is unchanged; at 14x=1 its unweighted row is exactly one. The gain in this stage is from section 1, not from double-counting overlap. No claim is made about optimal block couplings.

If s<1, the unweighted row bound is also <1. The mismatch iteration contracts, so at large iteration number its coordinatewise bound is (I-R_J)^(-1)(b+epsilon 1) up to a vanishing remainder. Let epsilon tend to zero; expectations of any bounded function can be compared by summing its coordinate oscillations times mismatch probabilities. Consequently conditional expectation discrepancies are bounded by the usual nonnegative path expansion sum over paths reaching the frozen slice. This establishes the comparison without having to exchange a coupling limit with a discontinuous function.

For slices separated by n time steps on a circle N>2n, a path reaching the frozen slice has lifted time displacement of absolute value >=n. As in Stage 02, sum the two tilted path series. Each has row sum <=sigma and hence the path sum is bounded by 2 r^n/(1-sigma). Conditioning on the full slice supporting a bounded observable g, this yields
    |Cov_N(f(U_0),g(U_n))| <= 2 ||g||_infty (sum_i osc_i f) r^n/(1-sigma)
for f on slice 0. No bound independent of spatial volume on the prefactor is asserted; the decay exponent is uniform.

## 4. Physical transfer spectral implication

Use the positive trace-class temporal-gauge transfer operator T of Stage 01. At each fixed spatial volume, normalize a real excited eigenfunction psi, let h be the positive normalized ground state, and f=psi/h. It is continuous, bounded and centered for h^2 dU. Apply the previous covariance bound with g=f, then take N->infinity at fixed n and volume. The Stage 01 trace formula gives limiting covariance (lambda/lambda0)^n. Take n-th roots and then n->infinity, giving lambda/lambda0<=r. This applies to every excited eigenvalue and hence to the physical restriction, since the ground state is gauge invariant. Optimize over strictly admissible r (never sum a series at sigma=1). For 14x(beta)<1,
    lambda/lambda0 <= 2/(B+sqrt(B^2-4)), B=1/x(beta)-12,
    a Delta >= acosh(1/(2 x(beta))-6)>0.
This is volume-uniform at fixed beta and spacing for the stated spatial extents. At beta=1511/10000 the exact certificate succeeds; at 189/1250 it does not. The analytic function x(beta) is strictly increasing (its positive parenthesis increases with beta), so the verified value 1511/10000 extends the sufficient analytic interval to at least that value. The analytic endpoint is approximately 0.1511175; this approximation is not itself used as a certificate. No zero-gap assertion follows above the endpoint.

## 5. Exact arithmetic and verification

For positive rational beta the code calculates H=6 beta, t=H+H^2/8. The Stage 06 expUpper positive-series remainder gives an upper bound on exp(t) when t/(K+2)<1. Its reciprocal rounded DOWN to a dyadic grid is a rigorous lower bound on ell. The resulting rational x_upper is no smaller than x(beta); if the Taylor criterion fails use ell_lower=0 and the older beta/2 majorant. All comparisons use BigInt rational arithmetic. A dyadic r=k/2^bits is strictly admissible iff
    x_num(12 k D+k^2+D^2) < x_den k D, D=2^bits.
The algorithm bisects the monotonically decreasing left-hand row function on (0,1]. Its first admissible grid point and the exact overlap row are replayed. A coarse grid may give r=1; then only the zero lower bound is reported and globalGapCertified is false. Otherwise the reported rational lower bound on the dimensionless gap is 1-r<=-log(r). Decimal logs are illustrations. Exact geometric cover enumeration is a separate diagnostic verifying the 2/12 incidence counts on bounded finite tori; the mathematical cover argument is independent of enumeration size.

## 6. Limitations and next steps

The new uniform estimate remains a fixed-spacing strong-coupling bound. The overlapping-block update time is not Euclidean time: the bridge is the stationary conditional comparison, temporal path bound and transfer trace limit, not the sampler gap. We have not proved any uniform gap along beta(a)->infinity, nor a continuum construction, uniqueness or confinement. Larger positive-incidence blocks of the same inverse comparison form do not by themselves remove the row-sum barrier. To reach a substantially larger range, investigate cancellation in gauge-invariant observables or a different coupling/cluster-expansion norm, with a precise link to the physical spectrum. Independently audit all paper arguments and formalize the lemmas. No novelty or Clay solution claim.

References: PROOF.md Stage 01 (transfer, conditional trace bridge); PROOF-02.md (time-weighted paths); PROOF-03.md (tilted SU(2) covariance); PROOF-08.md (conditional block geometry and coupling); standard elementary probability and matrix comparison.
