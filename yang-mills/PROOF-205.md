# Stage 205 — simultaneous disjoint-loop coherence and a flat neutral prior obstruction

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=1 for the inherited loop reservoir. Use Stage201--204 exact amplitude identities. Prove a simultaneous projection estimate for an arbitrary deterministic family of vertex-disjoint simple cycles, leaving poor residual coordinates uncompressed instead of discarding the entire feature. Derive an explicit block-size bound from the inherited Stage61 curvature moment. Exhibit a separate auxiliary two-class flat prior on the exact orbit kinetic kernel showing why local curvature and count coherence alone cannot establish the centered gap. The latter is NOT the actual Wilson prior, nor a counterexample to Yang-Mills. No physical mass gap. Independent analytic review required.

## 1. Simultaneous count projection, with poor coordinates left alone

Let A be the actual Stage202 Gram map on the physical L2(mu), P=A* A, ||A||=1. Fix m vertex-disjoint simple cycles p_i with s_i(U)=Re U_(p_i), not necessarily the same length. Delete all their respective once-around circuits to produce a common residual R. The counting argument of Stage201 factors the extension weights exactly:
    a_(R,k)(f) = sqrt(W(R)/lambda) prod_i sqrt(w_(R,i)(k_i)) I_R(f prod_i s_i^(k_i)),
    w_(R,i)(k) = (4 beta^ell_i)^k/[k! prod_(x in p_i) prod_(j=0)^(k-1)(4+d_x(R)+2j)].
The integrals I_R(g)=int b F_R g dm contain the actual vacuum. As before grouped amplitudes are identified isometrically with the corresponding subspace of the labelled amplitude Hilbert space. Their signs and phases are retained. The weights, not the physical amplitude probabilities, factor at fixed R. For each i and R call the coordinate good when d_x(R)>=beta at every x in p_i. Because the cycles have disjoint vertices, deleting the other specified circuits cannot change d_x(R) on p_i. At fixed R and all count parities, define C_i to project the i-th good count coordinate onto its single vector proportional to sqrt(w_(R,i)(2j+epsilon_i)); on a bad i use the identity. All these orthogonal projections commute on the common grouped Hilbert space. Let C=prod_i C_i. No feature is deleted merely because one of the cycles is bad.

In the i-th good count fiber the Stage204 birth-death law has births <=8, decreases in the count index and deaths j, with Poincare gap >=1. Hold all the other counts fixed. Its weighted Poincare inequality and exact difference of I_R under two insertions give
    ||(I-C_i) A f||² <= 8 ||A((1-s_i²) f)||²
                      <=8 ||(1-s_i²)f||².
The sum over the other counts and residuals is precisely a restriction of the original Gram norm, so no independence of actual amplitudes is needed. The inequality for complex f follows by separating real and imaginary parts. All arguments extend to L2 by contraction and bounded multipliers. Since the commuting orthogonal projections obey I-prod_i C_i <= sum_i(I-C_i), we obtain the actual operator-range estimate
    ||(I-C)Af||² <= 8 sum_(i=1)^m ||(1-s_i²) f||².              (1)
It is phase-sensitive and does not have a probability-of-any-bad-residual term. Its cost is instead that each bad count coordinate is retained in full, and arbitrary residual/parity coefficients remain. For f,g the loss of their Gram inner product is exactly <(I-C)Af,(I-C)Ag>, with absolute value bounded by the product of their two error norms. In particular P_C=A* C A is a positive contraction below P, and the band-compressed difference is bounded by the supremum of (1) on the band. It is not necessarily a Markov operator; no claim that C commutes with the transfer is needed. Good and bad masks are defined by the common residual, not selected from the physical configuration f.

If one instead demands removal of ALL count magnitudes, one can additionally set the projection to zero on any R with a bad count coordinate. Then the error adds the amplitude mass of the union of bad residual events, at most the sum of their individual Stage204 bounds. This alternative has the explicit extensive penalty that (1) avoids. The same Stage204 bounds control the expected fraction of retained bad coordinates under the amplitude squares (divide by T=<f,Pf> to normalize when T>0), not the absence of all bad coordinates on the whole lattice.

## 2. Actual physical-band moment and a mesoscopic size limit

For elementary plaquette p_i, let d=1-s_i in [0,2]. The inherited Stage61 band exponential moment, at beta>=8 and spatial periods divisible by four, gives
    Pr_f(d>x) <= min(1, exp[A0-alpha x]),
    alpha=7 beta/64, A0=aE+12 B_ent+1,
for every normalized f in H_phys<=E. Here B_ent=1+6 log2+(1/4) sum_i L_i^-1 log(beta/8) is the stated entropy upper. The layer-cake integral of the tail, extended to infinity as an upper, gives
    E_f d² <= integral_0^infty 2x min(1,exp(A0-alpha x)) dx
             =(A0²+2A0+2)/alpha².
Since |1-s_i²|<=min(1,2d),
    ||(1-s_i²) f||² <= min(1,4(A0²+2A0+2)/alpha²).
Thus the squared projection error in (1), uniformly over that actual band, is bounded by
    min(1,32m(A0²+2A0+2)/alpha²).                           (2)
There are no q exp(beta/64) terms from the lower-occupation estimates, precisely because bad coordinates were not removed. The entropy upper is O(log beta) uniformly in spatial extents >=4. For bounded aE and m=o(beta²/(1+B_ent)²), this is a controlled simultaneous compression for a growing specified family. The projection removes good count magnitudes and keeps bad magnitudes, all parities, and the entire residual. It is NOT a finite-rank spatial block map, an extensive whole-physical-volume approximation, or an o(a) operator error. On a fixed physical box along a hypothetical exponential UV trajectory the number of fine plaquettes can be exponentially larger than this sufficient mesoscopic budget. Improving (2) alone does not address the residual.

## 3. Exact obstruction to using only local flatness and count coherence

The following example uses the EXACT gauge-averaged kinetic kernel Kbar of Stage200 but an AUXILIARY atomic prior, NOT the Wilson b=w h. It is a test of the logical strength of a proposed argument that uses only plaquette multipliers, contour compression, and this kinetic kernel without controlling the actual vacuum.

On an even cubic spatial torus of side L>=4 (V=L³, M=3V) consider two flat angular configurations U and V0. U has all links I. V0 has every positive x link exp(J pi/(3L)) for a fixed unit imaginary quaternion J, and other links I. Both have all elementary plaquettes I, exactly. Their longitudinal winding half traces are 1 and 1/2, respectively. Take the two center classes obtained by the eight independent spatial seam flips. Each class contains eight distinct gauge orbits (the winding traces, with their signs, distinguish them). Both classes are physical; their squared longitudinal winding traces are 1 and 1/4, so the two classes cannot be identified by local gauge transformations or by seam flips. In particular distinguishing the two classes is a CENTER-EVEN physical observable.

For any pair from opposite classes and any relative vertex gauge transformation, the longitudinal winding half traces on each of the L² parallel x lines differ in absolute difference by at least 1/2. Telescoping products of unit quaternions along a line and applying Cauchy-Schwarz shows
    sum_(e in line) |U_e-(g.V0)_e|² >= 1/(4L).
These lines are disjoint in edges, so the total temporal defect D=sum_e(1-Re U_e (g.V0)_e^-1) is at least L/8. This gives
    Kbar(cross endpoints) <= exp(beta M-beta L/8).
For any diagonal endpoint Kbar(W,W), restrict every vertex gauge to the Haar chord cap of radius h=(1+beta)^-1/2 about I. The cap mass is at least h³/8 by Stage18; every edge chord difference from its gauge transform is <=2h, so the total defect is <=2M h². Therefore
    Kbar(W,W) >= exp(beta M-2M) [h³/8]^V.
Both are actual pointwise estimates of the same original kinetic kernel, at fixed finite lattice.

Let K_ab, a,b in {0,1}, be the average of Kbar over the two corresponding eight-orbit classes (uniform reference probability within each class). Then K_01 has the cross upper above, and K_aa has at least 1/8 times the diagonal lower, since the identical pairs have proportion 1/8 and all kernel values are positive. Choose the auxiliary prior mass on class a proportional to b_a=K_aa^-1/2 with equal weights within each class. The exact two-endpoint joint probability with density proportional to b_a b_b Kbar, relative to the reference on those sixteen orbits, has class-pair weights proportional to 1 on each diagonal class pair and
    rho=K_01/sqrt(K_00 K_11)
on each off-diagonal class pair. The common seam symmetry makes the class-constant subspace reducing, and the Markov operator on it is the symmetric matrix with diagonal 1/(1+rho) and off-diagonal rho/(1+rho). Positive definiteness of the orbit kernel gives 0<rho<=1. The class sign is centered, neutral and has eigenvalue (1-rho)/(1+rho). Its deficit satisfies
    1-r <= 2 rho
      <=16 * 8^V * exp(2M) * (1+beta)^(3V/2) * exp(-beta L/8).       (3)
For fixed L this tends to zero exponentially in beta, and the exponential slope can be made arbitrarily large by choosing a larger fixed L. For example L=32 yields slope 4, exceeding the coefficient 3*pi²/11<3 of the hypothetical Stage17 scale. This is a countermodel to a prior-independent claim that perfect elementary plaquette coherence forces a uniform physical-scale contraction. It is NOT a claim about the actual Wilson vacuum, and it does not contradict any theorem restricted to that vacuum. The auxiliary atom weights are not the Wilson weight or a derived eigenfunction. No continuum limit for this countermodel is asserted. In particular this example cannot be used to disprove the Clay problem.

All elementary multipliers 1-s_i² vanish identically in this example. The exact count-profile difference in every elementary parity fiber vanishes, irrespective of how many such cycles are compressed, yet the centered class observable remains encoded in the residual and parity information. This obstruction also holds for any family of contractible closed walks, because the two angular fields are flat. It shows concretely why the local coherent profile estimate, even strengthened to an exact one, cannot imply a centered lower without a genuine global estimate of the actual interacting prior.

## 4. Decision and research plan

The local-contour program has reached a clear limitation: the missing inequality is a collective contraction for the actual centered transfer at a fixed physical separation, with the original Wilson w,h and the full gauge-invariant neutral sector. Neither the occupation tail, count coherence, nor free kinetic gap provides that inequality. Further refinement of local count constants is not a justified path to the missing result.

Proposed next work (not certified): (i) audit all inherited lemmas on which the recent reductions depend, in particular Stage61 reflection-positive spectral-band estimates and the normalization/quotient identities; explicitly record any necessary corrections, (ii) formulate a single precise independent target on the actual neutral collective law at physical block size, with a proof strategy that uses the actual Wilson interaction rather than arbitrary-prior bounds; test it against flat holonomies and volume scaling, (iii) proceed only if an analytic mechanism gives a scale-adequate bound; otherwise document the obstruction and stop the chain of local refinements. Independently the Stage17 scale relation, construction of the continuum theory with nontrivial observables and extension to every compact simple gauge group remain open. No global Stage153 gate has been closed by this stage. No novelty or formal proof verification claim. Independent review required.

## 5. Implementation

continuum-joint-loop-coherence.mjs evaluates (2) with supplied entropy upper and the explicit geometry/exponential slope of (3); it does not compute actual Wilson eigenvalues or certify the UV trajectory. Exact rational diagnostics check finite tensor-product variance, disjoint face geometry and the two-class normalized Gram model. These tests are arithmetic checks, not independent analytic verification.
