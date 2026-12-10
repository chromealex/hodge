# QM-32 — exact flat Hessian, horizontal long modes and non-Abelian quartic term

Baseline 2672fadd822f6d7b4c169dfb26e43ac4f2d80a04, 2026-12-10. Follow QM-30/31. Study the negative log density relative to product Haar of the temporal checkerboard marginal and its Laplace-adapted reference. These are action Hessians at a specified configuration, not the physical transfer Hamiltonian, an L2 Gibbs spectral gap, or a proof of masslessness.

## 1. Exact quadratic comparison

Use the QM-29 periodic geometry: spatial sides even and >=6, temporal side >=4. S consists of temporal links at odd spatial parity and R the remaining links. Write D_sp for the linearized spatial plaquette curl, and for e in S let B_{e,i}(x), i=1,...,6, be the first-order imaginary quaternion vectors of its six staples (oriented so the original incident plaquette trace is q_e dot V_{e,i}), when the retained links are exp(epsilon x_l). All staples are I at the identity. Thus V_i=1+epsilon B_i+O(epsilon^2) and Re V_i=1-epsilon^2 |B_i|^2/2+O(epsilon^3). With bar B=sum_i B_i/6, the norm expansion gives
    |A_e|=6-(epsilon^2/2) sum_i |B_{e,i}-bar B_e|^2+O(epsilon^3).
For a negative log density with spatial term -beta F_sp and temporal terms -L(beta|A_e|), where L=log Z or log Z_ref from QM-30, the identity is a smooth critical point and the exact Hessian form in the retained product tangent norm is
    Q_L(x)=beta ||D_sp x||^2 + b_L sum_{e in S} sum_i |B_{e,i}(x)-bar B_e(x)|^2,
    b_L=beta L'(6 beta).
This follows from the second-order coefficient epsilon^2 Q_L/2; no perturbative replacement of a probability law is made. For beta>0,
    b_exact=beta I_2(6 beta)/I_1(6 beta),
    b_ref=beta [1-3/(2(1+6 beta))].
The first identity is the tilted Haar mean, obtained by differentiating Z(t)=2 I_1(t)/t. The reference coefficient is positive for beta>1/12. Both b_L/beta tend to one as beta->infinity (for exact, Haar Laplace concentration, or the standard fixed-order Bessel expansion). The temporal term is precisely the minimized linearized Maxwell temporal plaquette energy, since min_y sum_i |y-B_i|^2=sum_i |B_i-bar B|^2. The original spatial term is unchanged. For beta>1/12 both forms are comparable to the same minimized Maxwell form with coefficients min(beta,b_L), max(beta,b_L); in particular their ratios tend uniformly to one on the complement of the common kernel as beta->infinity. This is a deterministic statement about flat Hessians, not relative Gibbs density, spectral gap or continuum measure convergence.

Infinitesimal vertex gauge gradients on R are in the kernel: the spatial curl vanishes and each staple transforms like its missing temporal link so all six first-order B_i are identical. Global color rotations act simultaneously on the three tangent colors. The identity has a singular gauge orbit, so the horizontal tangent complement is not to be identified with a smooth physical manifold or with the Hilbert space of physical gauge-invariant quantum states. The next explicit directions nonetheless lie outside the infinitesimal gauge orbit.

## 2. Explicit horizontal Fourier eigenvalues

Let the three spatial sides all equal an even N>=6. Consider x supported on retained temporal links, x_0(z,t)=u cos(k dot z), with fixed nonzero imaginary quaternion u and k_i=2 pi m_i/N, independent of t; all spatial tangent variables vanish. Each odd spatial base has six neighboring even sites z+/-E_i, and its six first-order staple vectors are exactly their temporal x values. Define B from functions on the even sublattice to functions on the odd sublattice by (B f)(z)=sum_i[f(z+E_i)+f(z-E_i)]. The sum of squared deviations from the six-point mean on the odd sublattice equals
    <f,(6 I-B*B/6)f>.
The Fourier multiplier of B between parity sublattices is b(k)=2 sum_i cos k_i, up to the conventional identification of Fourier restrictions. For a nonzero restriction of a real cosine the temporal Hessian eigenvalue (per retained-link norm, not per full fine-link norm) is
    lambda_L(k)=b_L [6-(2 sum_i cos k_i)^2/6].                  (1)
It is also an eigenvalue of the full retained Hessian: the spatial-temporal mixed quadratic term pairs a time-independent temporal field with spatial contributions to B_i that are differences of spatial tangents at adjacent times, and their sum over periodic t vanishes. The spatial quadratic term contains no temporal fields. Equivalently one may use the displayed form simply as an exact Rayleigh quotient on these directions. The time-independent temporal field is orthogonal to every retained gauge gradient, since its temporal inner product with phi(z,t+1)-phi(z,t) telescopes, and its spatial components are zero. For k=(2 pi/N,0,0) the cosine is nonconstant and the eigenvalue positive at beta>1/12. The expansion as N grows is
    lambda_L(k)/b_L = 2 |k|^2+O(|k|^4)
                       = 8 pi^2/N^2+O(N^-4).                 (2)
In particular no N-independent positive normalized Hessian mass term appears even in these horizontal nonconstant modes. The k=0 mode is also zero (a harmonic flat direction). At beta~log N the unnormalized eigenvalue in (1) tends to zero as well. If one uses physical gradients and divides the normalized form by a^2, (2) becomes the usual derivative stiffness, not a strictly positive momentum-independent mass. At fixed physical torus side Na the first nonconstant physical momentum need not vanish; one must distinguish the infinite-volume and continuum limits. This bare Hessian analysis cannot decide the physical spectral gap: even the actual interacting Yang-Mills theory has a massless tree-level action, and a nonperturbative mass may be generated.

## 3. First genuinely non-Abelian term on constant link directions

Let X_0,...,X_3 be fixed imaginary quaternions, and set all retained temporal links to exp(epsilon X_0), all spatial links in direction i to exp(epsilon X_i), at every site and time. The linearized curls vanish, so these are flat Hessian directions (not necessarily exact flat connections at epsilon!=0). A spatial plaquette group commutator has
    1-Re U_{ij}=(epsilon^4/2)|[X_i,X_j]|^2+O(epsilon^5),
using [X,Y]=XY-YX. Each removed temporal star consists of the six conjugates exp(+/-epsilon X_i) exp(epsilon X_0) exp(-/+epsilon X_i), i=1,2,3 (permutations/sign reversal do not change the sum). Their common leading part is exp(epsilon X_0), with deviations +/-epsilon^2 [X_i,X_0]+O(epsilon^3), whose leading sum vanishes. For six unit quaternions use
    36-|sum V_i|^2=sum_{i<j}|V_i-V_j|^2
                      =6 sum_i |V_i-mean V|^2.
Thus
    6-|A_e|=epsilon^4 sum_{i=1}^3 |[X_i,X_0]|^2+O(epsilon^5).
If V is the number of 4D sites (and |S|=V/2), the exact and reference action increases relative to identity are
    S_L(epsilon)-S_L(0)
      = (V epsilon^4/2)[beta sum_{1<=i<j<=3}|[X_i,X_j]|^2
                        + b_L sum_{i=1}^3 |[X_i,X_0]|^2]
        + O(epsilon^5)
for fixed finite lattice and beta (the remainder constant may depend on them). This is a genuinely non-Abelian positive quartic interaction for beta>1/12: it vanishes for commuting X_i and for an Abelian group. It supplies no quadratic lower bound along these directions, nor a uniform Gibbs or transfer gap. One must not turn a positive quartic interaction into a mass by assuming that its other arguments have sufficiently nondegenerate independent equilibrium fluctuations; their interacting distribution and collective correlations are exactly the missing input.

## 4. Global regularity obstruction in the specific reference

The exact log Z(beta|A|) is smooth in A at A=0 (Z is an even analytic scalar function with Z(0)=1). But the reference from QM-30 is not globally differentiable in A:
    -log Z_ref(beta|A|)+log Z_ref(0)=(beta/2)|A|+O(beta^2|A|^2).
This is an artificial cusp of the negative log reference action at cancellation of six staples. It occurs on actual retained configurations. Set spatial links to I, choose three of the six even temporal neighbors of one eliminated site at a fixed time to -I and the other three to +I, all other links +I. The central sum is zero. Every other eliminated star meets at most two of the six selected neighbors (QM-30 geometry), so its sum has norm at least 2. Vary one selected temporal link from s I to s exp(epsilon X), X unit imaginary; the central sum has norm 2|sin(epsilon/2)|. Other star terms are smooth nearby, and cannot cancel the jump in the directional derivative of the central contribution. The full reference action is not C^1 along this legal path, unlike the exact marginal. Haar-zero cancellation sets do not license a global smooth Bakry-Emery Hessian argument. A smooth reference could be designed, but its local residual, stability and collective coercivity would still require proof.

## 5. Decision, provenance and diagnostics

The correlated reference does absorb the leading local interaction, but its flat quadratic form is exactly a Maxwell Schur form with coupling-dependent coefficients; the first explicit non-Abelian constant-field contribution is quartic. Therefore a uniform positive physical mass term cannot be read from its flat Hessian. Neither (1) nor the quartic result refutes a nonperturbative Yang-Mills gap, and we have not proved the actual reference heat-bath gap or its stable transfer to the Wilson measure. The next target should be an interacting collective estimate after averaging the non-Abelian fluctuations, with a gauge-invariant all-function conditional variance comparison or a controlled physical low-energy projection. Do not iterate bare flat Hessians as proof progress. No BP, IR, SSC or historical continuum gate closure.

Prior art actually consulted: Vairinhos and de Forcrand, Lattice gauge theory without link variables, arXiv:1409.8442 / JHEP 12 (2014) 038 (abstract); DeGrand and DeTar, Lattice Methods for Quantum Chromodynamics, chapter 12 (indexed weak-field expansion and momentum-space free gauge kernel excerpt). The weak-field Maxwell action, commutator quartic term and Schur elimination are standard. Candidate technical contribution is their explicit checkerboard retained-spectrum and coefficient comparison and the identification of the QM-30 reference-specific cusp. No priority claim, exhaustive novelty audit or independent review.

Executed deterministic JS controls with seed 20261210: 135360 pointwise Fourier multiplier checks, 35 quadratic Rayleigh checks over spatial sizes N=6,...,32, 500 six-staple norm expansions, 500 constant-field quartic expansions, and five reference cusp scalar checks. All 136400 PASS. These are finite geometric and floating-point expansion controls, not Wilson simulations or rigorous numerical certificates of analytic or spectral claims. Full repository suite not run. qm32-test.mjs reproduces the controls.
