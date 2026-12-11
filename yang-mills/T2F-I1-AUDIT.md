# T2F (I1): audit of the Sussman RG manuscript for the 't Hooft twist

2026-12-10. Source: `YM4_1400.tex` (Sussman, YM4 Lean repo, commit 3932084), read on the user's Mac
(excerpts with line numbers: `/Volumes/KINGSTON/Hodge/ym-t2f/I1-AUDIT-EXCERPTS.md`). Lines 1640–1645, 5794, 43169
checked by hand, the rest from an automated pass. The manuscript was not modified. Status: AUDIT, not a proof.

Target (T2F-PROGRAM.md §2): SU(2) Wilson theory on `R^2 x T^2_L` with one unit of 't Hooft flux in the (2,3) plane,
RG run from scale `a` up to scale `~L`, then top level = Misumi fixed-N regime (I2).

## Verdict per item

| # | Item | Verdict | Change needed |
|---|---|---|---|
| 1 | Covering tori / push-forward | carries over | none; take sheet number `t` odd (keeps Z2 flux) to avoid even the wording issue; estimates use only adjoint operators (centre sign invisible); `t^4` cancels (26910–26922) |
| 2 | Torus side lengths | routine change | text uses cubic tori side `2L^m` (1640–1645); local analysis is per direction (4687, 5766, 24803–24811, 27860) so sides `2L^{m_mu}` are routine; hypercubic symmetry of the limit lost (1702, 57677) — not needed for T2F. The R^2 x T^2 limit with fixed torus sides is NOT in the text: theorems take one `ell -> infinity` in every direction (84322–84332). For T2F this is replaced by: stop the flow at the level where the block side reaches `L`, and hand over to (I2). |
| 3 | Winding / wrapping terms | carries over | bounded by absolute values only (unit-modulus phases, decay in wrapping length), holonomies never assumed small (9665–9671, 11093, 24813–24820, 55209–55227, 121248–121267) |
| 4 | Top level | rewrite | integral over `V` bounded below only on the ball `||V_b - 1|| < r` (98035–98131). With twist, `V = 1` violates the small-field condition on twisted plaquettes: centre the ball at the twisted flat connection (twist eater), replace `∂V` by `z_p ∂V`. In T2F this step is superseded anyway: the top level is Misumi's fixed-N expansion (R-I2(a)). |
| 5 | Commuting holonomies | two false statements, fix is to restate for Ad | 5794 ("the four torus holonomies commute") and 43169 ("the four H_nu commute") fail: in the twisted plane `PQ = -QP`. Everything downstream uses only `Ad(H_nu)` (5799, 6084–6090, 6603–6611), and `Ad` commute since `Ad(-I) = 1`. Restate both as statements about `Ad(H_nu)`. |
| 6 | Small-field conditions | rewrite | every condition `||U_p - 1|| < eps` becomes `||z_p U_p - 1|| < eps`, `z_p = -1` on the twist set |
| 7 | Translation covariance | needs a sentence | 57676, 2210, 46533: with twist, translations act up to a centre change of variables moving the twist set; the text never states it. Gauge-invariant observables are unaffected (PHYS-7 type argument). |
| 8 | RP / chessboard in torus directions | **OPEN, main risk** | used at 1726, 2373–2376, 97114–97122, 98265–98382, 125266–125276. See below. |

## Item 8: reflection positivity with the twist

* Reflections in the non-compact directions `x0, x1`: fine, this is PHYS-4 (twist plaquettes are (2,3)-plaquettes,
  invariant under the reflection, enter only through non-crossing terms).
* Reflections in a torus direction, say `x2`: every (2,3)-slice carries odd flux. Paired plaquettes `p, Θp` lie in the
  same slice and contribute an even number of signs, so at least one *crossing* plaquette must carry `-1`. A crossing
  term with negative coefficient breaks the Osterwalder–Seiler positive-kernel argument. So the plain chessboard
  estimate in torus directions is not available as stated.

Options (to be decided after locating what the chessboard lines are used for):
1. **Avoid torus-direction reflections.** If the chessboard estimates at 98265–98382 are only used for large-field
   probability bounds, use reflections in `x0, x1` only (PHYS-4). The reflected event then fills a strip
   `Lambda_01 x (torus extent of the block)` instead of the whole torus; the torus extent is at most `L/a` sites in
   each direction, which is exactly the scale where the flow stops in T2F. Needs: the per-plaquette free-energy bound
   for the partially spread event (a local estimate on the strip).
2. **Twisted reflection** `Θ_z = (centre multiplication on a link string) ∘ Θ`, which flips the sign of the one
   negative crossing term. Must check it is still an antilinear involution exchanging the half-space algebras;
   unclear, not attempted.
3. **Local large-field bounds** (Balaban style conditional estimates) instead of chessboard: always possible, costs
   rewriting a section.

Option 1 is the default plan. Next step: read 97114–98382 and 125266–125276 to see which events are reflected.

## Item 8, update after locating the chessboard uses (Mac read, 2026-12-10)

The manuscript reflects in all 4 directions (site, link and diagonal planes). Uses:

| Use | Lines | With reflections in x0, x1 only (twist in (2,3)) |
|---|---|---|
| U1. RP of every periodic infinite-volume state + 16 mirror families | 124445–125600 (thm 125126) | x0, x1 parts survive (PHYS-4); torus-direction and diagonal (O(4)) parts are lost, not needed for T2F (no O(4) on R^2 x T^2) |
| U2. Finite-torus chessboard transfer to periodic states | 98245–98560 | survives with slabs l^2 x T^2, N = (ell/l)^2 cells; constants depend on the torus size |
| U3. Large-field chessboard, lem:source-domains-4-15 | 96692, proof 97715–97787 | **breaks**: slab norm e^{B l^2 s_k^2} v^{1/4}, s_k = L/a_k -> infinity, so B V <= c_a r_k (97783) fails; only the single-tile bound (97775–97787) survives |
| U4. Plateau law / ergodic decomposition | 125632, 2876–2907 | to be re-proved with 2 directions; ergodic decomposition is in (x0,x1)-translations only |
| U5. Continuum RP / OS reconstruction | 115136–115533, 122734 | needs one time direction only: survives (time = x0) |

**Torus-direction RP genuinely fails, it is not a gap in the text.** Take x2 as Hamiltonian time. The twisted partition
function is `Tr(Omega e^{-H T_2})`, `Omega` the centre ('t Hooft) transformation with winding in x3, eigenvalues `(-1)^{e_3}`
on electric-flux sectors. Then `E[Theta F . F] = sum_e (-1)^e Tr_e(F* e^{-Ht} F e^{-Ht})/Z`, which is negative whenever
the odd-flux sector dominates the F-correlation. No twisted reflection fixes this (it would need a square root of
`Omega` built from a reflection). So U3 must be replaced, not patched.

**Proposed replacement for U3 (candidate, to check against 97715–97787).** Use the twist-moving freedom: the twisted
measure depends only on the flux class, so for any box `B` of side `< L/2` the twist set can be chosen (by a centre change
of variables) at distance `>= L/4` from `B`. Then the DLR specification inside `B` is the untwisted Wilson one. For tiles
`t_1, ..., t_n` with disjoint neighbourhoods `B_i`,

    P(A_{t_1} ∩ ... ∩ A_{t_n}) <= prod_i sup_{omega} P(A_{t_i} | F_{B_i^c})(omega)

(iterated conditioning). The single-tile conditional bound with arbitrary boundary costs a boundary layer:
`sup_omega P(pattern of density rho in t | omega) <= exp(-c beta eps^2 rho l^4 + C beta l^3)` (interior interpolation of the
boundary costs O(beta) per boundary-adjacent plaquette). This beats the boundary term once `l >= C'/(eps^2 rho)`. Compared
with U3, the volume term `B V` is replaced by a boundary term `B' l^3` per tile, with no `s_k` dependence, because no
reflection in torus directions is used. What must be checked: that the density/size regime in lem:source-domains-4-15
(how eps, rho, l_box, r_k scale with level k) satisfies `l >= C'/(eps^2 rho)`; and that "persistence" (the second
output of U3) needs only events on disjoint tiles. Status: PROPOSAL, not proved.

## Item 8, second update: the local DLR replacement fails; sector-Hölder chessboard instead

**DLR replacement fails** (parameters read on the Mac, see I1-AUDIT-EXCERPTS.md "Source-domain lemma parameters").
lem:source-domains-4-15 bounds a *history* event: m = 1+2(k-J) separated marks in a tile of (M R_k)^4 level-k cells,
threshold eps_k = g_k p_0(g_k) (polylog). In bare Wilson units the gain is ~ m p_0^2, the boundary cost ~ beta (M R_k L^k)^3:
density -> 0, threshold too low, boundary term too big. A conditional moment bound E[e^Theta | ext] <= e^{B(l^4 + C l^3)}
would close the count, but needs a uniform conditional partition-function lower bound for rough exteriors, which the
manuscript explicitly does not have (96810–96812). Proposal withdrawn.

**Sector-Hölder chessboard (candidate, PHYS-10).** Take x2 as transfer time for the *untwisted* theory: transfer matrix
`T >= 0`, Hilbert space splits into electric-flux sectors `e in {0,1}` of the centre transformation `Omega` (winding in x3),
and `Z_tw(F) = Tr(Omega K_F)`, `Z_u(F) = Tr(K_F)`. Every insertion built from contractible-loop functions (plaquettes,
blocked fields on tiles smaller than L, history events of the lemma) commutes with `Omega`. For insertions
`X_i = T^{1/2} G_i T^{1/2}` on n time slabs, sector by sector Hölder for traces gives

    |Z_tw(prod_i G_i)| <= sum_e prod_i Tr_e(|X_i|^n)^{1/n} <= prod_i Z_u(G_i spread over all n slabs)^{1/n}.

Doing the same in x3 and ordinary RP (PHYS-4) in x0, x1:

    P_tw(∩_t A_t) <= (Z_u / Z_tw) · prod_t P_u(A_t fully spread)^{1/N}.

So the twisted chessboard costs one global factor `Z_u/Z_tw = exp(ΔF)`, i.e. `exp(ΔF/N)` per tile.
* Crude bound `ΔF <= 4 beta · (#twist plaquettes) = 4 beta A_01` (lattice units) gives `ΔF/N <= 4 beta l^4 / L_lat^2`
  (`l` = tile side, `L_lat = L/a`). This is absorbed in `B V <= c_a r_k` while `l^2 <~ L_lat · r_k^{1/2}/beta^{1/2}`,
  i.e. at all fine levels, but NOT at levels with tile side comparable to `L`.
* Needed **Lemma TF (twist free energy):** `log(Z_u/Z_tw) <= C A_01 / L_lat^2 + boundary`, uniformly in `a` (physically:
  twist free energy density ~ 1/L^4 per physical 4-volume). Then `ΔF/N <= C (l/L_lat)^4 <= C`, absorbed at all levels.
  Lemma TF is a statement about the twisted vs untwisted partition functions only (a 't Hooft-flux free energy bound);
  it does not involve the history events. Status: OPEN. Possible routes: Tomboulis–Yaffe type inequalities; free energy
  expansions from the RG of the untwisted theory (Sussman), where the twist operator expectation is controlled.

To check in PHYS-10: positivity `T^{1/2} G T^{1/2} >= 0` for the reflected-pair insertions used in the manuscript's
chessboard (97715–97787), and that the history events are generated by contractible loops (tiles smaller than L).

## Consequence for the T2F architecture

(I1) = Sussman flow on the twisted slab, items 1, 3 verbatim; 2, 4–7 local rewrites; 8 is the only point where a new
argument is needed. (I2) = R-I2(a) (T2F-I2-POLYMER-ROBUSTNESS.md §4) at the top level, with interface R-I2(b) still open.

## Lean status of the input (2026-12-10)

Sussman's Lean project builds and its theorems use only `propext, Classical.choice, Quot.sound` (SUSSMAN-LEAN-AUDIT.md). But the
formal theorem covers only the untwisted theory on R^4 (cubic tori, infinite volume in all directions); no twisted action, no
R^2 x T^2 limit. So the T2F existence input stays open; Lean supplies the untwisted comparison theory, AF of the selected couplings,
and the single-step machinery already stated on anisotropic frames (`BlockFrame.extent : Fin 4 -> N`).

## Item 8, third update (2026-12-11): Lemma TF without circularity (PHYS-14, proof sketch)

Source: public YM4_1400.tex. `lem:source-domains-4-15` (chessboard for the law of the histories, 96692) is cited only at
61973 (a convention on label sequences "required by" the source propositions), 96575–97911 (source chapters). The
partition-function induction (C1–C4, large-field chapters ~61900–73100) does not use the chessboard. So the free energy
`log Z` of either theory is available from the RG *before* any chessboard is applied, and Lemma TF can be proved from it.

**PHYS-14 (Lemma TF, reduction).** Let Z_tw, Z_u be the twisted/untwisted Wilson partition functions on
`T^2_big × T^2_L` (fine lattice, `L_lat = N_* L^K`, R²-area A₀₁ in fine sites). Assume (TF-a) the RG of both theories runs to the
top level K with the same local data; (TF-b) "non-wrapping consistency" (S4): every term supported on a non-wrapping domain
is the value of one Z^4 family; (TF-c) terms wrapping the T² cycles at level j have activity `<= e^{-kappa d_j(X)}` with
`d_j(X) >= L_j := N_* L^{K-j}`, κ above the animal entropy; (TF-d) at the top level `|log Z_top| <= C(g, N_*) · #top cells` for
both theories. Then

    |log Z_u - log Z_tw| <= C(g, N_*) · A₀₁ / ℓ_top^2 = C'(g, N_*) · A₀₁ / L_lat^2,

which is Lemma TF (ℓ_top = L_lat/N_*).
*Proof sketch.* log Z = Σ_j (sum of the vacuum/polymer constants extracted at level j) + log Z_top. On a non-wrapping domain
the twisted theory equals the untwisted one after a centre change of variables moving the twist stack outside the domain
(T2F-I1-AUDIT item 5), so by (TF-b) the non-wrapping constants coincide. The difference is the sum over wrapping terms:
at level j there are `<= C (A₀₁/ℓ_j^2) · C^{L_j}` of them per unit (rooted at a cell, length ≥ L_j), each `<= e^{-kappa L_j}`; the
sum over j is geometric and dominated by the top levels, `<= C Σ_j (A₀₁/ℓ_j^2) e^{-(kappa - log C) L_j} <= C A₀₁/ℓ_top^2`. The top
level contributes `<= C(g, N_*) A₀₁/ℓ_top^2` by (TF-d): upper bounds from sup bounds of the densities, lower bounds from a
Gaussian neighbourhood of the classical minimum (twist eaters, resp. torons) of volume `>= e^{-C log beta}` per top cell. QED
(sketch; the label-dependent constants ℰ_{k,S} (line 61932, "depend on the label and on the torus") must be shown to differ
between the theories only through wrapping labels — this is the point to check).

**Use in PHYS-10.** The sector-Hölder chessboard costs `exp(ΔF/n)` per tile, n = #tiles = Vol/l_fine^4 at level k. With TF,
`ΔF/n <= C' A₀₁ l_fine^4 /(L_lat^2 Vol) = C' (l_fine/L_lat)^4 <= C'` (Vol = A₀₁ L_lat^2) since l_fine <= L_lat at every level below the
top; at the top levels where tiles exceed the torus one can instead use tiles l² × T²_L, which need only x0, x1 reflections
(PHYS-4). No circularity: TF uses only the partition-function RG, the chessboard is used only for source bounds.
Checkpoints for the reviewer: (i) that no step of C1–C4 uses lem:source-domains-4-15; (ii) the ℰ_{k,S} point above;
(iii) anisotropic sides (audit item 3).

## Checks of PHYS-14 against the text (2026-12-11) and a new obstruction O-N

**(i) Partition-function induction is chessboard-free — passes.** `lem:source-domains-4-15` is cited only at 61973 (a
convention on label sequences required by source propositions) and in the source chapters 96575–97911; the only mention of
reflection positivity in the large-field/flow part (81167) is in the list of what remains conditional for sources. RP and the
chessboard enter only through sources, Gibbs states and the continuum passage (100474: "Reflection positivity then carries it
from this torus to the remaining volumes").

**(ii) Label constants ℰ_{k,S} — passes, with a remark.** Lines 1515–1530, 61915: `A_{k,S} = −A(x_k(·),U) + Σ{E^{(j)}(X,U,z) −
E^{(j)}(X,1,z)} − Σ b_j A(φ_j,U) + Σ{R^{(j)}(X,U) − R^{(j)}(X,1)} + Σ B_S − ℰ_{k,S}`; ℰ_{k,S} is the vacuum bookkeeping of the
subtracted values at U = 1 of the local terms (with drop-out stage numbers). In the twisted (transition-function) formulation
U = 1 is the local classical vacuum on every non-wrapping domain, so the subtractions coincide for the two theories except on
wrapping X. Remark: on wrapping X the twisted theory has no U = 1 vacuum; those terms are part of the wrapping sum anyway.

**(iii) Anisotropic sides — FAILS as planned: torus floor vs Misumi's N-dependence (obstruction O-N).**
Admissibility (84156–84330, eq. RF34): `ℓ L^{K'−i} >= 2 L^{11} M Ř_i` for all levels i, i.e. *every* torus side, in level-i units,
must exceed the localisation cube. `Ř_i` = smallest power of L not below `(log x_i)^r` with **r ≥ 2** (61992–62001, Balaban: the
cube side must beat every power of g). For the T² directions at the stopping level this forces

    N_top >= 2 L^{11} M (log g^{-2})^2      (N_top = T² side in top-level cells).

So N_top cannot be fixed as g → 0: it must grow at least like (log β)^2. On the other side, Misumi's threshold β_0(N) is not
uniform in N ("No estimate uniform as N → ∞ is claimed"); his convergence conditions (53), (82) carry `e^{(h+log c_2+8)|S_α|}` per
field component, and the non-Gaussian potentials W_x, W_e of Lemma 2 (λ_0 = c_* N^{-4}) depend on the whole gauge-fixed fibre
coordinate q_x (O(N^2) components). Unless the activities of these factors are themselves `e^{-cN^2}`-small (they are not: they are
O(β^{-1/2}) Taylor remainders), the threshold is of the form `log β_0(N) >= c N^2` (or at best `c N` if supports are fibre paths).
With N_top ~ (log β)^2 this is **inconsistent**: log β >= c (log β)^4 fails.

**Consequence.** (I1) + (I2) do not glue as designed. The chain closes iff one of:
* **Lemma N (top level, N-uniform).** Misumi's Theorem 1 (with R-I2(a) polymers) holds for `N <= C (log β)^2` with threshold
  `log β_0(N) <= c N^{1/2}`; any polynomial `β_0(N) <= C N^a` is more than enough. Plausible route: replace the fibre-global
  potentials W_x (global action bound) by a Balaban-type *local* small-field/large-field split in the fibre (large fields
  pay e^{-c p_0(g)^2} per plaquette locally) and use PHYS-13 (twisted Gaussian gap s_N ~ (π/N)^2 on any base, polynomial
  covariance norms). Then supports stay O(1) and the per-base-site activity is ~ N^2 g, giving `β_0(N) ~ N^a`.
* **Remove the floor in the T² directions** for the last ~log_L(M Ř) levels (fibre-column localisation domains). Entropy
  per column ~ e^{C N^2 M Ř^2} against activities g^{κ_0 ·size}: also not automatic.
This is exactly the "extension uniform in N" that Misumi names as missing (his §III.3 and the Sussman remark). It is now the
central open lemma of T2F; Lemma TF (PHYS-14) and R-I2(b) (PHYS-11–13) are unaffected.
