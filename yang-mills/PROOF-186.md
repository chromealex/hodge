# Stage 186 — adaptive horizontal posterior directions via Gaussian divergence

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, exact stationary pair and Gaussian augmentation of Stages183–185. Prove a state-weighted covariance inequality for smooth FIELD-DEPENDENT directions using Gaussian divergence, without assuming the physical state has low energy. Establish an exponential weighted version for bounded-dependency vector fields and apply it to explicit horizontal, gauge-covariant collective plaquette and radial directions. Obtain an energy-relative directional derivative estimate with logarithmic loss. These are not a simultaneous bound for arbitrary adaptive horizontal directions or a collective weighted Poincare inequality. Independent analytic review required.

## 1. Exact adaptive Stein bound, including arbitrary endpoint-state weights

Retain the actual Stage183 augmentation xi=sqrt(beta)(U+V)+G, G standard Gaussian independent of the whole true stationary pair. Conditional on xi, U,V are independent with the same actual posterior pi_xi, C(xi)=Cov_pi(U,U). The original physical operator P=J*J and q(f)=<f,(I-P)f>=E|f(U)-Jf(xi)|^2 for physical f. Nothing in the augmentation replaces the actual b=w h.

Let v(xi) be a real smooth ambient vector field. At each finite spatial geometry assume it and its first two derivatives are bounded, or that the following Gaussian integrations by parts are justified by approximation; the explicit applications below have bounded smooth derivatives. Its divergence is the ordinary ambient divergence. Put
    D_v = v(xi) dot G - div v(xi).
At fixed U,V, xi is a deterministic shift of G. Gaussian integration by parts gives E_G D_v=0 and the exact divergence isometry
    E_G D_v^2 = E_G [|v(xi)|^2 + sum_(i,j) (partial_i v_j)(partial_j v_i)].
For a direct proof use E_G[D_v H]=E_G[v dot grad H]. Write partial_j D_v=v_j+D_(partial_j v), with the latter defined by the same divergence formula for the vector field partial_j v. Apply integration by parts again with H=v_j, then sum j. In particular
    E_G D_v^2 <= K_v := sup_xi (|v|^2 + ||Dv||_HS^2).
This is uniform in the fixed endpoints and contains no explicit factor equal to the full spatial volume. The matrix term in the isometry is tr((Dv)^2), not necessarily the squared Hilbert-Schmidt norm; the latter is an upper bound by Cauchy-Schwarz.

At fixed xi AND U, v and its divergence are fixed and G=xi-sqrt(beta)(U+V). The conditional independence of V from U given xi gives the crucial exact identity
    Var(D_v | xi,U)=beta v(xi)^T C(xi) v(xi).             (1)
In contrast Var(D_v|xi)=2 beta v^T C v. The use of conditioning on ONE endpoint allows arbitrary weights depending on that endpoint without estimating their correlations with the adaptive direction. For every physical f in L2(mu),
    beta E[|f(U)|^2 v^T C v]
      <= E[|f(U)|^2 D_v^2]
      <= K_v ||f||^2.                                  (2)
The first inequality is conditional variance minimization at fixed xi,U; the second is the fixed-U,V Gaussian isometry and then integration over the actual pair. The same holds for V. By conditional Jensen |Jf|^2<=E[|f(U)|^2|xi], it holds with |Jf|^2 in place of the endpoint weight. No gauge averaging of a field-dependent direction, rare-state assumption, or energy-band cutoff is used. Even the raw L2 bound holds; restricting to invariant f yields the physical assertion. For a smooth field-dependent orthonormal frame of rank r, summing (2) bounds the weighted trace of its compressed covariance by the sum of the K_v divided by beta. This is conditional on a uniform derivative budget for the frame. It is not a bound for an arbitrary measurable frame selected from covariance eigenvectors.

## 2. Exponential state-weighted control for bounded-dependency fields

Use block coordinates indexed by raw spatial links e, each block in R^4. Suppose v_e(xi) depends only on xi in a predetermined set N_e containing e. Suppose there are deterministic weights w_e>=0 with sum_e w_e^2<=1 and a constant d>=0 such that everywhere
    |v_e|<=w_e,   |div_e v_e|<=d w_e.
Here div_e differentiates just the four coordinates at e. Assume the graph joining e,f when N_e intersects N_f has a coloring into k>=1 colors. No independence of the actual latent fields is assumed. The local smoothness assumptions in section1 suffice for the integrations below.

At fixed endpoints the Gaussian noises G_e are independent. If w_e>0, put
    X_e=(v_e(xi) dot G_e-div_e v_e(xi))/w_e.
Then E_G X_e=0 by integration by parts in G_e alone (even given all other noise blocks), and |X_e|<=|G_e|+d. Terms with w_e=0 vanish. Within a color the X_e are independent conditional on the endpoints because their Gaussian dependence sets are disjoint.

Here is an elementary dimension-independent sub-Gaussian bound on each X_e, uniform in the fixed endpoints. Let X'_e be an independent copy at those endpoints, with independent noise. For B=128(1+d²),
    E_G exp((X_e-X'_e)^2/B)
       <= (1-6/B)^(-4) exp(12 d²/B)
       <= (16/15)^4 (32/29) <2.
Indeed |X_e-X'_e|<=|G_e|+|G'_e|+2d, square it using the factor-three Cauchy-Schwarz inequality, and use the exact chi-square moment of two independent four-dimensional Gaussian blocks. The last bound uses 6/B<=1/16, 12d²/B<=3/32, and exp(u)<=1/(1-u) for 0<=u<1. Hence E|X_e-X'_e|^(2j)<=2 j! B^j for j>=1. The difference has symmetric law. Centering, Jensen in the independent copy and the series of cosh give for every real t
    E exp(t X_e) <= E exp(t(X_e-X'_e))
       <= 1+2 sum_(j>=1) j! (B t²)^j/(2j)!
       <= 1+2(exp(B t²)-1) <= exp(2 B t²).
All expectations exist by the displayed square-exponential bound. The constants are intentionally conservative.

Let S_c be the sum of w_e X_e in color c. Conditional independence within colors and Holder across colors (no independence across colors) yield
    E_G exp(t D_v) = E_G exp(t sum_c S_c)
        <= product_c (E_G exp(k t S_c))^(1/k)
        <= exp(2 B k t² sum_e w_e²) <= exp(2 B k t²).
An independent standard one-dimensional normal Z satisfies exp(s D_v²)=E_Z exp(sqrt(2s) Z D_v). Positivity and the preceding mgf bound thus give
    E_G exp(s D_v²) <= (1-8 B k s)^(-1/2), 0<=s<1/(8 B k).
In particular with L=16 B k, E_G exp(D_v²/L)<=sqrt(2), uniformly at every fixed pair of endpoints.

Use (1) and conditional Jensen, at fixed xi,U:
    exp(beta v^T C v/L) <= E[exp(D_v²/L)|xi,U].
Multiply by |f(U)|² and integrate. Then the preceding fixed-endpoint Gaussian estimate gives the ACTUAL all-state bound
    E[|f(U)|² exp(beta v^T C v/L)] <= sqrt(2) ||f||².    (3)
The identical estimate holds for V and for the latent state weight |Jf(xi)|². It holds without a physical energy assumption, because the estimate is uniform conditional on the entire original U,V pair. In particular the weighted mass of the event v^T C v>=eta is at most
    min(1,sqrt(2) exp(-beta eta/L)) ||f||².              (4)
This is a genuinely adaptive direction, not a deterministic rank-r subspace selected before the latent field. It does require the declared bounded-dependency structure and uniform local bounds. The rate is uniform in support size for fixed d,k. For a normalized adaptive direction v/|v|, the same bound applies on |v|>=c>0 with eta replaced by c² eta. There is no estimate on the complement of that event.

## 3. Actual horizontal collective directions on the Wilson lattice

Write a(x)=x/sqrt(1+|x|²) for x in R^4, interpreted as a possibly nonunit quaternion. This smooth map is equivariant under left/right multiplication by unit quaternions, and |a|<=1, ||Da||_op<=1. Its divergence is (4+3|x|²)/(1+|x|²)^(3/2)<=4. Its vector Laplacian is
    Delta a(x)=-(6+3|x|²)x/(1+|x|²)^(5/2),
so |Delta a|<=6. These follow by differentiating the displayed radial formula. All fixed finite-order derivatives needed above are bounded.

A first example is v_e=w_e a(xi_e), with real deterministic weights, sum w_e²<=1 (use absolute values in the local bounds). It is gauge covariant and horizontal: any infinitesimal spatial gauge acts orthogonally at each ambient link, so its orbit tangent there is perpendicular to xi_e. The total inner product with v is zero. This radial field has d=4, k=1, and (3)-(4) apply even for weights spread over the entire lattice.

There is also a nonradial and genuinely plaquette-dependent horizontal example. For every positive spatial plaquette p define the smooth function
    F_p(xi)=Re(a_(e1) a_(e2) conjugate(a_(e3)) conjugate(a_(e4))),
with the standard oriented plaquette factors. Conjugation is used for the opposite orientation of the possibly nonunit a, NOT a quaternion inverse. The product transforms by conjugation at its base vertex, and F_p is gauge invariant. Let b_p be arbitrary deterministic real coefficients with sum_p b_p²<=1 and put
    F=(1/4) sum_p b_p F_p,       v=grad F.
Because F is invariant and the vertex gauge action is orthogonal, its gradient is gauge covariant and perpendicular to every orbit tangent. At a generic configuration it need not be radial link by link. Each plaquette uses its four distinct link variables once. Multilinearity, |a|<=1, ||Da||<=1 and the Laplacian bound imply
    |v_e|<=w_e=(1/4) sum_(p incident e)|b_p|,
    |div_e v_e|=|Delta_e F|<=6 w_e.
There are four spatial incident plaquettes per spatial link, each with four links; Cauchy-Schwarz followed by incidence counting gives
    sum_e w_e² <= (1/16) 4 sum_e sum_(p incident e) b_p²
                 =sum_p b_p² <=1.
The dependence set N_e consists of e and the other links in its incident spatial faces, so |N_e|<=13 and f in N_e iff e in N_f. Its overlap conflict degree is at most 13²-1=168 (take the union of N_j over j in N_e). A greedy coloring uses k<=169. Hence (3)-(4) apply to this ACTUAL horizontal adaptive collective vector field, with d=6,k=169, L=16*128*37*169=12806144, independent of spatial volume, beta, or the number of nonzero b_p. This constant is not optimized. The b_p can describe a delocalized spatial wave, but their values must be fixed in advance. No identification of F with a continuum renormalized field is asserted.

## 4. Energy-controlled horizontal response with logarithmic loss

For any physical f, g=Jf is smooth locally in xi (or approximate in the weighted form of Stage183). By normalized posterior differentiation and covariance Cauchy-Schwarz,
    |v dot grad g|² <= beta v^T C v Var_pi(f).
Put Y=beta v^T C v, q=q(f)=E_nu Var_pi(f), and M_f=||f||². Conditional variance is nonnegative and <=E[|f(U)|²|xi]. Equation (3) therefore implies
    int exp(Y/L) Var_pi(f) dnu <= sqrt(2) M_f.
If q>0, apply Jensen to the probability density Var_pi(f)/q:
    exp( int Y Var_pi(f) dnu/(L q)) <= sqrt(2) M_f/q.
Consequently
    int |v dot grad Jf|² dnu
         <= L q(f) log(sqrt(2) M_f/q(f))
         <= L q(f) log(e M_f/q(f)).                   (5)
For q=0 the bound is zero, by the pointwise derivative inequality; interpret x log(1/x) as zero at zero. Complex f uses the modulus-squared covariance inequality. The derivative formula for bounded f extends to L2 by truncation, local positivity of the latent density and the Stage183 closed weighted form, or directly by differentiating the compact posterior integral at each finite xi (its density relative to mu is bounded locally). Thus (5) holds for all physical f, not just polynomial observables.

For a normalized physical energy band H_phys<=E, q(f)<=min(1,aE)=epsilon. The function x log(e/x) is increasing on [0,1]. We obtain the uniform estimate
    int |v dot grad Jf|² dnu <= L epsilon log(e/epsilon).
It vanishes as aE->0 for fixed d,k, with no volume dependence and no assumed physical spectral gap. This controls actual adaptive horizontal directional sensitivity of arbitrary physical states, rather than a fixed component of an unweighted covariance matrix. No lower bound on the total directional sensitivity follows; a collective near-vacuum excitation could remain insensitive to all the specified local gradients.

## 5. What remains

The precise unresolved Stage183 weighted Poincare inequality concerns the entire horizontal gradient and all collective invariant functions. The current result controls arbitrary state weights in any one regular adaptive direction, and exponential tails and physical response for a class of bounded-dependency fields. It is not simultaneous uniform control over that class after choosing b_p in response to xi, nor completeness with respect to the full horizontal tangent space. In particular the supremum of v^T C v over a field-dependent family cannot be bounded by (4) without a complexity or regularity argument. A winding holonomy or another extended gauge-invariant function need not be generated with a uniform lower norm by the specified local plaquette gradients. Even a complete bound on C from above would not by itself establish the collective variance inequality.

No independent bound on the centered Stage169 window correlation, the weak-coupling Stage176 heatbath gap, or the required weighted Poincare constant of Stage183 has been proved. All Stage153 global gates remain open, including the independent physical cutoff relation, continuum existence/reconstruction, and extension beyond SU(2). Next investigate a quantitative collective completeness or a variance estimate on the actual neutral measure; further improving L alone would not resolve the missing lower. No novelty or formal proof verification claim. Independent analytic review required.

## 6. Implementation

continuum-adaptive-horizontal-stein.mjs evaluates exact rational outward budgets for (3)-(5). For (4) use sqrt(2)<=2 and exp(-x)<=2^-floor(x); materialization cap 4096 weakens the upper only. For the band response use log(e/epsilon)<=1+ceil(log2(1/epsilon)) for 0<epsilon<=1; at zero use zero. Diagnostics check the Gaussian divergence identity on finite linear fields by exact Wick moments, the endpoint-conditioned variance identity on a finite rational independent-copy model, the radial derivative inequalities, periodic plaquette incidence and dependency coloring. These are algebraic checks, not numerical Wilson integration, actual adaptive covariance computation or independent proof verification.
