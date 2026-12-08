# Stage 169 — all-level spectral observability of the actual staggered retained path

Scope: actual finite spatial SU(2) Wilson theory, stationary restored Euclidean path, unconditioned staggered link elimination of Stage168. Upgrade the previous comparison of the first centered spectral radius to an operator form inequality and simultaneous min-max bounds for ALL physical spectral levels including multiplicities. This is an exact collective spectral comparison, not an independent upper on the retained correlation operator. No new unconditional weak-coupling gap or continuum construction. Independent analytic review required.

## 1. Actual window channel and relative operator inequality

Use the compatible spatial tori, staggered elimination, time reflection and two-step shift of Stage168. Let H be the full physical stationary L2 space with constant vacuum, P its normalized positive selfadjoint transfer, and A=P^2. Let W be the ordinary stationary L2 space of invariant observables of the retained fine spacetime window [0,4], with all retained temporal links internal to that window. Use centered subspaces throughout, unless the vacuum is explicitly mentioned. Define the actual conditional channel J:W->H by JF=E[F|X_0]. The adjoint J* f is the conditional expectation of f(X_0) given this window. This follows directly by integrating the defining pairing; invariant inputs give invariant outputs by gauge equivariance. Both maps have norm <=1.

The same window contains the Markov blanket of the deleted variables at its CENTER slice X_2. By time shift, Stage168's exact reconstruction inequality gives
    ||f(X_2)-E[f(X_2)|W]||_path^2 <= <f,(I-A)f>.
This holds for every physical f, with no eigenfunction assumption. The actual stationary two-step identity gives
    ||f(X_0)-f(X_2)||_path^2=2<f,(I-A)f>.
Since E[f(X_0)|W] minimizes squared error over window functions, using E[f(X_2)|W] as a candidate and the triangle inequality gives
    ||f(X_0)-E[f(X_0)|W]||_path
       <= (sqrt(2)+1) sqrt(<f,(I-A)f>).
The left squared is exactly <f,(I-JJ*)f>. Since (sqrt(2)+1)^2=3+2sqrt(2)<6, we obtain the ALL-FUNCTION operator form bound
    0 <= I-JJ* <= 6 (I-A).                              (1)
It also holds with the vacuum included (both deficits annihilate it). There is no assumption that JJ* commutes with A, nor that the retained law is Markov or that the conditional expectation is linear in raw fields. All conditional means refer to the actual original stationary Wilson law. This is a stronger statement than the top-eigenvector estimate of Stage168, because it controls arbitrary superpositions and hence the whole low-energy spectral subspace.

In particular for the physical energy band H_phys=-log(P)/a<=E with a>0, spectral calculus gives
    ||J* f||^2 >= [1-6(1-exp(-2a E))] ||f||^2
               >= (1-12a E)||f||^2.
If 12a E<1 the entire band embeds injectively into the ordinary window space with this uniform norm lower, regardless of its dimension, multiplicity or spatial volume. This is not a claim that the embedding recovers the band from any fixed finite list of observables.

## 2. Positive reflected-window operator and noncommuting spectral comparison

For k>=1, use reflection around time zero and shift forward by 2k fine units. The exact full-slice stationary splitting of Stage168 gives the actual reflected-window correlation operator
    T_k=J* A^k J.
It is positive selfadjoint and compact at fixed finite spatial lattice, since A^k is compact and J bounded. Constants form its vacuum eigenvalue 1. On the centered window space its norm is precisely the all-function maximal correlation q_k of Stage168. No transfer constructed solely from a putative Markov retained path is used.

On the ORIGINAL centered physical Hilbert space define
    B_k=A^(k/2) J J* A^(k/2).
These powers are defined by positive spectral calculus. B_k and T_k have the same strictly positive eigenvalues, counted with multiplicity: with C=A^(k/2) J, they are C C* and C* C, and C or C* maps each nonzero eigenspace bijectively to the other, with inverse scaled by its eigenvalue. This fact needs neither commuting operators nor invertibility of the observation. Zero eigenvalues can differ, which is why the comparison is restricted to positive eigenvalues or min-max lists padded by zeros.

By congruence of (1) with A^(k/2),
    0 <= A^k-B_k <= 6 A^k(I-A).                         (2)
In particular
    ||A^k-B_k|| <= 6 max_(0<=r<=1) r^k(1-r)
                  <= 6/(k+1).
The last bound follows from (k+1)r^k<=sum_(j=0)^k r^j and multiplication by (1-r); the exact maximum is k^k/(k+1)^(k+1). There is no extensive error proportional to the number of modes. This is a uniform operator-norm comparison on a common Hilbert space, unlike entrywise covariance approximations on a list of loops.

## 3. All spectral levels and physical-time accuracy

List the centered physical eigenvalues of A in nonincreasing order as r_j, including multiplicities, and similarly the centered window eigenvalues of T_k as theta_j(k); pad with zeros if required. The compact positive min-max principle and (2) give, simultaneously for every index,
    0 <= r_j^k-theta_j(k) <= 6/(k+1).                   (3)
This also holds for the vacuum if included in both lists. A sharper levelwise lower is
    r_j^k (1-6(1-r_j))_+ <= theta_j(k) <= r_j^k.         (4)
Indeed when r_j>5/6 use the span of the first j physical eigenvectors. On this subspace the lower operator in (2), A^k[1-6(1-A)], has Rayleigh quotient at least r_j^k[1-6(1-r_j)] because the scalar polynomial is increasing on [5/6,1]. Min-max proves the lower without a commutation hypothesis on B_k. When r_j<=5/6 the zero lower is automatic. This argument uses actual eigenvalues of the full operator only to state the comparison; they are not computed by this stage.

Let tau=2ak and let E_j=-log(r_j)/(2a) for r_j>0. For every E_j<=E the bounds become
    exp(-tau E_j) (1-12 a E)_+ <= theta_j(k) <= exp(-tau E_j).
Thus when 12a E<1 all such observed eigenvalues are positive, and if one defines the observed energy e_j=-log(theta_j(k))/tau,
    0 <= e_j-E_j <= -log(1-12a E)/tau.
For 12a E<=1/2 the last upper is at most 24a E/tau (integrate the reciprocal 1/(1-x)). At fixed positive physical tau, the error tends to zero as a->0, uniformly across all bounded-energy levels and spatial volumes. The statement includes the centered neutral sector; there is no restriction to winding states. The time limit to define the original stationary path is taken at fixed spatial lattice, as in Stage168, before discussing a cutoff sequence. No independent scale is constructed.

For example, write N_phys(E) for the number of centered physical eigenvalues with energy <=E at a finite lattice, and N_obs(s) for the number of centered window eigenvalues >=s>0. For 12a E<1,
    N_obs(exp(-tau E)) <= N_phys(E)
       <= N_obs(exp(-tau E)*(1-12a E)).
The first inequality follows from the upper in (4), the second from the lower. All are finite at positive thresholds because the corresponding operators are compact. No assertion about a uniform number of excitations in growing volume follows. This is useful if an independent actual retained-correlation operator estimate becomes available; it prevents low levels from being silently discarded by the observation.

## 4. Honest status of the attempted collective upper

We did not obtain an independent actual upper on q_k below one at bounded physical time. The Stage73 conditional full-slice variance estimate, even applied in a checkerboard of complete time slices, is an upper by a physical energy form, not a uniform lower on the collective variance. The same issue was identified for additive slab updates in Stages77–80. It would be circular to supply the missing contraction by assuming that conditional refreshes at distinct slices mix the remaining exterior. Stage168 and (2) show that the retained-window operator is nearly spectrally equivalent to the full physical transfer at that scale. This closes a comparison problem, not the underlying collective mixing problem.

In particular the conditional product structure of the eliminated links, the small correction of Stage166, and the identity Hessian of Stage167 do not imply a bound on ||T_k|| on the centered space. The unconditioned fine retained geometry here is not a coarse physical-scale RG entrance. We have not proved such an entrance, an independent cutoff scale, or continuum reconstruction. At the end of this stage all six global Stage153 gates remain open. No new physical mass lower, continuum QFT construction, all-group extension, novelty claim or formal verification.

Next: seek an independent bound on the actual collective T_k (for instance a rigorously justified many-scale variance or physical correlation estimate). Avoid treating refinements of the already vanishing spectral comparison error as progress toward that missing inequality. If no such new estimate is found, the route needs reconsideration, not another assumed contraction.

## 5. Implementation

continuum-staggered-full-spectrum.mjs evaluates exact rational outward budgets for (3)-(4), the physical band loss and energy-error upper, and checks scalar order/monotonicity and a finite noncommuting PSD diagnostic. It does not evaluate the actual window spectrum or the Wilson correlations. These are arithmetic checks of the derived inequalities, not independent verification of the analytic proof.
