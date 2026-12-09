# BP-03 — sharp overlapping-slab Gaussian control and conditional physical angle

Baseline f51b7b573e59fef23b879f936b083495794d5ba2, 2026-12-09. Follow BP-03-LOCAL-QUOTIENT-RECOVERY.md. Complete the interrupted overlapping-block calculation. We prove sharp-order two-slab gap estimates including the free color-singlet sector and specify the conditional maximal-correlation estimate needed for an interacting all-function argument. The latter is not proved for the original SU(2) Wilson law. This is a control calculation and a conditional reduction, not a physical mass-gap advance.

## 1. Statement

Use the zero-flux noncompact Gaussian curvature law on H=im d of BP-01-02-GAUSSIAN-CONTROL.md, with its quotient-exterior conditioning on link bases. Rescale curvature to standard Gaussian in H. Take N even, N>=8, and integer 1<=s<=floor(N/4). Write j=x_1 in 0,...,N-1. Let A include all positive links with j in [0,N/2+s), and B include those with j in [N/2,N) union [0,s). Both extend through all three transverse coordinates. Their union is the full torus and their overlap consists of two slabs of width s.

Let E_A,E_B denote conditional expectations on the corresponding exteriors, and let
    D_pair(f)=||f-E_A f||_2^2+||f-E_B f||_2^2.
This two-update normalization is intentional. For the translated-cube BP normalization see BP-01-02. Let omega_pair denote the infimum of D_pair(f)/Var(f) over nonconstant Gaussian L2 functions. Then
    (s+1)/(20 N) <= omega_pair <= 4(s+1)/N.          (1)
For three independent curvature colors the globally SO(3)-invariant sector has gap between omega_pair and 2 omega_pair. These are statements about the specified Gaussian control, not compact Wilson SU(2).

## 2. Lower: a stable decomposition with energy localized on the overlap

For F in H choose its minimum Euclidean norm potential a satisfying da=F (a perpendicular to ker d). Fourier diagonalization, as in BP-01-02, gives
    ||a||^2 <= N^2/16 ||F||^2,
    sum_i ||partial_i a||^2=||F||^2.
Here partial_i are forward periodic differences, and the zero Fourier mode of a is removed. Regard a as a function of j with values in the Hilbert space of the other coordinates and four edge components. At some j0 its squared slice norm is at most ||a||^2/N. Telescoping along the cycle and Cauchy-Schwarz imply
    max_j ||a(j)||^2 <= 2||a||^2/N + 2N||partial_1 a||^2
                      <= (17/8) N ||F||^2.         (2)
No pointwise-in-transverse-coordinate bound is claimed.

Define chi(j)=(j+1)/(s+1) for 0<=j<s, chi=1 for s<=j<N/2, chi=1-(j-N/2+1)/(s+1) for N/2<=j<N/2+s, and chi=0 otherwise. Its support is in A and the support of 1-chi is in B. There are exactly 2(s+1) nonzero forward differences (including seams), each of absolute value 1/(s+1). Split a=chi a+(1-chi)a, and F=F_A+F_B by applying d. These two curvatures lie in H_A=d L_A and H_B=d L_B.

The product rule for a positive 1i face is
    d(chi a)_(1i)(x)=chi(j) F_(1i)(x)
                      +[chi(j+1)-chi(j)] a_i(x+e_1).
Other face orientations have only the first term. For 1-chi the extra term has opposite sign. Squaring with |u+v|^2<=2|u|^2+2|v|^2, using chi^2+(1-chi)^2<=1 and (2), gives
    ||F_A||^2+||F_B||^2
        <= 2||F||^2+4 sum_j |partial_1 chi(j)|^2 ||a(j+1)||^2
        <= (2+17 N/(s+1)) ||F||^2
        <= 20 N/(s+1) ||F||^2.
If P_A,P_B project onto H_A,H_B in H, orthogonality and Cauchy-Schwarz applied to <F,F_A+F_B> yield
    ||P_A F||^2+||P_B F||^2 >= (s+1)/(20 N) ||F||^2.
As in BP-01-02, the first-chaos Dirichlet operator is P_A+P_B. On positive Gaussian chaos k the exterior projections are Q_A^(tensor k),Q_B^(tensor k), with Q_i=I-P_i. Since I-Q_i^(tensor k)>=P_i tensor I^(tensor(k-1)), the same lower holds on every centered Gaussian L2 function. Conversely first chaos attains the minimal eigenvalue of P_A+P_B. This proves the lower in (1).

## 3. Upper: two exterior fluxes with large negative covariance

Set l=N/2-s-1>0. Choose the 12-face cochain e_A whose only nonzero component is 1 on bases j=N/2+s,...,N-2 (all transverse coordinates), and e_B with the corresponding component on j=s,...,N/2-2. Every boundary edge of these respective faces has its base outside A or outside B, because both j and j+1 lie in that exterior interval. Thus <e_A,da>=0 for any a supported in A, and similarly for B. Their projections h_A,h_B onto H lie in H_A-perpendicular and H_B-perpendicular respectively.

For a face cochain depending only on j in component 12, projection onto H just subtracts the mean in j. Indeed all zero-mean arrays in that component are forward differences of periodic direction-2 potentials depending only on j, while the constant component is orthogonal to im d. Therefore h_A and h_B are the corresponding disjoint interval indicators minus l/N, with
    ||h_A||^2=||h_B||^2=N^3 l (1-l/N),
    <h_A,h_B>=-N^3 l^2/N.
Normalize h_A,h_B to unit vectors u,v; their correlation is -r=-l/(N-l). On h=(u-v)/sqrt(2+2r) the sum of exterior projection quadratic forms is at least
    ||Q_A h||^2+||Q_B h||^2 >= |<u,h>|^2+|<v,h>|^2=1+r.
Hence the first-chaos quotient of P_A+P_B is at most 1-r=2(s+1)/(N/2+s+1)<=4(s+1)/N. Together with section 2 this proves (1).

For three independent colors the unrestricted gap is unchanged (the first-chaos operator is the direct sum of three copies). If h is a unit minimizing first-chaos vector, the centered unit-variance singlet sum_a(X_a^2-1)/sqrt(6), with X_a=<h,F^a>, has conditional variance for update i equal to 2 p_i-p_i^2, p_i=||P_i h||^2. This is the identity proved in BP-01-02. Thus its pair quotient is at most twice omega_pair. Restriction to singlets cannot decrease the gap. This proves the asserted singlet bounds.

In particular overlap s proportional to N gives a nonvanishing two-slab gap even though the translated fixed-physical-size cube gap vanishes as the physical volume grows. Thin relative overlap makes the pair gap vanish linearly. One successful macroscopic subdivision is not evidence of mass generation. The proof does not identify this periodic pair geometry with a particular recursive cube decomposition under arbitrary boundary conditions.

## 4. Exact conditional two-block comparison for the original Wilson measure

Now use the actual finite periodic SU(2) Wilson probability mu, with no Gaussian replacement. For arbitrary deterministic link sets A,B put C=A union B and write E_D for conditional expectation given U outside D. Let P=E_C, Q_A=E_A, Q_B=E_B. All are orthogonal L2 projections, and P is nested in Q_A,Q_B. At finite beta the strictly positive continuous Wilson density is equivalent to product Haar. The intersection of the two exterior measurable subspaces equals the exterior-C subspace modulo null sets: for product Haar this follows by integrating the independent exclusive coordinates, and equivalence transfers the equality. Thus ran Q_A intersect ran Q_B=ran P. The same intersection equality holds on the gauge-invariant subspace, which is preserved by these projections because the exterior link observations are gauge equivariant.

On the centered relative subspace ker P define the cosine
    r=||(Q_A-P)(Q_B-P)||.
One may take the operator norm restricted to globally gauge-invariant L2, or use the stronger raw norm. If r<1, the elementary two-projection bound yields for every function in the chosen space
    (1-r) ||f-P f||^2
         <= ||f-Q_A f||^2+||f-Q_B f||^2.             (3)
For a direct proof on ker P, for u in ran(Q_A-P), v in ran(Q_B-P) one has |<u,v>|<=r||u||||v||. The map (u,v)->u+v from their Hilbert direct sum consequently has norm squared <=1+r. Its adjoint is the pair of projections, so their sum has operator upper <=1+r. Subtract from 2I and apply to f-Pf. No independence of the actual block interiors or small-field hypothesis is invoked.

In raw L2 the norm r is precisely the essential supremum over exterior-C data z of the conditional maximal correlation between the two exclusive link sets A minus B and B minus A after integrating A intersect B. To justify this, disintegrate mu over z. Relative exterior projections act fiberwise as the conditional expectations onto functions of the respective exclusive variables with the conditional constants removed. Each conditional measure has a positive density relative to product Haar, obtained by normalizing the actual finite Wilson factors with the exterior fixed. For the upper norm use the pointwise bound on each centered fiber and integrate. For the reverse equality use countable dense collections of bounded continuous functions of the exclusive variables (compact metrizable product group). Subtract their conditional means, normalize by conditional norms when nonzero, and localize the resulting pair of functions on the measurable sets of exterior data where their correlation exceeds a chosen threshold. Density and a countable union show that these witnesses attain the essential supremum arbitrarily closely. This is a statement on raw L2. The physical norm may be smaller: arbitrary witnesses selected in a fixed exterior need not be gauge invariant. We do not equate the raw essential supremum with the restricted physical one.

Even on physical L2, localization by a gauge-invariant exterior event commutes with both updates. Thus if a physical witness has a poor conditional ratio on a positive-probability invariant exterior event, its normalized localization has the same poor ratio, regardless of the probability of the event. A typical-exterior bound alone is not an all-function estimate. This does not construct an interacting bad-exterior witness for (3).

## 5. Recursive budget and the actual open step

Inequality (3) is a useful exact all-function conditional comparison, but is standard projection geometry. If a parent conditional variance is recursively bounded by the sum of two child variances via (3), a depth-k binary refinement gives a coefficient at most the product of the inverse factors (1-r_j) along its levels, bounding each level by its worst factor. This elementary iteration follows by substitution; geometric multiplicity/normalization of overlapping leaves is a separate cost. A sufficient way to prevent divergence of the angle factor is a bound sum_j r_j<infinity with sup_j r_j<1, since -log(1-r_j)<=r_j/(1-sup_j r_j). A constant r_j<1 at every level is not enough for this product argument. The Gaussian control (1) shows directly that a one-level bounded gap at proportional overlap is compatible with a vanishing final cube gap. One must not assume a summable physical angle bound merely from the existence of the individual pair gaps.

The actual missing input is a quantitative estimate of the conditional correlation of the exclusive physical data after integrating the intervening overlap in the interacting Wilson law, at the relevant physical scales and with a justified cumulative comparison. No such estimate has been obtained here. In particular neither an auxiliary frozen adjoint Laplacian nor the local commutator dictionary supplies it. We have not proved any new collective interacting SU(2) inequality or closed BP-03, BP-04 through BP-07, or any of the historical six continuum gates. Keep the Gaussian calculation as a strengthened filter, not evidence for the desired mass gap. Next target: an original-measure non-Abelian mechanism that bounds the physical angle beyond this Gaussian benchmark, rather than a further reformulation of (3).

## 6. Prior art and diagnostics

Two-projection geometry and Friedrichs angles are classical; see A. Bottcher and I. M. Spitkovsky, A gentle guide to the basics of two projections theory, Linear Algebra Appl. 432 (2010), 1412-1459, especially Example 3.10 (public indexed excerpt inspected). Gaussian Gibbs sampler gap and additive Schwarz stable decomposition are established tools, as in BP-01-02. No originality claim is made for (3), maximal correlation, or recursive substitution. The explicit two-sided discrete curvature-slab estimate and singlet version are archived as auxiliary candidate control calculations with priority and independent correctness review open. No exhaustive literature search or independent verification.

JS diagnostics: 5636 coordinate support and ramp checks over N=8,12,16,24,32,64,128 and all 1<=s<=floor(N/4); also the two disjoint indicator correlation and upper-bound constants at each pair. The measured ratio of 1-r to (s+1)/N lay between 2.2857 and 3.8788. These test the explicit scalar ingredients, not the full multidimensional spectrum, an actual Wilson ensemble or independent proof verification. No executable files changed or full repository suite run. Archive the candidate control, not a new numbered continuum milestone.
