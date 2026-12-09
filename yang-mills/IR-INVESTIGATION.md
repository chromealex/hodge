# Direct infrared investigation — what the reviewed ultraviolet data cannot prove

Baseline fd2e52f958b59481ad5d0c20415e188a7cc94e6d, 2026-12-09.
This is a failed attempt to derive the strict infrared inequality in CONTINUUM-REBASE-262.md from selected continuum properties, with an explicit relativistic counterexample to that inference. It is not a new numbered proof milestone, a counterexample to the Wilson construction, or a closure of any of our original six gates.

## 1. Scope of the attempted deduction

The independent November 10 assessment of the October 28 formal submission reports the continuum existence construction and explicitly leaves the mass gap open:
https://github.com/yang-mills-group/YM
https://github.com/yang-mills-group/OpenAI-YM-20261028

The latter repository's public description states a leading scalar trace two-point coefficient 3 dim(g)/pi^4 after multiplying by r^8 log^2(1/r), together with many additional, specifically Yang-Mills properties. Its November 4 successor also explicitly excludes the mass gap from its claimed comparator conclusions:
https://github.com/yang-mills-group/OpenAI-YM-20261104
The later submission has not been independently adopted as an extension of the positively assessed October construction.

Can the direct IR inequality from the rebase follow simply from locality, positivity, uniqueness of the vacuum in a phase, clustering, the specified leading two-point ultraviolet law, or a finite improvement of that two-point law? The answer is no. We prove an explicit obstruction in four-dimensional relativistic field theory, rather than a toy finite-dimensional Markov chain. This does not address all the reviewed Yang-Mills assumptions, in particular Wilson origin, the stress tensor identification and Ward identities, all-field operator content, and the full OPE hierarchy. No implication about the actual mass spectrum of Yang-Mills is drawn.

## 2. Two local relativistic fields with identical prescribed UV leading coefficient

Write s for mass squared, r for nonzero Euclidean separation, and

    G_s(r) = sqrt(s)/(4 pi^2 r) K_1(r sqrt(s)),  s>0,
    G_0(r) = 1/(4 pi^2 r^2).

This is the Euclidean scalar free covariance in four dimensions. Equivalently
    G_s(r) = (4 pi)^(-2) int_0^infty t^(-2) exp(-r^2/(4t)-s t) dt.
In particular 0<G_s(r)<=G_0(r).

For any nonnegative locally integrable density h(s) of polynomial growth in s>=0 define the positive spectral superposition
    C_h(r)=int_0^infty G_s(r) h(s) ds.
The corresponding scalar generalized free Wightman field can be constructed on symmetric Fock space over the one-particle Hilbert space with measure
    h(s) ds d^3p/[(2 pi)^3 2 omega_s(p)],
    omega_s(p)=sqrt(|p|^2+s).
One-particle Schwartz test vectors are the restrictions of Fourier-transformed tests to the forward mass shells. They have finite norm by polynomial growth, and their span is dense: the change of variable E=omega_s(p) has ds=2E dE and identifies the measure with a locally finite, polynomially bounded measure on the forward timelike cone; smooth compact momentum tests are dense in its L2 and are Fourier transforms of Schwartz tests. The one-particle energy is multiplication by omega_s(p); Fock energy is its nonnegative second quantization. The vacuum is cyclic on the finite-particle test domain, and unique among translation-invariant vectors since nonvacuum energies are strictly positive almost everywhere. Poincare invariance follows from the mass-shell measures. Locality follows because the commutator is the integral of the free Pauli-Jordan distributions, each vanishing on spacelike-separated tests; this integral is tempered by polynomial growth. The higher moments are the Gaussian Wick moments of this positive two-point distribution, with the same locality and covariance. The Euclidean separated moments are its analytic continuations; reflection positivity follows from the positive mass-shell representation (and Gaussian tensor products). These are standard generalized free field facts, included to specify the actual model. This scalar construction does not identify a Yang-Mills stress tensor.

Let d_g be any positive integer (for SU(2), d_g=3) and set
    A=d_g/(16 pi^2),
    h_UV(s)=A s^2/(log s)^2 1_{s>=exp(2)}.

Add to h_UV any nonnegative integrable density of bounded support in s, which will not change the leading singularity. For the ultraviolet part, put L=log(1/r) and u=r sqrt(s). Direct substitution gives
    r^8 L^2 C_UV(r)
      = A/(2 pi^2) int_(exp(1) r)^infty
            u^6 K_1(u) L^2/[log(u^2/r^2)]^2 du.
For u>=sqrt(r) the quotient is <=1 and tends to 1/4 at every fixed u>0 as r decreases to zero. The dominating kernel u^6 K_1(u) is integrable. The omitted interval exp(1)r<=u<sqrt(r) has quotient <=L^2/4, and K_1(u)=O(1/u) there; its integral is O(L^2 r^3), tending to zero. The integral identity DLMF 10.43.19 gives
    int_0^infty u^6 K_1(u) du = 2^5 Gamma(3) Gamma(4)=384.
Therefore
    lim_(r->0) r^8 log^2(1/r) C_h(r)
       =48 A/pi^2=3 d_g/pi^4.                         (1)
The bounded-support addition is O(r^-2) by G_s<=G_0. The coefficient is exactly the numerical scalar leading law used as a comparison in the reviewed theory, but it does not certify the physical identification of this scalar with the trace of a stress tensor.

## 3. Match any finite number of two-point UV expansion terms while changing the gap

Fix any integer N>=1. Take the positive gapped density
    h_+(s)=h_UV(s)+1_[1,2](s).
Let g(s)=s^2 1_(0,1/2)(s). We construct a bounded real k(s) supported on [1,2] such that
    int phi(s) k(s) ds=int phi(s) g(s) ds
for the finite set of real functions
    phi(s) in {1} union {s^j, s^j log s : 1<=j<=N}.
These functions are linearly independent on [1,2]. Indeed analytic continuation of a putative identity to s>0, followed by division by the highest power and examination as s->infty, first removes its log and constant coefficients at that power, and then the remaining powers inductively. Their Gram matrix on [1,2] with Lebesgue measure is thus positive definite. Solve that finite Gram linear system and let k be the corresponding linear combination of these functions restricted to [1,2]. All target integrals are finite at zero, and k is bounded on its support. For
    0<delta<=1/[2 max(1,||k||_infty)]
put
    h_0(s)=h_+(s)+delta[g(s)-k(s)].
Both densities are nonnegative and of polynomial growth. The support of h_+ is bounded away from zero (s>=1), whereas h_0 has positive density arbitrarily close to zero. Their high-mass tails are exactly identical, not merely asymptotic.

For small r, the convergent integer-order K_1 series (DLMF 10.31.1 and 10.25.2) yields on 0<s<=2
    G_s(r) = 1/(4 pi^2 r^2)
      + sum_(j=1)^N r^(2j-2) s^j [a_j log r+(a_j/2) log s+b_j]
      + R_N(s,r),
where a_j,b_j are fixed real coefficients and
    |R_N(s,r)| <= C_N r^(2N) s^(N+1)(1+|log r|+|log s|).
The remainder follows from the absolutely convergent powers in the Bessel series at r sqrt(s)<=1 after removing its first N regular/logarithmic terms. The formula at s=0 is interpreted by continuity. The weighted remainder is integrable against both g and k. The imposed finite moment equations cancel every displayed term upon integrating the signed difference. Consequently
    |C_(h_0)(r)-C_(h_+)(r)|
      <= C'_N delta r^(2N) (1+|log r|)                  (2)
as r->0. Thus the two functions have identical leading law (1) and the difference can be forced beyond any PREASSIGNED finite order. This does not assert equality to every all-orders Yang-Mills OPE coefficient, or equality of all orders for one fixed pair.

Moreover for all r>=d>0,
    |C_(h_0)(r)-C_(h_+)(r)|
       <= delta (||g||_1+||k||_1)/(4 pi^2 d^2).         (3)
Their separated Euclidean n-point functions, defined by Wick products, converge to one another on every fixed separated compact set when delta->0 (finite products and the uniform bound there). In particular all finitely many fixed smeared separated tests can be matched arbitrarily accurately. The two theories have unique vacua and clustering; temporal clustering follows immediately from their positive-energy spectral representation and absence of nonvacuum zero energy, and spatial clustering of these Gaussian fields follows from the decay of their mass-superposition covariance at large r. For the latter, for r>=1 the integrable dominating function h(s)G_s(1) exists by the polynomial high-mass bound and exponential large-argument decay of K_1, and each G_s(r) tends to zero; apply dominated convergence and Wick products.

Their mass gaps are nevertheless different. In the first Fock model every nonvacuum state has energy >=1, and energies approach 1 on the one-particle shell support. In the second one-particle energy has essential infimum zero because s>0 arbitrarily small and |p| arbitrarily small have positive measure. There is no nonvacuum zero-energy eigenvector, but the gap is zero for every delta>0. This verifies the actual relativistic spectral distinction rather than just a difference in an isolated scalar fit.

## 4. Explicit failure of the rebase IR inequality in the gapless model

Take a nonnegative smooth nonzero scalar test F(t,x) compactly supported at strictly positive Euclidean times. Its one-particle OS vector has wavefunction
    v_F(s,p)=int F(t,x) exp(-t omega_s(p)) exp(-i p dot x) dt d^3x.
This is continuous near s=0,p=0 with nonzero limit int F. Hence its positive energy spectral measure mu_F for the h_0 model has nonzero mass in every interval (0,b), b>0. It is finite by positive-time smearing and polynomial high-mass growth.

Use precisely the rebase notation
    D_F(t)=int exp(-t E)(1-exp(-tau E)) dmu_F(E)
for arbitrary tau>0. Write dnu=(1-exp(-tau E)) dmu_F. It is finite, positive, and nu((0,b))>0 for all b>0. Under its probability tilt proportional to exp(-t E), the mass of E>=b is at most
    exp(-tb/2) nu([b,infty))/nu((0,b/2]),
and tends to zero. Therefore
    lim_(t->infty) D_F(t+tau)/D_F(t)=1.                 (4)
Time-translate the positive-time test as in the rebase, retaining the admissible separated support property. No common rho<1 can satisfy the strict IR inequality on that class in the h_0 model. The same inequality holds with rho=exp(-tau) in the h_+ model on all Fock states.

This disproves deriving a positive gap from the selected local/UV conditions, even with arbitrarily accurate finite separated data or an arbitrarily high fixed number of matching UV terms. It is NOT a counterexample to the full Yang-Mills construction; the specifically interacting Wilson input is essential. The elementary facts used here are standard. No novelty or independent review is claimed.

## 5. Direct attack on the actual Wilson input: result of source check and decision

A recent independent preprint, Bhattacharjee et al., One Cube Estimate Implies the Yang--Mills Mass Gap, version 7 (November 2026), https://hexagonmath.org/2610.00341v7 , explicitly reports a sufficient fixed-physical-size cube criterion and explicitly states that its estimate along the full continuum tuning is still open. The abstract and version history were inspected; the full 385-page proof and compatibility with the October construction have not been independently audited. Do not import its sufficient criterion as a theorem of our own about the actual continuum trajectory.

The local conditional ribbon results in this repository do not prove a physical-size cube boundary-influence estimate: they condition on most original variables, cover one-dimensional connected ribbons at two middle times, and do not estimate the marginal on their interacting exterior. Their guaranteed length m<=exp(c_* beta) has c_*<=delta_entrance^2/8 with delta_entrance=1/1000 (Stage253), and there is no comparison to a cube of side of order 1/a along the reviewed running coupling. Merely summing their bounds cannot supply a uniform strict IR inequality. Nor can the ultraviolet scale and scalar singularity alone supply it, as shown above.

The actual missing estimate remains a common strict contraction for all separated physical test words in the reviewed continuum family, or an independently proved collective Wilson estimate implying it. We have not derived this. No new numbered stage or original-proof entry is awarded for this negative investigation. No numerical or Lean tests were run. The old six internal gates remain open, and the external existence result remains separately attributed.

References for standard scalar kernels and expansions:
https://dlmf.nist.gov/10.43.E19
https://dlmf.nist.gov/10.31.E1
https://dlmf.nist.gov/10.25.E2
