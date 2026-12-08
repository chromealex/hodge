# Stage 157 — actual nonlinear identity-fiber coercivity and normalization tail

Scope: actual spatial SU(2) configurations and the Stage156 volume-averaged gauge observation, b>=2 with compatible spatial periods at least 2b. Establish a deterministic nonlinear action lower on a specified small logarithmic chart of the identity observation fiber, and a separate unconditional bound on the probability of nearly vanishing quaternion means in the actual finite periodic Wilson measure. The chart radius shrinks with b. These results do NOT establish typicality of that chart, an interacting conditional gap, an effective Haar-density entrance or the continuum mass gap. Independent analytic review required.

## 1. Nonlinear path error with uniform incidence counting

Use Stage156's tree paths C_X(u), in fixed increasing coordinate order, the shifted length-b segments L_(X,mu)(u), and their concatenated path W=C_X L C_(X+mu)^-1. Let U_e=exp(a_e) with a_e imaginary quaternion, ||a|| the unweighted spatial link l2 norm, delta=max_e |a_e|. This is a fixed logarithmic coordinate chart, NOT a global gauge section. Each oriented path uses signed a_e along its successive traversals (count repeated edges). Set S_W=sum_path |a_e|. The number of traversals is <=7b because two tree paths each have length <=3(b-1). For products f(s)=prod_path exp(s signed a_e), all factors are unit quaternions on real 0<=s<=1. The derivative norm is <=S_W and the second derivative norm is <=S_W² by the product rule and multiplicativity. Thus
    |W-1|<=S_W<=7b delta,
    |W-1-sum_path signed a_e|<=S_W²/2<=(7b delta/2)S_W.
This is the actual group product, without a BCH approximation beyond the proved remainder.

Write s_(X,mu)=b^-3 sum_u S_W and r_(X,mu)=M_(X,mu)-1-[b(Qa)_mu(X)-(d_c T)_mu(X)], with Q and the tree-gradient T as in Stage156. Average the path estimate to get |r|<=(7b delta/2)s. Use the coarse l2 norm weighted by b³. Jensen and Cauchy give
    ||s||_c²<=sum_(X,mu,u) S_W²
             <=7b sum_(X,mu,u) sum_(e traversed by W) |a_e|².
For a fixed offset u and direction mu the central paths over X are edge-disjoint: distinct transverse coarse coordinates remain distinct and the length-b longitudinal intervals partition the relevant line. Thus each fine raw edge occurs in central segments at most b³ times across all u and directions (its orientation fixes mu). For a fixed offset u, each tree path is inside its own half-open cell, so an edge belongs to at most one such path over X. It can occur as the first or the last tree path for at most three directions in each role. Across u this costs at most 6b³ traversals per edge. The two counts imply total incidence <=7b³, even when a path retraces an edge. Therefore
    ||s||_c<=7b² ||a||,
    ||r||_c/b<= (49/2)b² delta ||a||.                 (1)
Also |M-1|<=7b delta pointwise. These estimates are independent of spatial volume, and use precisely the actual tree-based observation of Stage156.

## 2. A nonlinear action lower on the hidden identity chart

Assume
    delta<=1/(512 b²),   delta_fine a=0,   V_(X,mu)=1 for every coarse spatial link,
where delta_fine is the adjoint of the ordinary linear lattice gradient on algebra cochains. This last condition is the ACTUAL nonlinear Stage156 normalized observation equal to the identity, not merely its linearization. We impose the divergence condition in the same fixed logarithmic chart. We do not assert existence of such a gauge representative for arbitrary observed fields or for the whole identity orbit.

By section1, |M|>=1-7b delta>1/2, so the exceptional fallback never occurs here. Since V=1, Im M=0 exactly. Take imaginary parts of the expansion for M. Project off the coarse gradient subspace with the orthogonal projector P_c of Stage156. The tree term disappears and (1) gives
    ||P_c Q a||_c <= epsilon ||a||,
    epsilon=(49/2)b² delta.
Use Stage156's principal/high fine Fourier splitting a=a_low+a_high, and its quotient lower ||P_c Q a_low||>=||a_low||/8 for divergence-free a_low. The contraction of Q gives
    ||a_low||<=8||a_high||+8 epsilon||a||.
Apply the triangle inequality in the two-dimensional vector of nonnegative low/high norms (or Minkowski), obtaining
    ||a||<=sqrt(65)||a_high||+8 epsilon||a||.
Our radius ensures 8 epsilon<=196/512<1/2. Thus ||a_high||>=||a||/(2 sqrt(65)). The exact discrete Hodge identity and high-mode eigenvalue >=4/b² from Stage156 now imply
    ||d a||>=||a||/(sqrt(65)b).                         (2)
In contrast to Stage156 this controls logarithms of actual nonlinear hidden configurations, under the stated small-chart assumptions.

For each positively oriented spatial plaquette p, let S_p=sum of the four logarithm norms on its boundary. Apply the same unit-product Taylor estimate:
    |U_p-1-(d a)_p|<=S_p²/2<=2 delta S_p.
By Cauchy, S_p²<=4 sum_(e in p)|a_e|². Each spatial raw link is incident to four spatial plaquettes, so the l2 norm over spatial plaquettes of this error is <=8 delta||a||. Hence the triangle inequality and (2) give
    ||(U_p-1)_p||>= (1/(sqrt(65)b)-8 delta)||a||
                  >=||a||/(2 sqrt(65)b).
The last inequality follows already from delta<=1/(512 b²), b>=2. For the actual nonlinear spatial Wilson defect S_sp=sum_p(1-Re U_p)=sum_p |U_p-1|²/2 we conclude
    S_sp(U) >= ||a||²/(520 b²).                       (3)
This is a deterministic finite-field inequality, not a Hessian evaluated at the origin. It rules out nonzero zero-curvature configurations satisfying these three chart conditions. Multiplication by beta gives the corresponding bare action lower. It is not a bound for the full fiber at arbitrary amplitude, a Hessian along that fiber, a conditional Poincare inequality, or a gap of a quantum Hamiltonian.

## 3. Gauge-invariant arbitrary-field normalization tail

There is a separate estimate for the actual quaternion mean M without imposing a gauge, logarithmic chart, or any small-field assumption. Compare W_(X,mu)(u) with W_(X,mu)(0), the unshifted straight path. They have the same endpoints. The translated tree paths in their definition run in the same fixed coordinate order. Slide the longitudinal segment of length b through the successive steps of the initial tree. For each perpendicular unit step this uses a strip of b elementary plaquettes; a parallel step costs no plaquette, since the two concatenations of positive mu links are identical. More explicitly, compare the two paths around each b-by-one rectangle by moving the transverse edge across one longitudinal edge at a time; each replacement changes the endpoint holonomy by a conjugated plaquette factor, or its inverse. Telescoping differences of unit products and invariance of the quaternion chord under left/right unit multiplications give
    |W(u)-W(0)|<=sum_(p in strip declarations) |U_p-1|,
with at most m_b=2b(b-1) face occurrences (two perpendicular coordinate offsets, each <=b-1). Periodic wrapping is allowed using the lifted path declarations; repeated occurrences, if any, are counted. The estimate is valid for arbitrary nonabelian fields and is independent of beta.

For an arbitrary probability law on fine fields let d_* be a bound on E[1-Re U_p] for all spatial plaquettes (including those appearing in the strips). Cauchy gives
    E |W(u)-W(0)|²<=2 m_b² d_*.
Because W(u) and W(0) are unit quaternions,
    Re(M W(0)^-1)=1-(1/(2b³))sum_u |W(u)-W(0)|².
If |M|<=1-eta with 0<eta<=1, the scalar part is <=1-eta. Markov's inequality then yields the actual one-coarse-link probability estimate
    Pr(|M|<=1-eta) <= min(1,m_b² d_*/eta)
                    <= min(1,4b⁴ d_*/eta).             (4)
No independence of strips, plaquettes or different means was assumed. The event is gauge invariant by Stage156 equivariance. The estimate holds equally for a law in a fixed exterior if one has a corresponding conditional bound d_*; no such uniform arbitrary-exterior small bound is asserted.

For the free periodic four-dimensional Wilson measure, Stage18 supplies an unconditional choice of d_* (beta>=8): on isotropic side L,
    d_*<=min(2, (8/(7 beta))[1+12(3L^4+1)/(6L^4) log 2+log(beta/8)/L]).
On rectangles one can use six times the Stage18 mean-defect bound capped at two. In particular for fixed b and large isotropic tori with log(beta)/L bounded, (4) is O(b⁴/beta) at fixed eta. The assertion transfers to fixed-spatial-volume stationary path marginals whenever using the corresponding rectangular Stage18 bound and taking the long-time limit; no uniform conditional density estimate is inferred. On a growing block b, this sufficient estimate becomes vacuous if b⁴ times the available defect upper grows. Along the conditional asymptotically free trajectory of Stage17 and a fixed positive physical block length b a, b is exponential in beta, so the O(b⁴/beta) bound is not useful. This is a limitation of the bound, not a lower bound on the actual bad-event probability.

## 4. Distinct remaining obligations

The deterministic estimate (3) needs BOTH a small logarithmic field and an ordinary linear divergence condition in the same chart, as well as exact identity observation. The normalization estimate (4) does not bound the probability that these chart conditions are met. In particular small plaquette curvature does not force the entire periodic configuration into a small identity chart (Stage18 flat nontrivial holonomies). The chart radius here is O(b^-2); we have not proved it is appropriate on the physical scaling trajectory. Nor does a pointwise action bound, even if strengthened, prove a Poincare inequality of the conditional nonlinear measure: its volume, geometry, multiple minima and rare-state contributions require separate control.

The useful advance is a non-infinitesimal action estimate on a precisely specified hidden fiber and a gauge-invariant bound on the mean-normalization failure event. No weak-coupling entrance into the Stage154 interaction ball or posterior observability bound D is obtained. No gate of the Stage153 ledger is closed. Next seek an actual scale-uniform conditional inequality using curvature control rather than a globally small logarithmic chart, or a different observation with a controlled measure. Do not equate (3) or (4) with a transfer gap. No continuum construction, running-scale theorem, all-group result or novelty claim. Independent analytic review required.

## 5. Implementation

continuum-nonlinear-hidden-chart.mjs implements exact rational radius, absorption, curvature and probability budgets, and finite periodic path incidence checks. The user supplies a valid plaquette expectation bound to the probability calculator; it does not calculate the actual Wilson expectation. The tests verify finite algebra and geometry, not independent review of the nonlinear proof or evaluation of a physical spectrum.
