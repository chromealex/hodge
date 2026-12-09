# Wilson directional score: volume-free moments, exact saddle cancellation and conditional obstruction

Baseline 4a632c0c9afae2cd165740f184496626ead5edfd, 2026-12-09. Follow TWISTED-FIBRE-TRANSPORTED-WILSON-DENSITY.md. We distinguish the integrated original conditional law, its gauge-invariant marginal, and a pointwise arbitrary-exterior density. This removes a volume loss for directional score moments and gives exact vanishing of the marginal score in negative directions at positive bounded-action stationary saddles. A separate actual exterior construction shows why the old all-exterior pointwise bound cannot be uniformly improved to a volume-free bound for the previously constructed smooth descent directions. No fixed-physical-time escape probability is proved.

## 1. Conditional original measure and a local Hessian bound

Use the signed two-dimensional N-by-N SU(2) fibre with n=N^2, 2n compact spatial links, round product metric, S=sum_p(1-Re Q_p), and the actual restored stationary Wilson path as in the previous density note. Reveal all other original variables z; write rho_0^z for the conditional density relative to product Haar. Its log is a constant plus the sum of original signed incident Wilson plaquette exponents with coupling beta>=0. Outer vacuum factors do not depend on these middle-slice variables. We require ordinary nondegenerate lattice extents so each incident face contains each participating link once, as in the inherited six-face bound.

Let w=(w_e) be any fixed left-trivialized collection of imaginary quaternions, and D the vector field generating left multiplication U_e -> exp(t w_e) U_e, with W^2=sum |w_e|^2. The direction is fixed independently of the random fibre U, although it can depend on the fixed exterior z when proving a conditional statement. D has zero Haar divergence. Along the product geodesic its action on one signed trace is the derivative of a four-factor quaternion product. The second derivative of that trace has magnitude at most (sum_(e in face and varied) |w_e|)^2: the diagonal terms are bounded by |w_e|^2 and the ordered cross terms by 2|w_e||w_f|, because unvaried unit factors and adjoints have norm one. By Cauchy-Schwarz and at most six faces per link,
    |D^2 log rho_0^z| <= 24 beta W^2 =: B.             (1)
This is a pointwise bound uniform in exterior and size. It also bounds the intrinsic Hessian in this direction because the product curve is a geodesic.

## 2. Volume-free directional score moments

Put X=D log rho_0^z and write E_z for expectation in this conditional law (not expectation over the exterior with U fixed). Haar integration by parts gives
    E_z[D f]=-E_z[f X]
for smooth f. In particular E_z X=0 and
    E_z X^2=-E_z D X<=B.
Taking f=X^(2k-1) gives for integers k>=1
    E_z X^(2k)=-(2k-1) E_z[X^(2k-2) D X]
                  <=(2k-1) B E_z X^(2k-2).
Therefore E_z X^(2k)<=(2k-1)!! B^k. A stronger two-sided moment-generating estimate follows directly: let M(t)=E_z exp(t X), then
    M'(t)=-t E_z[(D X) exp(t X)].
For t>=0, M'(t)<=t B M(t), and the same argument applies to -X by replacing D by -D. Since M(0)=1,
    E_z exp(t X)<=exp(B t^2/2) for every real t.        (2)
Consequently for B>0, Pr_z(|X|>=u)<=min(1,2 exp(-u^2/(2B))) for u>0, and for B=0 the score is identically zero by its second moment. For W=1 the root mean square is at most sqrt(24 beta), independent of N, not O(beta N). This is an averaged raw-law estimate, not a pointwise bound at a rare configuration.

The same assertions hold for any mixture of these conditional laws with a mixing measure independent of U in the integral representation rho(U)=int rho_0^z(U) nu(dz). For fixed w independent of z, differentiation under the integral shows D log rho is the posterior mean of X, so Jensen gives (2) and the moments for the marginal. The marginal directional log Hessian obeys
    D^2 log rho = posterior_mean(D X)+posterior_var(X)
                >= -B.                                (3)
In particular this applies to the actual unconditional fibre marginal. One may also condition on the neighboring physical orbit, with the conditional mixing law for z and a fixed w for each such orbit. The same mixture argument then applies for almost every such orbit. Compactness, the explicit uniform raw density/derivative bounds at each finite N,beta and dominated differentiation justify these formulas even if the mixing distribution is only a probability measure. No uniform upper bound for the marginal log Hessian follows from (3).

## 3. Exact score cancellation in every negative direction of a magnetic saddle

For the unconditioned actual fibre marginal, and also the marginal conditional on any neighboring physical orbit for almost every orbit, the density is invariant under all vertex gauges on the fibre. Indeed apply a gauge transformation at the middle-slice fibre vertices and change variables in the integrated exterior; the original measure and the neighboring physical orbit are invariant. The same is true for the conditional push-forward by the independent fibre-only flow Phi_s, since it is gauge equivariant and Haar is gauge invariant. Use the smooth positive representatives provided by the mixture and flow formulas. These invariance assertions are NOT generally true of the fully exterior-conditioned law rho_0^z with z held fixed.

Take a positive bounded-rescaled-action exact saddle U*, at sufficiently large N so all corrected plaquettes have positive real part. In the exact tree gauge the classification gives all links in a common U(1) about an imaginary unit J, and Q_p=exp(alpha J), alpha=m*pi/n in (0,pi/2), m positive odd. Constant gauge rotations exp(theta J) stabilize U* and act on its tangent space by edgewise adjoint rotations. The tangent decomposes orthogonally into neutral directions with w_e parallel J on every edge and charged directions with w_e perpendicular J. Gauge invariance implies the intrinsic Hessian H of S at U* commutes with the stabilizer action. It preserves the neutral space and its orthogonal complement. On neutral tangents the product geodesic stays in the common Abelian subgroup, so
    H[w,w]=cos(alpha) sum_p (sum_(e in boundary p) signed w_e along J)^2>=0.
Hence every negative eigenvector of H is entirely charged. For any smooth gauge-invariant scalar density r, its differential at U* is invariant under the stabilizer. The rotation exp(pi J/2) acts as minus identity on every charged direction, so D_w log r(U*)=0 there. Apply this to the actual smoothed marginal:
    D_w log rho_s(U*)=0 for every w in the negative spectral space of H,
                         every finite s>=0.           (4)
The same result holds for the indicated neighboring-orbit conditional marginal, not for individual revealed exteriors. The exact negative eigenvalue bound of the previous stages therefore supplies at least one such direction with an instability rate bounded below in physical units. The cancellation is independent of beta,N and time, and does not rely on waiting log(beta N) in rescaled flow time. It does not imply a bound on the second derivative of the full smoothed log density. In fact at a fixed saddle the second derivative of a stabilizer-invariant scalar function on a charged plane is symmetry-allowed and may be arbitrarily large or small; the first derivative cancellation cannot constrain it.

## 4. Sharpness of the all-exterior raw pointwise bound for smooth descent directions

The previous all-exterior estimate |D log rho_0^z|<=6 beta sum_e |w_e| is not just a loose use of Cauchy-Schwarz for the smooth delocalized directions used in the saddle construction. We demonstrate this on actual allowed Wilson exteriors, not on abstract product distributions.

Use a stationary magnetic fibre U* as above, and a base lattice with at least three spatial fibres and two distinct neighboring time slices, as in the restored three-slice path. Prescribe the other variables as follows. In the middle time slice choose all base links identity and adjacent compact fibres identical to U* in their raw periodic link coordinates. Then every mixed base/compact plaquette meeting the chosen fibre equals I and contributes zero first derivative under any fibre link tangent. The signed compact plaquette sum is stationary by definition. Choose temporal links between the three slices identity. For every compact edge e of the chosen fibre, in each of the two neighboring time slices prescribe its corresponding link
    V_e=exp((pi/2) w_e/|w_e|) U*_e if w_e!=0,
        U*_e if w_e=0.
There is no constraint requiring those neighboring slice configurations to be flat or mutually related; other raw links may be arbitrary. The magnetic sign is on compact plaquettes, not mixed temporal ones. Both temporal plaquette exponents involving e have scalar trace equal, up to cyclic permutation/inversion, to Re(U_e V_e^(-1)). Thus their derivatives at U* along w_e each equal |w_e|: explicitly Re(exp(t w_e) exp(-(pi/2) w_e/|w_e|))=sin(t |w_e|). Outer vacuum factors remain constant when the middle fibre varies. At this exterior z* the exact conditional score is
    D_w log rho_0^(z*)(U*)=2 beta sum_e |w_e|.         (5)
For each fixed finite lattice the raw fields are admissible and every sufficiently small exterior neighborhood preserves a strictly positive fraction of this derivative by continuity; the original stationary path has strictly positive density on admissible finite configurations (the positive transfer kernel and vacuum give positive weights). No volume-uniform lower bound on the probability of those neighborhoods is asserted. If needed (5) may be read as a supremum over exterior values, or an essential supremum via such neighborhoods.

For the specific negative Rayleigh tangent w of TWISTED-FIBRE-UNIFORM-SADDLE-CURVATURE.md at fixed odd m and sufficiently large N, we have max_e |w_e|<=M_m/N and H[w,w]<=-m*pi/n. Its squared norm is bounded below independently of N: by the exact local Hessian formula in TWISTED-FIBRE-ROBUST-NEGATIVE-CURVATURE.md, Re Q*=cos(alpha)>0, |F*|=sin(alpha), and |B_p|<=3 sum_(e in boundary p)|w_e|^2. Summing faces counts each edge twice, so H[w,w]>=-6 sin(alpha) ||w||^2. Since sin(alpha)<=m*pi/n, the negative Rayleigh inequality implies ||w||^2>=1/6. Hence sum |w_e|>=||w||^2/max |w_e|>=N/(6 M_m). Equation (5) gives a raw score >=beta N/(3 M_m). The same order holds after unit normalization because the total norm is also bounded above. This result is for the constructed negative Rayleigh directions, which need not be exact Hessian eigenvectors. It does not prove a corresponding lower for every negative eigenvector or for the typical exterior. In particular it rules out a uniform O(sqrt(beta)) raw POINTWISE all-exterior score bound for these directions. Averaging over the actual gauge-invariant law, not refining the worst-case triangle inequality, is essential.

## 5. A transported integration-by-parts identity and its limitation

Let T=Phi_s and mu_s=T_*mu_0 for any one of the raw laws above. Transport the fixed raw vector field D by T, denoting the resulting smooth vector field by V_s. For any smooth f, the chain rule and the raw integration-by-parts identity give
    int V_s f dmu_s = -int f (X composed with T^(-1)) dmu_s.
Thus the divergence relative to the transported probability measure (defined by the negative integration-by-parts functional) satisfies
    div_(mu_s) V_s = X composed with T^(-1).
Its moment-generating bound is exactly (2), for all finite s. Equivalently if rho_s is relative to Haar,
    V_s log rho_s + div_Haar V_s = X composed with T^(-1).
This transports a volume-free directional score PLUS divergence bound, not a bound for V_s log rho_s separately. The norm, geometry and Haar divergence of V_s at diffusive time remain uncontrolled. At an exact stationary point an initial negative eigenvector expands under the forward differential, but the preceding identity gives no control at nearby random endpoints or for normalized, adaptively selected directions. Thus neither (2), (4) nor this identity is a conditional anti-concentration estimate for the actual smoothed saddle tubes.

## 6. Prior art, diagnostics and research decision

Haar integration by parts is standard in lattice Schwinger-Dyson identities; see Chatterjee, Frasca, Ghoshal and Groote, Exact Lattice Identities and Continuum-Limit Dyson-Schwinger Equations for Yang-Mills Theory, arXiv:2608.05415 (2026), and Vercauteren, Schwinger-Dyson equations for manifestly gauge invariant correlators, PoS(QCD-TNT-II)049, https://pos.sissa.it/136/049. The conditional score/Hessian decomposition is the standard missing-data or Louis identity; the public search also retrieved https://www.tandfonline.com/doi/full/10.1080/02664763.2024.2383284. The stabilizer argument is an elementary invariance consequence in the classical Yang-Mills Morse-theory setting. No originality claim is made for these general tools. Candidate incremental results are the explicit actual Wilson conditional score moment bound, the exact cancellation for the smoothed gauge-invariant magnetic saddle marginal and the matching-order worst-exterior example for the reconstructed smooth directions. Only public abstracts/indexed excerpts were checked; no exhaustive priority review or independent correctness review.

Diagnostics: 84 numerical moment-recursion checks on smooth circular test densities exp(a cos x+b cos 2x), with a=0,0.1,1,3,10,30,100 and b=0,0.3,1.1, four even moments each, passed. Maximum integration-by-parts residual 4.37e-13. These are toy scalar consistency checks of the general score argument, not lattice Wilson simulations, theorem verification or full repository tests. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md.

The next meaningful question is control of the full transported marginal log density curvature or of a transverse conditional law after physical-time smoothing. The all-exterior pointwise strategy is obstructed by (5); the integrated moment bound cannot simply be conditioned on a rare saddle neighborhood or applied to a field-adapted tangent. Bounded-energy entrance remains unproved. No uniform saddle escape, autonomous propagator control, quantum collective contraction, decompactification or mass gap has been obtained. No numbered milestone or historical gate closure.
