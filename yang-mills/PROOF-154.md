# Stage 154 — a sufficient continuum-route theorem from exact coarse path interactions

Scope: isotropic finite-volume SU(2) Wilson theory and its stationary physical path, with an independently defined physical lattice spacing a. Prove an all-function, dimension-independent maximal-correlation estimate for ANY finite coarse Gibbs probability in the interaction-norm class of Stage16. Combine it with a relative observability hypothesis on the exact blocked path to obtain a sufficient full-physical-spectrum theorem at bounded physical time. Neither weak-coupling entrance nor observability is proved along the actual continuum trajectory here. No continuum construction. Independent analytic review required.

## 1. Exact coarse measure and interaction entrance

Use Stage13's straight-path pushforward on the FULL four-dimensional periodic Wilson probability at real beta, with integer block factor b (dyadic if desired) and compatible spatial/temporal extents. Every coarse link is the ordered product along its b fine links; all paths are edge-disjoint and the product Haar conditional law is the exact Stage13 law. The coarse log density is the log of the corresponding conditional Wilson integral, modulo constants. No Markov property of this pushed-forward spacetime law is claimed. In particular its effective interactions may involve arbitrarily many time layers.

For a finite coarse link set I suppose the actual pushed-forward probability has real continuous interaction decomposition Phi_S on nonempty supports S:
    dnu = Z^-1 exp(sum_S Phi_S) product_e dHaar_e,
    rho = max_e sum_(S contains e) 4^|S| ||Phi_S||_infinity.
This is the norm of Stage16. The hypothesis of uniform entrance rho<=rho_* is an additional assertion about the ACTUAL log density, not the result of weak bare g. The small-norm theorem of Stage16 supplies further contraction once rho<=1/32, but not entrance from beta->infinity.

Define a nonnegative influence majorant C_ij, i!=j, by
    C_ij=4 sum_(S contains i,j) ||Phi_S||_infinity,
and C_ii=0. Changing only exterior variable j in the single-link conditional law of i changes its log density before normalization by a function of oscillation at most C_ij. The total variation change is at most that oscillation: interpolate the two log weights, differentiate the probability of an event as a covariance of its indicator with the log-weight difference, bound its absolute value by the oscillation, and integrate. Thus C dominates the single-variable conditional total-variation influences for every exterior, without comparing whole-volume densities.

For s>=1, 16(s-1)<=4^s (equality at s=2, and thereafter the right side increases faster). Therefore
    alpha := max_i sum_j C_ij <= rho/4.                 (1)
In the Stage16 ball this gives alpha<=1/128. We prove below that this same bound controls maximal correlation of arbitrary disjoint sets, regardless of their sizes. The estimate uses the actual interaction decomposition and not a truncated reference law.

## 2. Block conditional coupling and all-function correlation

We give the finite-product argument since a pointwise covariance bound with a prefactor equal to the spatial volume would be insufficient. It works for any finite product of compact coordinate spaces with positive continuous densities and single-site conditional influences bounded by a nonnegative matrix C with row sum alpha<1. Use real or complex functions; total variation is the supremum of probability differences on events.

Partition I=A union B into two nonempty disjoint sets. For exterior assignments y,y' on B differing in one variable j, compare the two conditional Gibbs laws on A. Couple random-scan single-site updates in A, using maximal coupling of the two single-site laws at the selected coordinate. The single-site TV difference is at most the sum of C_ik for differing coordinates k, by changing coordinates sequentially. Start with any coupling of the two conditional Gibbs marginals; each update preserves those marginals. With p_i the probability of disagreement at i in A and m=|A|, one random scan satisfies componentwise
    p' <= (1-1/m)p+(C_AA p+C_Aj)/m.
The nonnegative homogeneous matrix has row sum at most 1-(1-alpha)/m<1. Iteration thus gives limiting upper bounds on p by the j-th column of
    D_AB=(I-C_AA)^-1 C_AB.
No convergence of a coupled chain to a coupling need be assumed: the inequality for expectation differences below holds at every step with the same two stationary marginals, and the deterministic bound has a limit. Maximal couplings are available for the strictly positive continuous conditional densities via their common part and residual densities; the construction is measurable in the current configurations. Multiple changed variables can also be handled by telescoping.

Let osc_i f be the supremum of |f(x)-f(x')| over configurations differing only at i, and |f|_osc=sum_i osc_i f. For bounded measurable f on A the coupling and telescoping within each coupled configuration give
    osc_j (E[f|B]) <= sum_(i in A) osc_i f (D_AB)_ij.
The row sums of D_AB are at most alpha: since C_AA 1+C_AB 1<=alpha 1,
    (I-C_AA) alpha 1-C_AB 1 >= (1-alpha) C_AA 1 >=0,
and its inverse has nonnegative entries. Consequently
    |E[f|B]|_osc <= alpha |f|_osc.                     (2)
The same estimate holds in the reverse direction, using D_BA. Conditional means can be defined for every exterior by the positive density formula. Complex-valued f obey the same absolute-difference estimates.

Let L_A and L_B denote the stationary L2 spaces of functions of A and B. Let T:L_A->L_B be conditional expectation onto B; its Hilbert adjoint T* is conditional expectation onto A. The operator K=T*T is positive selfadjoint, preserves constants, and on bounded functions (2) gives |K^m f|_osc<=alpha^(2m)|f|_osc. For a centered bounded f, K^m f is centered; its supremum norm is at most its total oscillation (subtract its own integral and telescope coordinates). Hence
    0<=<f,K^m f> <= ||f||_1 |f|_osc alpha^(2m).
This prefactor can grow with the number of variables, but at EACH fixed finite product the spectral theorem excludes any spectral mass of f above alpha²: a spectral component above alpha² would contradict the exponential rate as m->infinity. Bounded centered functions are dense in the centered L2 space, so the spectral projection above alpha² vanishes there. For alpha=0 the same result follows directly from (2). Therefore
    ||T on centered functions|| <= alpha,
    |Cov_nu(f_A,g_B)| <= alpha sqrt(Var f_A Var g_B).     (3)
This is a finite-volume bound with no dimensional prefactor in the FINAL constant, and includes rare-event functions and all nonlinear observables. It requires no finite-rank restriction. For any two disjoint subsets A_0,B_0 of I, apply (3) to A=A_0 and its full complement B, and restrict g to B_0. Thus the same bound holds between any disjoint windows, even adjacent ones. Gauge-invariant functions are a subspace, so (3) applies to them without further assumptions. This is stronger than an estimate only for individual link correlations.

## 3. Application to the actual exact blocked path

At fixed compatible finite spatial lattice and beta, let the original cyclic Euclidean time circumference go to infinity along multiples of b. Use the actual stationary physical path from Stages27,35,37, including the original vacuum boundary law in this limit. Define coarse variables by Stage13's spacetime path products aligned on the time grid of spacing b. Their infinite-time law is the actual pushforward of this stationary path. No replacement by a free endpoint density or an assumed coarse transfer is made.

ENTRANCE HYPOTHESIS: for every sufficiently long compatible finite cyclic time circumference, the actual blocked cyclic Gibbs law has an interaction decomposition as in section1 with rho<=rho_*<4, uniformly over the intended fine spacings and spatial volumes. It suffices to have the bound along a cofinal sequence of circumferences for each fixed fine spatial volume and beta. For the Stage16 endpoint choose rho_*=1/32. This is not established by this stage.

Under this hypothesis apply (1)-(3) at each such circumference. For fixed two finite coarse time windows at disjoint times, joint moments of bounded continuous cylinder functions converge to those of the actual stationary pushforward: the original finite-volume stationary limit is the one in Stage27 and the coarse path products are continuous local functions. Transfer (3) by that convergence. Bounded continuous functions are dense in the L2 spaces of these finite compact-product marginals, including the gauge-invariant subspaces by averaging the compact gauge actions. Thus for any such windows the exact stationary coarse path obeys the maximal correlation bound
    q<=rho_*/4<1.                                      (4)
No uniform convergence rate in cyclic time or an exchange with the spatial/UV limit is needed: first prove the stationary estimate at each fixed fine spatial lattice, with a final constant independent of it. This argument obtains the observed part of the spectral bridge from an actual interaction norm. It does NOT control omitted physical states.

## 4. A separate exact-path observability criterion

Let P be the original normalized positive physical Wilson transfer on its full vacuum Hilbert space, and Pi its constant vacuum projector in stationary coordinates. Use the exact time-decimated operator A=P^b on the SAME Hilbert space, and h=ba as the coarse physical time step. Positivity, selfadjointness and the simple vacuum persist. All centered physical eigenfunctions, including the neutral sector, are included.

For an integer n>=0 let Z be the retained coarse path on slices -n,...,n of the coarse time grid, including coarse temporal links entirely inside this window. It consists of actual fine spatial products at each coarse slice and actual temporal products between them. The retained map is gauge equivariant (Stage13); its sigma algebra is stable under fine gauge transformations, and the conditional expectation of an invariant full-slice observable is an invariant function of Z. Define the following INDEPENDENT observability hypothesis with a nonnegative constant D:
    E|f(V_0)-E[f(V_0)|Z]|² <= D <f,(I-A) f>             (5)
for every centered physical f, or just for every centered eigenfunction of A. Here V_0 is the COMPLETE original fine spatial field. Conditional expectation uses the actual stationary law, not Haar or a reference law. The same integer n and D must work for all states at the given lattice. They may depend on the cutoff and volume, with the physical overhead controlled below. This is a relative omitted-mode estimate; a uniform absolute error or approximate recovery of a few loop observables is not its substitute. Stage37 provides a related fine-step estimate for a different retained map with bounded hidden components. It cannot simply be imported for the straight-path map at large b.

For a centered unit eigenvector f with A f=r f, let d=1-r and G=E[f(V_0)|Z]. By (5) its error e=f(V_0)-G has squared norm <=D d, and <f(V_0),e>=||e||². Let F be G shifted forward by n coarse time steps, so F is supported on coarse time [0,2n] and ||F||_path<=1. It is centered and invariant. Set JF=E[F|V_0] on the full fine slice. Then stationarity and the eigenfunction property give
    Re <f,JF> >= r^n-Dd-sqrt(2(1-r^n)Dd)
                >= 1-(2n+3D/2)d.
For the first inequality compare f at -n and at 0 in the pairing with e; their squared difference is 2(1-r^n). For the second use 1-r^n<=nd and sqrt(2nD)<=n+D/2. This is the Stage38 finite-window argument, now at a blocked time step with the specified exact straight-path observable, and is valid also at n=0.

For k>=1, the reflected coarse window [-2n,0] and the shifted window [k,k+2n] share no coarse raw links. The original full stationary time splitting and physical Markov property imply the exact identity
    E[overline{Theta F} S^k F]=<JF,A^k JF>,
where S shifts by b fine steps and Theta is time reflection at site zero. The fine links used by future and reflected observables lie in their corresponding full fine time halves, and conditional expectations on the full fine boundary slice give the identity exactly as in Stage37/38. This uses the ORIGINAL transfer, not a Markovization of the retained process. By (4) the left side is <=q ||F||²<=q. By positivity and the spectral projection onto f the right side is at least r^k(1-(2n+3D/2)d)_+². Hence
    q >= 1-(k+4n+3D)d.
If the physical excited spectrum is nonempty, use an eigenvector at the maximal centered ratio (positive compact transfer on finite spatial volume); equivalently apply the argument to all eigenvectors. The resulting bound for the full physical gap, including omitted states, is
    m_a >= (1-q)/[h(k+4n+3D)].                          (6)
The inequality -log r>=1-r gives the stated conservative lower; a zero excited ratio is harmless. No assumption of completeness of coarse-slice observables or Markov behavior of the coarse law is made.

## 5. Sufficient theorem and actual missing estimates

Suppose an independently defined physical spacing a tends to zero along an actual Wilson cutoff trajectory, beta(a)->infinity, with compatible spatial tori. For every sufficiently small a and all intended spatial volumes suppose there are integers b>=1,n>=0,k>=1 and D>=0 such that:

(A) the exact spacetime pushforward satisfies the entrance hypothesis of section3 with a common rho_*<4;

(B) the exact retained stationary path satisfies (5) with those b,n,D;

(C) the total physical budget h(k+4n+3D)<=T_* for a finite constant T_*>0 independent of cutoff and the intended volumes.

Then the full physical lattice gap is at least
    (1-rho_*/4)/T_*>0
uniformly in those parameters. In the Stage16 small ball this is at least 127/(128 T_*). This is a sufficient nonperturbative renormalization theorem expressed entirely in terms of actual pushed-forward measures and actual conditional expectations. It links an interaction-norm entrance to the observable correlation bound WITHOUT an extensive density-ratio loss. It does not assert (A), (B), (C), or the scale hypothesis for actual weak-coupling Wilson theory.

The two missing estimates are logically independent. In an abstract product chain with an independent centered hidden slow mode and observed independent Haar variables, the observed interaction norm is zero and q=0 but the full slow eigenvalue can approach one. Its posterior mean given ANY observed window is zero; (5) requires D at least the reciprocal of its fine or blocked deficit. Thus (C) fails when the physical hidden gap tends to zero. This is an abstract falsification of the inference from entrance alone, not a Wilson counterexample. Conversely knowing (5) without (A) or another actual window-correlation bound gives no positive lower in (6). The physical scale must be fixed without assuming the target gap.

Next Stage155 should investigate the concrete posterior in (5) for the exact spatial/temporal path map, using the original fine conditional laws, including their spacetime geometry. A favorable uniform entrance estimate alone would not close the spectral gate. Stage16's small-norm RG can serve as an endpoint once the real trajectory reaches its class. No new unconditional weak-coupling mass estimate, continuum existence, or extension beyond SU(2) has been proved. Reconstruction and density requirements of Stage17 remain separate. Independent analytic review required.

## 6. Implementation

continuum-blocked-path-bridge.mjs implements the exact rational norm conversion rho/4, the conditional mass budget (6), and a finite rational check of the block influence resolvent rows. The arithmetic tests do not compute actual Wilson interaction norms, posterior reconstruction constants or masses, and they never mark either hypothesis certified.
