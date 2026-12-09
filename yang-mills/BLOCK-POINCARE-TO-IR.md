# Block Poincaré inequality ⇒ (IR) for the Sussman limit ⇒ mass gap

Date 2026-12-09. Follows IR-WEAKEST-FORM.md (Theorems A, B, E) and TEN-IDEAS-TRIAGE.md (idea 07). We prove rigorously that a block Poincaré inequality for the actual periodic SU(2) Wilson measures, with constants independent of the lattice spacing and the volume, implies the infrared inequality (IR) for the external continuum limit, hence a mass gap in almost every pure phase. **The hypothesis (BP) is not proved**; it is the "one cube" type estimate and is false for weakly coupled U(1) (photon), so any proof of it must use non-abelian input. This note proves only the implication.

## 1. Setting and hypothesis

Lattice: the periodic 4D torus `Λ` of Challenge.lean at stage `j` (mesh `a_j = L^{-K_j}`, coupling `g(K_j)`, `beta_j = 1/g(K_j)^2`), side `2 L^{v}` in physical units, Wilson probability `mu = mu_{j,v}` on link variables `U = (U_e)`, `U_e in SU(2)`. Plaquettes touching a link set `X` form its Markov neighbourhood: for a link set `B`, the conditional law of `U_B` given `U_{B^c}` depends only on the links of `B^c` sharing a plaquette with `B` (call this set `∂B`). This is immediate from the product form of the Wilson density.

Blocks: fix a physical side `ell > 0`. A block is the set of links inside a lattice cube of side `ell/a_j` (rounded), and `𝔅` is the family of such cubes translated by multiples of `ell/(2 a_j)` in each direction. Two blocks are *adjacent* if `B' ∩ (B ∪ ∂B) ≠ ∅`. Let `z` be the maximal number of blocks adjacent to a given one, `M` the maximal number of blocks containing a given link, and `r` the maximal physical distance between points of two adjacent blocks. `z`, `M` and `r/ell` are geometric constants independent of `j` and the volume (for `ell/a_j >= 2`).

Write `E_B f = E_mu[f | U_{B^c}]`, `Var_B f = E_B|f - E_B f|^2`.

**(BP)** There is `C < infinity`, independent of `j` and `v`, such that for every `f in L^2(mu_{j,v})`

    Var_mu(f) <= C sum_{B in 𝔅} E_mu[ Var_B f ].

Equivalently: the *block heat-bath dynamics* (each block carries an independent rate-1 Poisson clock; at a ring, `U_B` is resampled from `mu(· | U_{B^c})`) has generator `L = sum_B (E_B - I)`, self-adjoint and `<= 0` on `L^2(mu)`, Dirichlet form `𝓔(f,g) = sum_B E[(f - E_B f) conj(g - E_B g)]`, and (BP) says `spec(-L) ∩ (0, 1/C) = ∅` on mean-zero functions. In particular `|| P_t f - E f ||_2 <= e^{-t/C} sd(f)`, `P_t = e^{tL}`, `sd(f) = Var(f)^{1/2}`.

## 2. Lemma 1 (finite speed of propagation)

Let `f` depend only on links in a set `X_f`, let `B_0` be a block with physical distance `delta` from `X_f`, and put `k_0 = floor(delta / r)`. Then for every `s >= 0`

    || (I - E_{B_0}) P_s f ||_2 <= 2 sd(f) eps(s)^{1/2},
    eps(s) = sum_{k >= k_0} (z s)^k / k!.

*Proof.* Choose for each block a measurable update map `Phi_B(U_{∂B}, r)` with `r` uniform on `[0,1]` such that `Phi_B(·, r)` has law `mu(U_B in · | U_{∂B})` (possible: compact metric state spaces, continuous Wilson kernel). Realize the dynamics from any initial `eta` by the clocks `omega` and the uniforms; call it `eta_s`. Given `eta`, draw `xi_B0 ~ mu(· | eta_{B_0^c})` and let `eta' ` be `eta` with `U_{B_0}` replaced by `xi`. Run both dynamics with the same clocks and uniforms. If at a ring of block `B` the two configurations agree on `∂B`, they agree on `B` afterwards. Hence the disagreement set at time `s` is contained in the union of blocks `B_k` reachable from `B_0` by a chain `B_0, B_1, ..., B_k` of successively adjacent blocks whose clocks ring at increasing times in `(0, s]`. To reach `X_f` such a chain needs `k >= k_0`. There are at most `z^k` chains of length `k`, and the probability that `k` given independent rate-1 clocks ring in increasing order within `(0,s]` is `s^k / k!`. So the event `R` "disagreement reaches `X_f` by time `s`" depends only on the clocks and has `P(R) <= eps(s)`, uniformly in `eta, xi`.

Now `(I - E_{B_0}) P_s f (eta) = E_{xi, omega}[ f(eta_s) - f(eta'_s) ] = E_{xi,omega}[ (f(eta_s) - f(eta'_s)) 1_R ]`. Cauchy–Schwarz in `(xi, omega)` gives `|...|^2 <= eps(s) E_{xi,omega}|f(eta_s) - f(eta'_s)|^2`. Integrate over `eta ~ mu`. Replace `f` by `f - E f` (this changes neither side). Since `eta' ~ mu` when `eta ~ mu` and the dynamics preserves `mu`, `E|f(eta_s) - f(eta'_s)|^2 <= 2 E|f(eta_s)|^2 + 2 E|f(eta'_s)|^2 = 4 Var f`. QED.

## 3. Proposition 2 (BP ⇒ exponential decay of covariances, L^2 form)

Let `f, g in L^2(mu)` depend on link sets `X_f, X_g` at physical distance `d`, and let `n_g` be the number of blocks meeting `X_g`. Under (BP),

    |Cov_mu(f, g)| <= (2 n_g T + 1) sd(f) sd(g) e^{-kappa k_0},
    k_0 = floor((d - r)/r),  T = k_0/(e^2 z),
    kappa = min( (1 - e^{-2})/2 , 1/(e^2 z C) ).

*Proof.* `d/ds <P_s f, g> = <L P_s f, g> = -𝓔(P_s f, g)`, so for every `T`

    Cov(f,g) = int_0^T 𝓔(P_s f, g) ds + Cov(P_T f, g).

The last term is at most `e^{-T/C} sd(f) sd(g)`. In `𝓔(P_s f, g) = sum_B E[((I - E_B) P_s f) conj((I - E_B) g)]` only the `n_g` blocks meeting `X_g` contribute (`(I - E_B) g = 0` otherwise). For such `B`, the distance to `X_f` is at least `d - r`, and by Lemma 1 and `||(I - E_B) g||_2 <= sd(g)` each term is at most `2 sd(f) sd(g) eps(s)^{1/2}`. For `s <= T = k_0/(e^2 z)`: `eps(s) <= e^{zT} (zT)^{k_0}/k_0! <= e^{zT} (e z T/k_0)^{k_0} = e^{-(1 - e^{-2}) k_0}`. Hence the integral is at most `2 n_g T sd(f) sd(g) e^{-(1 - e^{-2}) k_0 / 2}`, and `e^{-T/C} = e^{-k_0/(e^2 z C)}`. QED.

The rate `kappa/r` per unit physical distance is independent of `j` and the volume. The prefactor contains `n_g` and `sd(f) sd(g)`; for smeared `tr F^2` words these blow up as `a_j -> 0` (contact terms make `sd ~ a_j^{-2}`). The next step shows this does not matter.

## 4. Theorem 3 (BP ⇒ (IR) on the external limit)

**Theorem 3.** Assume Challenge.lean's `wilson_subsequence` (the external input of IR-WEAKEST-FORM.md section 0), and assume (BP) with constants `C, ell` (hence `z`, `r`) independent of `j` and of the torus size `v`, for the measures `mu_{j,v}` along Sussman's sequence. Put `m_* = kappa / r` (physical units). Then for every `tau > 0` that is a multiple of `2 a_j` for all large `j` (e.g. `tau = 2 L^{-k}`, any `k`), (IR) holds for the limit `S` with `rho = exp(-m_* tau)`. Consequently (Theorem A of IR-WEAKEST-FORM.md; the restriction on `tau` is harmless since (IR) at one `tau` suffices) almost every pure phase has mass gap `>= m_*`.

*Proof.* Fix `F in W` (finite combination of separated positive-time tensor words of smeared plaquette energies, supports in times `(a, b)`, `a > 0`). At stage `(j, v)` let `F^{(j,v)}` be its lattice version as in Challenge.lean (`smear` with periodization, centred). It is a bounded function of finitely many links.

Step 1 (covariance decay at fixed `j`). Let `Theta` be the time reflection `x_3 -> -x_3`; on the lattice it maps the site plane `x_3 = 0` to itself (Challenge.lean's sites are at integer multiples of `a_j`, plaquette barycentres at half-integers). Put `G_n = tau_{n a_j} F`, `n` even. `conj(Theta F)` lives at times in `(-b, -a)` and `G_n` at `(a + n a_j, b + n a_j)`, so their supports are at physical distance at least `n a_j + 2a`, also across the periodic wrap once `v` is large. Proposition 2 gives

    |E_{mu_{j,v}}[conj(Theta F) G_n] - E[conj(Theta F)] E[G_n]| <= K_j(F) (1 + n a_j) e^{-m_* n a_j}

with `K_j(F)` depending on `j` and `F` but not on `v` or `n` (`n_g` is bounded by the fixed box of `F`, and `sd` of the lattice words is bounded uniformly in `v` because they are bounded functions; we also used `T ∝ k_0 ∝ n a_j`).

Step 2 (infinite volume at fixed `j`). Along Sussman's sequence `v = v_j(t) -> infinity`, the separated centred moments converge (`z j` in Challenge.lean). The expressions in Step 1 are finite combinations of such moments with separated tensor tests (`conj(Theta F) ⊗ G_n` is separated). Passing to the limit in `v`, the limiting lattice functional `C^j_F(n) = lim_v E[conj(Theta F) G_n]` satisfies

    |C^j_F(n) - c^j_F| <= K_j(F)(1 + n a_j) e^{-m_* n a_j},   c^j_F = lim_v E[conj(Theta F)] E[F].

Step 3 (exact spectral inequality at fixed `j`). The Wilson measure is reflection positive for reflections through site planes (Osterwalder–Seiler, Ann. Phys. 110 (1978) 440), and so are its periodic finite-volume versions, uniformly; positivity passes to the limit, as does time-translation invariance. By the standard lattice OS construction (RP + translation invariance), `C^j_F(n) = <psi, A^{n/2} psi>` for `n` even, with `A = T_j^2 >= 0` a self-adjoint contraction (`T_j` the normalized one-step transfer operator of the limit; using two steps avoids any sign question for `T_j`) and `psi` the OS vector of `F`. Let `nu` be the spectral measure of `psi` for `A` on `[0,1]`. Then `int x^k dnu -> nu({1})` as `k -> infinity`, and Step 2 says `int x^k dnu -> c^j_F`; so `nu({1}) = c^j_F` and

    int_{[0,1)} x^k dnu(x) <= K_j(F)(1 + 2k a_j) e^{-2 m_* k a_j}   for all k.

For any `b in (e^{-2 m_* a_j}, 1)`, `b^k nu([b,1)) <=` the right side; letting `k -> infinity` gives `nu([b,1)) = 0`. Hence `nu` is carried by `[0, e^{-2 m_* a_j}] ∪ {1}`. With `p = tau/(2 a_j)` (an integer) and `y = x^p`, the measure `nu∘(x -> x^p)^{-1}` is carried by `[0, rho] ∪ {1}`, `rho = e^{-m_* tau}`, and on that set `y(1 - y) <= rho (1 - y)`. Integrating,

    D^j_F(tau) := C^j_F(tau) - C^j_F(2 tau) <= rho [C^j_F(0) - C^j_F(tau)] = rho D^j_F(0),

where `C^j_F(t)` denotes `C^j_F(t/a_j)`. The constant `K_j(F)` has disappeared: the inequality is exact at every `j`, with the same `rho`.

Step 4 (continuum). By Challenge.lean, `C^j_F(t) -> C_F(t)` as `j -> infinity` for `t in {0, tau, 2 tau}` (separated tensor tests; the iterated limit `v` then `j` is exactly the `z`-sequence of the statement). The inequality `D^j_F(tau) <= rho D^j_F(0)` passes to the limit: `D_F(tau) <= rho D_F(0)` for every `F in W`, which is (IR). QED.

## 5. Remarks

1. **What is uniform and what is not.** Only the *rate* `m_* = kappa/r` must be uniform in `j`; it is determined by `C`, the physical block size `ell` and the geometric constant `z`. All ultraviolet growth (contact terms, number of plaquettes in a box) sits in `K_j(F)` and is removed exactly by the spectral step at fixed `j`. This is the point where the earlier worry about `sd ~ a^{-2}` is resolved.
2. **Constant.** `m_* = min((1 - e^{-2})/2, 1/(e^2 z C)) / r` with `r ≈ 2 sqrt(4) ell + O(a)` for overlapping cubes. For large `C` this is `m_* ≈ 1/(e^2 z C r)`: the mass is of order `1/(C · ell)`, as expected.
3. **U(1) consistency.** For the free photon, block Gibbs samplers have `C ~ (L/ell)^2` (Gaussian precision-matrix condition number), so (BP) fails with uniform `C`, in agreement with the photon being massless. (BP) is therefore a genuinely non-abelian hypothesis, consistent with Proposition D.
4. **Relation to the cube-defect programme.** (BP) is formulated for the infinite-volume-limit measures through uniformity in `v`; it does not require the cube defect `Delta_N` to be small, and it bypasses the finite-temperature question entirely (Step 2 takes the volume to infinity at fixed `j` before the spectral step).
5. **Literature.** "Uniform spectral gap of a local reversible dynamics ⇒ exponential decay of correlations" is classical for lattice spin systems (Martinelli, Lectures on Glauber dynamics for discrete spin models, Saint-Flour 1997; Stroock–Zegarlinski 1992), usually with `L^infinity` norms. The `L^2` coupling form of Lemma 1, its use with physical-size blocks, and Steps 3–4 (exact lattice spectral step removing UV prefactors, landing on the Sussman limit) are the assembled increment here. The external "one cube estimate" preprint (Bhattacharjee et al., unaudited) states a related sufficient criterion; we did not compare the exact hypotheses.

Status: implication proved here (PROOF REVIEW OPEN). Hypothesis (BP) for SU(2) along the tuned trajectory: OPEN, and it is the remaining core problem.
