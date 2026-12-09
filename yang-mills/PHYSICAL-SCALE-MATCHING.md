# Physical reference scale on the reviewed Wilson continuum trajectory

Baseline 92dd0d14fab3cdcaa727c12d79ffdac46ea8473a. 2026-12-09.
This establishes a definite, mass-independent reference-length matching obligation on the externally constructed Wilson family. It is not a new independent construction of that family, an estimate of its infrared spectrum, or a proof of the Millennium problem. The original Stage206 audit remains historical: zero of its six gates have been closed entirely by our own independent construction. The combined route explicitly imports the November 2026 continuum existence and running theorem, then proves the matching below. Its review status and phase/subsequence dependence are retained.

## 1. External inputs, exact scope and normalization

Source: Yang–Mills group, Validation of the OpenAI Yang–Mills construction, assessment dated 10 November 2026, https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf ; accessible copy https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf . We inspected the statements in sections 3–7, including images of printed pp. 6, 7, 10, 11 and 12. The public verification repository reports its clean build and additional checks. We have not rerun Lean or independently checked the entire constructive RG proof.

We use the following results as external theorems, in the scope of that assessment:

* Theorem 4.1: a Wilson family with a_N -> 0, physical torus sides L_p -> infinity, couplings beta_(N,p), normalized local field insertions and convergence of every fixed separated smooth compact joint test at fixed p. Its equation (7) gives beta_(N,p)/log(1/a_N) -> c_G=11 C_g/(24 pi^2) uniformly in p. The family has normalized trace plaquette weight exp[-beta sum_p(1-Re Tr U_p/m)]. For SU(2) in the fundamental representation it is the same beta convention as the internal Wilson law. This is a supplied leading-log trajectory, not the stronger differentiable two-loop remainder hypothesis of our Stage17.
* Theorem 5.1: for a common selected increasing volume subsequence p_j, the fixed-volume limit correlations converge on separated tests to smooth mixed correlations. Theorem 6.1 and section 6.1: component theories of that limit with positive-energy reconstruction, and a selected component xi_*.
* Theorem 7.1: the centered stress-tensor trace in that selected phase has the leading short-distance two-point coefficient 3 dim(g)/pi^4 in the normalization r^8 log^2(1/r).
* Section 7.5, equation (20): separated OPE with coefficients independent of the state (mixed or a component) for this same selected volume limit, and a uniform remainder at truncation degree D. We use D=0 and epsilon=1/2 only. The degree-zero observable space consists of constants: all nonconstant gauge-invariant polynomial labels use curvature or derivatives of positive weight (section 3); the unit field has one-point value one. No equality of OPE coefficients between different volume subsequences is assumed.

These assumptions apply to the reported construction for compact simple groups in its matrix conventions. The scale-matching proof below is valid for any one such selected family/limit. We state it for SU(2) in the project, without claiming a new all-group mass-gap result. The subsequent November submissions are not assumed validated by the first assessment.

## 2. Transfer the trace anomaly leading law to the actual mixed lattice limit

Let v be the uncentered scalar stress-tensor trace label of degree at most four, with the normalization fixed by the external construction's translation Ward identity. Let S^s(v,v;x,y) denote the separated two-point kernel in state s, either mixed or a component. It is important to use the mixed limit, since this is the one reached by the original unconditioned periodic Wilson integrals. We cannot simply replace those lattice integrals by a chosen pure phase.

Apply the reported OPE (20) to the pair v,v, with no spectators, total degree w<=8, D=0 and epsilon=1/2. For rescaled distinct positions x,y in any fixed compact set away from the coincidence diagonal, the only leading labels have degree zero and hence have state-independent one-point values. The difference of the OPEs for two states cancels these terms. The two remainders give

    sup_(x,y in K) | S^mix(v,v; r x,r y)
                     - S^(xi_*)(v,v; r x,r y) |
                  <= 2 r^(-7-1/2)                      (1)

for all sufficiently small r in fixed units (or with a harmless fixed constant; using weight eight is the conservative exponent for v). Here the notation K means a compact subset of pairs of distinct positions. If labels are represented as linear combinations, apply the same bound to finitely many constituents, changing the constant. No spectators or contact extensions are needed. For the selected phase the difference between the uncentered two-point function of v and the centered trace two-point function is just its constant vacuum expectation squared, by translation invariance. Multiplication by r^8 log^2(1/r) sends that constant and the error (1) to zero. The radial all-directions law (17) of the assessment and smooth Euclidean covariance thus imply, uniformly on K,

    r^8 log^2(1/r) Re S^mix(v,v; r x,r y)
          -> c / |x-y|^8,        c=3 dim(g)/pi^4>0.    (2)

To see uniformity of the radial law, distances |x-y| on K lie in a fixed [d,D] with d>0. The defining small-distance limit is uniform for all distances below a sufficiently small upper bound, and log(1/(r|x-y|))/log(1/r) tends uniformly to one on [d,D]. This argument uses the state-independent lowest-degree OPE coefficient, not uniqueness of the phase. It does not derive the anomaly coefficient independently of the external theorem.

## 3. A dimensionless calibration observable with a stable regular crossing

Choose two real nonnegative smooth compact test functions phi, psi on R^4 with integrals one and disjoint supports at positive distance; for example supported in small balls around -e_0 and +e_0. Put

    f_r(x,y)=phi(x/r) psi(y/r),     r>0,
    h(r)=Re S^mix((v,v); f_r).

This test carries the factor r^8 relative to two normalized rescaled smearings r^-4 phi(x/r), r^-4 psi(y/r). Since the trace is of physical dimension four, h is dimensionless, and all test pairs remain separated at each r>0. The change of variables x=r u,y=r w and (2) give

    log^2(1/r) h(r) -> c_phi
      = c int phi(u) psi(w) |u-w|^-8 du dw >0.          (3)

The last integral is finite and strictly positive. In particular h(r) tends to zero from above as r decreases to zero. Smoothness of the separated continuum kernel (or differentiation of the smooth test family) makes h a smooth real function on r>0.

There is an interval of strictly positive finite radii [l,u], and a positive rational target q, such that

    h(l)<q<h(u),    inf_[l,u] h'(r)>0.                  (4)

Proof: take any sufficiently small r_2 with h(r_2)>0, and a smaller r_1 with h(r_1)<h(r_2), using (3). The mean value theorem gives an intermediate point with positive derivative. Continuity of the derivative gives a closed interval around that point on which h' has a positive minimum and the endpoints are strictly positive. The interval may be chosen inside the range where h>0, with rational endpoints in the construction's length units. Choose any rational q strictly between its endpoint values. There is exactly one r_* in its interior with h(r_*)=q, and r_* is finite and nonzero. The result holds with arbitrarily small choices of the reference bracket, if desired. Neither q nor the bracket uses a mass, a correlation length inferred from the spectral gap, or a hypothetical exponential decay rate. The choice is existential, not an evaluated numerical scale and not a universal preassigned target independent of the selected limit.

## 4. Actual lattice matching on the supplied trajectory, without assuming pointwise lattice convergence

Let C_(N,p) denote the external normalized smeared lattice correlation, using the renormalized insertion for exactly the trace label v, and S_p its fixed-volume limit (equations (6), (8), (9) in the assessment). Define

    h_(N,p)(r)=Re C_(N,p)((v,v); f_r),
    h_p(r)=Re S_p((v,v); f_r).

The physical box at sufficiently large p contains the entire compact test family on [l,u]. At a finite cutoff h_(N,p) is a smooth real function of r: the original Wilson expectations of the insertions at fixed N,p do not depend on r, and the test weights in the finite sum do. In particular no continuous interpolation of the bare coupling or of the lattice geometry is used.

We prove the stronger convergence needed for stable matching rather than merely convergence at two endpoints:

    h_(N,p) -> h_p in C^1([l,u]) for each sufficiently large fixed p,
    h_(p_j) -> h in C^1([l,u]) along the selected volume subsequence. (5)

Here is a precise argument using separated distributions. Choose a compact K' of pairs of distinct positions strictly inside the relevant physical boxes, containing all supports of f_r and partial_r f_r for r in [l,u] in its interior. Such a K' exists because l>0 and the unscaled supports are compact and disjoint. Both curves r->f_r and r->partial_r f_r are continuous in the Fréchet space C^infty_(K') of smooth functions supported in K', with all the usual derivative seminorms. Their images are compact.

For fixed p, the original finite lattice sums C_(N,p) restricted to this space are continuous linear functionals, and their limit S_p is continuous by smooth separated kernel. They converge pointwise on the space by the reported fixed-volume theorem. Uniform boundedness for Fréchet spaces implies that their differences from the limit are equicontinuous: pointwise boundedness yields one finite-seminorm bound uniform in N. Pointwise convergence of an equicontinuous sequence of linear functionals is uniform on every compact subset; cover that subset by finitely many neighborhoods for the bounding seminorm and use convergence at the centers. Apply this to the two compact test curves. Differentiating a continuous linear functional on a differentiable test curve gives exactly its value on partial_r f_r; thus both function and derivative converge uniformly. This proves the first assertion. Apply the same argument to S_(p_j) and S^mix using the separated-test volume convergence of Theorem 5.1, with a common K' for all large p_j. This proves the second assertion. No uniformity of the first limit over p, ultraviolet sup-norm estimates for unsmeared fields, or convergence on coincidence diagonals has been assumed.

By (4)-(5), for all sufficiently large j, h_(p_j) has strictly positive derivative on [l,u] and its endpoints bracket q. Its root r_(p_j) is unique there. For each such fixed p_j there is an N_0(p_j) so that for all N>=N_0(p_j), h_(N,p_j) also has strictly positive derivative on the bracket and has exactly one root r_(N,p_j) there. Uniform convergence and the lower derivative bound imply

    lim_(N->infty) r_(N,p_j)=r_(p_j),
    lim_(j->infty) r_(p_j)=r_* in (l,u).                (6)

For example if the lower derivative of h on the bracket is d>0, then |r_(p_j)-r_*| <= ||h_(p_j)-h||_infty/d, by the mean value theorem; use the corresponding positive derivative of h_(p_j) for the other limit. This proves exact nonperturbative matching of a dimensionless gauge-invariant renormalized separated observable on the actual supplied Wilson family. It is stronger than defining a freely chosen microscopic plaquette target with no fixed physical reference.

## 5. Consequence: the reference scale is established in the combined route

Use the matched length as the unit of physical length, i.e. define the recalibrated spacing and side in this matching scheme by

    a'_(N,p_j)=a_N/r_(N,p_j),    L'_(N,p_j)=L_(p_j)/r_(N,p_j).

These are a change of physical units for the already specified Wilson ensembles, not a change of their coupling or measure. The dimensionless matching condition h_(N,p_j)(r_(N,p_j))=q now defines unit reference length. By (6), the conversion factor has a finite positive iterated limit; a'_ tends to zero as N grows at each sufficiently large fixed p_j, and L' tends to infinity in the subsequent volume limit. Since l<=r_(N,p_j)<=u on all matched boxes,

    log(1/a'_(N,p_j))=log(1/a_N)+log r_(N,p_j).

The last term is bounded uniformly in j,N in their matched domain. The external leading-log running theorem, uniform in p, therefore gives

    beta_(N,p_j)/log(1/a'_(N,p_j)) -> c_G

uniformly over the matched boxes as N tends to infinity (and hence also in the iterated limit). The proof is the algebra of the ratio of the two logarithms tending uniformly to one. In particular one may select a diagonal N_j>=N_0(p_j) with root errors tending to zero, but we assert no quantitative growth bound on that diagonal sufficient for the previously proposed joint-limit pressure or cube estimates.

For any physical energy gap subsequently proved in the construction's original units, rescaling to these units multiplies it by r_*. Positivity is preserved. This uses only a finite nonzero scale factor, not a mass as a renormalization condition.

**Acceptance status.** The narrow reference-length obligation on this externally supplied continuum family is established as a paper derivation, conditional only on the already published reviewed existence/running/OPE results as imported inputs, not on a new unproved infrared hypothesis. In the combined route this removes the need to construct an additional independent mass-based scale or solve the earlier twist/flow matching problem merely to fix units. It is not a proof of a universal renormalized coupling trajectory for arbitrary bare lattices, the Stage17 differentiable two-loop law, an independent existence proof, or a full closure of the old six-gate internal program. The reference condition and bracket can depend on the selected volume subsequence. Its numerical value is not calculated. Independent review of the present derivation and full external proof reproduction have not been performed.

## 6. Remaining fundamental goal

The reported external construction already addresses existence and leading ultraviolet tuning, for compact simple groups in its stated scope. We have now supplied a mass-independent nondegenerate matching scale on that family. None of this proves infrared contraction or that the zero-energy-excluded spectrum is bounded away from zero.

For the actual combined route the next required result is a common positive lower edge of the reconstructed positive-energy spectrum, e.g. the strict separated correlation difference inequality (IR) in CONTINUUM-REBASE-262.md. The cube inequality of the true interacting measure and the weak-coupling thermal pressure inequality remain alternative unproved sufficient inputs; the new calibration does not imply either. The 8 December 2026 version 4 of Proof of the Yang–Mills Mass Gap from a Finite-Volume Bound, https://www.preprints.org/manuscript/202611.1282, still states the needed weak-coupling continuation is open. No mass-gap proof, new independent gate closure, numerical computation or Lean verification is claimed. This calibration result is archived separately as an externally dependent proof, without an unverified originality claim or increment of the numbered technical stage counter.
