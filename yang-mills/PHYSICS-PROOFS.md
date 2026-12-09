# PHYS — rigorous statements extracted from the physics survey

Date 2026-12-09. Companion to PHYSICS-MECHANISMS-SURVEY.md (Russian). Baseline research/yang-mills 7afc5ba. Three short propositions with complete proofs, for the independent reviewer. All three are elementary; the point of each is the *translation* of a physical mechanism into a checkable statement about our chain (BP) ⇒ (IR) ⇒ gap (BLOCK-POINCARE-TO-IR.md, IR-WEAKEST-FORM.md). Status of every item: PROOF REVIEW OPEN. Literature status is given per item. Nothing here proves (BP), (IR) or a mass gap on R^4.

---

## PHYS-1 (scale lemma: a uniform block Poincaré inequality must live at the correlation scale)

**Setting.** Hypotheses of Theorem 3 of BLOCK-POINCARE-TO-IR.md: Sussman's `wilson_subsequence` limit `S`, and (BP) with constant `C` and physical block side `ell`, uniform in `j` and `v`. Geometric constants `z` (adjacency number) and `r` (maximal physical distance between points of adjacent blocks; `r <= c_geo ell + O(a_j)`, `c_geo = 2 sqrt(4) + 1` suffices for half-overlapping cubes). Put `c_1 = (1 - e^{-2})/2`.

For `F in W` let `G_F(t) = lim_j (C^j_F(t) - c^j_F)` along the subsequence where it exists (notation of Theorem 3, Steps 2–4: `C^j_F(t)` is the reflected pairing `E[conj(Theta F) tau_t F]` in infinite volume at stage `j`, `c^j_F` the product of the means). By reflection positivity `C^j_F(t) - c^j_F = int_{[0,1)} x^{t/(2a_j)} d nu_j(x) >= 0` for `t` in `2 a_j Z`.

**Proposition PHYS-1.** Assume there are `F in W` and `t_0 > 0` with `G_F(t_0) > 0` (true for Sussman's limit: the renormalization condition fixes the connected two-point function of the smeared plaquette energy at distance 3 to its one-loop value, which is positive). Put

    M_F = (1/t_0) log( G_F(0) / G_F(t_0) )   (finite, >= 0).

Then `kappa / r <= M_F`, where `kappa = min(c_1, 1/(e^2 z C))`. Consequently, if `r < c_1 / M_F` then

    C >= 1 / (e^2 z r M_F) >= 1 / (e^2 z c_geo M_F ell) - O(a_j-terms).

In words: either the blocks are at least of the size of the correlation length defined by `F` (`ell >~ c_1/(c_geo M_F)`), or the Poincaré constant is at least of order `xi_F / ell` with `xi_F = 1/M_F`.

*Proof.* Step 3 of Theorem 3 shows, at each `j`, that the spectral measure `nu_j` of the OS vector of `F` for `A = T_j^2` restricted to `[0,1)` is carried by `[0, e^{-2 m_* a_j}]`, `m_* = kappa/r`. Hence for `t in 2 a_j Z`, `t >= 0`,

    C^j_F(t) - c^j_F = int_{[0, e^{-2 m_* a_j}]} x^{t/(2a_j)} d nu_j <= e^{-m_* t} (C^j_F(0) - c^j_F).

Pass to the limit along the subsequence (`t in {0, t_0}` multiples of `2a_j` for large `j`, as for `tau` in Theorem 3; otherwise replace `t_0` by a nearby admissible value): `G_F(t_0) <= e^{-m_* t_0} G_F(0)`. Since `G_F(t_0) > 0`, also `G_F(0) > 0`, and taking logarithms gives `m_* <= M_F`. If `r < c_1/M_F` then `c_1/r > M_F >= m_*`, so the minimum in `kappa` is the second entry: `1/(e^2 z C r) <= M_F`, i.e. `C >= 1/(e^2 z r M_F)`. QED.

**Use.** Physically `M_F ~ m_gap ~ Lambda_QCD`. Any argument that proves (BP) only at scales `ell << 1/Lambda`, where the running coupling is small (Balaban RG, semiclassics, perturbative Gribov/ghost estimates), must produce `C >~ 1/(ell Lambda) >> 1`; a bounded `C` at such scales is impossible. (BP) with `C = O(1)` is a statement about blocks at or beyond the crossover scale. This is the precise reason why each "weak-coupling" physics mechanism in the survey only helps in geometries where the gap itself is generated at weak coupling (compactification, PHYS-2).

Literature: the implication "uniform block-dynamics gap ⇒ correlation decay with rate ~ 1/(C ell)" is classical (Martinelli, Saint-Flour 1997); the lemma is the contrapositive bookkeeping inside our chain. STANDARD / RELATED; no originality claim.

---

## PHYS-2 (twist-eater rigidity: the 't Hooft-flux compactification has a tree-level gap; U(1) does not)

**Proposition PHYS-2.** (a) Let `P, Q in SU(2)` with `PQ = -QP`. Then `P = i n_1·sigma`, `Q = i n_2·sigma` with `n_1, n_2` orthonormal in `R^3`. All such pairs form one orbit under simultaneous conjugation, and the simultaneous centralizer is the centre `{±1}`.

(b) Flat SU(2) connections on `T^2` with 't Hooft flux `n_{34} = 1` (holonomies with `P Q P^{-1} Q^{-1} = -1`) form a single gauge orbit, with isotropy = centre. Without flux (`PQ = QP`) the moduli space is `(U(1) x U(1))/Z_2`, real dimension 2. For `U(1)` (where no 't Hooft flux exists) flat connections on `T^2` form `U(1)^2`, dimension 2; on a U(1) bundle of degree `c != 0` the Yang–Mills minima have constant curvature `2 pi c / L^2` and still a 2-dimensional moduli space of holonomy shifts.

(c) Take `T^2_L = R^2/(L Z)^2` and the twist-eater background `P = i sigma_3`, `Q = i sigma_1`, realized as the zero connection on adjoint fields with twisted periodicity
`phi(x + L e_3) = Ad_P phi(x)`, `phi(x + L e_4) = Ad_Q phi(x)`. Then on `R^2 x T^2_L` the operator `-Delta` on such fields satisfies `-Delta >= (pi/L)^2`, with equality approached. Hence the Yang–Mills Hessian at this flat connection, restricted to the Coulomb slice `d*a = 0`, satisfies `||da||^2 >= (pi/L)^2 ||a||^2`: no massless mode. For untwisted SU(2), and for U(1), constant Cartan-valued `a_3, a_4` are zero modes (massless compact scalars on `R^2`).

*Proof.* (a) Write `P = p_0 + p`, `Q = q_0 + q` as unit quaternions. The quaternion product gives `PQ + QP = 2(p_0 q_0 - p·q) + 2(p_0 q + q_0 p)` (the cross products cancel). So `PQ = -QP` iff `p_0 q_0 = p·q` and `p_0 q + q_0 p = 0`. If `p_0 != 0`, then `q = -(q_0/p_0) p`, so `p·q = -(q_0/p_0)|p|^2` and the first equation gives `q_0 (p_0^2 + |p|^2) = q_0 = 0`, whence `q = 0`, contradicting `|Q| = 1`. So `p_0 = 0`, and symmetrically `q_0 = 0`; then `p·q = 0` and `|p| = |q| = 1`. Conjugation by `g in SU(2)` acts on imaginary quaternions by the rotation `Ad_g in SO(3)`, and `SO(3)` acts simply transitively on orthonormal pairs (they extend uniquely to positive frames). A `g` commuting with `P` and `Q` has imaginary part parallel to `n_1` and to `n_2`, hence zero, so `g = ±1`.
(b) A flat connection on `T^2` with flux `n` is determined up to gauge by its holonomy pair with `PQP^{-1}Q^{-1} = (-1)^n`; for `n = 1` apply (a). For `n = 0`, commuting elements of `SU(2)` lie in a common maximal torus, giving `T x T` modulo the Weyl group `Z_2`. The U(1) statements are standard (holonomies are arbitrary; for degree `c` the minimal connections are constant-curvature, translated by flat ones).
(c) With `P = i sigma_3`, `Q = i sigma_1`: `Ad_P = diag(-1,-1,+1)`, `Ad_Q = diag(+1,-1,-1)` on the basis `(sigma_1, sigma_2, sigma_3)` of `su(2)`; they commute in `SO(3)`, so the twisted periodicity is consistent. Component `phi^1` is antiperiodic in `x_3` and periodic in `x_4`, `phi^2` antiperiodic in both, `phi^3` periodic in `x_3` and antiperiodic in `x_4`. The Fourier modes are `e^{i k·x}` with `k_3, k_4 in (2 pi/L)(Z + epsilon)`, `epsilon in {0, 1/2}` per direction, and every component has at least one `epsilon = 1/2`. Hence `k_3^2 + k_4^2 >= (pi/L)^2`, and `-Delta = -Delta_{R^2} - Delta_{T^2} >= (pi/L)^2`. On the Coulomb slice around the zero connection the Weitzenböck formula on flat space gives `||da||^2 + ||d*a||^2 = sum_mu ||grad a_mu||^2`, so `||da||^2 >= (pi/L)^2 ||a||^2` when `d*a = 0`. For untwisted or abelian fields the constant modes of `a_3, a_4` in the Cartan direction satisfy all periodicity conditions and have `grad a = 0`. QED.

**Cross-check.** The lattice gap of Misumi (arXiv:2612.00849, fixed `N` compact sites) is `omega_0(N) = 2 asinh(sin(pi/(2N)))` in lattice units, `~ pi/N = pi a / L` as `N → ∞`: exactly the continuum value `pi/L` of (c).

**Use.** In pure SU(2) Yang–Mills on `R^2 x T^2_L` with flux and `L Lambda << 1`, the coupling `g(L)` is small and the fluctuation spectrum is gapped at tree level by `pi/L`, a purely non-abelian effect (anticommuting holonomies; U(1) has no analogue, so the U(1) filter is passed). This is the unique geometry for pure Yang–Mills, without deformations or fermions, where weak coupling and a gap coexist; by PHYS-1 it is therefore where (BP) and the whole chain can be instantiated rigorously at present. Caveat already proved in the branch (TWISTED-COMPACTIFICATION-INVESTIGATION.md): along the continuum trajectory the *bare* compact holonomies become Haar-distributed (`N/beta → ∞`), so the twist-eater chart must be applied to RG-smoothed (block-averaged or flowed) holonomies at scale `L`, not to bare links.

Literature: twist eaters and the absence of zero modes are classical ('t Hooft 1979–81; van Baal; used by Tanizaki–Ünsal, PTEP 2022 (arXiv:2201.06166), and Misumi 2612.00849). STANDARD; proof included for completeness.

---

## PHYS-3 (Gribov–Zwanziger as Bakry–Émery curvature from the Faddeev–Popov determinant)

**Setting (finite-dimensional model).** `V` a finite-dimensional real inner-product space (gauge fields, e.g. Fourier-truncated transverse 1-forms on a torus), `H` a finite-dimensional real inner-product space (ghosts), `M : V → Sym(H)` affine, `M(A) = M_0 + K(A)` with `K` linear. Gribov region `Omega = {A : M(A) >= 0}`, interior `Omega° = {M(A) > 0}` (assume `M_0 > 0`). `phi(A) = -log det M(A)` on `Omega°`.

In Landau gauge, `M(A) = -d·D_A = -Delta + K(A)`, `K(A)c = -d·[A, c]`. For `d·A = 0`, `M(A)` is symmetric: `<c_1, K(A)c_2> - <c_2, K(A)c_1> = ± int tr((d·A)[c_1, c_2]) = 0` by integration by parts and ad-invariance; Fourier truncation `P K(A) P` preserves linearity and symmetry. For abelian `G`, `K ≡ 0`.

**Proposition PHYS-3.** (i) `Omega` is closed and convex. (ii) `phi` is convex on `Omega°`, with
`D^2 phi(A)[B,B] = tr( (M(A)^{-1} K(B))^2 ) = || M^{-1/2} K(B) M^{-1/2} ||_HS^2 >= 0`, equality iff `K(B) = 0`.
(iii) (Horizon blow-up.) If `A_n → A_∞ in ∂Omega`, `M(A_∞) v = 0` with `v != 0`, and `<v, K(B) v> != 0`, then `D^2 phi(A_n)[B,B] → ∞`.
(iv) (Bakry–Émery on the Gribov region.) Let `D ⊂ Omega°` be closed convex (e.g. a truncated fundamental modular region, or `{M >= delta}`), `S` a `C^2` action, and `mu ∝ e^{-S - phi} 1_D dA`. If `D^2 S + D^2 phi >= kappa > 0` on `D`, then `Var_mu f <= kappa^{-1} E_mu |grad f|^2` for Lipschitz `f`. For abelian `G` the `phi` term contributes zero curvature.

*Proof.* (i) `Omega` is the preimage of the closed convex cone of positive semidefinite operators under an affine map. (ii) For `A, B` with `M(A) > 0` put `M_t = M(A + tB) = M(A) + tK(B)`. Then `d/dt log det M_t = tr(M_t^{-1} K(B))` and `d^2/dt^2 log det M_t = -tr(M_t^{-1} K(B) M_t^{-1} K(B))`. Hence `D^2 phi = tr((M^{-1}K)^2)`; with `X = M^{-1/2} K M^{-1/2}` symmetric this equals `tr X^2 = ||X||_HS^2 >= 0`, zero iff `X = 0` iff `K(B) = 0`. (iii) For any unit `w`, `||X||_HS^2 >= <w, X w>^2`. Take `w = M_n^{1/2} v / ||M_n^{1/2} v||`, `M_n = M(A_n)`: `<w, X w> = <v, K(B) v> / <v, M_n v>`. The numerator is fixed and nonzero, the denominator tends to `<v, M(A_∞) v> = 0`. (iv) On a convex domain with density `e^{-W}`, `D^2 W >= kappa`, the Bakry–Émery criterion (equivalently Brascamp–Lieb; the convex boundary contributes with the right sign, reflected diffusion) gives the Poincaré inequality with constant `1/kappa`. QED.

**What this translates and where it breaks.**
- Gribov–Zwanziger's effective gluon kernel `k^2 + gamma^4/k^2 >= 2 gamma^2` is, in this language, the claim that the *averaged* FP curvature `E[D^2 phi]` supplies `gamma^4/k^2` in the infrared, because the measure concentrates near the horizon (Zwanziger), where (iii) makes the curvature blow up. The curvature is purely non-abelian (`K ≡ 0` for U(1)), so the mechanism passes the U(1) filter.
- It does not give (BP) or a gap: `D^2 S_YM` is not bounded below (cubic `g A dA` and quartic `g^2 |[A,A]|^2` terms have indefinite Hessian), and at `A = 0` the FP curvature is `O(g^2)` times `k^2` (one ghost loop), with no infrared mass. A pointwise Bakry–Émery bound is therefore false; one needs a non-pointwise criterion (e.g. Bakry–Émery on average / concentration near the horizon, or a two-scale decomposition). The Gribov region `Omega` overcounts copies; the exact domain is the fundamental modular region, convex in the continuum because it is an intersection of half-spaces (`||A||^2 <= ||A^g||^2` is affine in `A`; Semenov-Tian-Shansky–Franke 1982, Dell'Antonio–Zwanziger 1991), but no gauge group acts on a Fourier truncation and on the lattice (compact links) neither convexity nor affinity of `M` holds.

Literature: convexity of `Omega` and of the FMR, and boundedness in every direction, are Dell'Antonio–Zwanziger / Zwanziger; concavity of `log det` on the PD cone is textbook. The formula (ii)–(iii) read as Bakry–Émery curvature and its horizon blow-up is, to our search, not stated in this form, but it is elementary. CANDIDATE (formulation only) / PRIOR ART OPEN.

---

## Remark PHYS-R (the U(1) filter is a continuum statement)

In 3D, compact lattice U(1) confines at every `beta` (Göpfert–Mack 1982, Villain action; Wilson action: area law at every `beta` claimed in a 2026 Lean-formalized preprint by T. S. Tomar, Zenodo 10.5281/zenodo.23445737, unaudited; logarithmic confinement for all groups containing central U(1): Chatterjee, arXiv:2602.00436). The lattice mass is `~ e^{-c beta}` in lattice units, so in the 3D continuum scaling (`beta = 1/(g_3^2 a) → ∞`) the physical mass `e^{-c/(g_3^2 a)}/a → 0`: continuum 3D U(1) is a free massless photon. Hence the filter must be applied to *statements uniform in the lattice spacing*: "every step also holds for U(1) uniformly in `a`" kills an argument in 3D as in 4D, while a fixed-lattice statement may hold for U(1) and still be useless. In particular a 3D block-Poincaré test SU(2) vs U(1) is discriminating (the U(1) constant at fixed physical `ell` must blow up as `a → 0`, the SU(2) one should not), and is cheaper than 4D (no logarithmic running). Not a theorem; literature summary and a test design.

---

# Part II — the twisted-slab target T2F (added 2026-12-09, after the user approved the R^2 x T^2 route)

Geometry used below. Lattice spacing `a`, lattice `Lambda = (aZ/T a)(x1) x (aZ/S a)(x2) x (aZ/L)^2(x3,x4)`, `N = L/a` compact sites, time = `x1`, noncompact space = `x2` (`T, S → ∞` in the infinite-volume limit), compact directions `x3, x4`. Twisted Wilson measure

    d mu = Z^{-1} exp( beta sum_p b_p (1/2) Re tr U_p ) prod dU_e,

with `b_p = -1` exactly on the (3,4)-plaquettes whose lower corner has `x3 = x4 = (N-1)a` (one per `(x1, x2)`), `b_p = +1` otherwise. (Changing the corner is a change of variables `U_e → -U_e` on a set of links, so the gauge-invariant law does not depend on it.) Status of all items: PROOF REVIEW OPEN.

## PHYS-4 (reflection positivity with the twist)

**Lemma PHYS-4.** Let `Theta` be the reflection `x1 → -x1` through a site plane (`x1 = 0`) or a link plane (`x1 = a/2`). Then the twisted Wilson measure (finite periodic `x1`-extent `T` even, reflection planes taken pairwise) is reflection positive: `E[conj(Theta F) F] >= 0` for every bounded `F` depending only on links in `x1 >= 0` (site plane) or `x1 > 0` (link plane).

*Proof.* The twisted plaquettes are (3,4)-plaquettes; the set of them is invariant under `Theta`, because `Theta` fixes `x2, x3, x4`. Split the action: plaquettes contained in `{x1 > 0}`, their `Theta`-images in `{x1 < 0}` (with the same coefficient `b_p`, by invariance), plaquettes crossing the plane (all of type `(1, nu)`, coefficient `+1`), and, for a site plane, plaquettes lying in the plane. The weight of the plane plaquettes is a nonnegative function `P(U_plane)` of the plane links, which `Theta` fixes; write `P = P^{1/2} · Theta(P^{1/2})`. The remaining structure is exactly that of the untwisted Osterwalder–Seiler proof (Ann. Phys. 110 (1978) 440, Sect. 3): the crossing terms are `Re tr(V conj(Theta V))`-type with nonnegative coefficient, whose exponential is a convergent positive combination of `G_k conj(Theta G_k)`; the `x1 > 0` and plane weights are absorbed into `F`. Signs `b_p` enter only through `Theta`-invariant non-crossing terms. For the periodic `x1`-direction use the standard pair of reflection planes. QED.

## PHYS-5 (uniform decay ⇒ gap on the twisted slab, with any prefactor)

Let `W` be the class of Theorem 3 of BLOCK-POINCARE-TO-IR.md adapted to the slab: finite linear combinations of separated tensor words of smeared plaquette energies `Phi(f) = sum_p f(x_p)(s_p - E s_p)`, `f in C_c^1(R^2 x T^2_L)`, with time supports in `(alpha, b)`, `alpha > 0`.

**Hypotheses.** Along `a_j → 0`, couplings `beta_j`:
- (D) *uniform decay rate.* There is `m > 0` (independent of `j`) such that for every `F in W` there is `K_j(F) < ∞` with
  `|E[conj(Theta F) tau_{n a_j} F] - E[conj(Theta F)] E[tau_{n a_j} F]| <= K_j(F) e^{-m n a_j}` for all even `n`, uniformly in `T, S` large.
- (L) *continuum limit.* Separated moments of `W`-words converge, volume first (`T, S → ∞` along a subsequence) then `j → ∞`, to Schwinger functionals `S`.

**Proposition PHYS-5.** Under (D) and (L), for every `F in W` and `tau > 0` admissible (multiple of `2a_j` for large `j`), the limit satisfies the infrared inequality `D_F(tau) <= e^{-m tau} D_F(0)`, and in the OS reconstruction (time `x1`) the spectral measure of the OS vector of every `F in W`, orthogonal to the time-invariant vectors, is carried by `[m, ∞)`. In particular the Hamiltonian has no spectrum in `(0, m)` on the closed subspace generated by `W`.

*Proof.* Steps 2–4 of Theorem 3 (BLOCK-POINCARE-TO-IR.md) use only: RP of the finite-volume measures for site/link reflections in the time direction (PHYS-4 replaces Osterwalder–Seiler), time-translation invariance (the twist set is `x1`-invariant), the decay estimate with a `j`-uniform rate and arbitrary `F`-dependent prefactor (hypothesis (D) replaces Proposition 2), and the convergence (L). The spectral step removes `K_j(F)` exactly: at fixed `j` the spectral measure of `psi_F` for `T_j^2` on `[0,1)` is carried by `[0, e^{-2 m a_j}]`. Passing to the limit along the (L)-subsequence gives, for every admissible `t` (an unbounded set, e.g. all `t = 2 L^{-k} n`), `0 <= C_F(t) - c_F <= e^{-m t} (C_F(0) - c_F)`, where `C_F(t) = lim C^j_F(t)` and `c_F = lim c^j_F` (lower bound: at each `j`, `C^j_F(t) - c^j_F = int_{[0,1)} x^{t/(2a_j)} d nu_j >= 0`). In the OS reconstruction `C_F(t) = <psi_F, e^{-tH} psi_F> = ||P_0 psi_F||^2 + int_{(0,∞)} e^{-tE} d nu_F(E)`, `P_0` the projection on `ker H`. Letting `t → ∞` in the two-sided bound gives `||P_0 psi_F||^2 = c_F`, hence `int_{(0,∞)} e^{-tE} d nu_F <= e^{-mt} nu_F((0,∞))`. If `nu_F((0, m')) > 0` for some `m' < m`, the left side is `>= e^{-m't} nu_F((0,m'))`, which exceeds the right side for large admissible `t`. So `nu_F((0, m)) = 0`. QED.

*Comment.* (D) does not ask for (BP); (BP) is one way to get (D) (Proposition 2 of the BP note), a cluster expansion at the top RG level is another.

## PHYS-6 (Gaussian model: block Poincaré holds uniformly with the twist and fails without it)

**Setting.** `H` = real vector space of adjoint-valued link fields `a = (a_e^c)`, `c = 1,2,3`, on the slab lattice above with finite `T, S` (periodic), where the colour component `c` is periodic or antiperiodic in `x3`, `x4` according to the characters of `Ad_P, Ad_Q` (PHYS-2(c)): component 1 antiperiodic in `x3`, component 2 in both, component 3 in `x4`. (This is the linearization of the twisted theory around the twist-eater, in the twisted trivialization where the background is `U = 1`.) `Q = d*d + dd*` (lattice Hodge Laplacian on 1-cochains, Feynman gauge), which acts on each component `a^c_mu` as the scalar lattice Laplacian with the corresponding (anti)periodicity. Gaussian law `gamma = N(0, g^2 Q^{-1})`. Blocks: for `ell >= 4a`, boxes `I_k x I_{k'} x T^2_L` with `I_k = [k ell/2 - ell/2 - a, k ell/2 + ell/2 + a]` (side `ell + 2a`, centres `ell/2` apart); a block `B` is the set of (link, colour) coordinates whose link has both endpoints in the box.

**Theorem PHYS-6.** (a) For every `F in L^2(gamma)`,

    Var_gamma(F) <= C_0 sum_B E_gamma[ Var_B F ],   C_0 = 2 + 32 (L/ell)^2,

uniformly in `a`, `T`, `S` and `g`.
(b) In the untwisted (all components periodic) or abelian model, regularized by a small mass, `Q_eps = Q + eps^2` with `0 < eps <= 2 pi/(S a)` (so that the Gaussian is defined; the reviewer's correction of the earlier "remove the zero modes", which is not compatible with block conditioning), the best constant satisfies `C_0 >= (S a)^2/(8 pi^2 (ell + 4a)^2)` when `T >= S`; hence no uniform (BP) in infinite `x2`-volume.

*Proof of (a).* (i) *Spectral bound.* Each component is antiperiodic in at least one compact direction, so its Fourier modes have `k_3` or `k_4` in `(2 pi / L)(Z + 1/2)`; the lattice symbol `sum_mu 4 sin^2(k_mu a/2)/a^2` is then `>= 4 sin^2(pi a/(2L))/a^2 >= 4/L^2` (using `sin x >= 2x/pi` on `[0, pi/2]`). Thus `<u, Q u> >= (4/L^2) ||u||^2`, with `Q` normalized so that `<u, Q u> = sum_mu sum_{nu} sum_x |u_mu(x + a e_nu) - u_mu(x)|^2 / a^2`.
(ii) *Stable decomposition.* Let `phi_k(t) = max(0, 1 - |t - k ell/2| / (ell/2))`; then `sum_k phi_k = 1`, `0 <= phi_k <= 1`, `|phi_k(t + a) - phi_k(t)| <= 2a/ell`, and `supp phi_k` lies at distance `>= a` inside `I_k`. Put `chi_B(e) = phi_k(x1(m_e)) phi_{k'}(x2(m_e))`, `m_e` the midpoint of `e`, and `u_B = chi_B u`. Then `u_B` is supported in `B`, `sum_B u_B = u`. For a difference along `nu`,
`chi(y)u(y) - chi(x)u(x) = chi(y)(u(y) - u(x)) + (chi(y) - chi(x)) u(x)`, so
`|...|^2 <= 2 chi(y)^2 |u(y) - u(x)|^2 + 2 |chi(y) - chi(x)|^2 |u(x)|^2`.
Sum over `B`: `sum_B chi_B(y)^2 <= sum_B chi_B(y) = 1`; `chi_B` does not vary in `nu = 3, 4`; for `nu = 1, 2` at most 8 blocks have `chi_B(y) != chi_B(x)`, each with `|chi_B(y) - chi_B(x)| <= 2a/ell`. Hence
`sum_B <u_B, Q u_B> <= 2 <u, Q u> + 2 · 8 · 2 · (2a/ell)^2 a^{-2} ||u||^2 = 2 <u, Q u> + (128/ell^2) ||u||^2 <= (2 + 32 L^2/ell^2) <u, Q u>`, by (i).
(iii) *Linear functionals (Lions' lemma).* For `F = <v, a>`, `Var F = g^2 <v, Q^{-1} v>` and `Var_B F = g^2 <v_B, Q_BB^{-1} v_B>` (Gaussian conditioning: conditional covariance = inverse of the precision block). Put `u = Q^{-1} v`. Then
`<u, Q u> = <v, u> = sum_B <v_B, u_B> <= sum_B <v_B, Q_BB^{-1} v_B>^{1/2} <u_B, Q_BB u_B>^{1/2}`
`<= (sum_B <v_B, Q_BB^{-1} v_B>)^{1/2} (C_0 <u, Q u>)^{1/2}`,
using `<u_B, Q_BB u_B> = <u_B, Q u_B>` for `u_B` supported in `B` and (ii). So `<v, Q^{-1} v> <= C_0 sum_B <v_B, Q_BB^{-1} v_B>`.
(iv) *All of `L^2`.* Let `H_1` be the first Wiener chaos and `Pi_B` the orthogonal projection of `H_1` onto the closed span of the coordinates outside `B`. Then `E[ · | a_{B^c}] = Gamma(Pi_B)` (second quantization; e.g. Nualart, *The Malliavin calculus*, Sect. 1.1), which acts on the `n`-th chaos `H_1^{⊙n}` as `Pi_B^{⊗n}`. Step (iii) says `sum_B (I - Pi_B) >= C_0^{-1} I` on `H_1`. On `H_1^{⊗n}` the operators `(Pi_B)_i` (acting in factor `i`) are commuting projections with `Pi_B^{⊗n} <= (Pi_B)_i`, so `I - Pi_B^{⊗n} >= n^{-1} sum_i (I - Pi_B)_i` and `sum_B (I - Pi_B^{⊗n}) >= n^{-1} sum_i C_0^{-1} = C_0^{-1}`. For mean-zero `F = sum_{n>=1} F_n`, `Var F = sum ||F_n||^2` and `sum_B E Var_B F = sum_B ||(I - Gamma(Pi_B)) F||^2 = sum_n <F_n, sum_B (I - Pi_B^{⊗n}) F_n> >= C_0^{-1} Var F`. QED.

*Proof of (b).* Take `u` = a lowest nonzero mode varying in `x2`: `u_mu(x) = e cos(2 pi x2/(S a))` in a fixed colour/direction slot (periodic components allow it), `Q_eps u = lambda u`, `lambda = 4 sin^2(pi/S)/a^2 + eps^2 <= 8 pi^2/(S a)^2`, and `F = <Q_eps u, a>`. Then `Var F = g^2 lambda ||u||^2`. On the other hand `(Q_eps)_BB >= Q_BB`, and `Q_BB` is the Dirichlet form of `Q` restricted to fields supported in `B`, so (varying in `x1` or `x2` across a box of at most `n = ell/a + 3` sites) `Q_BB >= (4/(n+1)^2) a^{-2}` and `<v_B, Q_BB^{-1} v_B> <= a^2 (n+1)^2/4 · lambda^2 ||u_B||^2`. Summing with at most 4 blocks per link, `sum_B E Var_B F <= g^2 (ell + 4a)^2 lambda^2 ||u||^2`. Hence `C_0 >= 1/((ell + 4a)^2 lambda) >= (S a)^2/(8 pi^2 (ell + 4a)^2)`. QED. (Reviewer check 2026-12-09: PHYS-1..6 correct; numerically C ≈ 0.3 with twist, growing like S^2 without.)

**Use and limits.** This is the free-field version of (BP) for the twisted slab: the twist (non-abelian, PHYS-2) is exactly what makes `C_0` uniform, and the constant does not depend on `g`. It is not a statement about the interacting Wilson measure: the Gaussian is a gauge-fixed linearization, block conditioning of the true measure is on link variables with Haar measure, and the non-Gaussian corrections are logarithmically large in the UV (they renormalize `g`). Controlling them is the RG part of the programme (T2F-PROGRAM.md). Additive-Schwarz bounds of this type are standard in domain decomposition (Lions' lemma; Toselli–Widlund, *Domain Decomposition Methods*, 2005), and the chaos argument is the standard fact that Gaussian Gibbs samplers have their gap on linear functions (Amit 1991/1996). STANDARD / RELATED; the specific application (twist mass ⇒ volume- and cutoff-uniform BP on the slab) is CANDIDATE / PRIOR ART OPEN.
