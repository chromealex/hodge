# Stage 193 — signed plaquette Hessian and collective heatbath coercivity on aligned posterior caps

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, two-sided latent spatial conditional law of Stage191. Prove a volume-independent COLLECTIVE conditional diffusion and rate-one heatbath lower on a specified truncated product of aligned spherical caps, using the signed plaquette Hessian rather than the absolute pair-angle criterion of Stage192. Use the actual Stage192 and Stage61 probabilities to control the weight of the excluded part for a prescribed block. This is NOT a gap of the untruncated posterior, the latent path, or the physical transfer. Independent analytic review required.

## 1. Signed nonabelian plaquette Hessian

Fix the two adjacent observations L,R, write H_e=sqrt(beta)(L_e+R_e), and let F be any nonempty deterministic set of free spatial links, all other links fixed. The exact conditional negative log density (up to a constant) is
    V(U)=beta sum_(p touching F) (1-Re U_p) - sum_(e in F) H_e dot U_e.
All metrics below are round unit S^3 metrics, with product counting norm. No independence of the free links is assumed.

Along a product geodesic let a_i be the imaginary quaternion generators of the oriented free factors in one plaquette, transported to its base by the preceding initial unit factors; fixed factors have a_i=0. Inversion of a geodesic factor changes its generator by an orthogonal transformation and sign, so |a_i| is exactly the corresponding link speed. At the point in question, the plaquette path equals prod_i exp(t a_i) P, where P is its initial holonomy. Quaternion multiplication gives a_i a_j=-a_i dot a_j+a_i cross a_j. Consequently
    d²/dt² (1-Re P(t))|0
      = Re(P) |sum_i a_i|² - 2 Re[(sum_(i<j) a_i cross a_j) P].
This is an exact signed second-variation identity, not a quadratic small-field approximation. The first term is nonnegative if Re P>=0. The remaining term in absolute value is <=2 |Im P| sum_(i<j)|a_i||a_j| <=3 |Im P| sum_i |a_i|². Thus, whenever every touched face satisfies |P-I|<=c<=1, its contribution is bounded below by -3c sum_(e in p intersect F)|v_e|². Each spatial link occurs in four spatial plaquettes, so the complete defect Hessian is bounded below by -12c times the identity on the free product. Notice the difference from a bound on the sum of absolute mixed Hessian entries: the possibly large positive curl-type term has been kept intact.

The external contribution -H_e dot U_e has exact round Hessian (H_e dot U_e) times the unit metric at e, by the geodesic second derivative. Mixed Hessian blocks of V between different free links have norm at most beta per common plaquette (differentiate the multilinear unit product once in each variable). The sum of norms of the off-diagonal blocks in each block row is <=12 beta, by four incident faces times three other links. The same holds for columns by symmetry. Thus the mixed-block quadratic form, in absolute value, is <=12 beta |v|² by the elementary 2|v_e||v_j| inequality.

## 2. A deterministic good environment and a uniformly coercive product domain

Let Z=(L,R,U outside F). At fixed Z require |H_e|>=3 beta for every e in F and define c_e=H_e/|H_e|. Let the reference field U^ref have c_e on F and the fixed original links elsewhere. Call Z good if every plaquette touching F satisfies |U_p^ref-I|<=1/16 as well as the field magnitude condition. Define the product domain
    D_Z = product_(e in F) {U_e : round distance(U_e,c_e)< r}, r=1/64.
For a good Z, consider the exact conditional law pi_Z of the free links restricted and RENORMALIZED on D_Z, denoted pi_Z^cap. The cap has positive Haar and pi_Z measure; no lower bound on that mass is assumed here. Every point in D_Z has touched plaquette chord <=1/16+4r=1/8 by telescoping the unit factors, since chord <= geodesic distance. In particular Re P>=0 and |Im P|<=1/8. Also H_e dot U_e>=3 beta cos(r)>=3 beta(1-r²/2). Section1 gives throughout D_Z
    Hess V >= [3(1-r²/2)-12/8] beta I >= beta I.        (1)
This lower includes every collective angular direction, even though no separate lower on the bare Wilson Hessian or on the physical transfer was used. The auxiliary external field breaks the fixed-field gauge invariance of individual conditional fibers; the entire family is equivariant when the observations and frozen fields transform together. All estimates hold for arbitrary functions in each fiber and hence include restrictions of invariant physical tests.

## 3. From convexity on caps to an all-function heatbath lower

We include the argument because a diffusion Poincare lower by itself is not a heatbath lower. Fix any good Z, finite F, and the actual normalized pi=pi_Z^cap. Write
    L_e=-Delta_e+grad_e V dot grad_e, L=sum_e L_e
for positive reversible round diffusion generators with Neumann (reflecting) boundary on each cap. The boundary of a round cap of radius r<pi/2 has nonnegative second fundamental form for the outward normal; the ambient Ricci tensor of each unit S^3 is 2 I. Let u be a finite sum of smooth tensor products satisfying Neumann on each factor. Integration by parts in each coordinate yields
    ||L_e u||² = int [||Hess_ee u||²+
       (Ric_e+Hess_ee V)(grad_e u,grad_e u)] d pi
       + nonnegative boundary term_e.
For e!=j the cross integration by parts gives
    Re <L_e u,L_j u>
       = int [||grad_e grad_j u||²+
                    Hess_ej V(grad_e u,grad_j u)] d pi
for real u (for complex take real parts in the bilinear pairing). For example differentiate L_j u in e, commute the product derivatives, and integrate the resulting L_j grad_e u in j. The Neumann condition in j persists after differentiation in e. No corner boundary terms are produced by these separate factor integrations. Adding these identities gives the product integrated Bochner formula. By (1) and Ricci,
    ||L u||² >= (beta+2) int |grad u|² d pi.            (2)
By the off-diagonal block row bound and nonnegativity of the mixed derivative norms,
    sum_e ||L_e u||² <= ||L u||²+12 beta int |grad u|² d pi
                   <= [1+12 beta/(beta+2)] ||L u||².  (3)
This is where using the joint Hessian instead of summing worst pair angles matters.

For completeness the core and range assertions at this FIXED finite geometry can be justified without a uniform density comparison. The unweighted product Neumann Laplacian A_0 is selfadjoint on product Haar restricted to the caps, with a core of finite linear combinations of products of the smooth single-cap Neumann eigenfunctions. At fixed Z the smooth positive density has finite positive upper and lower bounds on the compact cap closures. The drift grad V dot grad is bounded relative to A_0 with arbitrarily small relative bound, since ||grad u||²_unweighted=<u,A_0 u>_unweighted. The graph-norm closure of L on this core therefore has domain D(A_0). For a sufficiently large positive c, its resolvent exists by the Neumann series for the drift times (A_0+c)^-1 (norm tends to zero as c grows). The operator is symmetric and nonnegative in the weighted space by coordinate integration by parts and the core closure. The existence of this real resolvent and symmetry give selfadjointness there; the weighted and unweighted norms are equivalent at these fixed parameters. Its kernel is constants because zero energy is zero gradient and the product of caps is connected. Consequently the range of L on the core is dense in the centered weighted L2 space. This uses only fixed-parameter equivalence for domains, NOT its constants in any spectral estimate. The Bochner estimate (2) also gives the diffusion gap >=beta+2 by the spectral theorem and core closure.

For an arbitrary centered f in L2(pi), let E_e be conditional expectation with all free coordinates except e fixed, in the TRUNCATED law pi. The cap boundaries are product boundaries, so E_e L_e u=0 by the conditional Neumann integration by parts. Hence
    |<f,L u>|²
       = |sum_e <(I-E_e) f,L_e u>|²
       <= [sum_e ||(I-E_e)f||²] sum_e ||L_e u||².
Insert (3) and take the supremum over nonzero L u in the dense centered range. This proves the collective all-function inequality
    Var_pi(f) <= [1+12 beta/(beta+2)] sum_e E_pi Var_pi(f|outside e).
In particular the unnormalized rate-one heatbath sum on the exact cap-restricted conditional law satisfies
    gamma_cap >= (beta+2)/(13 beta+2) >= 1/13.          (4)
The lower is independent of beta, |F|, and surrounding spatial volume. The updates here draw from the truncated conditional distributions, not the original untruncated single-link heatbath. No lower on the untruncated gap follows just from (4). In particular we do not claim that every external field gives (1), or that ordinary pair-angle estimates would prove (4).

## 4. Actual state-weighted control of failure for a prescribed block

We now relate the sufficient environment and domain to the ACTUAL stationary path of Stage191. This step additionally uses Stage192's temporal tail and Stage61's spatial spectral-band tail, with beta>=8 and spatial periods divisible by four. Let ||f||=1 be any invariant physical state in H_phys<=E, q(f)<=min(1,aE). Let s=1/64. On the exact augmented path,
    H_e/beta=2U_e+U_-,e+U_+,e+(G_-,e+G_+,e)/sqrt(beta).
If |H_e/beta-4 U_e|>s, then by triangle at least one of the two temporal defects is >=s²/18 or the noise norm is >=sqrt(beta) s/3. Stage192 gives for each temporal defect the endpoint-weighted mass <=2p_t+2q, p_t=min(1,4 exp(-beta s²/144)). Conditional on the original entire path the sum of the two Gaussian noises is N(0,2 I_4), so its norm tail at that threshold is <=p_g=min(1,4 exp(-beta s²/72)) by its squared norm moment at parameter 1/8. This remains true weighted by |f(U)|², since the noises are independent of the original path. Thus for each free link the failure mass is <=4p_t+4q+p_g.

If |H_e/beta-4U_e|<=s, then |H_e|>3 beta, and
    |c_e-U_e| <= s/2=1/128
by comparing H_e/beta with its normalization and with 4U_e. The round angle is strictly less than 2 times this chord for a nonzero chord in this range, so U_e lies inside the cap of radius 1/64 (zero chord is also interior). Suppose in addition every actual spatial plaquette touching F has chord <=1/32, equivalently defect <=1/2048. Replacing the free links by c_e changes any such plaquette chord by at most 4/128=1/32; hence its reference chord is <=1/16. These sufficient conditions imply simultaneously that the environment Z is good and the actual free field U lies inside D_Z.

Write the Stage61 entropy upper B_ent=1+6 log 2+(1/4) sum_i L_i^-1 log(beta/8) and C_ent=12 B_ent+1, alpha=7 beta/64. The probability weight in the physical band of a specified actual spatial plaquette with defect >=1/2048 is at most
    p_s=min(1,exp(aE+C_ent-alpha/2048)).
This is an inherited estimate with its stated assumptions, not an arbitrary-boundary probability. If m=|F| there are at most 4m touched faces. Union bound, without assuming independent events, gives
    E[1_(Z not good OR U outside D_Z) |f(U)|²]
       <= min(1,m[4p_t+4 min(1,aE)+p_g+4p_s]).        (5)
On bad Z define the event as failure, with no cap restriction. Formula (5) holds for every normalized physical band superposition. It also bounds the mass of bad Z alone under the conditional-mean state weight |E[f(U)|Z]|² by conditional Jensen. The full event includes the actual cap membership and is not Z-measurable, so no such Jensen assertion for that whole event is made. For a prescribed fixed block, (5) tends to zero when beta->infinity, aE->0 and B_ent=o(beta); the constants are conservative. For growing m the actual displayed sum must be checked, in particular the additive m aE loss and entropy. There is NO assertion of a high-probability simultaneous restriction of the entire spatial volume at the physical cutoff. This bound needs independent review of the inherited Stage61 estimate as well as the arguments here.

## 5. What this does and does not settle

The new lower (4) is a genuinely collective conditional heatbath lower for all functions on a specified aligned cap domain, obtained without the degree-times-pair-angle obstruction of Stage192. It is not just the classical identity Hessian or a Gaussian approximation. Formula (5) connects this deterministic theorem with the actual random fields and actual physical low-energy states for prescribed blocks. But (5) is a bound on EXCLUDED MASS, not a small relative bound on excluded conditional heatbath energy, and it has a block-size factor. It does not justify replacing the untruncated posterior by the renormalized cap law in a proof for all physical states. Nor would a gap on each posterior fiber alone prove a gap of the interacting latent path: the conditional means still carry collective information. Both issues remain independent.

A next useful step would be a comparison that repairs cap exits in the actual conditional law or controls the retained latent variance, with the needed physical-scale and volume uniformity. Do not iterate the present probability loss over a growing lattice without such a mechanism. No independent Stage176 collective retained gap, Stage169 finite-physical-time contraction, Stage183 weighted Poincare bound, scale law, continuum construction, all-group extension, novelty claim or formal proof verification is established. All six Stage153 global gates remain open. Independent analytic review required.

## 6. Implementation

continuum-posterior-cap-coercivity.mjs computes exact rational lower bounds from (1)-(4), conservative dyadic upper budgets for (5) using a supplied entropy upper, exact quaternion second-variation algebra at a rational background, periodic face incidence and a two-coordinate Gaussian comparison diagnostic. Materialized exponents above 4096 are capped only in the probability-upper direction. Tests are arithmetic and combinatorial, not actual Wilson integrations, heatbath eigenvalue computations, or independent analytic proof verification.
