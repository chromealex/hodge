# Joint-limit cube criterion: a finite-periodic correlation bridge

Baseline 92f69ce324cbc8bc8a78881a3809c18d5219bfec. 2026-12-09.
This is a conditional improvement of the finite-volume-to-continuum route, not a proof of the missing Wilson cube inequality or a new numbered proof milestone. No internal gate is marked closed.

## 1. Exact target and distinction between fine and coarse laws

Source: Bhattacharjee, Bhattacharya, Lockwood and Romanov, One Cube Estimate Implies the Yang–Mills Mass Gap, version 7, dated 4 November 2026, https://hexagonmath.org/2610.00341v7 ; PDF https://hexagonmath.org/pdf/2610.00341v7. Inspected Definition 62, Theorem 64, Corollary 65, Theorem 66, Definition 83, Theorem 84, Corollary 166 and the paragraph following its proof (printed pp. 38–40, 47, 87–88). This is an external preprint, not an independently reproduced proof of all its claims.

Let mu_j be the original isotropic SU(2) Wilson probability on a periodic four-dimensional lattice of even side N_j, physical spacing a_j and side R_j=N_j a_j. Use beta_j times the normalized fundamental plaquette trace in the exponent. Let n_j>=2 and N_j>=2n_j+4. For a cube of side n_j based at x, let E_x be conditional expectation given all original links outside that cube, with membership determined by the positive-link base point. The desired averaged inequality on the gauge-invariant subspace is

    omega Var_mu_j(f) <= n_j^(-4) sum_x ||f-E_x f||_(L2(mu_j))^2.     (BP)

It is a collective Poincare inequality, not a statement about the intrinsic gap of a single conditional cube. The source also gives a weaker local-cyclic version BP_loc (Definition 83).

Theorem 66 derives a continuum gap under uniform BP on arbitrarily large tori at each fixed cutoff, with n_j a_j<=ell and omega>0. Its order of limits is infinite volume at fixed cutoff followed by the continuum limit. Corollary 166 instead reports BP for the PUSHFORWARD under straight-path blocking, on a large but finite range of coarse tori. Its statement is not BP for the original fine-link measure. The text after the corollary identifies the additional finite-torus problem for simultaneous limits. The following proof shows that a finite-periodic transfer gap estimate uniform in the time extent need not be imposed as a separate intermediate theorem, provided one has a sufficiently large joint-limit sequence and a covariance bound on the ORIGINAL probes.

No use of the source's coarse BP as fine BP is made below.

## 2. Finite-periodic reflected covariance is log-convex in the free time gap

At fixed j let T be the positive selfadjoint physical Wilson transfer on the spatial torus. Time has N_j steps with periodic boundary. The original periodic gauge-invariant path integrals are represented by Tr T^N_j, with gauge integrations performed at the slice interfaces. The standard positive transfer construction is the same one used in earlier stages of this project. A scalar normalization of T cancels. Work at each finite cutoff first.

Let F be a bounded complex gauge-invariant function of links in a time slab [0,w] of integer width w>=1. Choose the slab to contain its full support, including endpoints of temporal links. It can contain arbitrary local products and sums, not merely a function of one spatial slice. Integrating this slab with its endpoint spatial half weights and the original temporal links, with F inserted, defines an operator M_F between its two boundary slice spaces. The kernel in physical orbit coordinates is dominated in absolute value by ||F||_infty times the kernel of T^w, because the Wilson integrand is positive. Thus M_F is Hilbert-Schmidt. The physical transfer is positive compact, and its powers have finite traces at the exponents considered here. Reflecting the slab in time and complex conjugating its insertion replaces M_F by M_F*. This follows by the change of integration variables reversing temporal orientation and exchanging endpoints; no zero-temperature vacuum limit is taken.

Write c=mu_j(F) and M=M_F-c T^w. Reflect the centered conjugate word across time 0 and shift the centered word forward by h lattice steps. For integers 0<h<N_j-2w the connected reflected covariance is exactly

    C_j(h)=mu_j[(Theta conjugate(F-c)) tau_h(F-c)]
          =Tr(M* T^h M T^(N_j-2w-h))/Tr(T^N_j).         (1)

Here the two empty slabs have lengths h and N_j-2w-h. The subtraction is the actual periodic mean, not a guessed ground-state mean. Formula (1) follows by cutting the original periodic integral at the four slab boundaries. It does not claim that a general finite-temperature covariance is a decreasing function of h.

In an orthonormal spectral basis of T with eigenvalues lambda_i>=0, the numerator equals

    sum_(i,k) |M_ki|^2 lambda_k^h lambda_i^(N_j-2w-h).

Every summand is nonnegative. For strictly positive gaps, any zero-eigenvalue terms vanish. The finite trace exists by the Hilbert-Schmidt bound and boundedness of the remaining factors. Applying Holder to these nonnegative summands at h=u and h=s, for 0<u<v<s<N_j-2w, yields

    C_j(v) <= C_j(u)^(1-theta) C_j(s)^theta,
    theta=(v-u)/(s-u).                                 (2)

The inequality includes zero endpoint covariances by the same Holder argument. In particular it is valid in a finite periodic volume without claiming a finite-volume transfer gap inferred from BP, and without discarding the backward thermal propagation around the circle. It is the reflected covariance, not an arbitrary unreflected two-point function, that has this positive representation.

## 3. Joint-limit theorem

Assume:

(J1) a_j tends to zero and R_j tends to infinity on one actual sequence of periodic Wilson lattices. There is a common omega>0 and ell<infinity with n_j a_j<=ell such that BP, or the local-cyclic hypothesis in Theorem 84 of the cited preprint, holds for the ORIGINAL mu_j.

(J2) For each F in a dense separated positive-time continuum OS word core, choose bounded gauge-invariant lattice approximants F_j supported in a physical box of bounded size (depending on F), away from the reflection plane. They fit in slabs of widths w_j with a_j w_j uniformly bounded. Assume convergence of their means and reflected correlations at every fixed positive physical separation, with translations rounded to the lattice. This must be convergence on the SAME joint sequence as J1.

(J3) For each such F, with S_j the link support of F_j, assume

    log[(1+N_j)(1+|S_j|)^2 max(1,||F_j||_infty)^2] = o(R_j).       (3)

The logarithm is of a dimensionless quantity. For instance, for a_j in fixed length units, polynomial sup-norm growth in 1/a_j, support contained in a bounded physical box and R_j/log(1/a_j) tending to infinity suffice. The support size is then O_F(a_j^-4), and log N_j=log R_j+log(1/a_j). We do not assume or establish these growth and convergence conditions for an arbitrary reviewed continuum construction.

Under J1–J3 the limiting connected reflected covariances obey, for fixed t>0 and tau>0,

    C_F(t+tau) <= exp(-m_* tau) C_F(t),
    m_*=16 omega/(625 e^2 ell)>0.                       (4)

Proof. Set s_j=floor(N_j/3). For large j the reflected slab and the slab shifted by s_j have no overlap or wrapping across one another: the two intervening gaps are s_j and N_j-2w_j-s_j, both of macroscopic size. Their support distance in the periodic infinity metric on link bases is at least s_j-O(1), with the harmless O(1) accounting for a link-base convention. Both functions are local for the local-cyclic hypothesis, since each has bounded physical support while R_j tends to infinity.

Apply the finite-torus covariance estimate of the cited Theorem 64 (also available from Theorem 84 under BP_loc). In its notation q_n=(2+1/n)^4<=625/16, k=floor((d+2)/n)-2 for support distance d, and its estimate has a prefactor bounded by a fixed constant times (1+k |S_j|^2) ||F_j||_infty^2, including the fixed complex-function factor. Here k<=N_j+O(1) and k>=s_j/n_j-O(1); omega<=4 by that theorem. The exponential factor is exp[-omega k/(e^2 q_n)]. Thus, using n_j a_j<=ell and (3),

    0<= C_j(s_j) <= exp[-m_* a_j s_j+o(R_j)].           (5)

The bounded-factor convention for complex functions and the bounded floor errors are absorbed into the o(R_j). This is a finite-torus bound at ONE separation going to infinity in physical units; it is not a covariance bound with a uniformly bounded ultraviolet prefactor at fixed physical separations.

For fixed t,tau choose integers u_j=floor(t/a_j) and v_j=floor((t+tau)/a_j). Eventually 0<u_j<v_j<s_j<N_j-2w_j. By J2, C_j(u_j) tends to C_F(t), and C_j(v_j) to C_F(t+tau). Apply (2) and then (5):

    C_j(v_j) <= C_j(u_j)^(1-theta_j)
               exp[-m_* theta_j a_j s_j+theta_j o(R_j)],

where theta_j=(v_j-u_j)/(s_j-u_j). Now theta_j tends to zero, theta_j a_j s_j tends to tau, and theta_j R_j is bounded (in fact tends to 3 tau). The last error in the exponent tends to zero. If C_F(t)>0 the first factor converges to C_F(t). If C_F(t)=0 it tends to zero as well, since eventually 1-theta_j>=1/2. Taking the limit proves (4).

The key point is the log-convex interpolation: a potentially divergent cutoff-dependent prefactor at large separation is raised to a power of order 1/R_j. This avoids an unjustified interchange of fixed-volume UV convergence with a large-time limit. QED.

## 4. Consequence for the reconstructed spectrum, including a mixture

Assume the limiting separated correlations in J2 belong to the reconstructed continuum family in CONTINUUM-REBASE-262.md, with its positive Hamiltonians and dense OS core. For a pure phase, C_F(t) in (4) has the spectral representation of the vector generated by F minus its vacuum mean. In a mixture, subtract the common ensemble mean c of F. Under the phase representation C_F(t) is the average of

    <psi_(xi,F)-c Omega_xi, exp(-t H_xi) (psi_(xi,F)-c Omega_xi)>.

This is a positive spectral measure on [0,infinity), including any zero-energy contribution. No equality of phase means is presumed.

Iterate (4) at any fixed t>0. For every b<m_*, a spectral measure with positive mass on [0,b] would give a lower bound proportional to exp[-b(t+k tau)] for the left side, contradicting its upper bound exp[-m_* k tau] C_F(t). Therefore the spectral measure vanishes on [0,m_*). This argument does not require C_F(0)>0 or a finite-volume eigenvalue identification. In a mixture, phasewise continuity, full support and the dense-core condition from the rebase imply exclusion of (0,m_*) in each represented phase, by polynomial approximation of continuous functions of exp(-tau H_xi) as in that document. In a pure phase the corresponding density argument applies directly.

The original vacuum-difference criterion D_F(t)=C_F^uncentered(t)-C_F^uncentered(t+tau) then satisfies D_F(tau)<=exp(-m_* tau)D_F(0) on the core by spectral calculus. Thus J1–J3 and the reconstruction hypotheses suffice for a physical mass gap without first proving a uniform finite-temperature transfer gap or an infinite-volume gap at each fixed cutoff. This is a statement about the selected continuum limit, not a theorem about the entire finite-cutoff spectrum. Nontriviality of the limiting theory remains an input.

## 5. Actual status: the main obstacle is not removed

The finite-periodic interpolation (1)–(5) removes a specific extra bridge requirement on the proposed joint-limit route, conditional on J1–J3. The logarithmic prefactor condition is mild for explicit polynomially bounded local fields, but requires verification on the actual sequence. Iterated UV and volume convergence alone does not guarantee J2 and (3) jointly: a diagonal choice of cutoff can require it to be much smaller than the size allowed by (3), absent quantitative convergence rates. This proof supplies no such rate.

Most importantly J1 is not proved in the weak-coupling regime. The preprint's Corollary 166 gives BP on straight-path coarse variables, not on all original gauge-invariant fine observables. It cannot be substituted into J1, and its finite coarse-volume range alone cannot establish J2. The earlier conditional star/ribbon estimates in this repository leave the exterior collective dynamics open and do not give J1. We attempted to close the missing estimate by conditional variance decomposition between the coarse variables and the discarded links. The necessary fine-fibre control on physical-size cubes is not available from the existing local conditional estimates. A gap of the marginal alone is not a bound for the full fine measure.

Hence the next genuine target remains J1 on an independently justified joint continuum sequence, or a direct far-separation estimate (5) for every renormalized original physical word with a common m_*>0. This document contains no proof of either input. It also does not claim novelty for transfer representations or Holder log-convexity, or priority for the precise joint-limit formulation; no exhaustive prior-art search was made. Source statements were inspected, not independently verified in their entirety. No formal/numerical tests were run. No numbered stage is awarded, no original-proof dossier entry is added, and all six original internal gates remain open.
