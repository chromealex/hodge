# Frozen covariant diffusion at a fixed physical scale — actual Wilson bounds

Baseline e6dd50e8ec07f10002ea4dda9f79e1fb6e71f882, 2026-12-09.
This follows TWISTED-THICK-TRANSPORT.md and the concurrently added TWISTED-JOINT-WINDINGS.md. The latter already treats nonlinear aggregation after forming thin winding products. Here the different proposed smoothing is heat evolution of an adjoint site field on the ORIGINAL, FIXED spatial gauge connection, for a nonzero physical diffusion time. We derive a quenched lower bound on the entire covariant spatial Laplacian spectrum with high probability, and an inverse-moment bound even on physical near-unit bands. On polynomially sized logarithmically tuned boxes the unrenormalized diffusion collapses in operator norm. This is an actual non-Abelian Wilson estimate, but it does not concern the Hamiltonian of the quantum gauge field. It does NOT prove the mass gap, close a fundamental gate, or cover Wilson gradient flow (which evolves the connection itself).

## 1. Original slice law and the auxiliary covariant Laplacian

Use the actual stationary finite spatial SU(2) Wilson law mu at beta>=0 with spatial periods N_i, i=1,2,3. We may include fixed magnetic plaquette signs in the spatial action (in particular the twist of the previous investigations when both compact directions are spatial); temporal Wilson factors remain untwisted. The positive spatial half weights and the temporal kinetic convolution give the same physical transfer construction as Stages01,27,35. On the restored three-slice path [-1,1], the two true endpoint vacuum factors are independent of every central spatial link. Denote the actual positive normalized physical Markov transfer by P. At fixed finite torus it is a positive selfadjoint contraction. No weak-coupling expansion, uniform bound on the vacuum wavefunction, or gap of P is assumed.

Write V=N_1 N_2 N_3. For each realized spatial link configuration U, let the auxiliary covariant spatial Laplacian L_U on real adjoint site fields psi(x) in R^3 (or its complexification) be specified by the positive quadratic form

    <psi,L_U psi> = sum_(positive spatial links e=(x,y))
                      |psi(x)-Ad_(U_e) psi(y)|^2,
    ||psi||^2 = sum_x |psi(x)|^2.

This is the nearest-neighbor adjoint connection Laplacian in dimensionless lattice units. The adjoint action is rotation of imaginary quaternions. Under a spatial vertex gauge transformation it is orthogonally conjugated by the sitewise rotations, so its eigenvalues and heat/resolvent operator norms are gauge invariant. It is not the ground-state transformed physical transfer or the Yang-Mills Hamiltonian. For physical spacing a the corresponding auxiliary operator is a^(-2) L_U.

We will use positive probability of two nonparallel local holonomy axes, with estimates uniform in every frozen exterior. This supplies a non-Abelian pinning mechanism even though it has no direct interpretation as an energy of a physical excitation.

## 2. Uniform conditional anti-concentration of two anchored plaquettes

Choose a site o and the two positively oriented spatial plaquettes A,B based there in planes (1,2) and (1,3). Leave free the direction-1 links at o+e_2 and o+e_3 respectively, and reveal every other central link, both complete neighboring slices, and temporal links. The free links have distinct transverse coordinates differing in both directions 2 and 3, so cannot occur together in an elementary plaquette. Each occurs exactly once in its own anchor and not in the other. Thus conditional on this exterior the two plaquette quaternions are independent tilted-Haar variables after the orthogonal left/right translations or inversion that map their private links to their respective holonomies. Their field magnitudes are at most 6 beta. This is true with the spatial magnetic signs as well, since these only change the signs of individual unit staples. The same geometry permits any finite collection of these anchor pairs with roots at mutual periodic infinity-distance at least four, provided the pairs and their private variables are distinct; in that case all private links are conditionally independent and each anchor depends on its own private link.

For any tilted Haar variable on unit S^3 with field magnitude H<=6 beta the normalized density is at most
    D_beta=16(1+6 beta)^(3/2).
Indeed choose a mode a_0, including an arbitrary mode at H=0. On its chord cap of radius delta=(1+6 beta)^(-1/2), the log weight is at least H-1/2. Normalized Haar probability of the cap is >=delta^3/8 by Stage18's elementary sphere formula. Comparing the normalizer to the maximum exp(H) gives the upper 8 exp(1/2) delta^(-3)<D_beta. Orthogonal transformations preserve it. This repeats the density estimate of Stage164, not a new special-function result.

Let v=Im A, w=Im B. For 0<eta<=1 one has
    Pr(|v cross w|<=eta | exterior) <= min(1,2 D_beta eta).       (1)
For Haar S^3 the orthogonal projection onto any two-dimensional real plane has uniform probability in the unit disk; equivalently the squared projected radius is uniform on [0,1] by the ratio of two independent chi-square(2) variables. If |v|<=sqrt(eta), the projection onto a fixed two-plane of imaginary coordinates is at most sqrt(eta), giving probability <=D_beta eta. Otherwise condition on A. The event forces the projection of w onto the two-plane perpendicular to v in imaginary space to have norm <=eta/|v|<sqrt(eta). Conditional independence and the same Haar density upper bound give probability <=D_beta eta. Adding proves (1).

Consequently for k such separated roots, at each fixed exterior of the union of their private links, the probability that ALL their cross-product lengths are <=eta is at most min(1,2 D_beta eta)^k. This is product conditional independence in the original path, not unconditional independent plaquettes. In particular the estimate remains valid conditional on just the complete orbit of the neighboring slice X_1, by the tower property. The unweighted stationary probability is bounded by the same number.

## 3. Deterministic coercivity from one nonparallel pair per block

Choose an integer b>=4, with all N_i>=2b. Partition each periodic coordinate into consecutive half-open intervals of integer lengths in [b,2b-1]: take blocks of length b and merge the final remainder of length less than b into the last full block. Products give disjoint vertex boxes C, with all internal links and elementary faces interpreted in the natural open lifts, and at most (2b)^3 vertices per box. For each C take k=floor(b/4)^3 anchor roots on the local grid with coordinates 0,4,...,4(floor(b/4)-1) relative to its start. The two anchor plaquettes at each root are wholly within C, since each coordinate used by a plaquette is at most its root coordinate plus one. The private-link independence in section 2 holds within the box; we do not need independence across boxes. Define the real random variable
    M(U)=min_(boxes C) max_(selected roots o in C)
                 |Im A_o cross Im B_o|.

It is gauge invariant and belongs to [0,1]. It is also insensitive to multiplying an anchor holonomy by a central sign. For any eta>0 with eta<=1, applying (1) to the k roots in one box and then a union bound over at most V boxes proves
    Pr(M<=eta | X_1) <= min(1,V (2 D_beta eta)^k).        (2)
In particular M>0 almost surely, both conditionally and unconditionally. The bound is stated conditional on the physical orbit X_1; it holds on raw neighboring slices by the previous argument and hence also on the orbit. No plaquette defect tail assumption is used.

For a fixed configuration with M>0 choose in each C a root o whose anchor cross length is at least M. For a quaternion Q=c+v, quaternion conjugation satisfies
    |(Ad_Q-I) z|^2=4 |v cross z|^2
for every imaginary z. This follows by expanding the rotation matrix, or by multiplying Q z Q^(-1)-z on the right by Q and using Q z-z Q=2 v cross z. The smallest eigenvalue of (|v|^2+|w|^2)I-v v^T-w w^T is the smaller nonzero eigenvalue of the two-vector Gram matrix [[|v|^2,v dot w],[v dot w,|w|^2]] when the cross product is nonzero. Its determinant is |v cross w|^2 and trace <=2. It is therefore at least |v cross w|^2/2. Hence
    |(Ad_A-I) psi(o)|^2+|(Ad_B-I) psi(o)|^2
                     >= 2 M^2 |psi(o)|^2.              (3)

For any oriented path within C, the difference between the field at its start and the transported field at its end is a telescoping sum of transported link residuals psi(x)-Ad_U psi(y), with inverse rotations for reversed edges. All transports are isometries. Around each four-edge anchor loop, Cauchy-Schwarz bounds the square of the difference by four times the sum of those four link residual squares. If E_C(psi) denotes the total residual sum on internal edges of C, the two loop contributions together are <=8 E_C, including possible shared edges. By (3),
    |psi(o)|^2 <=4 M^(-2) E_C(psi).

From o to any other vertex x of C there is a simple coordinate path within C of length <=6b, since all side lengths are at most 2b-1. Telescoping and |z+w|^2<=2|z|^2+2|w|^2 give
    |psi(x)|^2 <=2|psi(o)|^2+12b E_C(psi)
                <=(8 M^(-2)+12b) E_C(psi).
Sum over x in each C and over disjoint boxes. Internal edges of distinct boxes are disjoint, and the total internal energy is no larger than the original full lattice energy. The resulting ALL-FIELD form inequality is
    ||psi||^2 <= (2b)^3 (8 M^(-2)+12b) <psi,L_U psi>.    (4)
It holds for real fields and also their complexifications by applying it to real and imaginary parts. Thus
    lambda_min(L_U) >= [(2b)^3 (8 M^(-2)+12b)]^(-1).    (5)

This argument includes covariantly constant candidates: if the same adjoint vector were transported around two nonparallel rotations, (3) would force it to be zero. It is a property of the original connection at a fixed configuration, not a statement that the quantum gauge vacuum is nondegenerate. For a scalar in a trivial representation the two-loop pinning inequality has no such positive lower.

## 4. Inverse moments, including weights of every physical spectral band

Let E_r be the spectral projection of the true physical P onto [r,1], 0<r<=1. Fix any gauge-invariant event D on the central slice whose conditional probability given X_1 is at most p. Then the multiplication compression 1_D P 1_D has norm <=p. To verify this, for an L2 function f supported in D use the symmetric stationary pair law and 2|f(X_0) f(X_1)|<=|f(X_0)|^2+|f(X_1)|^2 on D at both endpoints. The form of the compression is bounded by E[|f(X_0)|^2 1_D(X_1)]<=p||f||^2, by reversibility and the one-endpoint conditional bound. Since P>=r E_r as a positive operator, compression gives
    ||1_D E_r||^2<=min(1,p/r).                           (6)
This is the usual positive compression argument (also used in Stage216); it makes the following estimate genuinely relative to physical band states rather than a use of rare vacuum events as if they were rare in every excited state.

Apply (6) to D={M<=eta} with (2). For any unit f in ran E_r,
    E_mu[|f|^2 1_(M<=eta)] <= min(1,(V/r)(2 D_beta eta)^k).
For the vacuum f=1 take r=1. Put T=8 D_beta. If q>0 and k>q, integrate the last bound using the tail formula for M^(-1) to obtain
    E_mu[|f|^2 M^(-q)]
       <= T^q [1+ q V 4^(-k)/(r (k-q))].              (7)
Indeed bound the integral below T by T^q, and for t>=T use the upper (V/r)(2D_beta/t)^k on the event M^(-1)>t. Integrating q t^(q-1) against that power yields the second term. All events are measurable spectral-invariant slice events. These estimates include arbitrary superpositions in the band; no assumption that a nonvacuum band is populated is made.

For an arbitrary fixed p>=1 choose k>2p. By (4)-(7), Minkowski in the probability weight |f|^2 dmu gives
    [E_mu |f|^2 ||(a^(-2) L_U)^(-1)||_op^p]^(1/p)
      <= a^2 (2b)^3 [
           8 (8D_beta)^2 (1+2p V 4^(-k)/(r(k-2p)))^(1/p)
           +12b].                                    (8)
The inverse exists almost surely by (2)-(5). In this formula the inverse is of the auxiliary spatial Laplacian at a sampled configuration. The estimate is independent of the unknown physical gap. It controls arbitrary sources, including ones selected using U, when they have a separately bounded input norm.

For a simpler high-probability statement, (2) with eta=(8D_beta)^(-1) gives a good configuration set with complement probability at most V 4^(-k), or band weight at most V 4^(-k)/r. On that set
    ||exp(-sigma a^(-2) L_U)||_op
         <= exp[-sigma/(a^2 (2b)^3 (8 (8D_beta)^2+12b))]
for any physical diffusion time sigma>0 of dimension length squared. On the exceptional set the heat operator norm is at most one by nonnegativity. Hence the same good-set estimate plus its exceptional weight controls the weighted mean square heat operator norm. No source-specific polynomial degree or relative state count occurs in this estimate.

## 5. Physical-width consequence, and its limits

Consider a joint sequence with a tending to zero, beta=O(log(1/a)), spatial vertex count V bounded by a fixed power of 1/a, and every N_i growing at least as a positive power of 1/a. This includes fixed positive physical spatial lengths, and some polynomially growing physical boxes. It is a stated sequence of original stationary lattice ensembles; we do not identify their order of limits with the externally reconstructed continuum family.

Take b=4 ceil((c log(1/a))^(1/3)) for a sufficiently large fixed c, depending on the polynomial volume bound. Then b=O(log(1/a)^(1/3)), k>=c log(1/a), N_i>=2b eventually, and V 4^(-k)->0. By increasing c, this exceptional probability can decay faster than any specified fixed power of a. For each fixed p>=1 and r bounded below by a positive constant, (8) gives
    [E_mu |f|^2 ||(a^(-2) L_U)^(-1)||_op^p]^(1/p)
                 = O(a^2 (1+log(1/a))^4) ->0.          (9)
The log exponent uses D_beta^2=256(1+6 beta)^3 and b^3=O(log(1/a)). The same estimates imply uniform vanishing of the band-weighted mean squared heat operator norm for every fixed sigma>0. More explicitly, on the good set its exponent is at most -c' sigma/[a^2(1+log(1/a))^4] for a positive constant c'; the bad weight tends to zero. This also suppresses polynomially bounded adjoint inputs on these boxes if the exceptional budget is chosen to dominate the corresponding polynomial norm. The estimate remains valid for any one fixed diffusion time, irrespective of how large its associated physical smearing width sqrt(sigma) is relative to the compact length.

Thus unrenormalized frozen-connection adjoint heat smoothing on the original fine links does not automatically give a nontrivial physically sized curvature source. Even a collective estimate on the ENTIRE auxiliary Laplacian spectrum can produce an ultraviolet-diverging apparent energy scale instead of a finite infrared scale. This is distinct from the thin-path Haar noise proof: it involves a covariant operator acting over the whole spatial box and two noncommuting local loop axes. It is an obstruction for this particular choice of covariant diffusion, not for simultaneous evolution of the connection by nonlinear Wilson/gradient flow, flowed connections, suitably renormalized covariant kernels (e.g. with an additive scalar mass subtraction), or arbitrary physical-scale coarse observables.

Crucially, the physical quantum Hamiltonian is H_phys=-log(P)/a_t on the gauge-invariant state space, whereas a^(-2)L_U acts on adjoint site vectors in one sampled configuration. Positivity or even divergence of the bottom of the latter says nothing by itself about the lower nonzero spectrum of H_phys. It would be an error to identify (5) or (9) with a quantum mass gap, a glueball mass, or a proof of confinement. There is also no thermodynamic uniform lower on lambda_min(L_U) at fixed a in this argument: the block count in (2) grows, and the proof uses a simultaneous volume/cutoff budget. No such claim is necessary for the stated fixed-scale smoothing obstruction.

## 6. Related work and decision

Prior literature directly relevant to the auxiliary operator includes J. Greensite, S. Olejnik, M. I. Polikarpov, S. N. Syritsyn and V. I. Zakharov, Localized eigenmodes of covariant Laplacians in the Yang-Mills vacuum, Phys. Rev. D 71, 114507 (2005), https://arxiv.org/abs/hep-lat/0504008 and https://doi.org/10.1103/PhysRevD.71.114507. Its abstract reports numerical localization studies, including the unusual scaling of low adjoint eigenmodes. This is not a source for the probability or inverse-moment proof above. A more recent related diagnostic is A. Escamilla-Ake, A gauge-invariant spectral scale from covariant diffusion in d-dimensional Yang-Mills backgrounds, DOI https://doi.org/10.31349/RevMexFis.72.060701. The publisher abstract describes heat-trace spectral diagnostics; we do not identify those diagnostics with the physical transfer gap. We inspected these abstracts, not their complete results or an exhaustive prior-art audit.

The candidate incremental argument is the combination of uniform conditional nonparallel-plaquette anti-concentration, deterministic block coercivity, and the actual-band inverse moments (5)-(9). The group identities, geometric comparison, and inherited single-link density bound are standard or previously derived. No originality certification or independent correctness review is made.

The attempted fixed-physical-width smoothing has not supplied the needed effective-action/observation estimate. Do not iterate further refinements of the ultraviolet Laplacian lower as progress toward the quantum gap. A genuinely useful next target is a controlled renormalized observation retaining physical information, together with a collective infrared estimate of its true law; the original strict IR-slab, fine cube and weak-coupling pressure inequalities remain open. No new numbered milestone, closed fundamental obligation, numerical simulation, full test run or formal verification. All six historical independent gates remain open.
