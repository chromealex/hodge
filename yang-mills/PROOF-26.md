# Stage 26 — collective temporal susceptibility and overlapping-block variance gluing

Scope: pure SU(2) Wilson theory on a finite periodic spatial 3-torus (extents >=4), auxiliary temporal-gauge cyclic ensembles (time extent >=3) and finite open chains with fixed initial slice, as in Stages 01, 09 and 25. This gives a trace-free temporal susceptibility gap criterion, a conditional uniform Poincare theorem via explicit overlapping rectangular covers, and an unconditional but very conservative verification of that theorem in the previously certified Stage 09 strong-coupling region. It does NOT prove the required collective mixing at weak coupling. No novelty or Lean verification claim.

## 1. Temporal susceptibility improves the stationary score criterion

Use the usual transfer T and stationary ground-state Markov operator P on mu=h^2 dU of Stage 25. Use the same round S3 product metric. Assume:
(A) the entire auxiliary cyclic Euclidean probability measure on N time slices has gradient Poincare constant at most C, uniformly in N and the chosen spatial volumes;
(B) the actual transition law nu_U=P(U,.) satisfies the conditional tangent score covariance bound K of Stage 25, uniformly in U and those volumes.
These are genuine collective hypotheses. In (A), C is for functions of the WHOLE Euclidean cylinder, not merely one time slice.

Fix the spatial volume and a real smooth centered physical eigenfunction f=psi/h of P with eigenvalue r in (0,1), and normalize int f^2 dmu=1. Smoothness and positivity follow from Stage 01/25. The derivative identity for P gives, exactly as in Stage 25,
    r^2 int ||grad f||^2 dmu
      = int ||grad(P f)||^2 dmu <= beta^2 K (1-r^2).
Use a sum F_M=sum_(t=0)^(M-1) f(U_t) on a cyclic ensemble with N>M. First let N->infinity at fixed M and fixed spatial volume. The trace formula of Stage 01 gives convergence of each of the finitely many two-point terms to <f,P^|s-t| f>_mu = r^|s-t|, and convergence of one-point terms to zero. The gradient energy of F_M is a sum over distinct time slices, so the cyclic Poincare inequality passes to
    M+2 sum_(j=1)^(M-1) (M-j) r^j <= C M int ||grad f||^2 dmu.
Divide by M and let M->infinity; at fixed volume r<1 by Stage 01. The absolutely summable geometric series gives
    (1+r)/(1-r) <= C int ||grad f||^2 dmu <= C beta^2 K (1-r^2)/r^2.
Cancel 1+r>0 and rearrange:
    r/(1-r) <= beta sqrt(C K).
Thus with s=beta sqrt(CK),
    r <= s/(1+s),
    a Delta >= log(1+1/s) >= 1/(1+s).
This applies to every excited physical eigenvalue; no global trace estimate is required (only the fixed-volume trace-class limit, not a bound uniform in volume). The inequality is stronger than Stage 25's r^2<=s^2/(1+s^2) at the same numerical constants, but requires the stronger cyclic hypothesis (A). For a target physical gap m>0 the sufficient rational inequality is CK <= [(1/(a m)-1)/beta]^2 when am<1. The square-root calculator rounds upward, so an exact endpoint can require extra arithmetic margin. The needed constants are NOT established at weak coupling.

Stage 25's curvature argument already gives both hypotheses with C=K=1/(2-20 beta) for beta<1/10. In that region the improved bound is unconditionally r<=beta/(2-19 beta), a Delta>=log(1+(2-20 beta)/beta). This is not a new extension of the best proven strong-coupling interval.

## 2. Two overlapping blocks and maximal correlation

Let a region Lambda of variables be covered by A and B. Write R=Lambda\B and S=Lambda\A for their disjoint exclusive parts, O=A intersection B. Fix every exterior variable arbitrarily, and let nu be the resulting conditional law on Lambda. Suppose the centered L2 maximal correlation of the variables in R and S under nu is <=rho<1: for every pair of centered functions g(R),h(S), |<g,h>|<=rho||g||||h||.

Let P_R,P_S be conditional expectations onto these centered subspaces, restricted to centered L2(nu). For the map (g,h)->g+h from their orthogonal direct sum, the squared norm is at most 1+rho since 2rho||g||||h||<=rho(||g||^2+||h||^2). Its adjoint takes f to (P_R f,P_S f). Therefore ||P_R f||^2+||P_S f||^2<= (1+rho)||f||^2. By conditional variance decomposition,
    Var_nu(f) <= [E_nu Var(f|R)+E_nu Var(f|S)]/(1-rho).
The variances on the right integrate the blocks B and A respectively, with the other variables fixed. This is a purely Hilbert-space proof; it includes nonlinear collective observables. The constant is sharp in a two-spin example: for X,Y in {-1,1} with joint mass (1+rho X Y)/4, f=X+Y gives Var(f)=2(1+rho) and sum conditional variances 2(1-rho^2). A separate positive-density cross-odds criterion is given below.

If the two child-block conditional Poincare inequalities hold for every exterior, each with constant <=C_child, the tower property yields
    Var_nu(f) <= C_child/(1-rho) E_nu [sum_(i in A) |grad_i f|^2+sum_(i in B) |grad_i f|^2].
The derivative is with respect to the actual block variables, so no derivatives of conditional expectations are taken here. Average this inequality over a family of J splits of Lambda for which the overlaps are pairwise disjoint as sets of variables. Every variable is counted exactly once per split outside its overlap and twice inside it. The resulting Poincare inflation is <=(1+1/J)/(1-rho). This averaging, not counting the overlaps as independent, is crucial.

## 3. An explicit rectangular hierarchy

Index the auxiliary variables by four base coordinates (three spatial and time) and a spatial direction 0,1,2. A rectangle contains all three direction variables at each of its base sites. Its axes may be proper intervals or full periodic axes; for open time use intervals. Fix all other variables, including those outside the parent rectangle. We use integer w0>=4 and m0=16 w0. In group k>=0 use base m0 4^k and the four transitions of maximal side threshold with multipliers
    1 -> 3/2 -> 2 -> 3 -> 4.
Each transition has smaller threshold m, larger threshold <=3m/2, and overlap width w=w0 2^k <=m/16. All quantities are integers. There are J=floor(m/(4w))>=4*2^k candidate splits per long axis.

For a proper interval of length n in (m,3m/2], at split j=0,...,J-1 choose s=n-m+j w, the left child [0,s+w) and right child [s,n). Both have length <=m, and the overlap [s,s+w) has width w. The overlaps of different splits are disjoint. Their exclusive parts are separated by >=w+1 steps. For a full periodic axis of length n use s=floor(n/2), t=jw and cyclic arcs A=[t,t+s+w), B=[t+s,t+n+w) modulo n. Their lengths s+w,n-s+w are <=m, since n<=3m/2, m>=64 and w<=m/16. The two overlaps are [t,t+w) and [t+s,t+s+w) modulo n; all these overlaps are disjoint for different j because Jw<=m/4 and both s and n-s exceed m/2 up to integer rounding (n>=m+1). The exclusive parts have separation at least w+1 in both cyclic directions. Other axes remain unchanged. After splitting each axis whose size exceeds m, at most four successive cuts on any branch suffice to place all child rectangles in the smaller threshold. This construction also covers odd periodic lengths; no checkerboard parity assumption is used.

ASSUMPTION H_mix: in every such split in every rectangle, for every fixed exterior, the maximal correlation between the two exclusive parts under the actual conditional law is <=rho0*2^-k for 0<=rho0<=1/8. This is a hypothesis on a family of full conditional laws, including the boundary sectors. It is not inferred from Stage 19 rare bad-plaquette events or Stage 25 high-label tails. Under H_mix, apply section 2 recursively. Each group has four transitions, at most four axis cuts each, and
    log inflation per group <=16 [1/(4*2^k)+2 rho0*2^-k],
using log(1+x)<=x and -log(1-r)<=2r for r<=1/2. Summing the geometric series gives total log inflation <=8+64rho0<=16, uniformly in the initial rectangle and number of groups.

At base maximal side m0 there are <=3m0^4 variables. Each variable link occurs in at most six terms (four spatial plaquettes, two temporal interactions), each with oscillation <=2 beta, including the half-weight last slice of an open chain. So the log density relative to product Haar has oscillation <=36 beta m0^4. Product Haar has gradient Poincare constant <=1/2 by the round-sphere Bochner bound and tensorization. Comparing maximum/minimum densities in the variational characterization of variance and gradient energy gives a conditional base constant <=exp(36 beta m0^4)/2, uniformly in the exterior. Therefore H_mix implies
    C_* <= (1/2) exp(36 beta m0^4+8+64rho0)
for all rectangular conditional measures, in particular full cyclic cylinders and chains with fixed first slice. This is uniform in spatial and time sizes for fixed beta,w0,rho0. It is intentionally conservative and may be useless along a continuum trajectory.

By the chain marginal limit of Stage 25, the conditional tangent score covariance K for the ground-state transfer is <=C_*: a linear ambient score has pointwise gradient norm <= its tangent input norm, and apply the open-chain Poincare inequality before passing to the first free slice limit. Section 1 applies with C=K=C_*. Thus H_mix is a sufficient explicit collective condition for a volume-independent dimensionless transfer gap. The arithmetic calculator uses 2^H upper bounds for C_* with H=ceil(72 beta m0^4)-1+ceil(2(8+64rho0)), because log 2>=1/2. It also reports a dimensionless gap >=2^(-G), G=H+ceil(log2(max(1,beta)))+1, from 1/(1+beta C_*). Here ceil(log2) may be evaluated on the ceiling integer of its argument (same dyadic majorant). BigInt symbolic exponents avoid materializing enormous powers. No finite physical scale is inferred from this number alone.

## 4. A cross-odds route to the overlap hypothesis

For a strictly positive joint density p(x,y) relative to product reference measures, suppose every cross ratio obeys
    p(x,y) p(x',y') <= e^delta p(x',y) p(x,y')
for all x,x',y,y', with delta>=0. Interchanging x,x' gives the reverse inequality. Integrating the reverse inequality over x',y' yields p(x,y)>=e^-delta p_X(x)p_Y(y). Thus its conditional transition has a common independent part of mass e^-delta. Subtracting that part and normalizing leaves a positive joint probability with the same marginals, and its conditional expectation is an L2 contraction by Jensen. The centered conditional expectation has norm (maximal correlation) <=1-e^-delta<=delta. At delta=0 the joint is the product. This proof includes rare events through a pointwise odds bound, rather than only total variation of typical boundary conditions.

We verify a sufficient cross-odds bound at known strong coupling. Take a split as in section 3, with exclusive regions R,S separated by an overlap O of width w in the chosen coordinate, and arbitrary fixed parent exterior. No individual Wilson or temporal term involves both R and S: their variable base coordinates differ by at most one along any axis. Write the Hamiltonian log weight as a sum of terms depending only on R or S, terms on O, and mixed terms between R,O or S,O (and fixed exterior). The cross-odds of the R,S marginal depend only on the integral Z_O(x,y) of the buffer weights. To compare log Z_O(x,y)-log Z_O(x',y) across two right boundaries y,y', interpolate linearly between the R-boundary log terms at x' and x, holding the S-boundary terms at y or y'. Differentiating log Z_O gives expectation of f, the difference of the R,O log terms. All interactions remain convex combinations of the actual Wilson terms with fixed boundaries.

By Stage 09 section 1 the refined one-incidence influence bound x(beta) applies also during this interpolation: each free-link conditional is a linear tilt of Haar with field norm <=6 beta; changing a neighboring link changes its field by at most 2 beta per shared term even after convex combination. Let q=14 x(beta), using the certified upper of that stage. For q<1 the conditional Dobrushin comparison bounds the effect of replacing all right boundary values by y' on the expectation of f by
    [sum_(i in O) osc_i f] q^w/(1-q).
Indeed a variable in the support of f is within one axis step of R, and every influence path from it to S uses at least w steps, since each step changes the chosen coordinate by at most one. For a proper interval inside a periodic axis, paths run through free variables in the parent and cannot cross its removed exterior; boundary variables are fixed, not intermediate free nodes. For a full periodic axis both overlap strips supply the same lower path length. Summing the nonnegative influence paths of lengths >=w gives the displayed geometric bound, independently of the size of the changed boundary. Each variable in O occurs in at most six terms, and each difference of two log terms has oscillation <=4 beta. Therefore sum osc_i f <=24 beta |O| <=72 beta n_max^4 for a parent rectangle with maximal side n_max. This comparison holds uniformly in the interpolation parameter and all fixed exterior configurations. Integrate the derivative difference over the unit interpolation interval:
    |log Z_O(x,y)-log Z_O(x',y)-log Z_O(x,y')+log Z_O(x',y')|
      <= 72 beta n_max^4 q^w/(1-q).
This uses the standard Dobrushin comparison (as in Stages 01/09), not a newly asserted weak-coupling estimate. The interpolated densities remain strictly positive. Conditional expectations can equivalently be compared by the stationary single-site coupling/path construction in those stages. Time-boundary and missing terms only reduce incidence counts.

## 5. A rational witness for all scales in the known mixing region

Within group k, n_max<=4m0*4^k and w=w0*2^k. Put P0=72 beta(4m0)^4/(1-q), h=ceil(log2(max(1,P0))), s0=floor((1-q)w0). Since q^w<=exp(-(1-q)w)<=2^(-s0*2^k), the previous cross-odds logarithm is at most
    2^[h+8k-s0*2^k].
If s0>=9 and s0>=h+3, the exponent at k=0 is <=-3 and successive differences are 8-s0*2^k<=-1. Thus the log cross-odds and the maximal correlation are <=2^(-3-k), proving H_mix with rho0=1/8 for ALL scales. At any fixed q<1, such a w0 exists: s0 grows linearly and h only logarithmically in w0. The code searches powers of two starting at four, or checks a supplied w0. This verifies the collective Poincare theorem and section-1 transfer criterion unconditionally in the already certified Stage 09 strong-coupling region. The constants are extremely loose near its boundary, and this result does not improve that region or replace the much sharper direct correlation bounds there.

## 6. Implementation and remaining obstruction

The calculators use exact rational BigInt arithmetic, outward square-root and logarithm enclosures, symbolic dyadic exponents, and explicit geometric split families. The finite rational table diagnostic verifies the cross-odds minorization; the two-spin model checks sharpness of the overlapping-block variance bound. Geometry diagnostics enumerate small interval and periodic split families and check overlap disjointness and separations. They are arithmetic and combinatorial tests, not formal proofs of the analytic theorems. The analytic cross-odds argument uses the Stage 09 comparison and the auxiliary temporal-gauge probability, not unrestricted boundary claims for the unfixed model.

A genuine weak-coupling proof would have to establish H_mix (or a suitable replacement on physical observables) or otherwise control C,K along a scaling trajectory, with quantitative dependence on beta and physical spacing. The pointwise odds condition is especially strong in the presence of flat and rare boundary sectors; it may be unsuitable at weak coupling. Local large-field suppression, local representation damping and gauge-fixed chart convexity in previous stages do not establish it. No actual uniform weak-coupling gap, infrared entrance, nonperturbative running coupling or continuum construction is proved. Independent mathematical review and Lean verification remain open.

References: PROOF.md (ground-state transform and trace limits), PROOF-09.md (refined Dobrushin influence), PROOF-17.md (conditional physical scaling), PROOF-25.md (score identity, auxiliary curvature and chain limits), classical Dobrushin comparison and Hilbert-space conditional expectations.
