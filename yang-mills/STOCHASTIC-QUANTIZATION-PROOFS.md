# Stochastic quantisation route to the gap: proofs SQ-1 … SQ-5

Date 2026-12-10. Companion of STOCHASTIC-QUANTIZATION-ROUTE.md (RU). Notation as in BLOCK-POINCARE-TO-IR.md (BP, blocks of physical side `ell`, overlap `M`, adjacency `z`, range `r`) and HAMILTONIAN-QM-PROOFS.md (QM-1: block heat bath as frustration-free Hamiltonian). Lattice measure: periodic SU(2) Wilson measure `mu ∝ exp((beta_W/2) sum_p Re tr U_p) prod dU_e` (standard normalisation `beta_W = 4/g^2`). Literature normalisations: Shen–Zhu–Zhu (SZZ, CMP 2023) and Cao–Nissim–Sheffield (CNS, 2509.04688) use `exp(N beta sum_p Re Tr Q_p)`, so for SU(2) `beta_W = 4 beta`. SZZ threshold `beta < 1/(16(d-1))` is `beta_W < 1/12` in d = 4; CNS area-law threshold `beta < 1/(8(d-1))` is `beta_W < 1/6`.

Metric on SU(2): left-invariant, `|X| = 1` for `X = i sigma_k`; `t -> exp(t i sigma_k)` is a unit-speed geodesic of period `2 pi`, so SU(2) is the unit 3-sphere and `Ric = 2`. Link Langevin dynamics: `L_lang f = sum_e (Delta_e f - <grad_e S, grad_e f>)`, `mu ∝ e^{-S}`, Dirichlet form `E|grad f|^2 = sum_e E|grad_e f|^2`.

**Status of every item: PROOF REVIEW OPEN.** SQ-1, SQ-2(i), SQ-3, SQ-5 are elementary; SQ-4 is a reformulation; the numerical part (§6) is evidence only.

## SQ-1 (block heat bath controls link Langevin)

Suppose (BP) with constant `C_BP` and suppose the *inner conditional Poincaré inequality*

    (IN)   Var_B f <= c_in E_B sum_{e in B} |grad_e f|^2   for every block B and every boundary condition.

Then `Var_mu f <= M c_in C_BP E_mu|grad f|^2`: the link Langevin dynamics has spectral gap `>= 1/(M c_in C_BP)`.

*Proof.* `Var f <= C_BP sum_B E Var_B f <= C_BP c_in sum_B E sum_{e in B}|grad_e f|^2 <= C_BP c_in M E|grad f|^2`. QED.

Remark. In lattice units (IN) cannot hold with `c_in` better than order `(ell/a)^2` (block Dirichlet Laplacian), so the Langevin constant is of order `(ell/a)^2 C_BP`: the Langevin gap is always `O(a^2)` in lattice time, and this is not a defect (see SQ-2). (IN) is a weak-coupling, ultraviolet statement inside one block; it is not implied by anything we have and is not needed for BP ⇒ IR.

## SQ-2 (why the gap must be read off physical blocks, not off the Langevin gap)

(i) *Exact Gaussian benchmark.* For the lattice massive free field `mu ∝ exp(-(1/2)<phi, (-Delta_a + mu_a^2) phi>)`, `mu_a = m a`, the Langevin generator is the Ornstein–Uhlenbeck operator with drift `-(-Delta_a + mu_a^2)`; its spectral gap is `mu_a^2 = (a/xi)^2`, `xi = 1/m`, and this is the optimal Poincaré constant inverse. (Diagonalise in Fourier modes; the first excited states are linear functions of the zero mode.)

(ii) *What a finite-speed argument returns.* Lemma 1 and Proposition 2 of BLOCK-POINCARE-TO-IR.md (heat baths), and their diffusion analogue (SZZ's commutator bound `|grad_e P_t f| <~ sum (v t)^k/k!` over paths of length `k` from `e` to the support of `f`), use only a speed bound: influence crosses one lattice spacing per time `1/v`, `v = O(1 + beta_W)`. With Poincaré constant `C` (lattice time) they give covariance decay at rate `kappa_lat >= min(c, 1/(e^2 z_1 C v))` per lattice spacing, `z_1` the link adjacency. With `C = (xi/a)^2` this is `(a/xi)^2` per spacing, i.e. physical mass `>= c a / xi^2 -> 0`.

(iii) *Consequence.* The true decay rate `1/xi` is recovered in (i) only through the diffusive (heat-kernel, `sqrt t`) spreading of `grad P_t f`, not through a speed bound. For the Wilson link Langevin dynamics a diffusive bound on the derivative flow `J_t = d U_t / d U_0` would need the linearised drift `-Hess S` to be dissipative uniformly in `a`; it is not: gauge directions are neutral (zero modes; a DeTurck term only regularises them) and `Hess S` has negative directions of size `~ beta_W` (SQ-3). Physical blocks avoid the issue: in BP the dynamics is the block heat bath whose constant `C_BP` is `O(1)` and finite speed costs only a geometric factor (Theorem 3 of BLOCK-POINCARE-TO-IR). Hence the correct dynamical formulation of "gap through mixing" is (BP), not a Langevin gap. The Helffer–Sjöstrand representation `Cov(f,g) = <grad f, (L_lang ⊗ 1 + Hess S + Ric)^{-1} grad g>` has the same issue: Combes–Thomas bounds on the Witten Laplacian on 1-forms give a rate `~ K / ||Hess S||_hop`, again `O(a^2)` per spacing.

## SQ-3 (Bakry–Émery: built-in abelian filter, and the bare-scale window)

(a) *Flat compact targets.* Let `T` be a compact flat Riemannian manifold (e.g. U(1)^E with link angles) and `V in C^2(T)`. Then `inf_x lambda_min(Hess V(x)) <= 0`. Hence no measure `e^{-V} dvol` on `T` satisfies the Bakry–Émery condition `Ric + Hess V >= K > 0`.

*Proof.* `Ric = 0`; at a maximum point of `V`, `Hess V <= 0`. QED.

Consequence: every pointwise Bakry–Émery (Γ2) argument for lattice gauge theory works only through the Ricci curvature of the gauge group. It is therefore automatically blind to compact U(1), in every coupling region, including strong coupling where U(1) is known to be gapped (Osterwalder–Seiler). The U(1) filter of the project is passed by construction; this is the one positive structural feature of the stochastic-quantisation toolbox.

(b) *Bare-scale window for SU(2) Wilson, any d.* If the SU(2) Wilson measure on a lattice with at least one link satisfies `Ric + Hess V >= K > 0` (`V = -(beta_W/2) sum_p Re tr U_p`), then `beta_W < 1/(d-1)`; in d = 4, `beta_W < 1/3`.

*Proof.* Take the configuration `U_e = -I` on one link `e` and `U = I` elsewhere. Each of the `2(d-1)` staples of `e` equals `I`, so as a function of `U_e` (others fixed), `V = -(beta_W/2) Re tr(U_e A)`, `A = 2(d-1) I`, i.e. `V = -2(d-1) beta_W cos theta`, `theta` the geodesic distance of `U_e` from `I`. Along any unit geodesic through `U_e = -I` (`theta = pi`) the second derivative is `2(d-1) beta_W cos(pi) = -2(d-1) beta_W`. A diagonal entry bounds `lambda_min` from above, so `lambda_min(Ric + Hess V) <= 2 - 2(d-1) beta_W`, which must exceed 0. QED.

So pointwise Bakry–Émery for the bare Wilson measure is confined to `beta_W < 1/3` (SZZ prove it for `beta_W < 1/12`); the scaling region is `beta_W >~ 2.2`. The gap between `1/12` and `1/3` is at most a factor 4; no improvement of SZZ/CNS-type arguments reaches the scaling region.

(c) *Bare BE forces a lattice-scale correlation length.* If `Ric + Hess V >= K` then (Bakry–Émery) `Var f <= K^{-1} E|grad f|^2`, and the SZZ argument (SQ-2(ii)) gives decay at a rate per lattice spacing bounded below by a function of `K`, `beta_W`, `d` only. So bare BE implies `xi_lat = O(1)`: it can never hold on a continuum trajectory. Any Bakry–Émery argument must be applied to *renormalised* variables at a scale `ell >~ xi` (consistent with PHYS-1).

## SQ-4 (the route reduces to hypothesis SC)

Combining SQ-2 and SQ-3: the stochastic-quantisation route to the 4D gap consists of

1. a block-spin map `U -> V` (blocked holonomies on the lattice of spacing `ell`, SU(2)-valued);
2. the IR statement: the marginal law of `V` has the form `e^{-S_eff(V)}` with `Ric + Hess S_eff >= K > 0` uniformly in `a` and the volume, `ell` fixed in physical units (hypothesis SC of PHYSICS-MECHANISMS-SURVEY §3.6);
3. the UV statement: the conditional law of `U` given `V` is "massive at scale `ell`" (fluctuation-field covariance with block constraint, Balaban / Gawędzki–Kupiainen), giving conditional block Poincaré uniformly in `V`;
4. an assembly lemma (SQ-5).

Step 2 is the confinement problem itself: by SQ-3(c) applied at the coarse scale it implies a coarse correlation length `O(1)`, i.e. `xi <~ ell`. Hence the route contains no new mechanism; what it contributes is (a) the built-in U(1) filter (SQ-3a), (b) a quantitative target: if `S_eff` is close to a single-plaquette Wilson action, the necessary condition is `beta_eff < 1/3` and the SZZ-sufficient one `beta_eff < 1/12` (d = 4).

Heuristic location of the scale. If `S_eff` is Wilson-like at small `beta_eff`, `<(1/2) tr V_p> ≈ beta_eff/4`, so `beta_eff = 1/12` corresponds to a blocked plaquette expectation `≈ 0.02`; with `<(1/2)tr V_p> ~ exp(-sigma ell^2)` this is `ell ≈ 2 / sqrt(sigma) ≈ 0.9 fm`, about three inverse `0^{++}` glueball masses. HEURISTIC.

## SQ-5 (two-scale assembly for block heat baths)

Let `G` be the sigma-algebra generated by the block variables `V`. For a block `B` write `Var_{B,G} f = Var(f | U_{B^c}, V)`.

    (H1) Var(g) <= C_1 sum_{B̄} E Var^{marg}_{B̄} g       for G-measurable g  (coarse BP for the marginal of V);
    (H2) Var(f | G) <= C_2 sum_B E[ Var_{B,G} f | G ]      a.s. (conditional BP given V, uniform in V);
    (H3) sum_{B̄} E Var^{marg}_{B̄}( E[f|G] ) <= C_3 sum_B E Var_B f.

Then (BP) holds with `C_BP = C_2 + C_1 C_3`.

*Proof.* `Var f = E Var(f|G) + Var(E[f|G])`. The second term is at most `C_1 C_3 sum_B E Var_B f` by (H1), (H3). For the first, (H2) gives `E Var(f|G) <= C_2 sum_B E Var_{B,G} f`, and since `sigma(U_{B^c}, V) ⊇ sigma(U_{B^c})`, `E Var(f | U_{B^c}, V) <= E Var(f | U_{B^c})` (expected conditional variance decreases under refinement). QED.

This is the Otto–Reznikoff / Grunewald–Otto–Villani–Westdickenberg / Piazza–Shen two-scale scheme in heat-bath form. In 2D (Piazza–Shen) (H2) is trivial because conditioning on block boundaries decouples blocks; in 4D it is not, and (H3) (regularity of `V -> E[f|V]`, their Lemma 6.1) is a genuine estimate. (H1) is where SC enters (via Bakry–Émery for the coarse marginal plus a coarse-scale version of SZZ's Poincaré ⇒ decay argument, which at the coarse scale has no `a`-loss). Nothing here is proved for 4D YM; the lemma only fixes the interface: (H2), (H3) are ultraviolet (Balaban/Sussman territory), (H1) is infrared (SC).

## 6. Numerics (evidence only)

`tools/sq-beff/su2beff.c`: SU(2) heat bath + overrelaxation, periodic `32^4`; blocking = 2 APE steps (`alpha = 0.5`, all four directions) then double link, iterated; Schwinger–Dyson projected Wilson coupling of the blocked links

    beta_eff = 3 <W_0> / <|W_vec|^2>,   W = V_e (sum of the 6 staples of e) as a quaternion,

an exact identity for the Wilson measure (integration by parts on SU(2) with `Delta tr(UA) = -3 tr(UA)`), checked at level 0 (`beta = 2.4 -> 2.3986 ± 0.005` on `8^4`). Results: see the table in STOCHASTIC-QUANTIZATION-ROUTE.md §5.

## References

SZZ: H. Shen, R. Zhu, X. Zhu, CMP 400 (2023), arXiv:2204.12737; Langevin dynamics of lattice YMH, CMP (2025), arXiv:2401.13299. CNS: S. Cao, R. Nissim, S. Sheffield, arXiv:2509.04688. R. Nissim, arXiv:2510.22788. J. Piazza, H. Shen, arXiv:2610.35286. Chandra–Chevyrev–Hairer–Shen, Publ. IHÉS 2022 (2D), Invent. Math. 2024 (3D YMH); Chevyrev–Shen arXiv:2302.12160, 2503.03060. Bauerschmidt–Bodineau (Polchinski / multiscale Bakry–Émery, CPAM 2021, arXiv:1907.12308). Otto–Reznikoff JFA 2007; Grunewald–Otto–Villani–Westdickenberg AIHP 2009. Helffer–Sjöstrand JSP 1994.
