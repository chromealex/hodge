# Stage 53 — mixed-threshold Wilson tails and probabilistic control of nonlinear flow histories

Scope: pure SU(2) full unfixed periodic four-dimensional Wilson measure, all extents divisible by four, beta>=8; or its zero-temperature stationary physical spatial slice on a fixed spatial torus with extents divisible by four. Spatial flow is the actual deterministic gradient flow of Stage 51. The new estimates cover initial heterogeneous thresholds and simultaneous bad histories during a mesoscopic interval of nonlinear flow. No regularity theorem at fixed nonzero physical flow time, uniform weak-coupling mass gap or continuum construction. Paper derivations depend on Stages 18,19,27,52 and require independent review.

## 1. Heterogeneous thresholds from the same reflection-positive tiles

Write e_p=1-s_p in [0,2] and S4=sum_p e_p. Let c=7 beta/8 and B be the Stage 18 partition-ratio upper log[Z(beta/8)/Z(beta)]/P. On a four-dimensional torus of vertex volume V, P=6V and
    B=1+(6+2/V)log 2+(1/4)sum_mu 1/L_mu log(beta/8)
is a sufficient upper. Stage 19 uses closed side-two tiles with 24 eligible interior-transverse faces in each tile. There are P/96 tiles and 16 origins; every elementary face is eligible for precisely four origins. The chessboard inequality there applies to any nonnegative tile template invariant under the coordinate midpoint reflections. In particular it applies to the indicator that the SUM of the defects of the 24 eligible faces exceeds a specified number x. Disseminating this template forces S4>=x P/96, so the disseminated probability to the power 96/P is <=exp[-(c x-96B)_+] by Stage 18. This is the same proof as for the count event of Stage 19; no pointwise conditional Wilson probability bound is invoked.

Take a finite set A of distinct faces with thresholds u_p in [0,2]. Assign charge a_p=(c u_p-96B)_+. The total selected eligible charge summed over all origins is four times sum_A a_p. Choose an origin with at least one fourth of that charge. In each occupied tile the event e_p>=u_p for every specified face implies that its eligible sum is at least the sum x_t of those thresholds. Apply the chessboard inequality to these tile templates. Since (c sum_i u_i-96B)_+>=sum_i(c u_i-96B)_+, the selected tile exponents sum to at least the selected charge. We obtain
    Pr(e_p>=u_p for all p in A)
        <=exp[-(7 beta/32) sum_A (u_p-d_*)_+],
    d_*=768 B/(7 beta).
This is a product-form upper ORTHANT bound, not full stochastic domination of arbitrary nonmonotone functions and not conditional independence. For a common threshold it agrees with a weaker version of Stage 19's joint estimate. The mixedAudit routine checks weighted origin selection and tile sums exactly with rational arithmetic.

For the stationary physical spatial law take the time extent through multiples of four to infinity at FIXED spatial volume and beta. Stage 01 integrates temporal links to the positive physical orbit transfer; Stage 27 identifies the cyclic orbit law. Its normalized powers converge in trace norm to the unique vacuum projection. Hence expectations of any bounded measurable gauge-invariant function of a slice converge to those for the stationary vacuum measure h^2 Haar (insert its bounded multiplication operator in the physical trace). The above estimates for spatial faces pass to this limit, with
    B_infty=1+6 log 2+(1/4)sum_spatial 1/L_mu log(beta/8).
This does not use a four-dimensional chessboard estimate on the auxiliary unprojected temporal-gauge cyclic ensemble. No interchange of time and spatial limits or lattice spacings. In particular the stationary slice estimates here apply to the actual physical vacuum from Stage 01 at ANY beta>=8, not the small-coupling vacuum series of Stage 45.

## 2. Weighted exponential moments without independence

Let Y_p be independent reference variables d_*+Exp(lambda), lambda=7 beta/32, on a separate probability space. Their joint upper orthant probabilities are exactly the preceding upper. For any finite family of nonnegative nondecreasing bounded functions f_p, the layer-cake representation by positive increments of upper interval indicators shows E prod f_p(e_p)<=E prod f_p(Y_p). For the needed f_p(x)=exp(alpha w_p x), use truncation and monotone convergence on the reference side, or directly the representation f_p(x)=f_p(0)+int_0^x f'_p(u)du and expand the product. For thresholds >2 the actual event is empty, so the comparison still holds. It is important that only products of increasing one-variable functions are used.

Take arbitrary deterministic weights 0<=w_p<=1, W=sum w_p and alpha=lambda/2=7 beta/64. The reference mgf is prod exp(alpha w_p d_*)/(1-w_p/2). Since -log(1-w/2)<=w for 0<=w<=1 (integrate 1/(1-x), or use x/(1-x)), and alpha d_*=12B,
    log E exp(alpha sum w_p e_p) <= (12B+1) W.
Thus
    Pr(sum w_p e_p >= x) <= min(1,exp[-alpha x+(12B+1)W]).
Both statements are actual all-volume estimates for initial configurations, including the stationary slice as in section 1. Their reference variables are auxiliary upper-tail bounds only. No independence of Wilson plaquettes, no assumption of uniform arbitrary-boundary concentration. The finite binary orthant diagnostic verifies the positive-increment product argument for a nonindependent example.

## 3. Bad histories for the nonlinear spatial flow

Use spatial face graph with adjacency by a common link. Each face has at most 12 distinct neighbors (four links with three other incident faces each). For one target face p let w_q=exp[-theta d(q,p)], where theta in (0,1]. Stage 52 weighted action inequality for exact nonlinear flow gives E_w(u)<=exp(64 theta^2 u)E_w(0). For all times u in [0,s] we therefore have
    sup_(0<=u<=s) e_p(Phi_u U) <= exp(64 theta^2 s) sum_q w_q e_q(U).
No discretization in flow time or union bound over time steps is needed. When s>0 set L=max(1,ceil sqrt(s)), theta=1/(8L). Then the growth factor is <=e<3. At s=0 use the identity with weight just on the target, growth one.

Here is an explicit uniform bound on the weight sum for s>0. The periodic sup-coordinate distance between two face bases is <=their graph distance: if they share a link the base coordinates differ by at most one in each direction, and the distance obeys the triangle inequality. Choose distinct minimal signed integer representatives of coordinate differences on the torus. There are three face orientations at each base. Hence
    W_p<=3[1+sum_(r>=1)(24r^2+2) exp(-theta r)]
        <= W_inf(theta)=3[1+24(1+theta)(2+theta)/theta^3+2/theta].
The shell count (2r+1)^3-(2r-1)^3=24r^2+2 is exact. The second inequality uses exp(-theta)<=1/(1+theta) and the elementary geometric-series sums. With M=3V_spatial use W=min(M,W_inf); if only an upper on local weight sums independent of size is needed use W_inf. In particular W_inf=O((1+s)^(3/2)), not a volume factor for fixed s. The same bound holds summing the weight centered at distinct targets p for a fixed q by graph symmetry.

Call p bad if its plaquette chord reaches delta in [0,s], 0<delta<=2. This is a gauge-invariant measurable event; the maximum is attained by continuity in the finite ODE. Then its initial weighted energy is >=delta^2/(2g), where g=3 for s>0 and g=1 at zero. Put
    X=alpha delta^2/(2g), C=12B+1, R0=X-CW.
Section 2 yields Pr(p bad)<=exp[-(R0)_+]. For a specified target set A of m distinct faces, if EVERY face is bad (not necessarily at the same time), summing the necessary initial weighted energies gives
    sum_q (sum_(p in A) w_(p,q)) e_q >= m delta^2/(2g).
Normalize weights by Omega=min(m,W); each normalized weight is <=1 and their sum <=mW/Omega. Section 2 yields
    Pr(all A bad)<=exp[-(m R0/Omega)_+] <=exp[-m R],
    R=(X/W-C)_+.
This is a joint estimate for nonlinear trajectories, not an independence approximation or a claim that the flowed law itself is a Gibbs Wilson law.

For any m-face region, Pr(any bad)<=min(1,m exp[-(R0)_+]); on its complement integral_0^s max_(p in A)|U_p(u)-1| du <=s delta. For a full spatial torus this is the J of Stage 52; for a subregion it is ONLY a local maximum. The Stage 52 global tangent estimate cannot be applied to this local quantity without a further argument controlling the outside trajectories. Linearity gives expected fraction of bad histories at most exp[-(R0)_+], and Markov gives a probability bound for any fixed positive exceptional fraction, uniformly even when a volume union is useless.

## 4. Connected clusters of nonlinear bad histories and a mesoscopic UV audit

A connected k-face set with a specified root in the spatial face graph has at most 48^(k-1) choices by the rooted ordered tree encoding (Catalan tree count <=4^(k-1), at most 12 neighbor choices per edge). A component of size >=k contains such a rooted k-face subset. Thus
    Pr(root in bad-history cluster of size >=k)
        <=min(1,48^(k-1) exp(-k R)).
The anywhere bound multiplies by M=3V_spatial. The clusters are formed using the union over ALL times in [0,s]; no temporal synchronization of the bad faces is needed. These are actual estimates for the nonlinear flow on stationary physical fields.

For a concrete regime let N>=2 be an auxiliary integer (not the torus side), beta=N^12, s=N^2, delta=N^-3. The B_infty upper for extents >=4 is O(log N) (bounded by taking all extents four). W_inf=O(N^3); X=7N^6/384; hence R0 grows at order N^6 and R at order N^3 for sufficiently large N. This proves mesoscopic pointwise and joint bad-history suppression, including for polynomially many target faces. More generally the union works when log m=o(N^6). On the good event the integrated LOCAL maximum is <=1/N. On polynomial-size entire tori this also provides the actual global J in Stage 52 with probability tending to one. These are uniform bounds on the selected regime; no quantum regularity at s of order a^-2 follows.

Now condition on H_UV of Stage 17, beta0=8,D=1 (or another fixed admissible remainder hypothesis). Set the side of a fixed physical spatial box to 2^k fine sites, k=max(2,ceil log2(a0/a)). Then log M=O(beta)=O(N^12). Choose cluster size j=N^11. The anywhere exponent jR-(j-1)log48-log M tends to +infinity, since jR grows at order N^14. If j exceeds the available number of faces the event is already empty. Consequently with probability tending to one every bad-history component is smaller than j, even though a union bound for ALL bad faces in this physical box need not work. Its physical diameter is at most a j in face graph units, tending to zero under H_UV. This extends the initial-time cluster estimate of Stage 33 to a nonlinear mesoscopic flow window. The arithmetic uses exact log enclosures for k and a, not the exponentially large lattice. The actual trajectory is still unproved. Crucially s a^2=N^2 a^2 tends to ZERO; the window does not approach any positive physical smoothing time. For s=tau/a^2, our chosen weight sum can grow like a^-3 in a physical box, while alpha grows only like beta. The derived sufficient Chernoff rates may then be zero even at delta=O(1). This is a limitation of these estimates, not evidence that the actual flow fails to regularize.

## 5. Initial small-ball obstruction to the uniform smooth-start hypothesis

A separate lower-scale check clarifies why Stage 52's simple condition max chord<=K a^2 throughout the entire flow cannot be used directly on the raw quantum initial fields. Condition on all but one constituent link of a specified plaquette in the full Wilson ensemble. Its conditional is tilted Haar with field H<=6 beta. The normalized density relative to Haar is bounded above by 8 exp(1/2)(1+H)^(3/2): use the chord cap of radius (1+H)^(-1/2) about the maximizing unit quaternion, Haar mass >=radius^3/8 by Stage 18, and on it the tilt loses at most 1/2 in the exponent. The same argument works at H=0. For a chord cap of radius delta<=1, the Haar mass is <=delta^3: on the positive hemisphere the scalar coordinate is >=1/2, the chart density <=1/pi^2, and the three-dimensional Euclidean ball of radius delta has volume 4 pi delta^3/3. Changing the link to the plaquette holonomy is a Haar isometry (left/right multiplication and possibly inversion). Hence uniformly in this exterior
    Pr(|U_p-1|<=delta | other raw links)
       <=min(1,16 (1+6 beta)^2 delta^3).
We used exp(1/2)<2 and (1+H)^(3/2)<=(1+H)^2 for a conservative rational upper. Averaging and then the physical trace limit gives the same single spatial plaquette bound in the stationary law. Consequently
    Pr(max_p |U_p(0)-1|<=K a^2)
      <=16(1+6 beta)^2 K^3 a^6
for K a^2<=1. Under H_UV this tends to zero at fixed K. This directly rules out high-probability use of THAT all-time smoothness hypothesis including u=0. It does NOT rule out a bounded integral J: a microscopic transient with rough initial fields can have small total contribution, and late physical-time estimates are not established here. It also does not contradict the mesoscale bad-history estimates, whose threshold shrinks much more slowly than a^2.

## 6. Implementation, scope and next obligations

flow-probability.mjs implements mixed-threshold, exponential-moment, actual mesoscopic bad-history and cluster upper bounds, conditional physical-box scale budgets and smooth-start obstruction. It includes a finite weighted chessboard origin audit, actual periodic face-graph distance/shell audit and a finite upper-orthant toy. Rational logs and dyadic probability enclosures are outward; very large exponents are represented symbolically. Tests check arithmetic, combinatorics, and exact toy comparisons, not samples of Wilson trajectories or an independent mathematical proof. No actual fixed-positive-physical-time regularity, probability of a bounded global integrated curvature on that interval, renormalized nonzero positive-time moments, spectral completeness, weak-coupling mass gap or continuum theory is established. Further research needs a different estimate for the later flow, e.g. a scale-local energy/regularity inequality controlling the potential in the tangent form rather than a global supremum, with actual quantum measure bounds; it must retain enough physical observables. The Stage 52 global estimate cannot be applied merely by ignoring exceptional clusters. No novelty or Millennium solution claim. Internal references: PROOF.md, PROOF-17.md, PROOF-18.md, PROOF-19.md, PROOF-27.md, PROOF-33.md, PROOF-51.md, PROOF-52.md.