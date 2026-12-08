# Stage 178 — an all-exterior polynomial two-link conditional gap via a log-concave disk

Scope: actual full unfixed finite four-dimensional periodic SU(2) Wilson law, all extents >=4, beta>=0. For two distinct spatial or temporal raw links sharing an elementary plaquette, prove a polynomial lower on the true conditional two-site heatbath gap at arbitrary exterior. This addresses a local cost in spatial block comparisons; it is NOT a lower on the full retained heatbath gap of Stage176. The proof uses the exact marginal of a two-link conditional, not a Gaussian approximation, or an assumed convex full gauge action. Independent analytic review required.

## 1. Exact two-link law and a scalar concavity identity

As in Stage96, fix every other raw link. On periods >=4 a pair of distinct links can share at most one elementary plaquette. If there is no shared face their conditional laws are independent. If there is one, the five remaining incident faces at either link give separate linear staple fields. The shared plaquette half trace is q dot O v with O an orthogonal real-linear map on quaternion coordinates; left/right multiplication and inversion preserve the Euclidean metric. Absorb O into the second variable (preserving Haar and the round metric). The exact conditional law is then
    d pi(q,v) proportional to exp(beta[A dot q+B dot v+q dot v]) dq dv,
    |A|,|B|<=5,
on two round unit S^3 factors. The same formula holds in an interior stationary restored window when the other variables including full endpoints are fixed. No independence after integrating the exterior is assumed.

Let z(H)=int exp(H q_0)dHaar(q). With normalized S^3 Haar,
    z(sqrt(s)) = F(s)=sum_(k>=0) a_k s^k,
    a_k=1/[4^k k!(k+1)!].
For example integrate the even powers of the scalar coordinate with density (2/pi)sqrt(1-x²) on [-1,1], or use the elementary beta integral recurrence; the coefficient is E x^(2k)/(2k)!. The series is entire, positive for s>=0. Its logarithmic derivative is exactly
    F'(s)/F(s) = E_s c_k,
    c_k=(k+1)a_(k+1)/a_k=1/[4(k+2)],
where the probability on k>=0 has weights a_k s^k/F(s). For s>0 the derivative of this mean is Cov_s(c_k,k)/s, nonpositive because c_k decreases with k (use the independent-pair covariance identity). At s=0 the result extends by continuity. Thus log F is concave on [0,infinity), and 0<= (log F)' <=1/8. This proof is an infinite convergent coefficient identity, not a truncation-based assertion.

The exact q marginal is proportional to exp(beta A dot q) z(beta |B+q|). Choose any two-dimensional real plane containing A,B (extend the span arbitrarily if its dimension is smaller). Write u for the orthogonal projection of q onto that plane. Its range is the closed unit disk in R². Under normalized S^3 Haar, u is uniform on the disk, and conditional on interior u, the remaining two coordinates are sqrt(1-|u|²) times uniform omega on S¹. This follows directly by parametrization of the sphere: the induced metric in u is I+uu^T/(1-|u|²), orthogonal to the angular metric (1-|u|²)dtheta², so the product volume density in u and theta is constant. The boundary circle has Haar measure zero.

Consequently the marginal disk density is proportional to exp(G(u)) with
    G(u)=beta A dot u+log F(beta²[1+|B|²+2 B dot u]).
The argument of F is nonnegative throughout the disk, since it is beta² |B+q|². The preceding concavity shows G is concave. Its Euclidean Lipschitz constant is bounded by
    K=5 beta+(5/4) beta²,
using (log F)'<=1/8. The projected marginal is therefore a true log-concave probability on the disk, even at arbitrary exterior fields. The SAME result applies to the v marginal by symmetry. It is not a statement that the full sphere measure or full Wilson action is globally convex.

## 2. A self-contained disk Poincare comparison

First let p be any normalized log-concave density on a convex disk of radius <=1, extended by zero outside. For smooth g, with X,Y independent of density p and z=(1-t)X+tY,
    Var_p g=(1/2) E|g(X)-g(Y)|²
       <=2 integral_0^1 E |grad g(z)|² dt
by the segment fundamental theorem and diameter <=2. The density of z is <=12 p(z), uniformly in t. Indeed for 0<t<=1/2, change X=(z-tY)/(1-t) and use log-concavity:
    p(X)p(Y)/p(z) <= p(X)^t p(Y)^(1-t).
Where p(z)=0 the integrand vanishes almost everywhere. Holder in Y bounds the integral on the right by ((1-t)/t)^(2t), using normalized p and the affine change of variables in the first factor. The Jacobian of X to z is (1-t)^-2<=4, and ((1-t)/t)^(2t)<=exp(2/e)<3, since -t log t<=1/e. Interchange X,Y for t>=1/2; endpoints follow directly. This proves
    Var_p g <=24 int |grad g|² p.                      (1)
The argument holds for real or complex functions and does not compare the maximum and minimum densities.

The round-sphere gradient in the disk directions is weighted by I-uu^T, degenerating at the edge, so (1) cannot simply be substituted for an unweighted spherical inequality. Now let p be the actual disk probability exp(G)/Z with Lipschitz constant <=K. Put delta=1/[2(1+K)] and r=1-delta>=1/2. For s in [r,1], the pushforward of p by u->s u has density relative to p at most
    s^-2 exp(K(1-s)) <=4 exp(1/2)<8.
It is supported in the disk of radius s. Define the radial energy
    E_rad(g)=int grad g(u)^* (I-uu^T) grad g(u) p(du).
For s<1 the smallest eigenvalue of I-zz^T on |z|<=s is >=1-s². Thus the L2(p) norm of u dot grad g(su) is <=sqrt(8/(1-s²)) sqrt(E_rad(g)). Minkowski in the segment integral and integral_r^1 (1-s²)^-1/2 ds<=2 sqrt(delta) imply
    ||g-g(r .)||²_(L2(p)) <=32 delta E_rad(g).           (2)
One can first take the upper integration limit less than one and then use continuity and the finite bound. For functions obtained by smooth sphere averaging as below g is continuous on the closed disk and smooth in its interior; (2) applies by this limiting argument.

Let c be the mean of g under p conditioned on |u|<=r, which has a positive density and is log-concave on that inner disk. Apply (1) there. The pushforward comparison and 1-r²>=delta give
    E_p |g(r u)-c|² <=8 int_(|u|<=r) |g(u)-c|² p(du)
                    <=192 E_rad(g)/delta.
Use c as a candidate constant for Var_p(g) and twice the sum of the two squared terms. Since delta<=1/2,
    Var_p(g)<= (64 delta+384/delta) E_rad(g)
             <=400 E_rad(g)/delta.                    (3)
This is a weighted Poincare inequality with only polynomial dependence on the disk log-Lipschitz constant, despite the radial degeneracy. No globally uniform density-ratio bound is used.

## 3. Round-sphere marginal Poincare inequality

For a smooth test f(q) define g(u)=E_omega f(u,sqrt(1-|u|²)omega). Variance decomposes into E_p Var_omega f + Var_p g. The round metric is block diagonal in u and theta as in section1, and its inverse radial metric is I-uu^T. By differentiation on the open disk and Jensen, E_rad(g) is at most the integral of the radial part of the actual spherical gradient energy of f. Conditional angular variance is at most int |partial_theta f|² dtheta/(2pi) by the elementary circle Poincare inequality (Fourier modes). Since angular gradient energy on the sphere equals |partial_theta f|²/(1-|u|²), this variance is at most the integrated angular gradient energy. Both estimates hold ignoring the measure-zero boundary; smoothness of f on S^3 ensures integrability, and the averaged g is continuous there. Combining the separate energy parts and (3), with 400/delta>=1, yields
    Var_(pi_q)(f)<= C_beta int |grad_(S^3) f|² d pi_q,
    C_beta=800(1+5 beta+(5/4) beta²).                  (4)
The other marginal pi_v satisfies the same estimate. This is a true all-exterior estimate on the actual marginal after integrating one link of the pair, not the conditional single-link tilted Poincare inequality of Stage41. The constants are deliberately conservative.

## 4. Actual two-link conditional maximal correlation

Let Tf(q)=E_pi[f(v)|q]. For bounded smooth f(v), differentiating the exact normalized integral in a unit tangent direction w at q gives
    D_w Tf(q)=beta Cov_(pi(v|q))(f(v), w dot v).
The score w dot v has variance <=1 (its absolute value is <=1). By directional Cauchy-Schwarz, and duality of the gradient norm,
    |grad Tf(q)|²<=beta² Var(f(v)|q)
for real f. For complex f use real and imaginary parts and sum; the same bound follows. Apply (4) and total variance:
    Var(Tf) <= C_beta beta² [Var(f)-Var(Tf)].
Let z=C_beta beta². Then the exact conditional maximal correlation rho between the two raw links at fixed arbitrary exterior satisfies
    rho²<=z/(1+z).                                     (5)
This holds for all L² functions by density and the contraction of conditional expectation. No derivative assumption on the test observable remains. At beta=0 the exact rho is zero. The result is a uniform all-exterior bound with 1-rho >=1/[2(1+z)] of order beta^-4 for growing beta. The bound (5) may be much weaker than the true gap for a particular exterior, and does not identify its exact large-beta asymptotics. It is stronger in scaling than the exponential cross-odds lower of Stage34 for a single interacting face.

On centered joint L²(pi), let E_q and E_v be the two conditional projections onto q and v. Their centered ranges have cross norm <=rho. The sum of projections has norm <=1+rho by the direct-sum range argument of Stages26,165. Thus the rate-one sum of the two single-link heatbath deficits has gap
    gamma_pair >=1-rho>=1/[2(1+800 beta²(1+5 beta+(5/4) beta²))].       (6)
For equal-probability random-scan updates its normalized deficit gap is at least half the right side. The estimate applies uniformly to every pair of interacting links of the original Wilson law at arbitrary fixed exterior, including rare frustrated exteriors. It includes the conditional gauge-invariant tests, without requiring that this larger conditional function space coincide with the physical Hilbert space.

## 5. Relation to the unresolved spatial collective estimate

Stage177's all-beta time-cylinder lower has a spatially extensive exponential factor. Equations (4)-(6) give a genuinely polynomial weak-coupling bound for a smaller exact local conditional block without that extensive cost. However no inference of a volume-uniform lower for a sum of all projections follows from the individual two-link gaps. For example the ordinary pair-angle anticommutator criterion of Stage42 needs a sum of angle bounds <1 over neighbors; the upper rho in (5) tends to one as beta->infinity, and does not meet it. The fixed-exterior finite-size limitations of Stages94–96 likewise are not resolved by a polynomial two-link estimate. We have not proved a polynomial gap for arbitrary large spatial boxes or for the exact retained marginal, whose induced terms can involve many links. The proposed spatial tube approach does not yet close that collective comparison.

This result identifies a non-exponential local input using a true probability marginal, rather than a new sufficient criterion with an assumed local gap. It is not enough to establish the required collective gamma(a)>=c a² in Stage176. In particular no physical gap lower uniform in spatial volume, independent cutoff law, or continuum reconstruction is proved. All global Stage153 gates remain open. Next investigate whether the disk concavity or the two-link conditional comparison extends to larger gauge-invariant blocks with controlled collective mixing; no claim that arbitrary multivariate marginal projections remain log-concave. Independent analytic review required; no novelty or formal verification claim.

## 6. Implementation

continuum-pair-polynomial-gap.mjs computes exact rational outward budgets for (4)-(6). It checks the decreasing normalizer coefficient ratios and covariance sign on finite truncated distributions (diagnostics only; the infinite series proof is section1), the periodic unique shared-face incidence, and the constants in the disk comparison. No numerical Wilson integration, actual pair eigenvalue computation or independent verification of the analytic proof.
