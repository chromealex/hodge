# QM-42 — nonlinear SU(2) zero-mode coercivity and explicit singlet gap floor

Baseline 8c0a2ff8e41196ec1837dcdab3f605ab45855ff5, 2026-12-10. Follow QM-41. This is a finite-dimensional bosonic matrix quantum mechanics result, not a spectral comparison with the interacting physical Wilson transfer. Discreteness of its spectrum and g^(2/3) scaling are classical. We give an elementary explicit (very weak) singlet gap bound, with constants and an audit of why this still cannot solve the four-dimensional infinite-volume problem.

## 1. Operator and transverse confinement

Let X=(X_1,X_2,X_3) in R^9 with X_i in R^3, K=-Delta+V, V=sum_(i<j)|X_i cross X_j|^2. Use the nonnegative closed Friedrichs form obtained from C_c^infty. Physical zero-mode space is the closed invariant subspace under simultaneous SO(3) rotations in color; it reduces K. This models only residual global Gauss invariance for spatially constant modes, not the full local lattice Gauss law.

For fixed X_i, the operator -A Delta_j+B|X_i cross X_j|^2 has two transverse oscillator directions, and a nonnegative free parallel kinetic direction. Its quadratic form is >=2 sqrt(A B)|X_i|; the zero X_i case follows from kinetic positivity. Fubini gives the same inequality on the full product domain without differentiating a moving transverse frame in X_i. For each of six ordered pairs i!=j allocate A=1/4, B=1/2. Their sum exhausts V and half the kinetic energy. Consequently

    K >= -(1/2) Delta + sqrt(2) sum_i |X_i| >= -(1/2) Delta+sqrt(2)|X|.

This implies compact embedding of the K form domain into L^2: local Rellich compactness and tail norm <=form energy/(sqrt(2) R). Hence compact resolvent. Feynman-Kac for the continuous nonnegative polynomial potential gives a strictly positive heat kernel; compactness and positivity improvement imply a unique strictly positive normalized ground state phi_0. Rotational symmetry and uniqueness force phi_0 to be invariant. The first excitation of the singlet restriction exists (invariant radial test functions span an infinite-dimensional subspace), so the singlet gap delta_s>0. The statements concern eigenvalues with multiplicity; excited states need not be simple.

More generally, for d>=2 vectors in R^3 and any eta in (0,1), allocating eta/(d-1) of each j kinetic term and half of each pair potential yields K_d >= -(1-eta) Delta + sqrt(2 eta (d-1)) sum_i |X_i|. This constant controls absolute energy and tails, not a gap uniform in d. An Abelian commutator is identically zero, so this argument does not confine noncompact Abelian zero modes. This comparison says nothing about a compact U(1) rotor at fixed volume or the full lattice U(1) phase diagram.

## 2. Two invariant Gaussian trial states

Write r=|X|, k=9/2, alpha>0, normalized psi_0=(alpha/pi)^(9/4) exp(-alpha r^2/2), psi_1=(alpha r^2-k) psi_0/sqrt(k). They are orthonormal, globally gauge invariant and spatially O(3)-invariant. Under |psi_0|^2, y=alpha r^2 has Gamma(k,1) law. The angular average of V is (2/11)r^4: for independent centered Gaussian entries of variance 1/(2 alpha), the mean sum of three squared cross products is 9/(2 alpha^2), while E r^4=k(k+1)/alpha^2. The angular mean coefficient is independent of r by homogeneity.

In this span the kinetic matrix has diagonal alpha*k and alpha*(k+2), off-diagonal -alpha sqrt(k), by the harmonic oscillator identity or direct differentiation. The potential matrix has diagonal 4.5/alpha^2 and 10.5/alpha^2, off-diagonal 2 sqrt(k)/alpha^2, by the Gamma moments E y^m=(k)_m. At alpha=2^(1/3) the off-diagonal entries cancel, yielding trial eigenvalues

    b0=(27/4) 2^(1/3)=8.504467...,
    b1=(47/4) 2^(1/3)=14.804072... <15.

By the two-dimensional min-max principle the actual E0<=b0 and first singlet E1<=b1. These are upper bounds for the absolute eigenvalues, not their measured values. In particular delta_s<=E1<15.

## 3. Explicit gap floor by localized heat-kernel minorization

Here the analytic bound is deliberately crude; it does not rely on numerical eigenvalue estimates. Put M=15, R=48, t=1/16, B_R the Euclidean ball. Let phi_1 be a real normalized first excited singlet eigenfunction orthogonal to phi_0. Both satisfy integral outside B_R |phi_j|^2 <= M/(sqrt(2)R)<1/4 from section 1. For the heat kernel k_t of K, the free heat kernel domination gives

    ||phi_0||_infty <= exp(t E0)(8 pi t)^(-9/4)

by Cauchy-Schwarz in the heat kernel representation phi_0=e^(tE0)e^(-tK) phi_0. For x,y in B_R, a nine-dimensional Brownian bridge of diffusion generator Delta can be written as the straight segment plus a centered bridge. By the one-dimensional bridge reflection principle, the probability of sup absolute deviation >=1 in a coordinate is <=2 exp(-1/t). The union bound gives probability >=p=1-18 exp(-1/t)>0 that the full path stays in B_(R+3). Since V(X)<=|X|^4/2, Feynman-Kac yields the uniform lower bound

    k_t(x,y) >= (4 pi t)^(-9/2) exp[-R^2/t-t(R+3)^4/2] p = k_min.

No global uniform lower on an unbounded domain is claimed. Set f=phi_1/phi_0 and dmu=phi_0^2 dx. The ground-state transformed semigroup is Markov (ground eigenfunction identity); by symmetry

    1-exp(-t delta_s)
      = (exp(t E0)/2) integral k_t(x,y) phi_0(x) phi_0(y) |f(x)-f(y)|^2 dx dy.

Restrict to B_R x B_R and use exp(t E0)>=1 and phi_0(x)phi_0(y)<=||phi_0||_infty^2 to lower bound this by

    (k_min/||phi_0||_infty^2) [
       mu(B_R) integral_B_R |f|^2 dmu - |integral_B_R f dmu|^2
    ].

Both first factors inside brackets exceed 3/4. Orthogonality integral f dmu=0 and the outside Cauchy-Schwarz bound give |integral_B_R f dmu| <=1/4. The bracket is >=1/2. Using 1-exp(-t delta_s)<=t delta_s, we obtain the explicit bound

    delta_s >= 2^(9/2)/(2t) * exp[-2tM-R^2/t-t(R+3)^4/2] * (1-18 exp(-1/t))
            > exp(-250000).

The log of the displayed lower expression is about -248273.21 (only the final coarse comparison uses this rounded illustration; analytically the two negative large terms sum to 248285.53125, and the other terms are bounded in magnitude by 20). Thus exp(-250000)<delta_s<15. The lower bound is not useful for precise spectrum estimation but is fully explicit. The same proof applies to the lowest excitation in the full space using the same invariant trial span as an upper on its first excitation. No physical 4D spectral result is inferred.

## 4. Exact scaling and obstruction to a global zero-mode route

For the declared auxiliary dimensionless global-coordinate model at box length L>0 and coupling g>0,

    H_zm(L,g)=(1/(2L))[-g^2 Delta_C + g^(-2) V(C)], C in R^9,

the unitary dilation C=g^(2/3) X gives H_zm=(g^(2/3)/(2L)) K. It preserves the residual gauge singlet space. Its first excitation relative to the vacuum satisfies exactly

    Delta_zm(L,g) = (g^(2/3)/(2L)) delta_s,
    exp(-250000) g^(2/3)/(2L) < Delta_zm < 15 g^(2/3)/(2L).

At bounded coupling as L->infinity this gap tends to zero; along a bare logarithmic trajectory g^2=4/beta(a)->0 it also vanishes at fixed L for this auxiliary model. Neither limit is asserted to describe the actual renormalized coupling in the full theory. Maintaining a positive scale in this model alone as L grows would require g^(2/3)/L bounded below, outside bounded/weak coupling. The flat-valley mechanism works in the matrix quantum mechanics but is not by itself a volume-uniform Yang-Mills mass mechanism.

This is not a reduction of the Wilson transfer to the spatially homogeneous model. The real finite-volume effective Hamiltonian may involve compact holonomy identifications, matching at Gribov boundaries, interactions with nonzero momentum modes, and renormalized parameters. No approximation in either direction with errors smaller than a physical gap has been proved. A local block of fixed physical diameter would formally avoid the global 1/L suppression, but its variables, constraints and couplings to other blocks would need derivation from the actual Wilson transfer. Even independent gapped auxiliary blocks do not establish the interacting physical gap without control of the coupling. Next target: a local rather than global coercive mechanism, with control of the mixed derivative/commutator terms and actual transfer comparison. No BP, IR, SSC or continuum gate closure.

## 5. Prior art and tests

Classical background: Barry Simon, Some Quantum Operators with Discrete Spectrum but Classically Continuous Spectrum, Ann. Phys. 146 (1983), 209-220, https://doi.org/10.1016/0003-4916(83)90057-X (abstract inspected); A. M. Khvedelidze, H.-P. Pavel and G. Ropke, Unconstrained SU(2) Yang-Mills Quantum Mechanics with Theta Angle, Phys. Rev. D 61 (1999), 025017, https://arxiv.org/abs/hep-th/9811070 (abstract and indexed appendix excerpt inspected, already includes an oscillator comparison in reduced coordinates); P. van Baal and J. Koller, QCD on a Torus and Electric Flux Energies from Tunneling, Ann. Phys. 174 (1987), 299-371 (indexed section 8 excerpt inspected); Alejandro Rivero's online Low-dimensional gauge gaps notes, https://arivero.github.io/navstokgap/notes/low-dimensional-mass-gap.html (indexed summary inspected), reports explicit stronger excitation bounds for finite bosonic models. Do not claim novelty or state of the art for explicit gap estimates. The candidate incremental material is this self-contained two-trial/minorization calculation in the exact stated normalization and the QM-40/41 scale diagnosis. No exhaustive prior-art audit or independent review.

Executed 5830 deterministic JS algebra/arithmetic controls in an isolated runtime: 4 Gaussian moment and trial checks, 5742 kinetic allocation checks, 80 scaling checks, 4 minorization constant checks. This is not a numerical solution of the PDE, analytic peer review or a full repository run. Companion qm42-test.mjs reproduces the controls. No simulation of interacting Wilson theory or continuum gate closure.
