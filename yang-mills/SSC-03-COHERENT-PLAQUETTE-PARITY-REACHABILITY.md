# SSC-03 — coherent Wilson plaquette transitions: exact parity reachability and a cutoff-stable insertion bound

Baseline 4c6368f48e2db87ef983da2bc34222fb3c38242b, 2026-12-09. Follow SSC-02-03-PERMUTATION-SPECTRUM-AND-COHERENT-OBSTRUCTION.md. Stop treating permutations or squared recoupling coefficients as the physical dynamics. Analyze the actual magnetic plaquette multiplication and full coherent Wilson transfer. We prove that every pair of edge-parity patterns in a common center-flux homology sector has a nonzero block of the actual transfer, and a volume-independent polynomial norm lower for a single plaquette insertion on a link-spin cutoff. These do not imply spectral mixing of spin-network amplitudes or a vacuum-normalized gap.

## 1. Exact parity grading and elementary label changes

Use the finite connected periodic cubic spatial lattice with extents >=4, SU(2) normalized Haar measure, physical Hilbert space H=L2(Haar)^gauge and beta>0. Write T=M_b K M_b, where K is normalized product temporal convolution and b=exp((beta/2) sum_p t_p), t_p=Re U_p=(1/2) fundamental trace. This is the actual physical Wilson transfer up to a common scalar as in SSC-01/02.

Let E be the spatial links. For s in F_2^E, multiply link e by (-1)^(s_e), and write U_s for the resulting unitary pullback on H. These flips commute with the gauge action, so H splits orthogonally into simultaneous character subspaces H_eta with U_s f=(-1)^(s dot eta) f. Write Q_eta for the parity projection. On a spin-network basis eta_e is 2j_e mod 2. A vertex-centered gauge transformation by -I flips all incident edges; hence a nonzero physical parity subspace requires partial_1 eta=0. Conversely each mod-two cycle eta can be decomposed into edge-disjoint closed circuits, and the product of their fundamental traces is a nonzero physical polynomial of parity eta (it is positive at the identity). Thus the nonzero H_eta are exactly the mod-two cycles Z_1.

Multiplication by t_p maps H_eta to H_(eta+partial_2 p) exactly, since a central flip multiplies t_p by (-1)^(s dot partial_2 p). In the Peter-Weyl expansion it changes each of its four edge spins by +/-1/2, by tensoring with the fundamental representation; not every formal combination has a nonzero matrix element. This is the actual coherent plaquette operator. Its spin-label action is standard, see Raychowdhury, Low energy spectrum of SU(2) lattice gauge theory, Eur. Phys. J. C 79 (2019), 235, DOI 10.1140/epjc/s10052-019-6753-0 (web abstract and plaquette discussion inspected). The existing spin-networks.mjs implements allowed label changes, not their full coherent amplitudes.

## 2. Exact reachability by the actual spatial weight

Put B_1=im partial_2, the group of mod-two plaquette boundaries. For delta in F_2^E define the parity component
    b_delta(x)=2^(-|E|) sum_s (-1)^(s dot delta) b(s x).
Expanding each exponential in its even and odd parts gives the exact finite identity
    b_delta(x)=sum_(A subset of spatial plaquettes, partial_2 A=delta)
                prod_(p in A) sinh(beta t_p(x)/2)
                prod_(p notin A) cosh(beta t_p(x)/2).            (1)
In particular b_delta=0 for delta not in B_1, and for every delta in B_1 it is a real analytic function with b_delta(identity)>0: at the identity all t_p=1 and every summand in the nonempty sum is positive. No claim is made that b_delta(x) is nonnegative for general x. A nonzero real analytic function on the connected compact product group has a Haar-null zero set (the standard local analytic zero-set theorem applied in charts). Therefore for every eta,zeta in Z_1 with eta+zeta in B_1,
    Q_zeta M_b Q_eta f = b_(eta+zeta) f,  f in H_eta,            (2)
is an injective map from H_eta to H_zeta with dense range. To see the dense range use its adjoint, multiplication by the same real function in the reverse direction, which is injective by the same null-set argument. The map need not have bounded inverse: a function may concentrate near the zeros of the multiplier.

If eta+zeta is not a boundary the block is zero. This proves the exact reachability graph of the spatial weight on full parity sectors, not on individual spin-network labels. It preserves the homology class [eta] in H_1(T^3;F_2)=Z_1/B_1=F_2^3, giving eight center-electric-flux sectors on the three-torus. These are the standard center seam symmetry sectors. The true ground state is in the neutral sector because uniqueness and positivity of the original transfer ground state force invariance under the symmetries commuting with T. This does not imply a lower on either neutral or charged excited energies.

## 3. No extra vanishing parity blocks of the full coherent transfer

The temporal convolution K commutes with every U_s and with gauge averaging. Extend it to the full raw Haar space with the gauge projector, so that its physical action has a smooth integral kernel. Its parity restriction K_xi=Q_xi K Q_xi has a smooth positive-definite kernel (positive as a kernel in the Gram sense, not necessarily pointwise nonnegative), with
    K_xi(identity,identity)>0 for every xi in Z_1.
For the strict inequality, use the spin-network Peter-Weyl spectral expansion: all K eigenvalues at beta>0 are positive. Each parity cycle xi admits a physical polynomial with that parity and nonzero value at identity, by section 1. Its finite spin-network expansion therefore contains at least one eigenfunction with nonzero value there. The diagonal kernel is a sum of nonnegative terms k_r |S_r(identity)|^2, so is strictly positive. Mercer expansion, or subtraction of that finite positive kernel from the continuous positive operator and localization near identity, justifies the diagonal argument at fixed cutoff.

Inserting the parity resolutions on both sides of K yields the exact kernel identity
    (Q_zeta T Q_eta)(x,y)
        = sum_(xi in Z_1) b_(zeta+xi)(x) K_xi(x,y) b_(eta+xi)(y).    (3)
This is a finite sum over parity classes (not a representation cutoff); the actual K_xi retains its full representation content. At x=y=identity all summands in (3) are nonnegative by (1) and the diagonal positivity of K_xi. If eta+zeta belongs to B_1, the term xi=eta is strictly positive since both b_(eta+zeta)(identity) and b_0(identity) are positive. Thus the continuous block kernel is not identically zero, and its operator between the parity spaces is nonzero (an operator with continuous kernel and full-support measure is zero only if the kernel is zero everywhere). If the homology classes differ, each summand vanishes identically by (1).

Consequently the full physical T has exactly the eight homology blocks as regards parity-diagonal scalar symmetries: if a bounded operator acts as scalar c_eta on H_eta, commutation with T is equivalent to c_eta being constant in each homology class. Indeed its commutator block is (c_zeta-c_eta) Q_zeta T Q_eta. This excludes extra conservation laws that are only functions of individual link parities. It DOES NOT classify the commutant inside each H_eta, show irreducibility on individual spin networks, or turn the coherent signed transfer into a classical chain. In particular positivity at a single configuration is not a lower of any normalized physical spectral gap.

## 4. A quantitative insertion lower with no volume factor

Let f be a physical Haar-L2 function whose Peter-Weyl label n=2j on ONE specified edge e of p is at most N, a nonnegative integer. No restriction is needed on other edges. Regard f as a conditional function of q=U_e on S^3 with all other links fixed. For almost every such exterior it lies in the span of spherical harmonics of degrees <=N; this is the single-link Peter-Weyl decomposition, with Laplace eigenvalues n(n+2) on the unit S^3. The trace t=t_p is a real linear coordinate of q up to a Haar-isometric orthogonal transformation (multiplication by fixed unit quaternions and possible inversion). Thus on the sphere
    |grad t|^2=1-t^2,   Delta t=-3t,
    div(t grad t)=1-4t^2.
Integrate the last identity against |f|^2, with Haar integration by parts on that sphere and then over the exterior:
    ||f||^2-4||t f||^2
       = -2 Re integral t conjugate(f) grad t dot grad_e f.
The absolute value of the right side is at most 2||t f|| ||grad_e f||. The spectral cutoff implies ||grad_e f||<=sqrt(N(N+2))||f|| (by the orthogonal spectral decomposition on this edge only). For f!=0 set r=||t f||/||f|| and D=sqrt(N(N+2)). We obtain 1<=4r^2+2D r, so
    ||M_(t_p) f|| >= c_N ||f||,
    c_N=1/(sqrt(N(N+2)+4)+sqrt(N(N+2))).                 (4)
This is exact at N=0, where c_0=1/2, and c_N is of order 1/N as N grows. It is independent of beta, the number of links, the exterior and intertwiner multiplicity. For a fixed parity sector the entire output lies in the toggled parity sector, with the specified edge label <=N+1. If all links have labels <=N, the entire output has labels <=N+1. Importantly the bound is for the full output, NOT a projection back to cutoff N, where a transition can be lost. It gives a lower on the aggregate coherent amplitude norm, not on every matrix element. It does not discard signs.

For the actual single-plaquette factor exp(beta t_p/2) in b, its parity-changing part is sinh(beta t_p/2). Since |sinh x|>=|x| for real x,
    ||M_(sinh(beta t_p/2)) f|| >= (beta/2) c_N ||f||.    (5)
This holds in Haar norm before vacuum normalization and without imposing an output representation cutoff. It is not a lower for a block of the complete transfer or for repeated normalized transitions: K, other plaquette factors and the unknown vacuum weight cannot be replaced by identities. In particular multiplying by a plaquette trace changes the norm rather than implementing a stochastic update on state labels.

## 5. Decision and limits

Equations (1)-(3) are exact coherent parity-sector reachability results for the actual Wilson transfer, stronger than mere existence of allowed Clebsch-Gordan transitions. Equation (4) quantifies an actual local label-changing multiplication without a volume factor, and (5) connects it to the spatial weight. They rule out treating parity-pattern conservation as the obstruction inside the neutral sector. They do not address amplitudes within a parity sector, relative spectral comparison after dividing by the vacuum eigenvalue, representation tails on the physical low-energy band, or the possibility of bottlenecks between sectors of similar parity. They are also not exclusively non-Abelian in mechanism: a parity projection and analogous band-limited multiplication estimate exist in an Abelian model. Thus no mass mechanism, effective tension, or continuum gap is inferred. The next acceptance target is a collective lower on coherent label-changing transitions relative to the actual vacuum, including the remaining intertwiner multiplicities. SSC-03 remains open; SSC-04 through SSC-07 and BP-03 remain open.

Prior art: the spin-network transfer and duality are inherited from SSC-01/02 and Oeckl-Pfeiffer, arXiv:hep-th/0008095. The known magnetic plaquette action is cited in section 1. Standard center-electric flux sectors are reviewed in the introduction to arXiv:2612.00849, Glueball bound state and mass gap at weak coupling in SU(2) lattice gauge theory on R^2 x T^2 with 't Hooft flux (web text inspected, used only for the symmetry terminology, not its gap assertions). Parity Fourier projection, cellular homology, analytic zero sets and the spherical Laplacian calculation are standard. The candidate technical increment is the exact nonvanishing full coherent parity blocks via (3) and the all-function one-link cutoff insertion estimate (4). A targeted literature search did not establish priority; no originality certification or independent correctness review.

Diagnostics actually run using Python/NumPy in this turn, reproduced by ssc-plaquette-parity-check.py: 3321 single-coordinate multiplication singular-value checks for N=0..80 and all angular blocks l=0..N of the S^3 harmonic decomposition (normalized Gegenbauer recurrence). Every singular value lower exceeded or equaled (4) within tolerance 1e-12; minimum ratio 1.0 at N=0. Five periodic cubic grid GF(2) rank checks on (2,2,2), (3,3,3), (4,4,4), (4,5,6), (5,5,5) and 1032 boundary-of-boundary checks on all their elementary faces. The smaller grids are geometry controls only; the analytic Wilson setup assumes extents >=4. No full repository suite, Wilson ensemble or actual full transfer numerical spectrum was run. Archive the candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
