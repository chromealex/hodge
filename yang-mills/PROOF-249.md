# Stage 249 — polynomial conditional two-slice contraction via the log-concave quaternion projection

Baseline cab8c9b931fc38282f5b1f9da5958aae184013b8. Actual isotropic finite spatial SU(2) Wilson theory on spatial tori with periods >=4, beta>=0, stationary restored Euclidean path. Seek an independent dynamical estimate after Stage248 rather than another algebraic exchange identity. Prove a polynomial, all-exterior maximal-correlation deficit for a coupled pair of SU(2) variables with arbitrary linear external fields of Wilson size. Apply it by exact conditional tensorization to an extensive family of private spatial links on TWO consecutive interior time slices. This improves the exponential-in-beta conditional cost of Stage35 for this fixed four-slice setting and transfers global antisymmetry to an exterior missing those links at both middle slices. It does NOT control the collective dynamics of the remaining exterior, prove the actual physical scale or prove a mass gap. Independent review and priority review open.

## 1. Exact quaternion pair and the log-concave disk

Let u,v be unit quaternions in S^3 with probability relative to normalized product Haar proportional to
    exp(A dot u + B dot v + beta u dot v),
where A,B in R^4 are arbitrary fixed real fields and beta>=0. Orthogonal coupling u dot O v is reduced to this form by rotating one quaternion coordinate; its field norm is unchanged. No alignment, small-defect chart, or strong-field lower is imposed. The individual conditional laws are tilted Haar, but their marginals need not be tilted Haar.

Put z(H)=int exp(H q_0) dHaar(q)=2 I_1(H)/H, with z(0)=1. The equality follows from the S^3 scalar density, or its elementary moments. By the classical Bessel product (NIST DLMF 10.21.15, J_1 at imaginary argument),
    z(sqrt(t))=prod_(k>=1)(1+t/j_(1,k)^2), t>=0.
The product converges locally uniformly, and its logarithm is concave in t>=0 since each log(1+t/j^2) is concave and their finite sums converge to it. This is the same classical product input used in Stage227, not a novelty claim.

Integrating v gives the exact u marginal proportional to
    exp(A dot u) z(|B+beta u|) dHaar(u).
Choose a real two-plane containing A and B, extending their span arbitrarily if its dimension is smaller. In orthonormal coordinates write u=(x,sqrt(1-|x|^2) omega), where x in the open unit disk D of R^2 and omega in S^1. Normalized S^3 Haar disintegrates into uniform disk probability and independent uniform circle: for example normalize four independent standard real Gaussians, group into two 2-vectors, and use that the ratio of one chi-square(2) to their sum is uniform on [0,1], with independent angles. The poles of these coordinates are Haar-null.

The marginal disk density with respect to Lebesgue is proportional to exp(F(x)), where
    F(x)=A dot x + log z(sqrt(|B|^2+beta^2+2 beta B dot x)).
The argument of the squared root is nonnegative on the closed disk. By the Bessel product, F is concave, so the disk marginal is log-concave even for frustrated or opposing A,B. Its log-density is Lipschitz with constant
    L=|A|+beta |B|/3.                                      (1)
To see this, for H>0 the tilted scalar mean m(H) satisfies 3m(H)=H E(1-q_0^2) by integration by parts in the scalar Haar density, as in Stage220. Thus 0<=m(H)/H<=1/3, and d/dt log z(sqrt(t))=m(sqrt(t))/(2 sqrt(t))<=1/6, including t=0 by continuity. The chain rule gives (1). The circle variable stays uniform independently of x. This reduction is exact in finite dimensions; no asymptotic approximation to the actual law is used.

## 2. A weighted disk inequality accounting for the round metric

We need the Poincare inequality in the ROUND S^3 gradient, not in an unweighted Euclidean disk gradient. Let mu_D(dx)=rho(x) dx be the normalized log-concave disk density from section 1. Its log Lipschitz constant is at most L. Define
    epsilon=1/[4(1+L)], s=1-epsilon,
    E_w(g)=int_D (1-|x|^2)|grad g(x)|^2 dmu_D(x).
For a locally smooth function g on the open disk with the stated integrals finite, we show
    Var_(mu_D)(g)<=128(1+L) E_w(g).                       (2)
We give the argument for the bounded, smooth-in-the-interior functions needed below, including conditional averages of smooth sphere functions; the energy estimates remain valid if the derivative grows near the disk boundary.

First, the radial rescaling estimate is
    int_D |g(x)-g(sx)|^2 rho(x) dx <=16 epsilon E_w(g).
Indeed integrate the derivative along t x, s<=t<=1, and apply weighted Cauchy-Schwarz with weights (1-t)^(-1/2) and (1-t)^(1/2). Since |x|<=1, the result is bounded pointwise by
    2 sqrt(epsilon) int_s^1 (1-t)^(1/2)|grad g(tx)|^2 dt.
Integrate in x. With y=t x, the Jacobian factor t^-2 is <=4 and rho(y/t)/rho(y)<=exp(L epsilon)<=2 on |y|<t, since |y/t-y|<=1-t<=epsilon. Thus the integrated expression is at most
    16 sqrt(epsilon) int_D rho(y)|grad g(y)|^2
             [int_(max(s,|y|))^1 (1-t)^(1/2) dt] dy.
The bracket equals (2/3)[1-max(s,|y|)]^(3/2), at most (2/3) sqrt(epsilon)(1-|y|^2). This proves the claimed conservative radial bound. All integrands are nonnegative in this estimate, so the changes of integration order are valid; points on the outer circle are null.

Next take c to be the mu_D mean of g conditioned to the disk D_s of radius s. That conditioned probability is log-concave on the convex disk. We use the established weighted convex-domain Poincare inequality of Ferone, Nitsch and Trombetti, A remark on optimal weighted Poincare inequalities for convex domains, Rend. Lincei Mat. Appl. 23 (2012), 467–475, Theorem 1.1 at p=2, DOI 10.4171/RLM/640, arXiv:1207.0680. Its squared constant is at most diameter^2/pi^2. In particular it is <=1 on D_s. Here the density is positive and smooth on the smaller closed disk, and the theorem applies directly to the restriction. Consequently
    int_(D_s)|g(y)-c|^2 rho(y)dy
       <= int_(D_s)|grad g(y)|^2 rho(y)dy.
Using the same density/Jacobian comparison under y=sx, and 1-|y|^2>=1-s^2>=epsilon on D_s, we obtain
    int_D |g(sx)-c|^2 rho(x)dx <= (8/epsilon) E_w(g).
Combine with the radial estimate by |a+b|^2<=2|a|^2+2|b|^2 and minimize over constants:
    Var_(mu_D)(g) <=(32 epsilon+16/epsilon) E_w(g)
                    <=32/epsilon E_w(g).
This is (2). The proof does not discard the entire outer shell or assume that its probability is small. The bound is intentionally conservative and not asserted sharp.

For a smooth function G on S^3 written in the above disk-circle coordinates, let g(x)=E_omega G(x,omega). The round metric has horizontal inverse I-x x^T and angular inverse (1-|x|^2)^(-1). Indeed the map (x,theta)->(x,sqrt(1-|x|^2)(cos theta,sin theta)) gives horizontal metric I+x x^T/(1-|x|^2), no mixed angular-horizontal terms, and angular metric 1-|x|^2. Therefore
    |grad_(S^3) G|^2 =
       (grad_x G)^* (I-x x^T) grad_x G
                       + |partial_theta G|^2/(1-|x|^2).
The circle has variance bound by the mean square angular derivative, from its integer Fourier eigenvalues. The conditional angular variance term is thus bounded by the integrated angular component of the sphere energy. For g the horizontal matrix is independent of omega, so differentiation on the open disk and Jensen yield
    E_w(g) <= int (grad_x G)^* (I-x x^T) grad_x G dmu_u.
Here I-x x^T >= (1-|x|^2) I. Apply (2) to the second term of the law of total variance. This proves for the actual u marginal
    Var_(mu_u)(G) <= C_P int |grad_(S^3) G|^2 dmu_u,
    C_P=128(1+L).                                       (3)
Smooth functions suffice; the marginal density is smooth strictly positive on the compact sphere at any fixed finite fields, so the inequality extends by ordinary form closure. Complex functions follow by summing real and imaginary parts. No collective spatial Poincare inequality is assumed here.

## 3. Independent polynomial maximal-correlation deficit for the pair

Let G(u)=E[g(v)|u] for any square-integrable function g of v. The v conditional at u is exactly the tilted Haar with field B+beta u. For a real bounded g, differentiate the conditional integral along a unit tangent w at u:
    d_w G=beta Cov(g(v),w dot v | u).
Since |w dot v|<=1, its conditional variance is <=1. By covariance Cauchy-Schwarz, taking the direction of grad G,
    |grad G|^2 <= beta^2 Var(g(v)|u).
For complex g sum the corresponding real and imaginary inequalities. Smoothness of the conditional mean for bounded g follows by differentiating a compact positive normalized integral; all-function results extend by truncation and L2 continuity of conditional expectation.

Combining with (3) and total variance gives
    Var(G) <= D Var(g) - D Var(G),
    D=128 beta^2 (1+|A|+beta |B|/3).
Thus the true maximal correlation rho of the pair obeys
    rho^2 <= D/(1+D),
    1-rho >=1/[2(1+D)].                                (4)
For beta=0 rho=0 and the stated weaker deficit is valid. The norm is for the centered conditional expectation between the ACTUAL distinct u and v marginals; the priors need not be the same and the pair is not assumed to be a reversible Markov operator on one marginal. This estimate uses no cross-odds worst-case exponential bound and no favorable-field event.

In the Wilson application |A|,|B|<=5 beta, so with
    D_beta=128 beta^2 (1+5 beta+(5/3) beta^2)
we have (4) with D_beta uniformly for every exterior. In particular 1-rho is bounded below by a positive constant times (1+beta)^(-4), rather than the exponentially weak 1-tanh(beta) used in Stage35. The inequality is also compatible with the known frustrated pair of Stage232, whose correlation tends to one at weak coupling. It does not assert a beta-independent local deficit and does not apply to arbitrary nonlinear or nonlocal endpoint priors produced by an unrestricted decimation. The special exact LINEAR fields after fixing the exterior are essential.

## 4. Actual two-slice conditional elimination and exchange parity

Fix the actual restored stationary window with spatial slices at times -1,0,1,2, including all intervening temporal links. Let R be any deterministic plaquette-independent family of spatial edges (no elementary spatial face contains two distinct R links). Reveal Z consisting of every variable except R at BOTH times 0 and 1. This includes complete slices at -1 and 2, all temporal links, and the complementary spatial links at 0 and 1, but DOES NOT include a complete neighboring middle slice. For nonempty R both middle slices are incomplete. An extensive example is the family of direction-1 edges with even transverse coordinates on even spatial periods, as in Stage248.

By the original Stage35 density, at fixed Z the unrevealed variables are independent pairs over e in R. Each pair (u_e,v_e) has the exact density
    exp(A_e dot u_e+B_e dot v_e+beta u_e dot O_e v_e)
relative to normalized product Haar, after normalization. The fields A_e,B_e each contain four spatial staples and one fixed outer temporal contribution, hence norms <=5 beta. The orthogonal O_e comes from the fixed central temporal links. The actual endpoint vacuum weights are fixed outside the two middle slices. There is no assumption of independence under the stationary single-slice marginal or any nonlinear effective law. Rotate v_e by O_e to apply (4).

Take two independent restored windows for the two-copy problem, and Z_all their joint revealed exteriors. Conditional on Z_all the two middle slices have a joint law which is a product of the above pairs over both copies. The conditional centered maximal correlation between the free variables at time 0 and at time 1 is at most rho_beta=sqrt(D_beta/(1+D_beta)), irrespective of the number of R edges. Indeed each conditional channel sends constants to constants and centered functions to centered functions, and on a product summand with j nonconstant factors the norm is <=rho_beta^j. The orthogonal decomposition into these summands and density of finite products prove the tensorized bound for all square-integrable functions; it does not factorize the exterior law.

Let P2=P tensor P be the actual normalized positive physical transfer of the independent two copies and f any physical two-copy L2 function. Write f_t=f(X_t^(1),X_t^(2)), q2=<f,(I-P2)f>. At fixed Z_all let v_t be the conditional variance of f_t at t=0,1. The full retained parts of the middle slices are fixed, so the maximal correlation bound applies to these functions even if f is not a product across copies or links. Decomposing the conditional squared increment into conditional mean difference and centered increment gives
    E[|f_0-f_1|^2|Z_all] >= v_0+v_1-2 rho_beta sqrt(v_0 v_1)
                            >=(1-rho_beta)(v_0+v_1).
The actual restored path and Z_all are invariant under reflection t->1-t (temporal links reverse orientation). Hence E v_0=E v_1. The actual stationary two-copy increment has mean square 2 q2. Therefore
    ||f_0-E[f_0|Z_all]||^2 <= q2/(1-rho_beta)
                              <= 2(1+D_beta) q2.       (5)
This is a relative conditional-energy estimate for arbitrary entangled physical functions, with a polynomial coupling cost and no factor proportional to the number of deleted links or total spatial volume. It also holds for a single copy by the same argument. It does not replace the old Stage35 theorem for much longer chains with arbitrary positive forward/backward messages: the present proof concerns exactly two free middle slices with the outer slices fixed.

The exterior conditional expectation commutes with the global exchange of the two restored windows, since their laws are identical and the chosen deterministic geometry is identical. In particular if f is globally antisymmetric, its conditional insertion E[f_0|Z_all] is exactly antisymmetric as a function of Z_all. For a normalized two-copy vector in the tensor product of stationary physical bands [r,1], q2<=1-r^2, so the squared norm retained in the exterior is at least
    [1-2(1+D_beta)(1-r^2)]_+.                           (6)
The same estimate holds in the neutral sector. If an independent physical spacing a with beta^4 a->0 is established and r=exp(-a E) for bounded physical energy E, this residual tends to zero. This condition includes the unproved asymptotically free scale trajectory of Stage17, but no such trajectory is derived here.

One can also perform a corrected innovation exchange in these two-slice fibers. Use conditional marginal disk and circle coordinates from section 1 and, for the second member given the first, the tilted Haar transport of Stage248. The disk marginal has a positive continuous density; a sequential inverse-CDF map of its first coordinate and its second conditional coordinate gives independent uniforms, with the conditional circle uniform. Fixed orthonormal frames can be chosen measurably at each exterior; alternatively work in the canonical complement frame of Stage248 for families admitting that geometry. This is an exact measure factorization of the chosen conditional pairs, not a new local Markov property. In the invariant version the inner swap fixes the exterior, and its odd projection annihilates the exterior conditional mean. Thus its odd norm on f_0 is bounded by the left side of (5). The actual new dynamical estimate is (4)-(5), not the standard conditional quantile construction.

## 5. What has and has not advanced; prior art

Stage248's three-slice estimate conditioned on a complete adjacent slice; here BOTH middle slices have a macroscopic family removed and the energy comparison uses an independently proved contraction of their actual conditional pair law. This is a genuine conditional improvement on the exponential weak-coupling bound. It still reveals the full outer endpoint slices and gives no independent upper below one for their collective physical propagation, nor for the coupled retained fields. A further exact elimination changes the local pair factors and may introduce non-linear fields or correlated messages, so (4) cannot simply be iterated on a guessed effective law.

Known mathematical inputs: the Bessel canonical product in NIST DLMF 10.21.15 (https://dlmf.nist.gov/10.21.E15), and the established log-concave weighted Poincare theorem of Ferone, Nitsch and Trombetti (https://doi.org/10.4171/RLM/640, Theorem 1.1). The latter's theorem statement was checked in the accessible text and the Bessel product in DLMF on 2026-12-09; neither is an original contribution. Standard covariance differentiation, projection and tensorization are also not original. Candidate increment: the exact disk representation combined with the round-metric weighted estimate (2)-(3), the polynomial arbitrary-linear-exterior pair bound (4), and the actual four-slice conditional elimination (5)-(6) at Wilson field sizes. Limited related-work search only; no exhaustive prior-art comparison or originality claim.

Next acceptance target: an independent collective estimate for the actual retained law after this conditional elimination, including its non-linear intergroup interactions and the neutral sector. Do not iterate elementary conditional bounds as a substitute for that theorem. The six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review, or mass-gap theorem claimed. The derivation and inherited Stage35 path construction require independent review.
