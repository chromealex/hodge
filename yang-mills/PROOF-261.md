# Stage 261 — coherent four-edge integration by parts and positive averaged staple-dispersion correction

Baseline 4143aeebbe4635d997249e8966edd9c9af554843. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored Euclidean path, spatial periods divisible by four, beta>=8 and bounded inherited entropy B_ent<=B0. In response to Stage260, determine the sign of its scalar conditional multiplier correction after averaging in the actual vacuum and with the squared amplitude of any sufficiently low physical band state. Establish a new coherent four-edge integration-by-parts lower on original plaquette defects, including a weighted version. Combine this with the exact six-staple conditional energy identity to show that the dispersion correction dominates the thermal attenuation in those averaged weights. This is not the sign of the signed off-diagonal matrix element in the determinant transport, and is not a mass-gap estimate. Independent correctness and priority reviews open.

## 1. A four-edge coherent variation of one original plaquette

Use the restored stationary finite-window law of Stage35 on a window containing a prescribed original spacetime elementary face p. Extend the window so that every spatial link of p is strictly interior in time. Its four oriented link variables q_1,...,q_4 are distinct. Negative orientation means the inverse of the positive variable; Haar on that coordinate is unchanged under inversion. Write Q=q_1 q_2 q_3 q_4 for the based plaquette holonomy, s_p=Re Q and d_p=1-s_p. Let S be the sum of original plaquette defects with coefficient one on interior spatial faces and original temporal faces; boundary-only factors are fixed under the variations below. The outer vacuum factors and spatial half weights are independent of every varied link. The actual density as a function of these variables is proportional to exp(-beta S) relative to product Haar.

For a fixed unit imaginary quaternion X put P_i=q_1...q_(i-1), P_1=I. On the i-th oriented coordinate define the left vector field with generator P_i^(-1) X P_i, and let D_X be the sum of the four fields. In positive-edge coordinates an inverse occurrence simply converts this field to a right-invariant derivative with the appropriate minus sign. Each field has zero divergence with respect to its own Haar variable because its generator depends only on preceding, distinct coordinates, never on its own. Their sum has zero product-Haar divergence. The coefficients are smooth on the compact group.

For each i, D_X q_i=P_i^(-1) X P_i q_i. Differentiating a product of the first i-1 factors, the contributions from its i-1 varied positions are all X P_i. Hence D_X P_i=(i-1) X P_i, and in particular
    D_X(P_i^(-1) X P_i)=0.
The chosen generators are therefore constant ALONG the simultaneous flow, even though they are not constant as functions of the configuration. This also follows from the explicit flow q_i(t)=exp(t P_i(0)^(-1) X P_i(0)) q_i(0), whose prefix products are exp((i-1)t X) P_i(0). It follows exactly that
    D_X Q=4 X Q,      D_X^2 Q=-16 Q.                    (1)
Every individual varied oriented quaternion, and its inverse, has second derivative equal to minus itself along this flow. This is crucial: replacing the adapted fields by independent variations without controlling their coefficient derivatives would not justify the next energy estimate.

On the specified tori, any distinct elementary face shares at most one edge with p; the periods at least four avoid the two-site periodic exceptions. At most twenty other original faces meet the four chosen edges (each of the four edges has five other incident faces). Each such face contains precisely one varying link, possibly in inverse orientation. Its scalar trace therefore has second derivative equal to minus that scalar trace. The chosen face has the factor sixteen in (1). All affected faces have coefficient one, since varied spatial links are interior, and any temporal link has only original temporal incident faces. Thus, pointwise,
    D_X^2 S =16 s_p+sum_(other faces meeting p) s_(p')
               <=36.                                   (2)
There is no small-field approximation, correlation assumption, or dependence on spatial volume in this bound. This is not a claim that the full action has positive Hessian in all directions; only an upper bound is needed.

## 2. A strengthened original plaquette defect lower, including weighted states

Let G>=0 be any integrable random weight of mean one in the original window law, depending only on the complement of the four varied links. Write E_G for expectation with this weight. The following integrations by parts remain valid with G even if it is merely measurable, by holding its variables fixed and integrating the smooth compact four-link fibers. The endpoint vacuum factors are fixed as described above. For a smooth real F of the varied links,
    E_G D_X F = beta E_G(F D_X S),
    beta E_G (D_X S)^2 = E_G D_X^2 S <=36.              (3)
The second equality follows by taking F=D_X S in the first. All integrands are bounded at fixed beta and geometry, so the weighted integrals exist. These identities use the actual stationary finite-window density, not a cyclic temporal-gauge substitute.

Set F_X=Im Q dot X. By (1), D_X F_X=4 Re Q: the imaginary cross product of X with Im Q is perpendicular to X. Weighted Cauchy-Schwarz in (3) gives
    16 (E_G s_p)^2 <=36 beta E_G F_X^2.
Sum over the three imaginary unit basis vectors, using the same weight G for all three. This gives
    beta E_G |Im Q|^2 >= (4/3)(E_G s_p)^2.
Since |Im Q|^2=(1-s_p)(1+s_p)<=2 d_p, we conclude
    beta E_G d_p >= (2/3)(1-E_G d_p)^2.                (4)

This is an exact inequality at finite beta for every such exterior weight. For G=1 it holds on any original spatial or temporal face of the actual stationary path. In particular with the inherited bounded-entropy Stage53 first-moment upper E d_p<=C0/beta, C0=(768 B0+32)/7, it gives
    beta E d_p >= 2/3 - (4 C0)/(3 beta).                (5)
This improves the single-link lower of Stage220, whose asymptotic coefficient was 1/4. It does not assert that 2/3 is sharp or compute the actual plaquette asymptotic. It is an estimate on a microscopic local action, not an independently set physical length or spectral energy.

## 3. Actual band weights at neighboring times

For the specific Stage260 anchor triple in the central spatial slice, use the larger original restored window [-2,2]. Its three private links are at time zero. All six incident original faces of each private link have their spatial edge variables at times -1,0,1. Thus the four-link variation of section 1 for any such face leaves the whole spatial slice at time -2 fixed. Let f be any normalized physical stationary orbit function in the spectral band E_r=1_[r,1](P), 1/2<=r<=1, where P is the actual positive normalized physical transfer. Define
    q=<f,(I-P)f>,   f_j=f(X_j),   G_j=|f_j|^2.
The norm of f_j in path L2 is one. G_-2 is an admissible weight of mean one for every four-edge estimate on the eighteen incident faces, and also for the private single-link conditional integrations used below. In particular no derivative of f is required. The function can be complex, centered or not, and need not be an individual eigenvector.

Here are the weighted upper moments needed to transfer (4). For any of these prescribed original faces p and k=1,2 we have
    E[G_s d_p^k] <= C_k (beta^(-k)+q),  s=-2 or 0.      (6)
The constants depend only on B0,k and the fixed time-window size. To justify this, for spatial p at time t use Stage61's actual band exponential moment for beta d_p, with r>=1/2. Integration of the resulting exponential tail gives E[G_t d_p^k]<=C_k beta^(-k). For a temporal face on a bond with endpoint t use Stage233's symmetric bond-event insertion estimate with repeated-history budget p_u=min(1,exp(C_ent-alpha u)), where C_ent=12 B_ent+1 and alpha=7 beta/64. It gives E[G_t 1_(d_p>=u)]<=p_u+q. Integrate against k u^(k-1) on [0,2] to obtain E[G_t d_p^k]<=C_k beta^(-k)+2^k q. The required probability estimates are inherited results for the actual stationary path and remain subject to independent review. There is no assumption of independence of the various original faces.

Finally transfer from t to s using |f_s|^2<=2|f_t|^2+2|f_s-f_t|^2 and d_p<=2. Stationarity, positivity of P, and the spectral inequality 1-lambda^n<=n(1-lambda) give
    E|f_s-f_t|^2=2<f,(I-P^|s-t|)f><=2 |s-t| q.
All time differences used here are at most three. This proves (6). Inserting its k=1 case into (4) with G=G_-2, and using (1-x)^2>=1-2x for all real x, proves uniformly over these faces
    beta E[G_-2 d_p] >= 2/3-C(beta^(-1)+q).              (7)
Notice the difference between this lower and simply substituting a vacuum defect average for the state-weighted average. The lower is obtained by integration by parts with a weight outside the varied links. The upper uses only the actual inherited band estimates and the physical temporal increment.

## 4. A six-staple energy identity and positive mean of the Stage260 correction

At one of the three private links use the anchored loop coordinate Q and the six original unit-quaternion staples T_l of Stage260, with S_Q=sum_l T_l and Delta=6-|S_Q|. These are functions of the original restored variables; Delta and all staples are independent of the private variables in the corresponding conditional fiber. For the six original incident defects,
    sum_(l=1)^6 d_(p_l)=6-Q dot S_Q.
Their exact conditional expectation over the private variables, with original tilted Haar law, is
    E[sum_l d_(p_l)|Z] = Delta+|S_Q|[1-r(beta |S_Q|)], (8)
where r(H) is the tilted scalar mean, r(0)=0. Here Z can include the enlarged exterior [-2,2] of all three private variables; their original conditional laws remain the same because the added variables do not enter their affected faces. G_-2 is Z-measurable. At zero field the second term is zero, so (8) needs no division by |S_Q|.

For H>=1, Stage260's proved elementary expansion gives H(1-r(H))=3/2+O(H^-1). It also gives a uniform finite upper on H(1-r(H)) on H>=1; for 0<=H<=1 use 0<=r<=1. Since 0<=Delta<=sum_l d_(p_l) pointwise and there are six faces, (6) gives
    E[G_s Delta^k]<=C_k(beta^(-k)+q), k=1,2, s=-2,0.
On |S_Q|>=3 the thermal term beta |S_Q|(1-r(beta|S_Q|)) is 3/2+O(beta^-1); on the complement it is bounded and the G_-2-weighted probability is <=E[G_-2 Delta^2]/9. We conclude
    |E[G_-2 beta |S_Q|(1-r(beta|S_Q|))]-3/2|
         <=C(beta^-1+q).
No field cutoff or unweighted replacement of the true conditional mean has been made.

Multiply (8) by beta G_-2 and average. Using (7) for ALL six faces,
    beta E[G_-2 Delta] >= 5/2-C(beta^-1+q).              (9)
Here the constant 5/2 is 6*(2/3)-3/2. It arises from the enhanced coherent plaquette lower and the exact local thermal contribution, rather than a guessed equipartition of the whole gauge field.

Recall the actual Stage260 correction for the triple of private links,
    V_beta=(beta/72) sum_(i=1)^3 sum_(l<k)
                        |T_(i,l)-T_(i,k)|^2 -3/4
          =(beta/6) sum_i Delta_i
                          -(beta/72) sum_i Delta_i^2 -3/4.            (10)
The second equality is the exact six-vector dispersion identity of Stage260. Using (9) for each private link and the k=2 bound (6) gives
    E[G_-2 V_beta] >= 1/2-C(beta^-1+beta q).              (11)
Indeed the positive leading contribution is (1/6)*3*(5/2)=5/4, and subtracting the thermal 3/4 leaves 1/2. The beta Delta_i^2 term is bounded above by C(beta^-1+beta q). This is an averaged sign on the actual original Wilson path, not a pointwise assertion at every exterior.

To transfer (11) to the central physical slice weight, use the uniform weighted second-moment bound
    E[G_s V_beta^2]<=C(1+beta^2 q), s=-2,0.
It follows from (10), Delta_i^2 moments (6), and 0<=Delta_i<=6 (or the upper on the sum of squared distances). Then
    |E[(G_0-G_-2)V_beta]|
       <= ||f_0-f_-2||_2 (||V_beta f_0||_2+||V_beta f_-2||_2)
       <= C(sqrt(q)+beta q)
       <= C'(beta^-1+beta q),
using 2 sqrt(q)<=beta^-1+beta q. Thus the main actual band-weighted sign estimate is
    E[|f(X_0)|^2 V_beta] >= 1/2-C(beta^-1+beta q).        (12)
It holds for every normalized band superposition under the stated assumptions, uniformly in spatial volume and beta above a sufficient threshold. It holds in particular in the neutral sector. If beta(1-r) tends to zero and B_ent remains bounded, its lower limit is at least 1/2, even if the band has additional light states. For the true stationary vacuum f=1, q=0, we obtain the simpler unconditional estimate
    E V_beta >= 1/2-C/beta.                              (13)
Hence the negative thermal correction is not dominant even after averaging in the actual Wilson vacuum. The constants are conservative; the exact limiting value of E V_beta is not derived.

## 5. What this sign resolves, and what it does not resolve

The preceding result directly answers a restricted version of the Stage260 sign question: for the real multiplication variable V_beta, its expectation against the vacuum or squared amplitudes of sufficiently slow physical states is positive at large beta under bounded inherited entropy. This uses all four edges coherently, not the weaker single-link bound, and requires no approximation of the true vacuum by a Gaussian. In particular a proposed universal negative expectation of this scalar correction on the low band is false.

However the actual Stage260 determinant hierarchy contains the SIGNED pairing E[conj(f_0) V_beta R(Z)], where R is the trilinear detour average. This is neither E[|f_0|^2 V_beta] nor E V_beta times E[conj(f_0) R]. The latter factorization has no justification. Even in the vacuum, the positivity of (13) does not determine the sign of a product with R. Equation (12) also does not determine the sign of the fully nonlinear word-geometry correction or its cumulative effect on the conserved additive-curvature functional of Stage259. The cutoff-scale correction is of order beta^-1 in the multiplier expansion; it is not itself a mass in physical units.

We therefore do not deduce attenuation or amplification of the actual neutral transfer spectrum from (12). A new collective estimate would need to control the correlation of the correction with the signed loop amplitudes, including their evolving geometry, or use a genuinely different spectral mechanism. The present result rules out using negative thermal dominance as an independent closure of the previous leading hierarchy. It supplies no mass-gap lower or counterexample to the Yang-Mills conjecture.

## 6. Provenance and review

Candidate incremental results: (1)-(5), the explicit synchronized four-edge divergence-free variation and enhanced actual plaquette lower; (6)-(13), its application to band-weighted staple-dispersion sign. Haar integration by parts, Cauchy-Schwarz, and scalar tilted-sphere moment identities are standard mathematical tools, and no originality is claimed for them. A limited related-work search on 2026-12-09 found Direct and indirect loop equations in lattice Yang-Mills theory, JHEP 04 (2026) 107, DOI https://doi.org/10.1007/JHEP04(2026)107, whose abstract describes plaquette-cut and subloop-cut constructions for SU(2) loop equations; also Makeenko–Migdal equations for lattice Yang–Mills–Higgs, DOI https://doi.org/10.1515/ans-2023-0226. These establish relevant existing loop-equation frameworks, not priority or absence of the particular inequality here. Only bibliographic and excerpt search was performed, no theorem-by-theorem originality review. Inherited Stages35,53,61,220,233,251,259,260 and the present argument require independent review.

All six continuum gates remain open: independent physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group construction. No numerical Wilson integration, numerical tests, formal verification or independent proof verification were performed. No mass-gap theorem claimed.
