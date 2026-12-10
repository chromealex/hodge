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

## Consequence for the T2F architecture

(I1) = Sussman flow on the twisted slab, items 1, 3 verbatim; 2, 4–7 local rewrites; 8 is the only point where a new
argument is needed. (I2) = R-I2(a) (T2F-I2-POLYMER-ROBUSTNESS.md §4) at the top level, with interface R-I2(b) still open.
