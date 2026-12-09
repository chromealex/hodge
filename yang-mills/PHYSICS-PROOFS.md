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
