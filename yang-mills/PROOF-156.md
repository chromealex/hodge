# Stage 156 — volume-averaged covariant paths and uniform hidden quadratic coercivity

Scope: actual spatial SU(2) link configurations on a compatible periodic 3-torus, with an isotropic Euclidean time path when needed. Replace Stage155's sparse straight spatial paths by a volume-averaged observation, and prove a uniform hidden-field curl estimate for its LINEARIZATION at the identity. Give an exact gauge-equivariant nonlinear SU(2)-valued observation with that derivative, using ordinary straight temporal products. The nonlinear posterior and interaction entrance hypotheses of Stage154 remain unproved. No weak-coupling mass gap or continuum construction. Independent analytic review required.

## 1. Linear volume/path averaging

Let b>=2 be an integer, all spatial periods integer multiples of b, and coarse sites X label fine bases bX. Use a scalar real or complex cochain a_mu(x) on fine positive links, mu=1,2,3; Lie algebra components can be treated separately. Define the cell average of a scalar field phi by
    A phi(X)=b^-3 sum_(u in {0,...,b-1}^3) phi(bX+u).
Define the normalized path average
    (Q a)_mu(X)=b^-4 sum_u sum_(k=0)^(b-1) a_mu(bX+u+k e_mu).
All coordinates use periodic indices. Fine and coarse l2 norms are respectively unweighted sums over links and b^3 times sums over coarse links (same physical counting normalization, without physical dimensions). Averaging shifted cell averages, and applying Jensen separately to each component, proves
    ||Q a||_coarse <= ||a||_fine.
Indeed for any fixed k the translated cells partition the fine torus, so the normalized cell average has norm at most one; average over k. This bound does not require the shifted paths for different directions to be disjoint.

Write (d phi)_mu(x)=phi(x+e_mu)-phi(x) and (d_c Phi)_mu(X)=Phi(X+e_mu)-Phi(X). Telescoping the k sum gives the exact intertwining
    Q d phi = b^-1 d_c A phi.                          (1)
Thus the linearized observed data are naturally considered modulo coarse gradients. The hidden subspace condition used below is Q a in ran d_c. It includes Q a=0 but is weaker and gauge independent under the linear fine gradient action. The theorem is not a bound on a coordinate-dependent gauge fixing.

## 2. Fourier splitting and uniform coercivity

Use unitary discrete Fourier transforms with the stated fine and coarse norms; for a single normalized fine Fourier mode p the output has coarse frequency bp modulo 2 pi with the same norm normalization. Choose the unique principal fine frequency per coarse frequency with each p_mu in [-pi/b,pi/b); at a tie choose the half-open interval. Denote by a_low the orthogonal projection onto these principal modes, and a_high its complement. All high modes have at least one |p_mu|>=pi/b when frequencies are represented in [-pi,pi). Define
    H_b(theta)=b^-1 sum_(k=0)^(b-1) exp(i k theta),
    H(p)=product_(mu=1)^3 H_b(p_mu).
For a principal mode the diagonal Fourier multiplier of Q is
    q_mu(p)=H(p) H_b(p_mu).
This follows directly by factoring the u and k sums. At theta=0 use H_b=1. For |theta|<=pi/b, the sine formula for a geometric series and sin x>=2x/pi on [0,pi/2], sin x<=x for x>=0, imply
    |H_b(theta)|=|sin(b theta/2)/(b sin(theta/2))|>=2/pi.
Hence every |q_mu| >=(2/pi)^4>1/8 (e.g. pi<22/7). The principal-mode Q is injective, including the zero mode. By (1), at nonzero principal p it maps the fine gradient line spanned by (exp(i p_mu)-1)_mu exactly ONTO the coarse gradient line at frequency bp (nonzero since p is principal and nonzero). At p=0 both gradient subspaces are zero. In particular for any vector v perpendicular to the fine gradient line,
    dist(q(p)v, coarse gradient line) >= (1/8)||v||.
To prove this take an arbitrary coarse gradient w=q(p)u with u in the fine gradient line. Then ||q(p)v-w||>=||v-u||/8>=||v||/8 and infimize. At zero frequency apply the same argument to the zero subspace. This is a lower on the quotient by gradients, not an assertion that Q sends fine transverse vectors to exactly coarse transverse vectors.

Suppose now that delta a=0, where delta is the fine adjoint of d on scalar fields. Then each Fourier component is perpendicular to its fine gradient line, and so is a_low. Let P_c be orthogonal projection off coarse gradients. Distinct principal frequencies correspond bijectively to coarse frequencies, so
    ||P_c Q a_low|| >= ||a_low||/8.
If a is hidden, i.e. P_c Q a=0, the contraction from section1 gives
    ||a_low||/8 <= ||P_c Q a_high|| <= ||a_high||.
By orthogonality ||a||²<=65 ||a_high||². The discrete curl of a one-cochain has components (da)_(mu,nu)=d_mu a_nu-d_nu a_mu for mu<nu. The exact Fourier Hodge identity is
    ||da||²+||delta a||² = sum_p [sum_mu 4 sin²(p_mu/2)] ||a(p)||².
It follows by expanding the two squares, or the complex vector wedge identity, and includes the harmonic mode. Each high-mode bracket is at least 4/b² by sin(pi/(2b))>=1/b. Thus for every divergence-free hidden a,
    ||da||² >= 4/(65 b²) ||a||².                       (2)
No separate removal of constant harmonic modes is needed: the hidden constraint includes the zero coarse frequency and the low/high comparison controls it. The statement is valid also for real Lie algebra cochains by complexification and componentwise summation. It has no volume factor and is uniform in b. It is the opposite type of estimate to Stage155's counterexample for straight paths. If ell=b a_spacing, rescaling the bare curl Hessian by a_spacing^-2 gives a lower 4/(65 ell²). This is a quadratic magnetic-action statement, NOT an interacting energy gap or a conditional Poincare estimate.

## 3. Exact nonlinear covariant observation

For each coarse cell X and offset u in {0,...,b-1}^3 choose a fixed spatial tree path from bX to bX+u, e.g. positive coordinate steps in fixed order. Denote its ordered SU(2) holonomy by C_X(u), and denote the straight length-b path starting at bX+u in direction mu by L_(X,mu)(u). For the next coarse site use the translated tree path C_(X+mu)(u). Define
    W_(X,mu)(u)=C_X(u) L_(X,mu)(u) C_(X+mu)(u)^-1,
    M_(X,mu)=b^-3 sum_u W_(X,mu)(u),
where M is the ordinary sum of four-dimensional real quaternions, not a group multiplication. Every W transforms under fine vertex gauge transformations by g_(bX) W g_(b(X+mu))^-1: all intermediate gauges cancel, including the offset endpoints. Quaternion left/right multiplication by units is real-linear orthogonal, so M transforms by exactly the same rule and its norm is invariant. Consequently define the coarse spatial link by
    V_(X,mu)=M_(X,mu)/|M_(X,mu)| if M!=0,
and use the original straight holonomy from bX to b(X+mu) if M=0. The fallback is also gauge equivariant. This is an everywhere-defined measurable map to SU(2), smooth near the identity. No choice of gauge section or logarithm branch is involved. At any fixed finite lattice M is a real analytic function of the input link coordinates. Its squared norm is not identically zero (at identity it is one). Its zero set has product Haar measure zero by the real analytic zero-set theorem on the connected compact product group. The actual finite Wilson measures have smooth positive densities relative to Haar, so the exceptional set is null there as well. A finite set of such output links has a null union of exceptional sets. No uniform bound on the probability of a SMALL norm is proved, and derivative bounds for the normalization can deteriorate near this set.

For a fine perturbation U_e(epsilon)=exp(epsilon a_e), write t_X(u) for the signed sum of a along the tree path, T_X=b^-3 sum_u t_X(u). Differentiating products at the identity adds their tangent Lie algebra elements; differentiating inversion negates them. Differentiating normalization leaves a purely imaginary first derivative unchanged. Hence
    (d/d epsilon) V_(X,mu)|_0 = b(Q a)_mu(X) + T_X-T_(X+mu)
                             = b(Q a)_mu(X)-(d_c T)_mu(X).
In particular, if the derivative of all spatial coarse data is zero, or is a pure coarse gradient (the tangent to the identity coarse gauge orbit), then Q a is a coarse gradient. Thus (2) holds on all fine divergence-free tangents invisible to this nonlinear observation at the identity, even after allowing coarse gauge transformations. The tree-path term has no effect on the estimate since it is an exact coarse gradient. Unlike the straight path map, the central segments sample all offsets in the cell, so the sparse-line capacity example cannot violate (2).

## 4. Time path and reflection

At coarse times jb (fine time in lattice units), apply the spatial map of section3 to that fine spatial slice. For each coarse temporal link retain the ordinary fine temporal ordered product at its coarse spatial vertex over the b consecutive time links. This defines an exact pushforward of the original finite Wilson measure and, at fixed spatial lattice, of the original stationary physical path. Its spacetime gauge equivariance follows from the spatial identity just proved and telescoping gauges on the temporal products. It commutes with shifts by b time steps and site time reflection (temporal orientation reversed): spatial formulas use only fields on their respective slices, while temporal products reverse to inverses. A future coarse window uses only the corresponding fine time half, and disjoint coarse windows use distinct coarse coordinate labels. Therefore the exact full-fine-path reflection/conditional-expectation identity of Stage154 continues to apply to these observations; no Markov property is asserted for the observed path. At fixed finite spatial lattice the finite cyclic time marginal limits used in Stage154 also transfer to bounded continuous functions of the new coarse variables: the map is continuous except on a null set of the limiting finite fine marginals, which have positive densities from the stationary transfer construction. Alternatively use convergence of the fine finite-window densities. This statement does not assert uniformity of the time convergence in the UV cutoff.

The Haar disintegration of Stage13 does NOT automatically carry over: these path bundles overlap and normalization is nonlinear. No independent product-Haar marginal under bare Haar, positive smooth density of the new pushforward relative to product Haar, or interaction-norm entrance bound has been proved. A proof using Stage154 must either establish an appropriate effective measure class for this map or use another all-function observed correlation estimate. Reflection covariance alone is insufficient.

## 5. What has and has not been achieved

The exact estimate (2) removes the logarithmic capacity obstruction to bare hidden weak-field coercivity from Stage155, by changing the observation map. Its proof is independent of beta and all lattice extents, but it concerns the Hessian at the identity only. It does not bound the nonlinear conditional energy at general coarse exteriors, give a uniform radius for a local Gaussian expansion as b grows, or bound an actual posterior variance in the stationary Wilson probability. In particular it cannot be substituted directly for D in Stage154. The latter must control arbitrary invariant physical states, including rare configurations, with a bounded physical overhead.

Next investigate a nonperturbative conditional comparison for these volume-averaged data or another observation with an independently controlled effective measure. Necessary tasks include treating small |M|, large fields, and background covariant derivatives; deriving a physical reconstruction estimate and an observed correlation bound; and setting the physical scale independently. No continuum gate is closed by the present linear result. All ledger gates remain open, winding remains paused, no weak-coupling physical gap, continuum existence or all-group theorem. Independent analytic review required.

## 6. Implementation

continuum-volume-average-coercivity.mjs checks exact cell-average/gradient intertwining on finite periodic grids, Jensen contraction on rational test cochains, the principal multiplier lower and the rescaled budget. These finite diagnostics are not a proof of the Fourier theorem, a simulation of the actual Wilson posterior, or a numerical mass calculation.
