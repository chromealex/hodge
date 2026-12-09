# Uniform gauge-L2 reconstruction of approximate magnetic fibre saddles

Baseline 7e4a34a9cd69744626cd82330188bb82776ed6e9, 2026-12-09. Follow the energy quantization and uniform saddle-curvature notes. We prove a deterministic, cutoff-uniform gauge-orbit distance bound to an exact positive critical point. The result is in the two-dimensional fibre-only model, not the full spatial flow. No probability of saddle escape or quantum gap is asserted.

## 1. Statement

Use the original signed N-by-N SU(2) fibre with n=N^2, round link product metric, S=sum(1-Re Q_p), E=n S, h=n||grad S||. Fix 0<epsilon<=K. There are C, h0>0 and N0 depending only on epsilon,K such that if epsilon<=E<=K, h<=h0, N>=N0, then an exact critical configuration U* of positive odd magnetic flux exists and
    inf_g (sum_e |g_x U_e g_y^(-1)-U*_e|^2)^(1/2)
          <= C (h+1/N).                               (1)
The sum is over positively oriented edges, chord norm in unit quaternions. The infimum is over vertex gauges. This unnormalized sum corresponds in two dimensions to the physical L2 norm of connection differences for smooth near-identity links; no smoothness of the original connection is assumed. The proof constructs a gauge, not a continuous global selection of gauges or saddles.

## 2. Curvature and winding approximation at one common root

Use the averaged-root estimates of TWISTED-FIBRE-ENERGY-QUANTIZATION.md:
    sum_p |F_p-F_o|^2<=5 h^2/n,
    sum_i |Ad_(W_i)F_o-F_o|^2<=5 h^2/n^2,
    |n|F_o|-sqrt(2E)|<=sqrt(5)h+K/sqrt(n).
Here the F_p are in the exact translated tree gauge, with paths along the root column then destination row. Write r=n|F_o|, J=F_o/|F_o|. By shrinking h0 and increasing N0, r>=sqrt(2epsilon)/2. Equations (3)-(5) of that note give
    dist(r, positive odd multiples of pi) <= C_(epsilon,K)(h+1/N).
Set t=h+1/N and choose a nearest odd m>=1. Since r is bounded, m belongs to a finite set depending only on K,epsilon (enlarge the upper bound by one fixed unit if necessary). Set alpha=m*pi/n, Q*=exp(alpha J). The estimate |r-n sin(alpha)|<=C t follows from |r-m*pi|<=C t and n|sin(alpha)-alpha|<= (m*pi)^3/(6 n^2). The scalar coordinates of all Q_p are positive and their imaginary norms <=1/2 when n is sufficiently large, by S<=K/n. The map v->sqrt(1-|v|^2)+v is uniformly Lipschitz there. Therefore
    sum_p |Q_p-Q*|^2 <= C t^2/n.                       (2)
Indeed the imaginary-part squared sum is bounded by twice the averaged-root variance plus 2n|F_o-sin(alpha)J|^2.

Let A=W_1(o), B=W_2(o). The adjoint estimate and r lower bound give |Im A cross J|+|Im B cross J|<=C h. Orthogonally project each quaternion onto span{1,J}, then normalize to unit norm (possible for sufficiently small h); denote the results A*, B*. Their chord errors satisfy
    |A-A*|+|B-B*|<=C h.                               (3)
They commute with Q*. Central signs can be moved to the standard corner by multiplying links by central signs along a dual path. This operation preserves chord distances when applied to both compared fields, identifies the signed actions isometrically, and commutes with all vertex gauges. Translating the root also preserves distances and action. Hence we work in the translated standard-corner tree gauge without loss; undo the common sign changes and translation at the end. Any change of winding sign from this relocation multiplies both the winding and its projection by that sign. The corrected plaquette values and adjoint errors are unchanged.

Use the global tree reconstruction with coordinates A*,B*,Q_p*=Q*. Since (Q*)^n=-I=-[A*,B*], these parameters satisfy the exact product constraint and specify a legitimate periodic U*. Its plaquette imaginary parts are constant, and all links commute with J, so the exact covariant force identity proves grad S(U*)=0. Its action is positive. We now compare to this specific saddle; merely bounding all tree-coordinate errors independently would give a spurious sqrt(N) loss from seam links.

## 3. A finite lattice reconstruction lemma

We prove a general comparison for the tree-gauge pair just constructed. Let P_p=sigma_p Q_p and P*_p=sigma_p Q*. The tree recursions use horizontal wrap H_j, vertical links V_(i,j), root-column vertical links T_j=V_(0,j) (I for j<N-1 and B for j=N-1), and row products R_j=P_(N-1,j)...P_(0,j):
    V_(i,j)=P_(i-1,j)...P_(0,j) T_j,
    H_(j+1)=T_j^(-1) R_j^(-1) H_j T_j
with row index modulo N. Horizontal nonwrap links are I. The reference has identical formulas, marked with *. Put
    e_j=sum_i |P_(i,j)-P*_(i,j)|.
By (2), Cauchy-Schwarz yields sum_j e_j^2<=C t^2/N and sum_j e_j<=C t. Telescoping products of unit quaternions gives |R_j-R*_j|<=e_j and
    |V_(i,j)-V*_(i,j)|<=e_j+|T_j-T*_j|.
The same product comparison along the row recursions for j<N-1 gives
    max_j |H_j-H*_j|<=|A-A*|+sum_j e_j<=C t.           (4)
Moreover R*_j=+/- (Q*)^N, and V*_(i,j)=(Q*)^i T*_j since only the corner face has negative sign and the partial product excludes it. Thus each R*_j is within C/N of its central sign, and |V*_(i,j)-T*_j|<=C/N.

We will use two elementary uniform inequalities. On a fixed small chord neighborhood of I, the quaternion logarithm is smooth with bounded derivative and conjugation equivariant. On bounded imaginary vectors the exponential is Lipschitz (in fact 1-Lipschitz in chord norm). Also |a b-b a|<=2|a-I||b-s I| for s=+/-1 and unit a,b, by expanding the commutator around the indicated central elements. All constants in what follows can depend on epsilon,K but not on N. Make t small enough that the logarithms below lie in a fixed such neighborhood.

## 4. First gauge: spread the vertical winding error

Let b=log(B* B^(-1)), so |b|<=C t. Apply the vertex gauge b_j=exp(j b/N) constant in each row. Write tilde H_j=b_j H_j b_j^(-1), tilde V_(i,j)=b_j V_(i,j)b_(j+1)^(-1), tilde T_j=b_j T_j b_(j+1)^(-1), tilde R_j=b_j R_j b_j^(-1); all row indices modulo N. Horizontal nonwrap links remain I. On nonwrap rows |tilde T_j-I|<=|b|/N. On the wrap, b_(N-1) B=exp(-b/N) B*; hence
    |tilde T_j-T*_j|<=C t/N for EVERY row.
For vertical links let L_(i,j)=P_(i-1,j)...P_(0,j), L*=(Q*)^i. Then tilde V=(b_j L b_j^(-1)) tilde T_j. Since |L-L*|<=e_j, |L*-I|<=C/N and |b_j-I|<=C t, the commutator inequality gives
    |tilde V_(i,j)-V*_(i,j)|<=C(e_j+t/N).             (5)
Likewise
    |tilde R_j-R*_j|<=C(e_j+t/N),                    (6)
using R*_j within C/N of a central element, including the corner row. By (4) and |b_j-I|<=C t, max_j |tilde H_j-H*_j|<=C t. These estimates do not require A*,B* near central elements.

## 5. Second gauge: spread the horizontal winding error

Put D_j=H*_j tilde H_j^(-1), d_j=log D_j. Then |D_j-I|+|d_j|<=C t. The exact row recurrence holds after the first gauge:
    tilde H_(j+1)=tilde T_j^(-1) tilde R_j^(-1) tilde H_j tilde T_j.
Compare this to the reference recurrence. Replace tilde T_j,tilde R_j in that identity by T*_j,R*_j; telescoping and (5)-(6) imply that the error in the resulting expression for tilde H_(j+1) is <=C(e_j+t/N). Taking the ratio with H*_(j+1) yields
    |D_(j+1)-(T*_j)^(-1)(R*_j)^(-1)D_j R*_j T*_j|
          <= C(e_j+t/N).
Since R*_j is within C/N of a central element and D_j within C t of I, its conjugation can be removed at cost C t/N. Since V*_(i,j)=(Q*)^i T*_j and |(Q*)^i-I|<=C/N, replacing T*_j by V*_(i,j) in the resulting adjoint comparison also costs C t/N (apply the commutator inequality to the near-identity conjugated D). Thus at every vertical edge, including the wrap,
    |D_j-Ad_(V*_(i,j)) D_(j+1)|<=C(e_j+t/N).
Here Ad on quaternions denotes conjugation, not only its imaginary restriction. Local logarithm Lipschitz continuity and equivariance give the corresponding estimate for d_j:
    |d_j-Ad_(V*_(i,j)) d_(j+1)|<=C(e_j+t/N).         (7)

Apply the additional periodic vertex gauge g_(i,j)=exp(i d_j/N). On horizontal nonwrap edges the new link is exp(-d_j/N) and differs from I by <=C t/N. On the wrap the new link is exp((N-1)d_j/N) tilde H_j=exp(-d_j/N) H*_j, with the same bound. At each vertical edge, compare g_(i,j) tilde V_(i,j) g_(i,j+1)^(-1) first to the analogous expression with V*; by (5) this costs <=C(e_j+t/N). The latter differs from V* by
    |g_(i,j)-Ad_(V*_(i,j)) g_(i,j+1)|
          <= (i/N)|d_j-Ad_(V*_(i,j)) d_(j+1)|
          <= C(e_j+t/N),
by exponential Lipschitz continuity. Therefore the squared horizontal link error sums to <=C t^2, and the squared vertical link error sums to
    C N sum_j (e_j+t/N)^2 <= C t^2.
This proves (1) after undoing the common sign and translation operations. Both gauges are legitimate periodic vertex assignments; their coordinate ramps need not extend continuously across the seam because the seam link is exactly accounted for.

## 6. Consequences and limitations

For sequences E bounded away from zero and infinity, h->0, N->infinity, (1) gives vanishing gauge-L2 distance to exact saddles of bounded odd flux. In conjunction with the preceding uniform saddle-curvature theorem it rules out a loss of compactness in this particular connection metric as an explanation of small force at positive energy. It does NOT prove that the Hessian at the approximate field has a uniform negative eigenvalue in physical units: a raw operator-norm Hessian perturbation bound from (1) does not generally control N^2 Hessian differences. Nor is the saddle reconstruction unique or differentiable; no global center-stable manifold or uniform neighborhood of attraction/repulsion has been constructed. The estimate is also not a probabilistic measure bound. Entry into E<=K under original Wilson smoothing and anti-concentration of unstable coordinates under the pushed-forward Wilson law remain open. No full spatial gradient-flow result, quantum-state retention, collective contraction, decompactification or continuum mass-gap claim.

Next target: use the constructed gauges and the curvature comparison (2) to transfer the negative Rayleigh direction by a covariant form estimate rather than raw matrix-norm continuity. Such a bound would still require an independent nonlinear escape and original-measure analysis.

## 7. Prior art, diagnostics, handoff

The general continuum compactness/gauge-fixing principle is classical (K. Uhlenbeck, Connections with Lp bounds on curvature, Commun. Math. Phys. 83 (1982), 31-42; M. Atiyah and R. Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), 523-615). Preliminary web search for lattice axial gauges and surface approximate-critical compactness retrieved general lattice gauge descriptions and related continuum heat-flow work (e.g. A State Space for 3D Euclidean Yang-Mills Theories, DOI 10.1007/s00220-023-04870-y), not a direct match to the explicit two-seam bound (1). These are not exhaustive literature or independent correctness reviews, and no scientific priority is asserted.

JS diagnostic: 20 constructed exact periodic tree-coordinate pairs across N=4,8,16,32,64, m=1,3, two perturbation amplitudes, including a dependent last plaquette fixed by the exact commutator constraint. Applied both gauges explicitly; maximum closing chord residual 3.18e-13, maximum ratio of final gauge-L2 distance to sqrt(n sum |Q-Q*|^2)+|A-A*|+|B-B*| below 0.471. These check the reconstruction algebra, not the full approximate-critical hypothesis or theorem constants, random Wilson sampling, or analytic proof verification. No executable files changed and no full repository suite run. Archive the complete candidate result in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure.
