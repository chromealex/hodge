# Stage 252 — uniform full-sphere aligned-star gap and connected bad-marker budgets

Baseline 84f71886eb9194cddc3ca8c7da4172f484ac0456. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored Euclidean path, compatible spatial periods divisible by eight, beta sufficiently large. Strengthen Stage251 in two distinct ways: (i) prove a positive beta-independent conditional gap for the original full-sphere interacting two-layer star at every aligned exterior, rather than a polylogarithmically deteriorating common-minorant bound; (ii) control whole bad-marker clusters or count events by a three-step reflected window insertion with one physical energy cost, including in arbitrary physical band vectors. These are independent conditional and exceptional-sector estimates, not a proof of contraction of the actual retained collective field. No continuum gate is closed. Independent correctness and priority reviews open.

## 1. Setup and a constant-length entrance into the fixed-point cap

Use precisely the eight free spatial quaternions on the two middle slices of Stage251. The fixed-exterior density pi is proportional to
    exp(beta [sum_i sum_(a in A_i) a dot q_i
                 +sum_(ij in G) q_i dot O_ij q_j])
relative to eight product Haar factors. The external staples are unit vectors, the internal face maps O_ij are orthogonal with O_ji=O_ij^T. There are four temporal and six spatial bonds. The two central vertices have degree four and two external staples each; the six leaves have degree two and four external staples each. The total number of incident original faces per free link is six. No nonlinear effective action is substituted for the original conditional Wilson law.

The alignment criterion of Stage251 uses e=1/100 and designated fixed spatial staples a_i^0. For every external staple a at i require |a-a_i^0|<=e; for every internal oriented adjacency require |O_ij a_j^0-a_i^0|<=e. It is measurable before revealing any free values, gauge covariant, and invariant under reflection exchanging the two layers. We assume this criterion in sections 1–3.

We use the following deterministic estimates from Stage251 section 2, reproduced with their hypotheses to make the new extension clear. With H_i(q)=sum_(a in A_i)a+sum_(j adjacent i)O_ij q_j and m_i(q)=H_i(q)/|H_i(q)|:
- Updating the six leaves first, then the two centers, and making every draw within chord delta<=0.01 of its current mode, puts every coordinate in D={max_i |q_i-a_i^0|<=0.8}, from any starting tuple. In this sweep the updated fields have unscaled magnitude >=1.
- On D every field has magnitude >=4.68, and the simultaneous mode map has maximum-chord Lipschitz coefficient lambda=7/8. Indeed its field magnitude follows by projection onto a_i^0 using at most four transported neighbors of chord distance <=0.81 and the remaining aligned staples; normalization gives coefficient <=4/4.68. Every mode stays within 0.72 of its reference, so successful updates leave D invariant.
- The mode map has a unique fixed point q* in D. After s additional successful full sweeps the maximum chord distance from q* is <=1.6 lambda^s+8 delta.

For use below we improve the location estimate for the fixed point itself. At the reference tuple a^0 the normalized field mode differs from the reference by at most 2e (all six transported or external terms are within e of that reference). The contraction therefore gives
    max_i |q_i*-a_i^0| <= 2e/(1-lambda)=0.16.
Define the smaller product cap
    D_* = product_i {q_i: |q_i-q_i*|<=1/10}.
This entire product lies in D.

Now set the update tolerance to the FIXED number delta=1/1000, and choose s=32 additional full sweeps after the initial entrance sweep. The Stage251 error bound gives 1.6(7/8)^32+8/1000<1/10. The entire deterministic sequence has l=8(1+32)=264 single-site updates. Stage251's full-sphere tilted Haar bound gives a conditional failure probability <=64 exp(-beta delta^2/4) at each update, conditional on all previous successes, since its scaled field magnitude is >=beta. Thus the original untruncated sequence kernel K has
    K(q,D_*) >= 1-64 l exp(-beta delta^2/4) >= 1/2         (1)
for every starting tuple q and every aligned exterior, as soon as
    beta >= beta_* := 4 delta^(-2) log(128 l).
All quantities in this threshold are constants independent of volume and of the exterior. In particular beta_* is enormous; this is an asymptotic analytic estimate, not a practical threshold claim. The sequence is the actual full-sphere heatbath with no acceptance restriction or cap rejection. Its kernel preserves pi because each individual conditional refresh preserves pi. No common pointwise minorant on D_* is required.

## 2. A beta-independent conditional heatbath gap on the small cap

Write pi_* for pi restricted and normalized on D_*. Fix every variable other than one site i within its prescribed cap. Its one-site law is tilted Haar with field beta H_i, restricted to the spherical cap centered at q_i*. At the fixed point H_i(q*)=|H_i(q*)| q_i*, with magnitude >=4.68. For any tuple in D_* the neighbor change gives
    |H_i(q)-H_i(q*)|<=4/10.
At any value q_i of the cap, q_i dot q_i*>=1-1/200. Consequently
    H_i(q) dot q_i >= 4.68(1-1/200)-0.4 >=17/4.          (2)
This holds for every conditional one-site fiber in D_*, including every value of its free neighbors in their caps.

For clarity the round unit S^3 Ricci tensor is 2 times the metric, and the round Hessian of -beta H_i dot q_i is beta (H_i dot q_i) times the metric. The spherical cap of chord radius 1/10 is a geodesic ball of radius 2 arcsin(1/20)<pi/2; it is geodesically convex with smooth convex boundary. The weighted Neumann Poincare inequality from the Bakry-Emery curvature criterion therefore gives, uniformly in these conditional fibers,
    Var(g) <= [2+(17/4) beta]^(-1) int |grad g|^2.
One can see the required curvature-to-gap implication directly: integrate the weighted Bochner identity for a smooth nonconstant Neumann eigenfunction of the reversible diffusion. The integral of the square of its generator is at least the integral of the curvature times the squared gradient, since the Hessian-square term and convex-boundary second-fundamental-form term are nonnegative. The eigenfunction identities give the asserted lower on each nonconstant eigenvalue; density of the form domain yields the Poincare inequality. The smooth positive density and compact cap justify this argument at each fixed exterior. No Neumann restriction on the test functions in the resulting Poincare form is imposed.

For two neighboring free coordinates, fix the other six within their caps. Their only mixed interaction is beta q_i dot O_ij q_j; their individual cap domains are fixed and independent of the other coordinate. For a Lipschitz test g on the j cap, derivative of its conditional mean in a unit tangent direction w at i is covariance with beta w dot O_ij q_j. The score gradient on the j cap has norm <=beta. Apply the previous one-site Poincare inequality to the score and to g, and covariance Cauchy-Schwarz, to obtain Lipschitz contraction coefficient at most
    rho_0=beta/[2+(17/4) beta] <=4/17.
The reverse conditional expectation has the same bound. These derivatives are of normalized compact integrals over fixed caps, with no derivative of a variable boundary. To get the all-L2 centered maximal correlation upper, iterate the positive selfadjoint product of the two adjoint conditional channels. On centered Lipschitz functions its nth iterate has Lipschitz constant reduced by rho_0^(2n), and its sup norm is bounded by the cap diameter times that constant. The spectral theorem excludes spectrum above rho_0^2 on this dense family, hence on the entire centered L2 space. Geodesic convexity permits the passage from the gradient bound to the Lipschitz bound. Nonneighboring coordinates are conditionally independent given their complement.

Let E_i* denote one-site heatbath projections for pi_*, Q_i*=I-E_i*, and L_*=sum_i Q_i*. The usual two-projection estimate used in Stage42 gives
    Q_i* Q_j*+Q_j* Q_i* >= -rho_0 (Q_i*+Q_j*)
for neighboring sites. In detail, in their conditional fiber and on centered functions the sum of the two conditional-expectation projections is at most (1+rho_0)I, by the bound on the angle between their centered ranges. Thus Q_i*+Q_j* is at least (1-rho_0)I on centered functions, and squaring gives the displayed anticommutator inequality after subtracting its two projection squares. Both projections annihilate constants in that fiber, and integration over the exterior preserves the form inequality. For nonneighbors the projections commute and their anticommutator is nonnegative. Since the internal degree is at most four,
    L_*^2 >= (1-4 rho_0)L_* >= (1/17)L_*.
The kernel of L_* consists of constants: each zero-energy function is fixed by all individual conditional projections, hence is independent of every coordinate under the equivalent product cap reference measure. Equivalence follows from strict positivity of the finite-cutoff density. Thus the positive random-scan operator H_*=(1/8)sum_i E_i* has the uniform conditional deficit bound
    <g,(I-H_*)g>_(pi_*) >= (1/136) Var_(pi_*)(g).        (3)
This is a gap on a renormalized product cap, not yet a full-sphere statement.

## 3. Extend the cap gap to the original untruncated conditional law

Let E_i be the full-sphere one-site projections for pi, H=(1/8)sum_i E_i, and q_H(g)=<g,(I-H)g>_pi. For arbitrary complex g in L2(pi) put c=E_(pi_*)g. Restricting the other seven variables to their caps and then restricting the free coordinate to its cap cannot increase the unnormalized conditional variance: for any probability law, the restricted mass times its conditional variance is no larger than the full variance, by minimization over constants. More explicitly, on the fixed-other-variable fiber,
    pi_i(cap_i) Var_(pi_i|cap_i)(g) <= Var_(pi_i)(g).
Multiply by the indicator that all other variables are in their caps and integrate their full marginal. Summing the eight terms yields
    pi(D_*) <g,(I-H_*)g>_(pi_*) <= q_H(g).
By (3),
    pi(D_*) Var_(pi_*)(g) <=136 q_H(g).                  (4)
No lower on the mass of D_* or division by that mass is needed in this comparison.

Sample (q,q') from the stationary starting law pi and the deterministic sequence kernel K of section 1. Using (1), the squared triangle inequality and stationarity of K,
    (1/2) int |g-c|^2 dpi
       <= E[1_(q' in D_*) |g(q)-c|^2]
       <= 2 E|g(q)-g(q')|^2 +2 pi(D_*) Var_(pi_*)(g).
For the sequence of l updates, Cauchy-Schwarz along its successive scalar increments gives
    E|g(q)-g(q')|^2 <= l sum_(updates i) 2 <g,(I-E_i)g>_pi
                     =2 l^2 q_H(g).
Every intermediate marginal is pi, and each site is updated once per sweep. Combining with (4) and using Var_pi(g)<=int |g-c|^2 dpi proves
    Var_pi(g) <= (8 l^2+544) q_H(g),
    gamma_* =1/(8 l^2+544)=1/558112.                     (5)
This beta-independent conditional random-scan gap holds on the ORIGINAL complete eight-sphere law at every aligned exterior and all beta>=beta_*. It includes all cap exits, arbitrary starting tuples, and functions concentrated outside the cap. It does not confuse a high-probability cap with a full-sphere estimate. The constant is conservative; the proof uses the fixed graph size and uniform entrance, so no claim is made for growing connected free components.

For unit centered functions f(U),g(V) of the two respective middle layers, the four heatbath updates of V do not change f(U), and on each of the four other fibers g(V) is measurable in the remaining variables. Thus conditional variance minimization gives
    q_H(f)<= (4/8) E_pi |f(U)-g(V)|^2
             =1-Re E_pi conjugate(f(U)) g(V).
Optimizing over the two functions and using (5) yields
    1-rho >= gamma_*                                      (6)
for their conditional maximal correlation. The priors at the two layers may differ. This is a true uniform conditional spectral deficit at weak coupling under the fixed alignment hypothesis, rather than the Stage251 inverse-polylogarithmic rate. It does not contradict Stage250 because that frustrated exterior fails the hypothesis.

## 4. Adaptive relative physical elimination with constant cost

Use the separated star array from Stage251: all longitudinal bases x_1 and transverse centers (x_2,x_3) both divisible by eight, on the compatible periodic spatial lattice. Their affected original plaquettes are disjoint between distinct stars because no elementary spatial face contains free links from two different stars, and temporal faces only connect copies of the same link. Conditional on their common revealed exterior in the original four-slice restored path [-1,0,1,2], the star variables are independent. Retain all eight variables of each bad star (alignment marker fails), and conditionally integrate the good stars. The mask is exterior measurable before revealing any selected free variables, so the exact conditional law of every remaining good star is unchanged. The resulting retained observation Y is gauge equivariant and reflection stable. It includes both full outer spatial slices and all temporal links.

The centered conditional maximal correlation between the unrevealed variables in the two middle layers is <=1-gamma_* by tensorization of (6); there is no factor depending on the number of good stars. Empty free families have zero conditional variance. For two independent restored copies use Y_all consisting of their two adaptive observations. The same conditional tensorization applies to all their good stars jointly.

Let P2=P tensor P denote the normalized true stationary physical transfer, and let f be any complex two-copy physical function. Write f_t for its value at time t. Conditional centered covariance gives
    E[|f_0-f_1|^2 | Y_all]
      >= gamma_* [Var(f_0|Y_all)+Var(f_1|Y_all)].
Reflection exchanges the conditional variances in expectation. The unconditioned increment is 2<f,(I-P2)f>. Consequently
    ||f_0-E[f_0|Y_all]||^2 <=558112 <f,(I-P2)f>.         (7)
It holds also in one copy with P. Globally antisymmetric f gives an exactly antisymmetric conditional mean under exchange of the retained observations, with squared norm at least ||f||^2 minus the right side of (7). No beta-dependent factor appears. In particular, if an independently justified physical spacing a tends to zero, then for any normalized two-copy tensor band [exp(-a E),1] of bounded energy E the residual tends to zero, without needing the additional a log^(7778)(beta) condition of Stage251. The cutoff threshold beta>=beta_* still applies. This is a relative observation estimate and not a lower bound for <f,(I-P2)f> on global antisymmetry.

## 5. All-function repeated-window norm control of whole bad-star events

Next strengthen Stage251's expected marker fraction to genuine bounds for counts and connected sets. Retain the original stationary path, not a Markov assumption about its adaptive observations. Let u_*=e^2/18, the Stage251 defect threshold for the alignment criterion. Failure of the criterion for any star implies that at least one of its at most 48 original incident plaquettes, on the two central slices or on their incident temporal bonds, has defect >=u_*. To verify the implication, if all these defects are <=u_*, then any external staple is within sqrt(2u_*) of its free link, and any transported adjacent free link is within that distance; the alignment inequalities follow by the triangle inequality. Witness sets for distinct stars are disjoint. They also remain disjoint when the whole four-slice window is translated in time by multiples of THREE: witnesses use spatial faces only at the two inner times, and temporal faces only on the three bonds inside the window. Thus adjacent windows share their endpoint slice but no witness faces.

Let B_ent be the actual entropy upper of Stage53 after the stationary time limit at fixed spatial lattice, and define
    R=(7 beta/32) [u_*-768 B_ent/(7 beta)]_+,
    w=48 exp(-R).
By the inherited heterogeneous orthant bound of Stage53, for any deterministic set J of j stars and any finite list of distinct translated windows, the probability of bad markers at every prescribed star in every prescribed window is at most w raised to the TOTAL number of those star/window prescriptions (cap the probability at one). Indeed choose a large-defect witness among at most 48 faces per prescription; all chosen faces are distinct. Their joint probability is <=exp(-R times their number), and the witness union bound gives the result. The extension to the actual stationary restored path follows as in Stage233 from finite cyclic trace insertions and then the fixed-volume vacuum limit; all events are gauge invariant and all witness lists finite before the limit. No independence of markers, conditional good exteriors, or time windows is claimed. Stage53 remains an inherited analytic input subject to independent review.

For any collection A of nonempty prescribed star subsets, let D_A be the union over J in A of the events that all stars in J are bad in a single window. Suppose D_A uses the same deterministic array and criterion on both layers, so it is invariant under reflection t ->1-t. The probability of D_A in n consecutive length-three windows is bounded by
    Pr(D_A at all n windows) <= p_A^n,
    p_A=min(1,sum_(J in A) w^|J|).                       (8)
This follows by summing separately over the witness subset J in each window and then applying the preceding joint orthant estimate. The uncapped sum need not be less than one for all beta and all collections. The bound is interesting only when it is.

Define the ACTUAL length-three event insertion K_A on stationary physical L2(mu) by
    <f,K_A g> = E[1_(D_A) conjugate(f(X_-1)) g(X_2)].
The event is measurable in the original window and invariant under separate vertex gauges and its temporal reflection. The kernel is nonnegative and dominated by that of P^3. It is selfadjoint by reflection but need not be positive semidefinite. Products of such insertions exactly give the probabilities for consecutive windows sharing only their full endpoint slices, since integrating the original temporal links and intervening spatial slices produces the physical orbit kernels with the true vacuum normalization. This is the length-three extension of the Stage233 bond-insertion argument, not an independence assertion. In particular
    <1,K_A^n 1>=Pr(D_A at all n windows).
For any bounded f, positivity preservation and selfadjointness imply
    0<=<f,K_A^(2n) f> <= ||f||_infinity^2 p_A^(2n).
By the spectral theorem and density, ||K_A||<=p_A.

For any physical f, N=||f||^2, q=<f,(I-P)f>, reflection and the increment identity give
    E[1_(D_A)|f(X_-1)|^2]
       = Re<f,K_A f>+(1/2)E[1_(D_A)|f(X_-1)-f(X_2)|^2]
       <= p_A N+<f,(I-P^3)f> <=p_A N+3q.
The physical positivity of P gives the last bound. Transferring this weight from time -1 to the middle time zero by the triangle inequality in L2 on the event,
    sqrt(E[1_(D_A)|f(X_0)|^2])
       <= sqrt(p_A N+3q)+sqrt(2q).
Hence
    E[1_(D_A)|f(X_0)|^2] <= min(N,2 p_A N+10q).          (9)
The same estimate holds at time 1 by reflection. The bound applies to all physical functions, including arbitrary band superpositions, with the physical energy correction charged ONCE for the entire union A, regardless of its size or of the number of stars it describes. Conditional Jensen gives the same upper for the weight of the adaptive conditional mean E[f(X_0)|Y], since every marker is retained in Y. For the actual vacuum f=1, use (8) directly at n=1 to get p_A (and q=0). This does not turn a small event probability into a small relative resampling energy.

## 6. Consequences: count tails and uniform cluster-size budgets

Let M be the deterministic number of stars in the array and M_bad the number with failed alignment. For 1<=j<=M take A to be all j-element subsets. Then D_A={M_bad>=j}, and (8) gives
    p_count(j)=min(1, binom(M,j) w^j).
In the normalized physical band [r,1], (9) gives
    E[1_(M_bad>=j)|f(X_0)|^2]
        <=min(1,2 p_count(j)+10(1-r)).                   (10)
For a fraction t in (0,1] with j=ceil(tM), use binom(M,j)<=(e M/j)^j to obtain p_count(j)<=min(1,(e w/t)^j). This is a joint tail, not just Stage251's first moment. It remains meaningful at large M for t>e w, without multiplying the energy correction by M.

Define a deterministic nearest-neighbor graph of star centers with coordinates (x_1,x_2/8,x_3/8) in their periodic index lattice. Its degree is at most six (duplicate neighbors and trivial length-one directions can be discarded). This graph concerns the bad-marker locations, not the interaction graph of the exactly retained marginal. For a fixed root, there are at most 36^(j-1) connected sets of j stars containing it: assign a canonical spanning tree and depth-first traversal of length 2(j-1); the traversed vertex set recovers the original set and there are at most 6^(2(j-1)) walks. Any connected bad component of size >=j containing the root contains a connected bad subset of size exactly j containing that root. For the event of such a component somewhere, take the union over at most M roots. Hence the corresponding budgets in (8) are
    p_root(j)=min(1,36^(j-1) w^j),
    p_any(j)=min(1,M 36^(j-1) w^j).                     (11)
For each of these events, apply (9) with its budget to obtain the normalized band-weight upper min(1,2 p+10(1-r)). All combinatorial factors occur in p, not in the energy term. For fixed root j, the bound tends to zero if B_ent is bounded, beta->infinity and r->1. Moreover along any sequence with log M<=c beta+O(1) for a fixed finite c, bounded B_ent, choose an integer j fixed independently of beta with (7u_*/32)j>c. Then p_any(j)->0 exponentially, and the weighted probability of ANY connected bad-marker component of size >=j tends to zero if r->1. This is conditional on the specified growth regime, not a theorem establishing a physical scale relation. It controls the geometry of the retained exceptional markers, not of all large fields or of effective interactions. In particular separated bad components can still communicate via the ordinary retained exterior.

Equations (7), (10), and (11) together give a constant-cost relative removal of aligned stars plus actual state-weighted count and cluster budgets for the remainder. They avoid the unsound inference that rare exteriors necessarily contribute a small fraction of an arbitrarily small energy. They also do not show that the retained observation is Markov or that its correlations decay at bounded physical time.

## 7. Provenance, decision and limitations

Known ingredients: the Bakry-Emery/weighted Neumann Poincare criterion on convex domains, the conditional two-projection argument, tilted sphere cap estimates, conditional resampling, and repeated-history spectral compression. A focused literature search identified related standard curvature and convex-boundary arguments, including Kolesnikov and Milman, Riemannian metrics on convex sets with applications to Poincare and log-Sobolev inequalities, arXiv:1409.3974, and Wang, Gradient and Hessian Estimates for Dirichlet and Neumann Eigenfunctions, arXiv:1803.04233. The needed cap inequality is also justified by the integrated Bochner argument above. No standard ingredient is asserted to be new; only a limited related-work search was performed, not an exhaustive theorem comparison.

Candidate increments: (1)-(6) use constant-length entrance to lift a uniformly coercive small-cap heatbath to the full original interacting Wilson star without a beta-dependent density-comparison penalty; (7) gives the constant-cost adaptive relative energy comparison. Equations (8)-(11) extend the inherited Stage233 event-insertion mechanism to reflected three-step star-marker windows and control joint count and connected-component events with a single physical energy cost. The previous Stage251 merely controlled the expected marker fraction and had a polylogarithmic conditional cost. No originality or independent proof verification certified. The inherited Stage35,42,53,233,251 results and these arguments require review.

Next acceptance target: exploit this finite-defect-cluster control to derive an independent estimate on the actual retained field, not further refine local constants. A proof must address interactions through the ordinary retained variables and the complete outer slices, and distinguish slow neutral collective excitations from local thermal fluctuations. Neither uniform conditional mixing nor small connected bad-marker components imply that estimate on their own; a massless model can have both. The six global continuum gates remain open (physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, all compact simple groups). No numerical integration, numerical tests, formal verification or mass-gap theorem claimed.
