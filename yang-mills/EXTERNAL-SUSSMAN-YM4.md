# External input: Sussman et al. "YM4 Lean" (independent SU(2) continuum construction)

Date 2026-12-09. Source (read-only, not modified): https://github.com/ethanwsussman/Yang--Mills-LLM-experiment , commit 3932084 (README), Lean source fingerprint 3dcd0129... (doc/verification.md, 2026-11-20). This note records what the repository provides for this branch. It is NOT a proof by this project and NOT a mass-gap result.

## 1. What the external theorem states

`YM4 Lean/Challenge.lean` (264 lines, imports only Mathlib) states `YangMills.wilson_subsequence : Wilson.ContinuumLimitFor (specialUnitary 2)`:

- Wilson weight `exp(-beta * sum_p (1 - Re tr(U_p)/2))` on the periodic torus of side `2 L^(M+K)`, lattice spacing `L^(-K)`, `L` odd and large.
- Bare coupling `g_K` = least positive root of the renormalization condition
  `E_g[Phi(chi) Phi(chi_0)] = (3 dim G g0^4 / pi^4) * int int chi(x) chi_0(y) / |x-y|^8`,
  where `Phi` = centered plaquette energy smeared with a fixed radial bump `chi` (support radius ~1/8), `chi_0 = chi(. - 3 e_1)`, `beta = 1/g^2`.
- Along a subsequence `K_j`: infinite-volume-then-continuum limits of all centered moments on separated tests; `g_{K_j}^2 K_j log L -> 24 pi^2/(11 C_adj)` (= 3 pi^2/11 for SU(2)); Euclidean axioms on collision-flat tests; decomposition into components each satisfying full OS axioms incl. spatial clustering; positive separated 2-point function and positive 4th cumulant.
- NOT included: uniqueness of the limit, other observables than tr F^2 (plaquette energy), mass gap.

## 2. Relation to this branch

1. **Second independent external input for Continuum rebase 262.** The weight is exactly our normalized fundamental-trace SU(2) weight (m=2, beta = 1/g^2), same as the OpenAI construction used in CONTINUUM-REBASE-262.md section 1. The rebase's phase-space hypotheses (compact phase space, probability measure on pure phases, clustering per phase) have a direct analogue in `HasOSDecomposition`. Use either construction; neither supplies (IR). Interface caveat: the Sussman phase measure is only stated as a probability measure (no full-support / continuity in xi claimed in the statement); the rebase theorem uses full support and continuity, so with this input only the averaged statement (no spectral mass of the mixture in (rho,1)) follows without extra work.
2. **Scale-setting convention (gate "scale").** The fixed reference 2-point condition above is a concrete nonperturbative renormalization condition with existence of a least root proved in Lean. It fixes the UV normalization at small g0; it does NOT give an intrinsic infrared mass scale, so gate "scale" (as defined in CONTINUUM-OBLIGATIONS.json) remains open.
3. **RP O(d) trick (RPM1).** `RP O(d) trick (RP1)/RPM1.tex`, Theorem A: for a random distribution on S'(R^d; T) with moments, invariance under the lattice hyperplane reflections {x_j=0}, {x_j +- x_k = 0} plus reflection positivity across them (for disjointly supported tests) implies full O(d) invariance, under weight restrictions on T. Relevant if we ever need rotation invariance for a lattice-derived limit ourselves instead of importing it. LLM-written, unverified by its authors and by us.
4. **Reusable Lean.** `YangMills/Construction/SpectralTheory/` (~1000 theorems): Borel functional calculus, projection-valued measures, positive semigroups `exp(-tH)`. This is exactly the toolset needed to formalize the spectral reduction of CONTINUUM-REBASE-262.md section 2.

## 3. Verification status

- Statement match checked here (text): `Formulation/WilsonDefinitions.lean` coincides line-for-line (blank lines ignored) with `Challenge.lean` minus the final `sorry` theorem; the proof `Formulation/WilsonSubsequence.lean` is stated against those definitions.
- Source scan of `YangMills/` and `Formulation/`: no `axiom`, `opaque`, `unsafe`, `implemented_by`, `extern`, `native_decide`, `debug.skipKernelTC`, custom `elab`/`macro`/`run_cmd`.
- Independent rebuild and `#print axioms` on the user's Mac: see section 4 (pending at time of writing).

## 4. Rebuild record

2026-12-10, user's Mac: `lake build YangMills Formulation Challenge` EXIT=0 (21146 jobs), `lake build Reconstruction` EXIT=0 (21286 jobs), no `sorry` warnings. `#print axioms` for `wilson_subsequence`, `su2_fixed_observable_continuum_limit`, `su2_continuum_limit`, `fixed_observable_continuum_of_components`: `[propext, Classical.choice, Quot.sound]`. Comparator not rerun. Full audit and T2F consequences: SUSSMAN-LEAN-AUDIT.md.
