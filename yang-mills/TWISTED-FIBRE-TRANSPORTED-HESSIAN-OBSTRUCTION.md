# Transported log-density Hessian at magnetic saddles: exact neutral acceleration and conditional obstruction

Baseline 315d8ca4a28aadcbcbdbb61b052bdf7ae0f3a595, 2026-12-09. Follow TWISTED-FIBRE-WILSON-SCORE-CANCELLATION.md. We compute the full transported log-density Hessian in negative eigen-directions of an exact positive bounded-action magnetic fibre saddle. We isolate the neutral acceleration and posterior exterior terms, establish a lower bound along a specially transported geodesic, and construct actual allowed original Wilson exteriors where the intrinsic log-density curvature tends to minus infinity at every fixed diffusive time as beta grows. This excludes a uniform all-exterior curvature lower bound, not an actual marginal escape theorem.

## 1. Full intrinsic Hessian identity

Use the signed two-dimensional SU(2) fibre, n=N^2, round product metric, S=sum_p(1-Re Q_p), and fibre-only negative gradient flow Phi_s. For any one of the raw positive smooth conditional or marginal densities from the previous notes put ell_0=log rho_0. The exact Liouville identity is
    ell_s(U)=ell_0(Phi_(-s) U)+L_s(U),
    L_s(U)=12ns-12 int_0^s S(Phi_(-u) U) du.
In particular L_s is independent of the exterior and grad L_s(U*)=0 at every stationary U*. Write H=Hess S(U*) as an operator, let w be a unit eigenvector with H w=lambda w, lambda<0, and let G=grad ell_0(U*).

Use normal coordinates at U* and the endpoint geodesic c(t)=Exp_(U*) (t w). Denote by A_s the covariant second derivative at t=0 of Phi_(-s)(c(t)). The backward flow solves the positive gradient equation. Its base trajectory is constant at U*, hence the first variation is exp(sH)w=exp(s lambda)w. The normal-coordinate second variational equation gives
    A'_s=H A_s+exp(2s lambda) T,    A_0=0,
    T=(nabla_w Hess S)(w) at U*,
and therefore
    A_s=int_0^s exp((s-u)H) T exp(2u lambda) du.     (1)
Here T is the vector obtained by raising the final index of the third covariant derivative of S on w,w. At a stationary point that third derivative is symmetric. For a direct justification, in normal coordinates the Christoffel symbols vanish at the stationary point; derivatives of Christoffel symbols or inverse metric multiplying grad S vanish there as well, so differentiating the coordinate positive gradient vector field twice gives exactly T. The initial geodesic has zero coordinate acceleration at zero. No nonlinear flow estimate away from U* is asserted.

By the covariant chain rule, and the exact Jacobian Hessian from the density note,
    Hess ell_s(U*)[w,w]
       = exp(2s lambda) Hess ell_0(U*)[w,w]
         + <G,A_s> + 6(1-exp(2s lambda)).             (2)
The last positive contribution follows by integrating the stationary Hessian of S along the inverse differential, as in the earlier note. Formula (2) holds whether the raw density is gauge invariant or not. Even for a gauge-invariant density with D_w ell_0=0, it is generally invalid to omit <G,A_s>.

## 2. Neutral structure and the backward amplification issue

At a positive bounded-rescaled-action exact saddle and sufficiently large N, use the tree gauge of the classification: all links commute with J, a unit imaginary quaternion, Q_p=exp(alpha J), alpha=m*pi/n, m positive odd, alpha<pi/2. Under the stabilizer rotation exp(pi J/2) the neutral tangents (parallel to J on each edge) are fixed and charged tangents (perpendicular to J) are negated. As proved in the score-cancellation note, H preserves both subspaces and is nonnegative on the neutral subspace, so every negative eigenvector w is charged. Equivariance of the third derivative and the fact that its first two arguments are both w imply that T is neutral. Consequently A_s is also neutral. The raw gauge-invariant marginal G is neutral and orthogonal to infinitesimal gauge orbit directions, but need not vanish in the remaining neutral directions.

In neutral edge angle coordinates the Hessian is precisely cos(alpha) times the discrete curl quadratic form, since neutral product geodesics stay Abelian. In particular its eigenvalues are nonnegative and may be of order one rather than n^(-1). For example the nonzero neutral Fourier eigenvalues for a periodic square are
    nu(k,l)=4 cos(alpha) [sin^2(pi k/N)+sin^2(pi l/N)],
with one transverse polarization at each nonzero momentum; the other polarization has zero curl. This follows by diagonalizing the forward difference curl on the two edge orientations. The constant harmonic modes have zero curl as well. If T_nu is the projection onto an eigenspace of the neutral Hessian, (1) gives exactly
    (A_s)_nu = ((exp(s nu)-exp(2s lambda))/(nu-2lambda)) T_nu.
The denominator is positive because nu>=0>lambda. For s=tau*n and a fixed positive tau, the positive neutral eigenvalues of order one have exponentially growing backward factors. We do not claim that T_nu or its pairing with G is necessarily nonzero on such high modes in the actual saddle. The point is that the earlier stabilizer cancellation controls the charged score only and does not provide estimates on these neutral coefficients or their pairings. Bounding A_s by an unrestricted backward operator norm does not give a useful physical-time estimate.

## 3. Exact posterior exterior formula

For the actual fibre marginal, write rho_0(U)=int rho_0^z(U) mu(dz) as in the score-cancellation note, with exterior mixing law mu; the same reasoning works for the neighboring-orbit conditional marginal for almost every such orbit. Define the probability pi_* on exteriors by
    pi_*(dz)=rho_0^z(U*) mu(dz)/rho_0(U*).
Since Phi_(-s)(U*)=U* and exp(L_s(U*)) is independent of z, the posterior pi_* at the saddle is EXACTLY THE SAME for every s. At each finite N,beta, smooth positive density and uniform raw derivative bounds justify differentiating under the exterior integral. Let G_z=grad log rho_0^z(U*) and X_z=<G_z,w>. The Hessian-of-log-mixture identity gives the raw marginal Hessian as the posterior mean of conditional Hessians plus Var_(pi_*)(X_z). Combining with (2) yields
    Hess ell_s(U*)[w,w]
      = exp(2s lambda) (E_(pi_*) Hess ell_0^z[w,w] + Var_(pi_*)(X_z))
        + <E_(pi_*) G_z,A_s> + 6(1-exp(2s lambda)).    (3)
For the gauge-invariant marginal E_(pi_*) X_z=0 by the preceding stabilizer argument. However the raw-law score moment bound from the preceding note integrates U under rho_0^z, not z under pi_* at this particular fixed U*. It cannot be substituted for an estimate of Var_(pi_*)(X_z). Formula (3) identifies a concrete required collective quantity: a posterior exterior response at the saddle together with the neutral acceleration pairing. Neither a favorable sign for the total Hessian nor a uniform lower bound follows from the earlier score cancellation alone.

## 4. A true original-Wilson aligned-exterior obstruction

Assume a nondegenerate spatial base with at least three fibres, the distinct neighboring time slices of the restored stationary three-slice path, and the same magnetic signs on compact plaquettes. Fix one exact bounded positive flux saddle U* of the middle compact fibre. Choose the revealed exterior as follows: all incident base and temporal links are identity, and in the two adjacent spatial fibres and two adjacent time slices the corresponding compact links equal U* in their raw periodic link coordinates. These are allowed original link assignments; no requirement that those exterior fields be minima or typical under the Wilson law is used. Each of the four noncompact incident faces per chosen compact link has signed scalar trace Re(U_e (U*_e)^(-1)), up to cyclic permutation or inversion. The two compact incident faces per link are accounted for by the compact action itself. The magnetic sign is on compact faces, not mixed ones. The outer vacuum factors are fixed under the conditional middle-fibre variation. Thus the original conditional log density, up to a constant independent of U, is exactly
    ell_0^z(U)=-beta S(U)+4 beta sum_e Re(U_e (U*_e)^(-1)).
In particular its full gradient vanishes at U*, and its intrinsic Hessian there is
    Hess ell_0^z(U*)=-beta (H+4 I).
The identity follows because the second derivative of Re(exp(t v_e)) at zero is -|v_e|^2. In (2) the nonlinear acceleration term therefore vanishes exactly for this exterior, giving
    Hess ell_s^z(U*)[w,w]
      =6(1-exp(2s lambda))-beta(4+lambda) exp(2s lambda). (4)

The earlier uniform negative curvature proof ensures a negative eigenvalue <=-c_m/n at every fixed positive odd flux m for sufficiently large N. We also have a lower bound on ALL negative eigenvalues. In the exact local Hessian formula, the square term has coefficient cos(alpha)>0, and the cross term B_p=2 sum_(i<j) Y_i cross Y_j obeys |B_p|<=3 sum_(e in boundary p)|w_e|^2. Each edge occurs in two compact faces. Therefore
    H >= -6 sin(alpha) I >= -(6 m*pi/n) I.
For a unit negative eigenvector and large N, 4+lambda>=3. Thus at s=tau*n for any fixed finite tau>=0,
    Hess ell_(tau*n)^z(U*)[w,w] <= 6-3 beta exp(-12 m*pi*tau).  (5)
Along any beta->infinity refinement with fixed m and tau, the right side tends to minus infinity. The obstruction holds even though the entire raw conditional score vanishes at U*, so the problematic term in this example is not a first derivative or inverse-flow acceleration.

For each fixed finite N,beta,s the formula depends continuously on the revealed links (normalizing constants do not affect its derivatives in U); thus a neighborhood of the displayed exterior preserves any strictly relaxed inequality. The original finite stationary path has strictly positive density on these admissible raw link configurations, as in the previous score obstruction. Hence this is also an obstruction to an essential all-exterior lower bound, not merely an isolated invalid exterior. We do not assert a uniform lower probability for these neighborhoods. In particular (5) does NOT prove that the actual gauge-invariant marginal has diverging negative curvature, that the typical conditional exterior does so, or that saddle escape in the true law fails.

## 5. A transported geodesic that removes acceleration exactly

There is a useful exact limited positive statement. Instead of the endpoint geodesic, choose the curve
    c_s(v)=Phi_s(Exp_(U*) (exp(s lambda) v w)).
Its initial point is U*, its tangent at zero is w, because D Phi_s(U*) w=exp(-s lambda)w, and its backward image is precisely the raw geodesic with scaled parameter. The Jacobian term L_s has zero first derivative at U*, so its second derivative along c_s is the same as its intrinsic Hessian along w, independently of the acceleration of this chosen curve. Thus for any original conditional density or gauge-invariant mixture,
    (ell_s o c_s)''(0)
       =exp(2s lambda) Hess ell_0(U*)[w,w]
           +6(1-exp(2s lambda))
       >=6-(6+24 beta) exp(2s lambda).                 (6)
The lower bound uses the raw directional log-Hessian lower from the previous note, valid for conditional laws and mixtures. This is a curvature of the log density along a specifically transported curve, NOT a lower bound for its intrinsic Hessian when grad ell_s is nonzero. Nor is it a bound on a conditional one-dimensional density along the curve with its own transverse Jacobian. At s=tau*n the negative term is bounded in magnitude by (6+24 beta) exp(-2 c_m tau); to guarantee a positive lower bound by (6) alone requires tau growing at least of logarithmic order in beta in this sufficient estimate. No uniform finite-length geometry of c_s, quantitative transverse foliation, or actual transported-law anti-concentration has been shown. The aligned exterior example explains why one cannot remove the growing beta in (6) uniformly over all raw exteriors at a fixed diffusive time.

## 6. Handoff and decision

The exact second derivative formula and actual aligned exterior counterexample reject the proposed uniform all-exterior curvature strategy at bounded physical time. The marginal problem is distinct and remains open; posterior response (3) and neutral acceleration pairing are not controlled. Even a saddle-point curvature bound would require a neighborhood estimate before implying a probability bound. Entry into E<=K from rough original fields, autonomous unstable propagation or saddle escape, and quantum collective retention/contraction remain unproved. The independent fibre action is not the full spatial flow, and decompactification remains missing. Do not iterate worst-exterior curvature refinements as progress on a quantum mass gap; any continuation must use the actual joint law or a genuinely different mechanism.

Prior art: R. Yamamura, The Yang-Mills gradient flow and lattice effective action, PTEP 2016, 073B10, DOI 10.1093/ptep/ptw097, https://academic.oup.com/ptep/article/2016/7/073B10/1752973 (publisher article text checked, including the general exact effective-action equation). The general variational, Hessian-chain-rule and mixture identities are classical; no priority is asserted for them. The specific application to the bounded magnetic saddles and the conditional aligned Wilson obstruction (4)-(5) are candidate incremental contributions; no exhaustive prior-art search or independent correctness review.

Diagnostics in JS: 48 directional finite-difference checks of the exact raw aligned-exterior log Hessian shift and vanishing score on explicit periodic signed flux fields with N=4,8,16,32 and m=1,3; max score residual 1.61e-7, max Hessian-shift residual 4.74e-7. 45 numerical integration checks of the second-variation spectral coefficient in (1), with negative lambda and nonnegative nu, max relative-or-absolute residual 7.20e-13. These are arithmetic and local consistency checks only, not a complete original measure simulation, proof verification, or full repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure; all six independent continuum gates and strict infrared criterion remain open.
