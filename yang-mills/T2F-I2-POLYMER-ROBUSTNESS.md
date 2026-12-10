# T2F (I2): robustness of Misumi's fixed-N theorem under RG polymer corrections

Date 2026-12-10. Follows T2F-PROGRAM.md §4.1. Source read: T. Misumi, arXiv:2612.00849v1 (full HTML text, Secs. II–V, III.3; local copy in project files ym-t2f/). Status of everything here: PROOF REVIEW OPEN. PHYS-7 and PHYS-8 have complete proofs; Proposition R-I2(a) is a proof *plan* with the exact places in Misumi's proof that must be re-checked; (b) is open.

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

## 3. Proposition R-I2(a) — plan of proof and the exact places to re-check

**Claim.** In the setting of R-I2(a), for every `N_* >= 2` there are `beta_0(N_*)`, `eps_0(N_*)`, `kappa_* (N_*)` such that for `beta >= beta_0`, `eps <= eps_0`, `kappa_0 >= kappa_*`, the conclusions of Misumi's Theorem 1 hold with the same rate `mu_*` (any `mu_* < omega_0` subject to his condition (63)).

**Plan (mirrors Misumi Secs. IV–V and Appendices B–D):**
1. *Gauge fixing and global bounds* (his Lemma 1, Eqs. (30)–(31)) concern the pure Wilson part only. Unchanged.
2. *Positive quadratic decomposition* (his Lemma 2, Eq. (34)) concerns `S_0` only. Unchanged; the factor `prod (1 + rho_X)` is carried along.
3. *Centre signs*: by PHYS-7 the sign sum gives `prod_p cosh(beta h_p)` times the `nu_q`-average of `prod_X (1 + rho_X)`. Expanding by PHYS-8, each family of `rho`-polymers is a bounded function, local in the signs, with `|E_{nu_q} prod_i rho_{X_i}| <= prod_i 2 eps e^{-kappa |X_i|}`.
4. *Gaussian reference and forest expansion*: Misumi expands the exact continuous measure around the Gaussian `exp(-(beta lambda_0/2) sum |q_i|^2)` retaining exact nonnegative potentials `W` in large-field regions, and uses a forest formula with distance weights; the basic estimate is his Eq. (62) (Gaussian integrals of products of derivatives of the potentials, with factor `c_G^{|S|}`). **Re-check point A:** the `rho`-polymers must be admitted as additional factors in the integrand. They are bounded but not differentiable-small in the field variables in the way his potentials are; the cleanest route is *not* to differentiate them: treat each `rho_X` as a fixed hard-core polymer outside the forest (a two-type polymer gas: Misumi's trees/overlap components, and `rho`-polymers), and bound mixed connected components using `sup |rho_X|` and his bound (62) for the rest. **Re-check point B:** the Gaussian integral in (62) is taken with the remaining fields free; a `rho`-polymer couples the fields in `X`, so a component containing `rho`-polymers must be integrated with `|rho| <= sup`, which is allowed because his measure there is positive (the potentials `W >= 0` give `e^{-W} <= 1`).
5. *Convergence*: his smallness parameter is `delta_cl` (Eq. (67)), small for large `beta` at fixed `N, kappa`. For the two-type gas the Kotecky–Preiss criterion reads `sup_u sum_{P ∋ u} |w(P)| e^{a|P|} <= a`; the `rho`-part contributes `<= sum_{X ∋ u} 2 eps e^{-(kappa_0 - a - log z)|X|}` (z = lattice animal constant), small when `eps` is small and `kappa_0` exceeds `a + log z`. Combined with `delta_cl` small this gives convergence uniformly in volume.
6. *Decay*: the distance weights `e^{kappa|x_1| + zeta|x_2|}` of his Eq. (63) must be carried by the `rho`-polymers too, which costs `e^{(kappa + zeta) diam X}`; fine if `kappa_0` exceeds `kappa + zeta` plus the entropy constant. So the rate `mu_*` is unchanged once `kappa_0` is large enough relative to `omega_0(N_*)`.
7. *Reflection positivity and transfer operator*: needed only to pass from clustering to spectral statements; for our use PHYS-5 does that, and RP of the endpoint measure is inherited from RP of the original fine-lattice twisted measure (PHYS-4) through the RG only if the RG blocking respects the reflection (Balaban's blocking does for reflections through block boundaries). **Re-check point C.**

**What is genuinely new here:** points 3 (now rigorous by PHYS-7) and 4–6 (a standard two-type polymer extension). What would make it a theorem: a line-by-line check of Misumi's Appendices B–D (Lemma 7 / Eq. (62), Appendix C tree sum) with the extra `rho`-factors. This is the next work item.

## 4. R-I2(b) — the interface with Sussman's endpoint (open)

Balaban-type endpoints are not globally bounded perturbations: the effective action exists only on small-field configurations, and large-field regions `Y` carry activities bounded by `e^{-p(g)|Y|}` with *unintegrated* fine fields inside. To bring this to form (a):
- small-field part: `K_X` bounded on the small-field domain by `eps e^{-kappa|X|}` (Balaban's analyticity bounds) — fine there;
- large-field part: define the activity relative to the coarse Wilson weight, `rho_Y = (large-field integral)/exp(-beta S_0^{tw}|_Y)`. On a large-field block `S_0 >= c` so the Wilson weight is itself `<= e^{-c beta}`, and the ratio need not be small. Alternative: modify Misumi's large-field treatment to accept external large-field polymers with activity `e^{-p(g)|Y|}` directly (his large fields are also suppressed by the global bound, Lemma 1). This is the main technical knot of (I2).

## 5. Status

- PHYS-7: complete proof (uses only Misumi's surjectivity/equal-fibre fact on an open rectangle). PROOF REVIEW OPEN.
- PHYS-8: trivial, complete.
- R-I2(a): plan with re-check points A, B, C in Misumi's App. B–D; not a theorem yet.
- R-I2(b): open.
