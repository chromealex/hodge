# QM-73 — Two-tree radial recovery and Wilson tilted neutral locking

Baseline b2787a20c85bdf5788432c113d1d9d62de7bd5a1 (QM-72).
Goal: test whether changing the parallel-transport tree removes the exact chord conjugacy-class invariants of pure relative rotations. This stage gives an all-degree conditional recovery on the Haar reference, a finite-coupling actual Wilson comparison, and a quantitative obstruction to a coupling-independent two-tree fibre gap. No claim of continuum mass gap.

## 1. Two actual trees and their orbit projections

Freeze all links other than a target edge e:s->t in a connected graph. Assume there are two simple paths from s to t avoiding e, and extend each path to a spanning tree excluding e. Let P,Q in SU(2) be their oriented transports. Let B=U_e. In the corresponding maximal tree coordinates, conjugating the single chord e preserves exactly the conjugacy class of the based loop; with the other links fixed its invariant coordinate is respectively

    x=Re(P^{-1}B)=p dot b, y=Re(Q^{-1}B)=q dot b,

where lowercase denotes unit quaternions in R^4 and Re is half trace. Indeed tree transports to s,t are fixed, and the conjugation action on the chord is transitive on each SU(2) conjugacy class, including the singleton central classes. The conditional angular heat-bath projections are E[f|x] and E[f|y] under the conditional law of B. The constructions are gauge-covariant since under endpoint gauge changes the quaternions P,Q,B undergo the same left and right multiplications. An update of the single chord changes only the original target edge. This is a conditional statement with the entire exterior frozen, not a resampling of the exterior or an independent random tree law.

## 2. All-degree Haar two-tree recovery

Let sigma be normalized Haar on S^3. Set p dot q=cos(theta), 0<theta<pi. Both height variables have semicircle density 2 sqrt(1-x^2)/pi on [-1,1]. Its orthonormal polynomials are U_j(x)=sin((j+1) arccos(x))/sin(arccos(x)), j>=0. Completeness follows from polynomial density on the compact interval. The zonal addition theorem on S^3 (or the SU(2) character orthogonality identity) gives

    E_sigma[U_j(x) U_k(y)] = 1_{j=k} U_j(cos(theta))/(j+1).

For example regard the heights as real parts of group products, U_j as the dimension-(j+1) irreducible character, and integrate the two characters using matrix coefficient orthogonality. Consequently the maximal correlation between the centered height subspaces is exactly

    r(theta)=sup_{j>=1} |sin((j+1)theta)/((j+1)sin(theta))|.

For N=j+1 the expression in modulus is the average of N unit phases e^{i(N-1-2l)theta}, l=0,...,N-1. Group consecutive phases in pairs. Each pair sum has modulus 2|cos(theta)|; at most one phase remains. Since the fraction paired is >=2/3 for N>=2,

    r(theta)<=1-(2/3)(1-|cos(theta)|).                     (1)

For orthogonal p,q, r=1/3 (even j>=2 give modulus 1/(j+1), odd j give zero).

Let P_x,P_y be the conditional orthogonal projections on L2_0(sigma). If h,k belong to their ranges, |<h,k>|<=r||h||||k||. The operator (h,k)->h+k from the direct sum therefore has squared norm <=1+r. Its adjoint is f->(P_x f,P_y f). Thus

    E_sigma Var(f|x)+E_sigma Var(f|y)
        >=(1-r(theta)) Var_sigma(f).                    (2)

The constant is optimal (the spectral singular pairs approach r, with a sign flip when needed). In particular the common fixed space consists only of constants when p and q are not collinear. This resolves the single-target radial obstruction on a conditional Haar fibre and is not an all-block mixing theorem. For Abelian U(1) the conjugation action is trivial and this recovery mechanism does not exist.

## 3. Exact conditional Wilson comparison

For the ordinary four-dimensional Wilson action at beta>=0 the target conditional law is dnu(B)=exp(beta h dot b) d sigma/Z, where h is the sum of the six oriented staple quaternions, chosen so the plaquette traces containing e are staple dot b. Set kappa=beta |h|<=6 beta. The ratio of the maximum to minimum density is exp(2 kappa). Conditional variance energy E Var(f|x) equals inf_g E|f-g(x)|^2 over square-integrable height functions; total variance similarly uses constant approximants. If m,M denote lower/upper density bounds, each energy is >=m times the Haar energy, and total variance <=M times the Haar variance. Applying (2) gives the rigorous actual fibre bound

    E_nu Var(f|x)+E_nu Var(f|y)
       >= exp(-2 kappa)(1-r(theta)) Var_nu(f).           (3)

This confirms finite-cutoff completeness of the two-tree moves on noncollinear single-target fibres. By the tower property integrating the fibre estimates yields a weighted lower comparison to the actual single-link heat-bath form with the random exterior-dependent coefficient in (3). Neither this exponentially small lower bound nor finite-cutoff completeness implies an adequate physical-scale block inequality.

## 4. Original Wilson neutral mode with O(1/kappa) two-tree gap

Realize p,q as orthogonal staple transports in a periodic four-dimensional lattice n>=3. The six three-link paths around e are pairwise edge-disjoint (the two in each transverse direction and all different transverse directions use distinct links). Assign their products to be p for three paths and q for the other three by setting one link per path appropriately and the remaining path links to identity. Fix other exterior links arbitrarily. Two of these paths, one of each kind, serve as the spanning-tree paths above. The exact conditional staple vector is h=3p+3q. Thus kappa=3 sqrt(2) beta and the density is exp(kappa u), where

    u=(x+y)/sqrt(2), v=(x-y)/sqrt(2).

Complete (u,v) to orthonormal coordinates (u,v,w,z) in R^4. The law of (v,w,z) conditional on u is uniform on the sphere of radius sqrt(1-u^2). The neutral gauge-invariant probe

    f=x^2-y^2=2uv

has mean zero in this fibre. Globally, f is a difference of squared half-traces of the two actual loop words; it is invariant under every independent original link center flip, not merely a global center symmetry. The predictors 2x^2-1 and 1-2y^2 are measurable in their respective height variables and differ from f by +/- (w^2+z^2). Therefore

    D_x(f)+D_y(f)<=2 E[(w^2+z^2)^2]<=8 E[(1-u)^2].       (4)

For kappa>=1, the marginal of t=1-u is proportional to sqrt(t(2-t)) exp(-kappa t), 0<=t<=2. The normalizer is >=exp(-1)*(2/3) kappa^(-3/2), by integrating [0,1/kappa]. The unnormalized second moment is <=sqrt(2) Gamma(7/2) kappa^(-7/2) by extending the upper integral to infinity. Hence

    E t^2 <= C/kappa^2 <20/kappa^2,
    C=3 e sqrt(2) Gamma(7/2)/2.

Cauchy-Schwarz gives E u>=1-sqrt(20)/kappa. Haar integration by parts for the tangent rotation field taking u to v and v to -u, applied to v exp(kappa u), gives E v^2=E u/kappa. For kappa>=320, E u>=1/2 and

    E u^2 v^2
       >= E v^2 - E[(1-u^2)^2]
       >= 1/(2 kappa)-80/kappa^2 >=1/(4 kappa).

Thus Var_nu(f)=4 E u^2 v^2>=1/kappa. Combining with (4),

    (D_x(f)+D_y(f))/Var_nu(f) <=160/kappa, kappa>=320.   (5)

The two-tree conditional Poincare gap therefore tends to zero at weak coupling even with orthogonal tree axes (Haar gap 2/3). The angular projections become nearly redundant on the dominant tangent fluctuation: both height measurements predict the same neutral mode with quadratic rather than linear error. The same upper bound holds if each update instead preserves only the squared height, since the predictors in (4) are already square-height measurable.

This is an actual finite-volume conditional Wilson exterior, not an auxiliary non-Wilson potential. For fixed finite beta, positivity and continuity extend an arbitrarily slightly relaxed Rayleigh upper bound to a neighborhood of the prescribed exterior with positive Wilson probability. For instance the residual energies can be upper bounded by the same polynomial predictors continuously in the exterior; the variance is strictly positive and continuous. No lower bound on that neighborhood probability along a continuum sequence is asserted. The example does NOT establish that the global Wilson transfer gap vanishes, and does not refute an order-a lower bound or a physical-block estimate. In particular 1/beta can greatly exceed a on logarithmic tuning.

## 5. Decision and next acceptance test

Tree variation genuinely removes exact radial invariants but orthogonality of trees in Haar coordinates is not enough for uniform conditional mixing at weak coupling. The correct object is the angle in the actual tilted conditional probability, and concentration can collapse this angle. One must include moves changing conjugacy classes directly and/or choose multiple transport trees that remain transverse on the weighted tangent fluctuations, with a quantitative probability/energy estimate for actual low-band states. A one-link heat-bath trivially controls the full single-link conditional variance; the open step is physical-block collective coercivity, not generation of one-link updates. Do not iterate increasingly elaborate local frame statements without proving a physical-scale comparison. No BP, IR, SSC or continuum gate closed.

Prior art: maximal-tree gauge in Burbano and Bauer, JHEP 12 (2025) 060, https://doi.org/10.1007/jhep12(2025)060; classical zonal harmonic conditioning and maximal-correlation calculation, including orthogonal height variables, in the indexed Proposition 5.5 of https://sites.math.rutgers.edu/~narayanan/pdf/geometric_graphs.pdf. Character orthogonality, projection-angle and bounded-density arguments are standard. Candidate technical combination: actual two-tree Wilson fibre comparison with the explicit all-angle bound, and the orthogonal-staple realization of a neutral two-tree Rayleigh obstruction. The latter is not asserted absent from prior literature. No exhaustive novelty audit or independent review.

Tests: 80116 deterministic checks PASS in isolated JS runtime: 39800 character-ratio inequalities, quaternion identities for 10000 samples, tilted S^3 radial quadrature (11 tilts), and actual staple edge disjointness for n=3,4,5,8. Maximum scaled numerical residual 5.28e-8 (rounded upward; radial quadrature uses a separate 2e-6 tolerance). These tests do not establish the analytic claims independently, evaluate typical exteriors, or simulate the interacting vacuum. Full suite not run.

Changed files: this proof/handoff, qm73-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append. Reproduce: node yang-mills/qm73-test.mjs.
