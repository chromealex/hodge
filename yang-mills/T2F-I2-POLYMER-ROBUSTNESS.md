# T2F (I2): robustness of Misumi's fixed-N theorem under RG polymer corrections

Date 2026-12-10. Follows T2F-PROGRAM.md §4.1. Source read: T. Misumi, arXiv:2612.00849v1 (full HTML text, Secs. II–V, III.3; local copy in project files ym-t2f/). Status of everything here: PROOF REVIEW OPEN. PHYS-7, PHYS-8, PHYS-9 have complete proofs; Proposition R-I2(a) is proved modulo Misumi's own lemmas used as stated (re-check points A–C listed); (b) is open.

## 0. What (I2) has to deliver

After the RG of (I1) stops at the scale `ell_top` where the running coupling equals a small `g`, we are left with a twisted lattice `Z^2 x (Z/N_*)^2` (`N_*` fixed) and an endpoint measure. Lemma R-I2 asks that Misumi's Theorem 1 (exponential clustering of *all* local gauge-invariant observables, rate `mu_*` independent of volume and of small `g`, arbitrary prefactor) survive the corrections that distinguish the endpoint measure from the pure twisted Wilson measure. Theorem 1 in that form is exactly hypothesis (D) of PHYS-5, which then yields the gap.

We split R-I2:
- **R-I2(a)** (this note): Theorem 1 holds for
  `d mu ∝ exp(-beta S_0^{tw}(U)) prod_X (1 + rho_X(U)) prod_e dU_e`,
  where the `rho_X` are gauge-invariant (in particular invariant under centre-valued gauge transformations), supported on connected sets `X` of the coarse lattice, and *globally* bounded: `sup_U |rho_X(U)| <= eps e^{-kappa_0 |X|}`.
- **R-I2(b)** (open, part of the (I1)/(I2) interface): the Sussman endpoint (small-field effective action plus large-field regions with suppression `e^{-p(g)}` per block) can be written in the form (a), with `eps → 0` as `g → 0`, after re-expressing large-field activities relative to the coarse Wilson weight.

## 1. PHYS-7 (exact centre-sign summation with arbitrary gauge-invariant insertions)

Misumi, Sec. IV.2: after the fibre gauge fixing, each link above a base edge `e` is written `U_e(y) = eta_e V_e(y)` with a sign `eta_e = ±1` common to the whole fibre and `V_e` in the half with positive average trace; Haar measure splits into the uniform sign and a continuous measure. The sign enters only the base (12-)plaquettes, through `eta_p = prod_{e in ∂p} eta_e`, and the base action summed over the fibre is `N^2 - eta_p h_p(q)`. His Eq. (36): on an open rectangle, `sum_{eta} prod_e (1/2) e^{beta sum_p eta_p h_p} = prod_p cosh(beta h_p)`.

**Lemma PHYS-7.** Let `F(eta, q)` be bounded and invariant under the base centre gauge transformations `eta_e → s_x eta_e s_{x'}` (`s_x = ±1`). On an open rectangle,

    sum_{eta} prod_e (1/2) e^{beta sum_p eta_p h_p(q)} F(eta, q) = prod_p cosh(beta h_p(q)) · E_{nu_q}[ F~(eta_P, q) ],

where `F(eta, q) = F~((eta_p)_p, q)` and `nu_q` is the product measure on plaquette signs with `nu_q(eta_p = ±1) = e^{±beta h_p}/(2 cosh beta h_p)`.
Any gauge-invariant function of the original links (in particular every polymer `rho_X` and every gauge-invariant observable) is such an `F`, and it depends on the signs only through the `eta_p` with `p` inside its support.

*Proof.* Misumi shows (proof of (36)) that on an open rectangle the map `(eta_e) → (eta_p)` is onto and every fibre has the same cardinality `2^{|E| - |P|}`, the fibres being the orbits of the vertex centre gauge group. A function invariant under that group is therefore a function `F~` of `(eta_p)`, and
`sum_eta 2^{-|E|} e^{beta sum eta_p h_p} F = 2^{-|P|} sum_{(eta_p) in {±1}^P} prod_p e^{beta eta_p h_p} F~ = prod_p cosh(beta h_p) E_{nu_q} F~`.
For the second claim: `U_e(y) → s_x U_e(y) s_{x'}` with `s = ±1 · 1_2` constant on fibres is an SU(2) gauge transformation, so a gauge-invariant function of the links is invariant; restricted to the decomposition it is a function of `(eta_p, V)`, and only signs of plaquettes whose links it reads can enter. QED.

*Consequence.* The exact sign summation of Misumi does **not** require the action to be exactly Wilson: insertions `prod_X (1 + rho_X)` are simply averaged against the same product measure `nu_q`, and remain local (each depends on the independent signs `eta_p`, `p ⊂ X`). This removes item 3 of the list in T2F-PROGRAM.md §4.1; no low-temperature vortex expansion is needed.

## 2. PHYS-8 (Mayer form of a polymer-corrected action)

**Lemma PHYS-8.** If `V = sum_X K_X` with `sup |K_X| <= eps e^{-kappa |X|}`, `eps <= 1`, then `e^{-V} = prod_X (1 + rho_X)`, `rho_X = e^{-K_X} - 1`, with `|rho_X| <= 2 eps e^{-kappa |X|}`, and `rho_X` inherits gauge invariance, centre symmetry and support from `K_X`. Expanding the product, `e^{-V} = sum_{families {X_1, ..., X_k}} prod_i rho_{X_i}` (finite volume, finitely many `X`).

*Proof.* For real `|t| <= 1`, `|e^{-t} - 1| <= e^{|t|} - 1 <= (e - 1)|t| <= 2|t|` (convexity of `e^s` on `[0,1]`). The rest is distributivity. QED.

## 3. PHYS-9 (averaging a small polymer gas over the independent centre signs)

**Lemma PHYS-9.** Let `nu` be a product probability measure on `{±1}^P` (P = base plaquettes), and `rho_X(eta)` functions of the signs `eta_p`, `p ⊂ X`, for connected `X`, with `sup |rho_X| <= eps e^{-kappa|X|}`. If `eps` is small and `kappa` large (depending only on the lattice animal constant), then
`E_nu prod_X (1 + rho_X) = prod_Y (1 + rho~_Y)` with `rho~_Y` supported on connected `Y`, depending only on the parameters of `nu` on `Y` (here: on `q` through `h_p`, `p ⊂ Y`), and `sup |rho~_Y| <= 2 eps' e^{-kappa'|Y|}`, `eps' = O(eps)`, `kappa' = kappa - O(1)`.

*Proof.* Expand `prod_X(1 + rho_X)` into families; take `E_nu`. Since `nu` is a product measure, expectations of products over families whose supports are pairwise disjoint factorize. Grouping families into connected clusters gives a polymer representation `E_nu prod_X (1+rho_X) = sum over families of pairwise disjoint connected clusters Y of prod Phi(Y)`, `Phi(Y) = E_nu[sum over families of X's whose union is the connected set Y of prod rho_X]`, `|Phi(Y)| <= sum_{families covering Y} prod eps e^{-kappa|X|} <= (C eps)^{...} e^{-(kappa - c)|Y|}`. The Kotecky–Preiss criterion (Kotecky–Preiss, CMP 103 (1986)) then gives `log E_nu(...) = sum_Y psi(Y)` with connected `Y` and `|psi(Y)| <= eps'' e^{-kappa''|Y|}`; set `rho~_Y = e^{psi(Y)} - 1` and use PHYS-8. All bounds use only `sup|rho_X|`, so they are uniform in the parameters of `nu`. QED (standard cluster expansion; written out for the reviewer to check constants only.)

## 4. Proposition R-I2(a) (proof modulo Misumi's own lemmas, used as stated)

**Proposition R-I2(a).** Fix `N_* >= 2`. Let the endpoint measure be

    d mu ∝ exp(-beta S_0^{tw}(U)) prod_X (1 + rho_X(U)) prod_e dU_e

on `Lambda_2 x (Z/N_*)^2` (open base rectangle), where each `rho_X` is (i) measurable and bounded with `sup_U |rho_X| <= eps e^{-kappa_0 |X|}` on the whole configuration space, (ii) gauge invariant, (iii) invariant under both compact centre transformations (Misumi's Lemma 3 symmetry), (iv) supported on a connected set `X` of base sites (with their fibres and adjacent edges). Then there are `eps_0(N_*)`, `kappa_*(N_*)`, `beta_0(N_*)` such that for `eps <= eps_0`, `kappa_0 >= kappa_*`, `beta >= beta_0`, the conclusion of Misumi's Theorem 1 holds: an infinite-volume reflection-... (see the RP caveat below) translation-invariant state with `|<F F'_x>_c| <= c_{F,F'} e^{-mu_*(|x_1| + |x_2|)}` for all local gauge-invariant `F, F'`, with any `mu_* < omega_0(N_*)` admissible in Misumi's (63).

*Proof.* We use the following statements of arXiv:2612.00849v1 exactly as stated there: Lemma 1–2 (global bounds and positive quadratic decomposition, Sec. IV.1), the centre-sign identity (36), the selection identity (51) and its proof (App. D.2), Lemma 3 (centre symmetry), Lemma 4 (covariance decay), Lemma 7 with Eqs. (80)–(81) (Gaussian bounds with complex cuts; *derivatives fall on the Gaussian density*, Eq. (81)), the sufficient condition (82) for the overlap/forest/Mayer sums, and Lemma 8 (coefficient bounds).
1. *Signs.* By PHYS-7 the base-edge sign sum produces `prod_p cosh(beta h_p)` times `E_{nu_q} prod_X (1 + rho_X)`. By PHYS-9 (for each fixed `q`) this equals `prod_Y (1 + rho~_Y(q))` with the same type of bounds, now functions of the continuous coordinates only, still invariant under the compact centre transformations (these act on `q` and commute with the sign sum, Misumi App. D.1).
2. *Selection identity.* Add the labels `Y` (factors `rho~_Y`) as a fifth type of elementary factor with full support `S_Y` = all real components of the blocks in `Y`. Unlike potential labels they carry no exclusion with respect to large-field components (they are not part of the Gaussian/Taylor split), exactly like Misumi's marks. The proof of (51) in App. D.2 (independent presence/absence of non-component labels) then gives the exact identity `Z = sum_I <prod_{alpha in I} f_alpha>_C` with the enlarged label set.
3. *Gaussian estimates.* In Misumi's estimates every elementary factor enters only through absolute bounds on the real integration domain, while all derivatives produced by the forest interpolation and the complex cut deformation are placed on the Gaussian density (Eqs. (62), (81)). A bounded measurable factor `rho~_Y` therefore contributes its sup norm: weight `w_Y = sup |rho~_Y| <= 2 eps' e^{-kappa'|Y|}`. Holomorphy in the cut parameters `theta` of each coefficient is unaffected (the factors do not depend on `theta`). Lemma 7 is unaffected (no Hessians are removed for these factors).
4. *Convergence.* Condition (82) for the enlarged family: the old part is `O(|g_0|)` by (53); the new part is `sup_u sum_{Y ∋ u} 2 eps' e^{-kappa'|Y| + (h + log c_2 + 8)|S_Y| + l_Y}`. With `|S_Y| <= 3 N_*^2 · 3 |Y|` (three blocks per base site) and `l_Y <= |Y|`, this is `<= 2 eps' sum_{Y ∋ u} e^{-(kappa' - 9 N_*^2 (h + log c_2 + 8) - 1)|Y|}`, which is `O(eps')` once `kappa'` exceeds that bracket plus the logarithm of the lattice-animal constant. So (82) holds for `eps`, `g_0` small and `kappa_0 >= kappa_*(N_*)`; note `h` was fixed by Misumi before `beta`, depending on `N_*` and the rates.
5. *Decay.* Lemma 8 and the maximum-modulus cut argument (Sec. V.2) only use (82), Lemma 7 and the finite range of supports relative to the long-gap distance `l_0`; the new factors have exponentially decaying size, and a factor straddling a long gap pays `e^{-kappa'|Y|} <= e^{-kappa' l_0}`, absorbed by choosing `kappa_0` large compared with `(3 kappa + zeta)`. The rest of Sec. V (clustering for marked sources) is unchanged.
QED, conditional on Misumi's lemmas.

**Caveats (re-check points for the reviewer).**
- (A) Whether some estimate in App. D uses a property of the potentials beyond absolute bounds (e.g. positivity `W >= 0` of *every* non-Gaussian factor, used to bound `e^{-W} <= 1`). Our `1 + rho~_Y` may be negative only if `eps' > 1`; for small `eps'` positivity of the full density is kept, but individual factors `rho~_Y` are signed. Misumi's potential factors `e^{-R_A} - 1` are also signed, so signed factors are already admitted.
- (B) Reflection positivity of the endpoint state: needed for the spectral conclusion. It is not a property of `rho` in general; in T2F it must come from RP of the fine twisted measure (PHYS-4) transported through the RG (Balaban blocking respects reflections through block boundaries). For PHYS-5 we only need decay of reflected covariances of the *fine* measure, which follows from decay at the endpoint once observables are transported, so RP of the endpoint is not needed.
- (C) Infinite volume: Misumi takes open-rectangle limits; our `rho` must be defined consistently for all rectangles (true for an RG endpoint built on a large torus and restricted, up to boundary polymers; this is part of R-I2(b)).

## 5. R-I2(b) — the interface with Sussman's endpoint (open)

Balaban-type endpoints are not globally bounded perturbations: the effective action exists only on small-field configurations, and large-field regions `Y` carry activities bounded by `e^{-p(g)|Y|}` with *unintegrated* fine fields inside. To bring this to form (a):
- small-field part: `K_X` bounded on the small-field domain by `eps e^{-kappa|X|}` (Balaban's analyticity bounds) — fine there;
- large-field part: define the activity relative to the coarse Wilson weight, `rho_Y = (large-field integral)/exp(-beta S_0^{tw}|_Y)`. On a large-field block `S_0 >= c` so the Wilson weight is itself `<= e^{-c beta}`, and the ratio need not be small. Alternative: modify Misumi's large-field treatment to accept external large-field polymers with activity `e^{-p(g)|Y|}` directly (his large fields are also suppressed by the global bound, Lemma 1). This is the main technical knot of (I2).

## 6. Status

- PHYS-7: complete proof (uses only Misumi's surjectivity/equal-fibre fact on an open rectangle). PROOF REVIEW OPEN.
- PHYS-8: trivial, complete.
- PHYS-9: standard cluster expansion, complete modulo constants.
- R-I2(a): proved modulo Misumi's lemmas (used as stated) and re-check points A–C. Key observation: Misumi's estimates use only sup-bounds of the non-Gaussian factors (derivatives fall on the Gaussian density, his Eq. (81)), so bounded RG polymers can be added as extra factors; no analyticity of the polymers is needed.
- R-I2(b): open.
