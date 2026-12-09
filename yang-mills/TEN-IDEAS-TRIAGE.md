# Triage of ten proposed routes to the cube defect / mass gap

Date 2026-12-09. Input: ten idea cards supplied by the user (from another session), all aimed at the periodic 4D SU(2) cube defect
`Delta_N = 16 log Z_N - log Z_(2N) >= 0` (FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md) or directly at the gap. For each: what can actually be checked, whether it survives the U(1) test of IR-WEAKEST-FORM.md Proposition D (an argument whose every step also holds for 4D compact U(1) at weak coupling cannot be right, because that theory is gapless), and a priority. No idea below is claimed proved; nothing here closes a gate.

## Cheap check done: the free photon defect is not small (tools/free-photon-defect.py)

For the Gaussian (weak-coupling) part of 4D U(1) on the periodic `N^4` torus, the non-zero modes contribute `-(3/2) sum_{k != 0} log(beta lambda(k))` with `lambda(k) = sum_mu 4 sin^2(pi n_mu / N)` (three physical polarizations, `V - 1` non-zero momenta). Exact numerical sums give

| N | 16 S_N - S_2N | minus 30 log N |
|---|---|---|
| 4 | 9.484 | -32.105 |
| 8 | 34.602 | -27.781 |
| 16 | 56.075 | -27.102 |
| 32 | 77.019 | -26.953 |

where `S_N = sum_{k != 0} log lambda(k)`. So `16 S_N - S_2N = 30 log N - 26.9 + o(1)`, and the Gaussian part of the defect is `(45/2) log beta - 45 log N + O(1) = (45/2) log(beta/N^2) + O(1)`. The coefficient 45/2 is the same as for SU(2) at fixed `N` (the existing weak-coupling obstruction). Lesson: (i) the finite-size remainder `R_N` of a massless gauge field is logarithmic, not exponentially small; (ii) the defect is governed by the zero-mode ratio `beta/N^2`, which tends to 0 on the tuned trajectory (`beta ~ log N`), i.e. exactly where the Gaussian approximation is invalid and compactness of the holonomies (U(1)) or the non-abelian valleys (SU(2)) decide. In compact U(1) the scale invariance of the photon determinant makes `Delta_N` tend to a nonzero constant at fixed `beta`, not to zero. Any argument making `Delta_N` small without using a non-abelian step is therefore wrong.

## The ten ideas

**01 Paired RG for Z_N and Z_2N** (recursion `Delta^(j) <= Delta^(j+1) + eps_j`, `sum eps_j << 1`). Telescoping moves the problem to the last RG scale: `Delta^(final)` must be small, which requires the final effective theory to be in a gapped (strong-coupling) regime. That is the weak→strong crossover of RESEARCH-AUDIT-230 (Balaban covers only small effective coupling). Each `eps_j` at weak coupling must also absorb the `(45/2) log` zero-mode terms above. Checkable: only the bookkeeping (cancellation of local counterterms is exact since they are extensive). Survives U(1) only if the RG step uses asymptotic freedom; then it is the Balaban programme plus the crossover. Priority: medium (correct shape, but it is the whole problem).

**02 Gauge-invariant gluing of kernels `K(A,B) = ∫ dg e^{beta W(A,g,B)}`.** This kernel is the standard Wilson transfer matrix in temporal gauge (integrating the temporal links). "Residual dependence small in trace norm after long layers" is `Tr P^L - 1` small, which is literally the quantity bounded by the cube defect (`t_B <= exp(d_B) - 1`, eq. (1) of the propagation note). Reformulation, not a new estimate; false for U(1). Checkable: the identity is exact and already in the branch. Priority: low as a separate route (it is the target itself).

**03 Pressure subtraction `log Z_N = N^4 p_inf + R_N`, want `0 <= R_N <= C e^{-c N a}`.** The subtraction is exact (`Delta_N = 16 R_N - R_2N`). The bound on `R_N` with `c` independent of `a` is equivalent, up to entropy factors, to a finite-volume gap at physical scale; it is false for the photon (check above: `R_N` logarithmic). So it is a correct but circular target. The sign `R_N >= 0` is also not automatic (Gaussian part above is negative for `N^2 >> beta`). Priority: low as a method, useful as a clean statement of the target.

**04 Closed differential inequality via Schwinger–Dyson.** The identity `Delta_N'(beta) = 96 N^4 (<s_p>_N - <s_p>_2N)` is correct (6 plaquettes per site, `d/d beta log Z_N = 6 N^4 <s_p>_N`). A homogeneous inequality `Delta' <= C Delta` is impossible: `Delta_N` vanishes to order `floor(N/4)` at `beta = 0` (exact cumulant cancellation) and would stay 0, while `Delta_N > 0`. Any valid inequality must contain a source of size at least `(45/2)/beta` at fixed `N` (obstruction note). SD equations do contain non-abelian terms (Makeenko–Migdal loop equations), so the idea is not U(1)-killed in principle, but the source term is the whole difficulty. Checkable: the plaquette difference by Monte Carlo is far below statistical noise (`~ 1e-5` at N=4) — not cheap. Priority: medium-low.

**05 Renormalized spin foams / SU(2) recoupling.** Character expansion and the dual spin-foam representation are known (Oeckl–Pfeiffer 2001; Conrady 2005). Positive: the sign structure of 6j/15j symbols is genuinely non-abelian (the U(1) dual is a positive integer-flux model), so it passes the U(1) test. Negative: at weak coupling `c_j/c_0 -> (2j+1)` up to `exp(-j(j+1)/beta)`, so spins up to `~ sqrt(beta)` contribute and there is no small parameter; no known mechanism controls the signed sum. Checkable: small 3D/4D spin-foam sign statistics on 2^4–3^4 lattices (expensive, Mac). Priority: high as research, low as a near-term check.

**06 Approximate Markov property `I(A:C|B) <= eps(l)`.** For the Euclidean Wilson measure the Markov property is exact (`I = 0` once `B` separates `A` and `C` by one plaquette layer), so the statement has content only for the quantum vacuum on a time slice. There, exponential decay of CMI is a consequence of a gap, not known to imply it, and in the photon vacuum CMI decays polynomially. Priority: low.

**07 Collective (block) Poincaré inequality** [implication to (IR) now proved: BLOCK-POINCARE-TO-IR.md] `Var(f) <= C sum_B E Var(f | U_{B^c})`, blocks of fixed physical size, `C` independent of `a` and volume. Strongest of the ten: a uniform block-dynamics gap implies exponential decay of Euclidean correlations at the block scale (Martinelli–Olivieri / Stroock–Zegarlinski type argument), and by the spectral argument of IR-WEAKEST-FORM.md even F-dependent prefactors then give the gap, so it implies (IR_K). It is false for the photon (for Gaussian fields the block Gibbs sampler has `C ~ (L/l)^2`), so a proof must use non-abelian input, which is consistent with Proposition D. It is the "one cube" criterion (Bhattacharjee et al., unaudited). Checkable: (a) the implication Poincaré ⇒ (IR_K) can be written rigorously for the Wilson measure — cheap, worth doing; (b) numerically, block heat-bath autocorrelation on 8^4–16^4 on the Mac — informative but not proof. Priority: highest.

**08 Electric/magnetic uncertainty lower bound.** For U(1) the uncertainty bound is mode by mode and gives `omega_k ~ |k| -> 0`, so it fails unless it uses the non-abelian valleys (`x^2 y^2` mechanism; B. Simon, Ann. Phys. 146 (1983) 209: discrete spectrum although classical valleys are non-compact). That mechanism gives a gap only in finite volume, scaling like `g^{2/3}/L` (Lüscher's small-volume regime), which goes to 0 as `L -> infinity` at fixed `g`. Turning it into an infinite-volume bound needs the running coupling `g(L)` to grow, i.e. again the crossover. Priority: medium (the right non-abelian mechanism, known obstruction to uniformity).

**09 Cancellation of Fisher zeros in `Z_N^16/Z_2N`.** For `Delta_N` to be small the normalized zero measures of `Z_N` and `Z_2N` must agree to `o(N^{-4})` in the relevant potential; nothing distinguishes SU(2) from U(1) here, and numerical zeros near `2.18 ± 0.2i` on 4^4 are already inside the strip needed earlier (FOUR-DIMENSIONAL-PARABOLIC-ZERO-FREE-CRITERION.md). Priority: low.

**10 Contradiction from states with energy -> 0.** Sequences `f_n ⊥ Omega` with `<f_n, H f_n> -> 0` that look like the vacuum on local observables exist in every gapless theory (photon wave packets), with no contradiction with normalization or orthogonality (they converge weakly to 0). Locality, positivity and gauge identities alone cannot exclude them (Proposition D; Proposition C and IR-ALL-ORDERS-OBSTRUCTION show even all UV data do not). Only asymptotic freedom could, and no mechanism is known. Priority: low as stated; it is a restatement of the goal.

## Recommendation

1. Idea 07 first: write the rigorous implication "block Poincaré with `a`-independent constant ⇒ (IR_K) ⇒ gap" for the Wilson measure (cheap, connects to Theorems A/B/E), then measure block heat-bath relaxation on the Mac as a sanity check (4D SU(2) vs U(1), 8^4–16^4).
2. Ideas 05 and 08 are the only ones whose core mechanism is non-abelian; keep them as research directions.
3. Ideas 02, 03, 06, 09, 10 are reformulations of the target or are killed by the U(1) test; do not spend compute on them.
4. Ideas 01 and 04 are the right shape but reduce to the crossover / source term.
