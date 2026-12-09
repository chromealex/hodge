# SSC-03 — collective bare-string Gram and relative virtual-resolvent obstruction

Baseline a781d2a000e8b8abfe39d181d56d91ee49596534, 2026-12-09. Follow SSC-03-VIRTUAL-STRING-PROPAGATION-RESOLVENT.md. Test whether a growing coherent superposition of individually suppressed long fundamental strings can restore finite virtual propagation. Prove an all-window, matrix-valued Gram estimate and a relative Hamiltonian-resolvent bound for a family admitting simultaneous private separated reservoirs. The result excludes even cutoff-dependent superpositions with bounded full equal-time norm within this family; it does not exclude overlapping/fused renormalized observables, distributional time-smearing, or provide an infrared mass mechanism.

## 1. Exact setting and joint private reservoirs

Use the actual positive raw temporal-gauge Wilson transfer A=T_raw/lambda_0 on product normalized SU(2) Haar, and its physical gauge-invariant restriction. The unique positive ground state is gauge invariant, so ||A||=1 also on the raw space. Take beta>0, periodic spatial side lengths at least four, spacing a>0, fixed E0>0, tau=exp(-a E0), physical E=1_[tau,1](A), and physical Q=I-E. Let H_Q be the restriction of H_a=-log(A)/a to Q; H_Q>=E0. The normalized ground state belongs to E. All comparisons below are on the same lattice at a time; no common limiting Hilbert space is assumed.

Take M>=1 deterministic closed paths gamma_i and their normalized real fundamental loop multipliers W_i=Re U_(gamma_i). Each path has a chosen set S_i of at least k>=1 distinct underlying spatial links, each traversed exactly once by gamma_i (possibly inverse), and NONE traversed by another gamma_j. Require that the entire union S of the S_i has no pair of links in a common elementary spatial plaquette. This is stronger than just an individual perimeter bound: it supplies a simultaneous independent conditional reservoir. For example separated edge-simple loops with no pair of their links in a common spatial plaquette admit such reservoirs by greedy conflict coloring within each loop. Other overlapping geometries can qualify only if their private sets satisfy these conditions; common-trunk loops in the previous note need not qualify.

Write r=4 beta/(4 beta+1) and epsilon=r^k. Condition the middle-slice bridge given raw endpoints x,z on every middle-slice variable outside S. The exact conditional density of the remaining links is a product of tilted Haar laws, with field lengths <=6 beta (four spatial plaquettes and two temporal products). The different loop holonomies are therefore conditionally independent given this reveal: their own private variables do not occur in another loop. This is not unconditional independence.

By the inherited degree-one and degree-two harmonic bounds of SSC-03-FUNDAMENTAL-SHARED-STRING-FUSION.md, for each fixed reveal,
    |E(W_i|reveal)|<=epsilon,
    |E(W_i^2|reveal)-1/4|<=3 epsilon/4.
Here the constant part of the normalized fundamental character squared is 1/4 and the traceless quadratic remainder has sup norm 3/4. For i!=j conditional independence gives
    |E(W_i W_j|reveal)|<=epsilon^2.
The same individual and pair bounds hold after averaging over the reveal at fixed x,z. These are bounds under the actual bridge, not a replacement of coherent spin-foam amplitudes by probabilities.

## 2. Matrix-valued two-end bridge estimate

Define the M-by-M real symmetric matrix F(y) with entries W_i(y) W_j(y). Let G(x,z)=E[F(Y)|x,z] in the middle-slice bridge. The preceding bounds and the symmetric row-sum estimate give
    ||G(x,z)-I_M/4|| <= h,
    h=3 epsilon/4+(M-1)epsilon^2.                     (1)

This has a direct coherent operator consequence, without bounding every entry of the compressed matrix separately. On the raw vector-valued L2 space use A_hat=I_M tensor A. The integral operator A_hat M_(F-I_M/4) A_hat has matrix kernel
    A^2(x,z) [G(x,z)-I_M/4].
For an arbitrary vector-valued function u, its pointwise Euclidean norm after this integral operator is at most h A^2(||u||_C^M)(x). Since the scalar raw norm of A^2 is one, its vector-valued operator norm is at most h. Restrict to physical functions and invert A on E independently in each coordinate. On E^M this proves
    || [E W_i W_j E]_(i,j) - I_(E^M)/4 || <= h/tau^2.  (2)
In particular this controls arbitrary independently chosen incoming physical states g_i, not just scalar linear combinations of loop multipliers on a common state.

## 3. Collective intermediate states and their Gram

Define U:E^M -> physical H by U(g_1,...,g_M)=sum_i W_i g_i. Let V=Q U, and L=E U. Thus V maps into the actual complement above E0. By the previous fundamental bridge estimate ||E W_i E||<=epsilon/tau^2 and Cauchy-Schwarz for the row of these operators,
    ||L||<=sqrt(M) epsilon/tau^2.
Since U^*U is the matrix in (2), and V^*V=U^*U-L^*L, we obtain
    ||V^*V-I_(E^M)/4|| <= D,
    D=h/tau^2+M epsilon^2/tau^4.                     (3)
In particular whenever D<1/4,
    (1/4-D)||g||^2 <= ||Vg||^2 <= (1/4+D)||g||^2.     (4)
Here ||g||^2=sum_i ||g_i||^2. The map is injective with closed range at each cutoff in this regime. There is no destructive cancellation that permits arbitrarily large input coefficient norm to produce bounded output norm within this specified family. The assertion is not made for arbitrary loop families or for projection onto the low band alone. Centering W_i by any scalar (including its vacuum expectation) does not change V.

The one-ended bound ||A_Q Q W_i E||<=epsilon/tau from SSC-03-VIRTUAL-STRING-PROPAGATION-RESOLVENT.md gives
    ||A_Q V||<=d,   d=sqrt(M) epsilon/tau.            (5)
This follows by the row Cauchy-Schwarz inequality, not independence of the quantum intermediate states. Let 0<eta<tau and R_eta=1_[eta,tau)(A) restricted to Q. Equation (5) gives ||R_eta V||<=d/eta. Combined with (4), for every nonzero w in range(V),
    ||R_eta w||^2/||w||^2 <= d^2/[eta^2(1/4-D)].    (6)
The same relative bound holds on its closure. This is an all-superposition statement, not an absolute error accumulated once for each state.

## 4. Relative bound for the actual energy-weighted interaction

Let z<E0 be real. Split the spectral inverse of H_Q-z at eta as in the previous note, and put L_eta=-log(eta)/a>E0. In positive quadratic-form order on E^M,
    V^*(H_Q-z)^(-1)V
        <= V^*V/(L_eta-z) + d^2 I/[eta^2(E0-z)].     (7)
Indeed the part with A<eta has inverse bounded by 1/(L_eta-z), and on R_eta the inverse is bounded by 1/(E0-z); use (5) for its squared norm. If D<1/4 this gives the stronger relative estimate
    V^*(H_Q-z)^(-1)V <= C_a(z) V^*V,
    C_a(z)=1/(L_eta-z)+d^2/[eta^2(E0-z)(1/4-D)].    (8)
This bounds the Hamiltonian resolvent even for cutoff-dependent coherent linear combinations normalized by their FULL intermediate norm rather than their bare coefficients. No estimate of the unperturbed positive-energy gap below E0 was used. By Cauchy-Schwarz in the positive resolvent form the corresponding cross term for two different intermediate vectors in range(V) is bounded by C_a(z)||w_1||||w_2||.

For fixed physical-length reservoirs k>=c/a, beta=O(log(1/a)) and a polynomially growing M, epsilon<=exp[-k/(4 beta+1)] tends to zero faster than any power of a. Then tau tends to one and D tends to zero. Set eta=sqrt(epsilon), so L_eta=log(1/epsilon)/(2a). For fixed z separated below E0, (8) becomes
    C_a(z)=O(a^2(1+beta)).
The second term is rapidly small (d^2/eta^2=M epsilon/tau^2). Thus every intermediate vector in the range of V with uniformly bounded norm has vanishing virtual-resolvent quadratic form. Equivalently, if for a sequence w=Vg the quadratic form has a strictly positive lower, its squared equal-time norm must grow at least as a positive constant times 1/[a^2(1+beta)]. Such divergence is necessary, not sufficient, for a nonzero limit. For a common normalized input f and scalar coefficients c_i, (4) makes the same statement about sum_i |c_i|^2. A scalar multiplication of each bare loop or a growing number of loops cannot rescue this channel while maintaining bounded total intermediate norm.

For clarity a macroscopic number of loops is possible in the hypotheses only subject to the geometric reservoir packing; a fixed box has a finite number of fine links. The proof does not require the existence of an arbitrarily large family at fixed cutoff. If M grows exponentially quickly compared to 1/epsilon, the errors need not be small. More importantly the estimate does not cover strongly overlapping loops lacking private reservoirs, observables with local spin-zero fusions before time propagation, or local quantum fields defined as distributions whose equal-time norm diverges but whose time-smeared norm can remain finite. It also gives no lower bound for a renormalized interaction after dividing out such divergences.

## 5. Decision and research limits

The previous fixed-pair obstruction now extends to a collective subspace of coherent intermediate states. In this geometry a whole polynomially growing family remains ultraviolet after any renormalization with bounded equal-time intermediate norm. The mechanism also has Abelian analogues; it cannot be a specifically non-Abelian proof of mass. This is a negative test of one proposed collective route, not a closure of SSC-03 or a general exclusion of string descriptions. Further work should stop enlarging this private-reservoir family and instead test genuinely local fused/renormalized fields against the actual continuum IR criterion, or independently pursue the finite-box/block-Poincare Hamiltonian QM route already recorded on this branch. A uniform collective interacting inequality remains missing. SSC-03 through SSC-07 and BP-03 remain open; no historical continuum gate closure or Yang-Mills mass gap.

Prior art: the classical rigorous Wilson-loop perimeter upper bound is Simon and Yaffe, Phys. Lett. B 115 (1982), 145–147, DOI 10.1016/0370-2693(82)90815-2 (publisher abstract inspected this turn). Geometry-dependent Wilson-loop renormalization and ultraviolet perimeter divergences are reviewed in Foundations of Wilson Lines and Loops: From Basic Concepts to Gauge Field Reconstruction, DOI 10.1002/prop.70156, section 7.8 (indexed excerpt inspected). The bridge identities, harmonic factors and fixed-pair resolvent splitting are inherited from earlier SSC notes; matrix kernel domination, Gram inequalities and spectral splitting are standard tools. Candidate incremental result is their combination into the collective relative comparison (3)-(8) with arbitrary window-valued coefficients, including the bounded-equal-time-norm obstruction. No exhaustive novelty audit or independent correctness review.

Diagnostics actually run in the current turn using Python/NumPy, reproduced by ssc-collective-virtual-check.py: 240 conditional product moment checks in a finite signed-axis control; 240 collective Gram checks, 240 one-ended checks, 240 contact norm checks and 1440 virtual-resolvent upper checks in finite tensor-product spectral controls. A further 108 matrix-valued bridge comparisons, 108 intermediate Gram checks and 108 elementary relative resolvent checks in correlated finite positive kernels. All 2724 checks passed within the stated numerical tolerances. The signed-axis control matches Haar first and second moments but is not Haar; the finite spectral controls are not Wilson ensembles. The last relative checks test the basic inverse spectral bound, not a physical continuum estimate. No full repository suite or numerical Wilson spectrum was run. Archive this candidate technical/negative contribution in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
