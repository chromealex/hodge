# Stage 57 — retain slow covariant curvature, without assuming a covariant spectral gap

Scope: actual spatial SU(2) Wilson flow from Stages 51–56; finite periodic spatial tori, plus the stationary physical Wilson slice of Stage 53 where probabilistic estimates are used. We give deterministic block-rank, approximation and smooth-filter bounds for arbitrary connections, and an unconditional-in-the-field-law mesoscopic time-averaged estimate on the fast curvature residual using previous stationary Wilson estimates. The latter is not a fixed physical-time theorem. This is a linear spatial curvature decomposition, NOT a quantum spectral coarse-graining. Analytic dependencies require independent review.

## 1. Open block operator and heat trace

Let B be a rectangular set of spatial base vertices with each side m_i<=ell, ell a positive integer. Cut its boundary and all wrap edges: retain only the nearest-neighbor bonds internal to this open rectangle. On a real adjoint-color field f(x) use
    (D_U f)_(x,mu)=Ad_(U_mu(x)) f(x+mu)-f(x),
    L_{U,B}=D_U*D_U.
Here Ad is an orthogonal operator on the three imaginary quaternion coordinates. The form is the sum of squared covariant differences on retained bonds. The scalar L_B^0 is the analogous ordinary open graph Laplacian. This is a Neumann-type graph form (no exterior data), not the Dirichlet compression of the earlier tangent operator. Gauge transformations conjugate L_{U,B} by the block diagonal orthogonal adjoint matrices at the vertices.

For the matrix K_U=6I-L_{U,B}, the diagonal blocks are (6-degree(x)) I>=0 and each internal neighbor block an isometry (transpose for the reverse edge); other blocks vanish. The operator norm of each block is bounded by the corresponding nonnegative entry of K_0=6I-L_B^0. By induction on powers and the triangle inequality,
    ||(K_U^j)_(x,y)||_(3->3) <= (K_0^j)_(x,y).
Multiply the positive series by exp(-6t) to obtain the heat kernel domination
    ||(exp(-t L_{U,B}))_(x,y)|| <= (exp(-t L_B^0))_(x,y).
It holds even at strong curvature, with no arbitrary gauge section or flatness assumption. Taking diagonal traces gives Tr exp(-t L_{U,B})<=3 Tr exp(-t L_B^0). The scalar path graph of m vertices has eigenvalues 4 sin^2(pi j/(2m)), j=0,...,m-1 (verify using cosine modes cos(pi j(x+1/2)/m), including the endpoints). They are >=4j^2/m^2. The sum of the decreasing Gaussian at positive integers is bounded by its integral; sqrt(pi)<2 gives
    Tr exp(-t L_B^0) <= product_i (1+m_i/(2 sqrt(t))).
Tensor products supply the box spectrum, also for sides of length one.

Let P_B=1_[0,ell^-2)(L_{U,B}), retaining the entire indicated subspace, without selecting eigenvectors at degeneracies. At t=ell^2 each retained eigenvalue contributes at least e^-1 to the trace. Since e<3,
    rank P_B <= 3 e product_i(1+m_i/(2ell))
              <= 9(3/2)^3=243/8.
The rank is integer, so <=30, or <=3|B| if smaller. For three independent copies (dual curvature components B12,-B02,B01) this is <=90. These are ranks of field-dependent linear subspaces of real adjoint fields. They are NOT dimensions of subspaces of the Hilbert space of functions of gauge configurations. The projector is gauge covariant, including at a degeneracy, but need not vary continuously when an eigenvalue crosses the cutoff.

## 2. Projection error and preservation of slow modes

Partition a torus into disjoint open rectangular blocks of extents <=ell, including shortened edge boxes if needed; drop crossing bonds. Let P be the direct sum of the above block projections (on each of the three copies when acting on curvature). Dropping bonds only reduces the nonnegative covariant difference energy. The spectral theorem in each block therefore yields
    ||(I-P)f||^2 <= ell^2 sum_(x,mu) ||D_mu f(x)||^2.
The same inequality for one block uses only internal bonds. In particular any field f covariantly constant within a block is retained EXACTLY. This includes the parallel curvature of the exact embedded U(1) flux of Stage 56. This decomposition does not assume that the slow field vanishes.

For the global covariant Laplacian L_U on the periodic torus, let Q_lambda=1_[0,lambda](L_U). For f in its range, energy <=lambda||f||^2, so
    ||(I-P) Q_lambda||^2 <= min(1,ell^2 lambda),
    ||P f||^2 >= (1-ell^2 lambda)||f||^2.
For lambda<ell^-2 the map from the global low subspace to the retained block space is injective. This is coverage of low *spatial covariant Laplacian* modes, not low physical Hamiltonian states. In particular on a fixed physical volume with ell comparable to r/a the number of these linear retained coordinates per block stays bounded, but a useful approximation still requires a bound on the actual field's difference energy.

At a fixed connection Stage 56's K(chi b) is the periodic covariant difference form on the weighted dual curvature z=chi b. The same partition gives K(z)>=ell^-2 (||z||^2-||Pz||^2). Thus its local energy differential inequality holds with the global moving low spectral source replaced by ||Pz||^2. The latter uses only block data (and a one-edge halo for curvature itself); no derivative of P enters. It is an alternative sufficient source quantity, not asserted small in the actual Wilson measure. It is appropriate to RETAIN it rather than silently discard it.

## 3. A smooth gauge-covariant alternative

Define the block filter R_U=(I+ell^2 L_{U,B})^-1. It is a positive contraction, continuous and smooth in all link matrices. For x>=0, (x/(1+x))^2<=x/4 by (x-1)^2>=0. Hence
    ||(I-R_U) f||^2 <= (ell^2/4) <f,L_{U,B} f>.
The filter acts as the identity on the kernel; it retains all modes with nonzero weights and is NOT literally a finite-rank projection. Its squared Hilbert-Schmidt norm has a uniform bound:
    Tr R_U^2 = int_0^infty t exp(-t) Tr exp(-t ell^2 L_{U,B}) dt
       <=3 int_0^infty t exp(-t)(1+1/(2 sqrt(t)))^3 dt
       <=12(1+sqrt(pi)/8)<15.
Here (a+b)^3<=4(a^3+b^3) for nonnegative a,b, and the elementary Gaussian integral evaluates int t^-1/2 exp(-t) dt. So this is an effective rank bound, not a claim of exact rank. Three dual fields give <=45 for the sum of the squared Hilbert-Schmidt norms.

For two connections U,V in a common gauge on the same block let delta=max_e |U_e-V_e|. The difference of their adjoint matrices is <=2delta in operator norm by quaternion telescoping. Since a target vertex has at most three incoming internal edges, ||D_U-D_V||<=2 sqrt(3) delta<=4delta. The spectral theorem gives ||D_U R_U||<=1/(2ell). In the resolvent identity write
    L_V-L_U=D_U*(D_V-D_U)+(D_V-D_U)*D_V.
After multiplying by R_U and R_V, we get ||R_U-R_V||<=ell ||D_V-D_U||<=4ell delta. Also the difference of two positive contractions has norm <=1. This is a smooth stable alternative to a sharp projection. Gauge covariance is exact. No uniform conditioning of the sharp moving eigenspaces is assumed.

## 4. An improved unweighted curvature form and an actual time-averaged fast residual

For this section no spatial weights are used. Denote the number of spatial plaquettes by M=3V, S=sum_p e_p, delta_p=|U_p-I|, Q_k=sum_p delta_p^k, G=grad S, b=(Im W12,-Im W02,Im W01). Stage 56 gives the exact force identity and two-form Hodge identity:
    S'=-||G||^2,
    K(b)=||G||^2+||d2 B||^2 - commutator.
There is no weight derivative. Its cube bound, summed over all cubes with each face appearing twice, gives ||d2 B||^2<=75 Q4. The commutator estimate there bounds each of the two terms associated to a face p by 2 delta_p |b_component(q)|^2 <= (2/3)delta_p^3+(4/3)delta_q^3. There are two terms per p; every other face q occurs twice (one for each other direction paired with its dual component, shifts are bijective). Thus the absolute sum is <=4 Q3. The resulting stronger unweighted bound is
    K(b)<=||G||^2+4 Q3+75 Q4.
All are identities or estimates for the actual nonlinear trajectory. It does not imply K(b) controls all curvature: the exact flux has K=0.

Start the flow from the stationary physical Wilson slice (beta>=8, spatial extents divisible by four), as constructed by the physical trace limit in Stage 53. Let B_ent be a valid entropy upper there, and lambda=7beta/32. The one-face tail from Stage 53 is bounded by the shifted exponential with shift 768 B_ent/(7beta) and rate lambda. Integrating gives
    E S(0)/M <= epsilon=min(2,(768 B_ent+32)/(7beta)).
At every flow time the same mean action upper holds by deterministic descent. This does not claim that the flowed law is Wilson. For T>0 and 0<delta<=2 let p_bad be the Stage 53 upper on the probability for a specified plaquette to attain chord >=delta at ANY time of [0,T]. That estimate uses the original stationary slice; it is uniform in surrounding volume using its infinite-lattice weight sum. For each u in [0,T],
    E Q3(u)/M <= 2delta epsilon+8 p_bad,
    E Q4(u)/M <= 2delta^2 epsilon+16 p_bad.
Indeed split the summand at the bad-history event, use delta_p^2=2e_p on the good event, and delta_p<=2 always. This requires neither independence nor a simultaneous whole-volume good event. For any 0<=t0<T, integrating the exact dissipation gives
    (1/M) E int_t0^T ||G||^2 du <= epsilon.
Consequently
    (1/(M(T-t0))) E int_t0^T K(b(u)) du
      <= epsilon/(T-t0)+(8delta+150delta^2)epsilon+1232 p_bad.
The constants 1232=4*8+75*16 and 8,150 track every bad contribution. This is an actual mean bound, derived from the previous probability estimates rather than a new hypothesized source ratio.

For a specified rectangular block B of base vertices, the curvature fields at its bases may use a one-link halo. Their block covariant Laplacian uses only internal links. The expected internal gradient energy per vertex is at most E K_global/V, since translation invariance of the actual initial measure is preserved by the equivariant nonlinear flow and each internal term is nonnegative. Thus, writing b_B for the three components at these vertices,
    E int_t0^T ||(I-P_B(u)) b_B(u)||^2 du / (3|B|(T-t0))
     <= ell^2 [epsilon/(T-t0)+(8delta+150delta^2)epsilon+1232 p_bad].
For the smooth R_B the upper on this residual squared is one quarter of the displayed bound. Either can also be capped by 2epsilon using contraction and |B_p|^2<=2e_p. The projection at u is the instantaneous covariant projection; no time derivative of its eigenspaces or approximation of the nonlinear ODE was used. The result also holds for a volume average over any partition. Markov's inequality at an independent uniform random time on [t0,T] turns the expected bound into a probability bound. It is NOT a uniform-in-time estimate. For a finite block, the integrals are measurable since spectral projectors on intervals of a continuous finite-dimensional family are Borel. The smooth version needs no such discontinuity discussion.

In the code choose B_ent from Stage 53 at the minimum allowed cubic extent max(4,4 ceil(ell/4)), which bounds it for every permitted surrounding torus of at least that extent. The history estimate is evaluated with the infinite weight bound, so no allocation or factor of the surrounding volume. The arithmetic bound on p_bad uses its exact exponential rate, with outward dyadic weakening for materialization; no fitted probabilities.

## 5. A nontrivial mesoscopic regime, and the physical-scale limitation

For an integer m>=2 take N=m^2, beta=N^12=m^24, T=N^2=m^4, t0=T/2, delta=N^-3=m^-6, ell=m. These use the actual stationary Wilson law and the mesoscopic regime of Stage 53. B_ent is O(1) at large m (or O(log m) even without the size improvement). The initial mean upper epsilon is O(1/beta), and is >=min(2,32/(7beta)). Stage 53's single-face history raw rate grows as a positive constant times m^12: its charge 7 beta delta^2/384 is 7 m^12/384 and its weight cost is O(m^6 log m). Thus p_bad decays faster than any power of m.

Divide the raw residual bound of section 4 by epsilon (a known UPPER on initial defect mean, not the actual initial mean). Its three ordinary terms are exactly
    2/m^2 + 8/m^4 + 150/m^10,
and its last term 1232 m^2 p_bad/epsilon tends to zero faster than any power. So in the specified regime the mean squared fast curvature residual, per base face and at a uniform late-half flow time, is o(epsilon), uniformly in surrounding volume. The smooth residual has a factor one quarter. This supplies an actual weak-coupling mesoscopic approximation by the slow block sector, not a hypothesis of small slow-sector energy. It does not prove that the retained curvature is nonzero relative to epsilon, or that its norm converges to a physical field. No finite-dimensional quantum transfer is defined by this result.

Conditional on H_UV of Stage 17, beta grows only logarithmically in 1/a. Here both a ell and a^2 T tend to zero. At fixed physical flow time and fixed physical block size, the available bounds on the nonlinear terms and p_bad are insufficient. Stage 56's renewal requires the slow-sector source itself to be small, which is not established by approximating the field by that sector; in fact the point is to retain it. The next step is a dynamical analysis of the retained gauge-covariant variables with renormalized positive-physical-time correlations, not a claim that small approximation error at a shrinking physical scale proves the mass gap. Need actual physical scale, quantum spectral completeness or a full-spectrum estimate, nontrivial continuum reconstruction and extension beyond SU(2). No novelty or Millennium solution claim.

## 6. Implementation and review

covariant-low-modes.mjs implements the rank/layout and projection/error bounds, smooth resolvent stability, actual time-averaged Wilson budgets and mesoscopic arithmetic. Exact rational small open-block diagnostics construct the adjoint covariant gradient and Laplacian, verify positive-series power domination by checking all 3x3 block operator inequalities via principal minors, solve the smooth resolvent, check gauge covariance, squared trace and residual bounds and preservation of a covariantly constant color mode. These do not simulate quantum Wilson ensembles or compute quantum spectra. All paper arguments, including previous analytic dependencies, require independent review; no formal proof or independent validation. Internal references: PROOF-17.md, PROOF-53.md, PROOF-54.md, PROOF-56.md.
