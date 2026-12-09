# Decomposition of the diagonal for our monomial families: what it gives, systematically

Thread "Проверить разложение диагонали", 2026-12-09. Status: first pass, NOT independently reviewed.
Files: `coverage_qs.py` (criterion QS), `coverage_d4_n8.txt` (quartic sixfolds; produced under the old name
coverage_qb.py), `residual_d4.py/.txt`, `union_d4.py/.txt` (J3 ∪ QS ∪ fano6-QB), Mac results for d = 6 in
`data/` (components_d6_n8.pkl.gz, SHA256SUMS.txt, Mac outputs qb_d6_n8_part0..19.txt); recount: `sh run_qs_d6.sh [parts]`. Dossier: PROOFS.md.

**Naming.** fano6/FANO6.md §5 has a criterion called QB (quadric bundle, ≥ 4 *single* slots, Vial fibrations +
Laterveer, CH_1). The criterion here is different and stronger; it is called **QS (two quadric slots)**: it needs only two
slots, single or pair, and replaces the CH_1 step by Bloch–Srinivas on a Fano fourfold D.

## 0. Summary

1. **Fourfolds: nothing new, and we can say why.** Every unconditional use of the decomposition of the diagonal for our
   families goes through "some quotient X_s/K has CH_0 = Q", and for diagonal groups K the best possible such statement
   is exactly criterion F (atlas-general) — Lemma Δ2 below. Non-uniruled quotients with small CH_0 would need Bloch's
   conjecture in dimension ≥ 3, which by Voisin is equivalent to the generalized Hodge conjecture (open). The fourfold
   atlases d ≤ 11 are closed anyway (Theorem A, TRANSPOSITION.md).
2. **Sixfolds: a new working criterion (QS).** Laterveer's criterion (fano6) needs CH_1 information that we cannot get.
   QS avoids CH_1: two "quadric slots" reduce H^6 of the quotient sixfold to H^4 of a fourfold D (cones, as in
   PAIR-QUOTIENT.md), and when D is Fano its CH_0 is Q and Bloch–Srinivas gives HC for D. Only a Fano condition on D
   (a weight count) is needed.
3. **Quartic sixfolds (d = 4, 183 components):** J3 ∪ QS covers **51135 / 52419** classes and **169 / 183
   components fully** (before: J3 ∪ QB 40365 / 126 in paper4; J alone 31523 / 61).
4. **Sextic sixfolds (d = 6, 771 components, Mac):** J ∪ QS covers **2 308 867 / 2 793 771** classes (82.6 %) and
   **271 / 771 components fully** (before: J ∪ QB 1 555 211 / 179).
   So HC holds for the very general member of these components (standing assumptions of the atlas: ATL-1, PERSISTENCE).
5. Odd d (5, 7): QS does not apply (no slots).

## 1. The tool: decomposition of the diagonal with a projector (standard)

**Lemma Δ1 (Bloch–Srinivas, projector form).** Let X be smooth projective of dimension n, G a finite group of
automorphisms, π ∈ Q[G] an idempotent (e.g. the isotypic projector of a character). If π acts as zero on
CH_0(X_Ω)_{Q,hom} (Ω a universal domain) and π kills the class of a point (true for every non-trivial character), then
the correspondence π∘Δ is rationally equivalent to a cycle supported on D × X for a divisor D, and π^* on H^k(X)
factors through H^{k−2}(D̃). For k = 4 the image is H^2 of a smooth (n−1)-fold: Lefschetz (1,1) ⇒ **every Hodge
class in π H^4(X) is algebraic.** In motive language (Kahn–Sujatha, Vial): (X, π) ≅ N(1).
Iterating: π kills CH_0 and CH_1 ⇒ (X, π) ≅ N(2) ⇒ HC for π H^6 (this is the projector form of Laterveer 1998 /
Vial 2013 Thm 7.1 used in fano6).

**Unconditional sources of "π kills CH_0" in our setting:**
(a) a subgroup K ⊂ Aut(X_s) with X_s/K rationally connected (Fano by Hurwitz): the K-invariant projector kills CH_0,hom.
   This is what criteria F, FS, Lemma R use.
(b) composition: if τ_1, ..., τ_m each have RC quotients, they act on V = CH_0(X_Ω)_hom by constraints; e.g.
   W. Hu (arXiv 0809.5070) gets CH_0 = Q for a non-RC Calabi–Yau quotient this way (each sign flip acts by −1, so the
   product acts by ±1).
(c) Voisin's spreading argument (Bloch's conjecture for Catanese and Barlow surfaces, arXiv 1210.3935, Thm 1.6):
   only the H^{2,0} condition is needed — **for surfaces**. In dimension ≥ 3 the analogous statement for general
   G-invariant complete intersections is equivalent to the generalized Hodge conjecture (Voisin, Ann. ENS 2013 and
   J. Math. Sci. Univ. Tokyo 22 (2015)), so it gives nothing unconditional for our fourfolds/sixfolds.

**Lemma Δ2 (new, elementary): for diagonal groups, (b) adds nothing to (a), and (a) is exactly criterion F.**
Let G be the abelian group of diagonal automorphisms of X_s and 𝒦 the set of subgroups K with X_s/K RC. On
V = CH_0(X_Ω)_{Q,hom} ⊗ C, (a) says V^K = 0 for K ∈ 𝒦, i.e. V_χ = 0 whenever χ|_K = 1 for some K ∈ 𝒦; no
combination of these constraints kills V_χ for χ non-trivial on every K ∈ 𝒦 (V could be one such isotypic piece).
The class e_a has character ψ_a, so Lemma Δ1 applies to it iff ψ_a|_K = 1 for some K ∈ 𝒦. For a diagonal K the
pull-back of K_{X/K} depends only on the pseudo-reflections in K (Hurwitz), and the largest group of pseudo-reflections
fixing e_a and preserving the family is ∏ μ_{r_j}, r_j = gcd(d, a_j, exponents of x_j in S). That is criterion F.
Hu's trick (b) produces quotient varieties with CH_0 = Q that are not RC, but for individual Hodge classes it reduces
to (a). ∎  So beyond F, the decomposition of the diagonal can only help through **non-abelian** symmetry (Lemma R, FS:
already used) or through **geometry of a different variety** (section 2).

## 2. Sixfolds: criterion QS (two quadric slots + Bloch–Srinivas on a Fano fourfold) — `coverage_qs.py`

Setting: X_s = {Σ x_i^d + Σ_{m∈S} s_m x^m = 0} ⊂ P^7, d = 2k even, slots as in coverage_pq.py:
pair slot (i, j) with m_i = m_j for all m ∈ S (dihedral reflection group, invariants w = x_i x_j of weight 2 and
p = x_i^k + x_j^k of weight k; x_i^d + x_j^d = p^2 − 2w^k), single slot q with exponents of x_q in {0, k}
(μ_k, invariant p = x_q^k).

**Proposition QS.** Take two disjoint slots, G their group (optionally times diagonal μ_{r_j} on other coordinates
and further disjoint pair slots). Then Y = X_s/G = {αβ = R} in a weighted projective space, R a weighted polynomial of
degree d in the base coordinates (completing the square), and with D = {R = 0}:
1. H_6(Y, Q) ≅ H_4(D, Q) via z ↦ cone over z (PAIR-QUOTIENT.md steps 1–2: Y ∖ {α = 0} ≅ C^6/μ_k has Borel–Moore
   homology only in degree 12, and {α = 0} ∩ Y is the projective cone over D). Y is a rational homology manifold
   (X smooth), so H_6(Y) is pure and the isomorphism is one of Hodge structures.
2. R(s = 0) is of Fermat type in the weighted coordinates (Σ x_l^d + 2w^k + ...), so for very general s, D is
   quasi-smooth: cyclic quotient singularities, klt.
3. If d < (sum of base weights), D is a klt Fano fourfold ⇒ rationally connected (Zhang 2006) ⇒ CH_0 = Q for a
   resolution D̃ ⇒ every Hodge class of H^4(D̃) is algebraic (Bloch–Srinivas; Conte–Murre for uniruled fourfolds).
   Hodge classes of D lift to D̃ (D a rational homology manifold) and push forward.
4. So every G-invariant Hodge class of X_s is algebraic (cones over the cycles of D, pulled back to X_s); twisted
   conjugates tGt^{-1} and an exact rank test (atlas-general/exact.py) separate characters, exactly as in PQ.

Base weight sum = Σ_{j ∉ slots} r_j + 2·#(core pair slots) + (k + 2)·#(extra pair slots). For d = 4 any two slots
give sum ≥ 6 > 4: D is a quartic-type Fano fourfold (two single slots: a smooth quartic fourfold in P^5).
For d = 6 two single slots give sum 6 = d (D a sextic fourfold, K_D = 0): not Fano; one pair slot or one diagonal
reflection on the base is enough. Such non-Fano configurations are reported as `rec` (D is then a degree-d fourfold
to which the fourfold criteria F/FS/R/J could be applied recursively; not done).

Check of the Hodge bookkeeping: for two single slots and d = 4, G-invariant characters of X are b = (c, 2, 2) with
c a character of the quartic fourfold, Σb = Σc + 4: type shifts by one, a bijection with H^4_prim(D)(−1).

## 3. Results

### Quartic sixfolds (d = 4, n = 8), `coverage_d4_n8.txt` (about 4 min on one core)

| criterion | classes | components fully covered |
|---|---|---|
| persistent classes | 52419 | 183 |
| J (Shioda–Katsura pieces, atlas-general) | 31523 | 61 |
| QS (this file) | 46368 | |
| **J ∪ QS** | **50583** | **162** |
| J3 (derived/) | 38451 | |
| J3 ∪ QB (fano6, paper4) | 40365 | 126 |
| **J3 ∪ QS** (`union_d4.txt`; adding fano6-QB changes nothing) | **51135** | **169** |

All QS configurations for d = 4 are Fano (rec = 0). Remaining after J ∪ QS: 1836 classes in 21 components (`residual_d4.txt`):
120 are Hodge-level obstructed ((1,...,1) ∈ ⟨S, a⟩: no diagonal quotient of X_s through which they factor has small
Chow groups), 1716 are not. Note: QS covers about 1670 of the 1790 classes that fano6 found obstructed for *diagonal*
quotients; this is consistent, because those are reached only through pair slots, whose swaps are not diagonal
(for single slots G ⊂ H_a and the obstruction would forbid it).

### Sextic sixfolds (d = 6, n = 8, 771 components), Mac, 343 s on 20 cores

| criterion | classes | components fully covered |
|---|---|---|
| persistent classes | 2 793 771 | 771 |
| J | 1 531 471 | |
| J ∪ QB (fano6) | 1 555 211 | 179 |
| QS | 1 620 824 | |
| **J ∪ QS** | **2 308 867** | **271** |

`rec` = 11 454 uncovered classes have a configuration where D is a sextic fourfold (K_D = 0, two single slots);
recursion into the fourfold criteria could add them. 393 of the 500 open components have rec = 0.
J3 ∪ QS for d = 6 not computed (J3 is for quartics).

### Odd degree sixfolds (d = 3, 5, 7)
No slots. d = 3: closed by the literature (fano6). d = 5, 7: only J; the diagonal route is blocked by Lemma Δ2 except
through non-abelian symmetry (future: sixfold version of FS needs HC on the quotient sixfold, i.e. CH_1 — open).

## 4. Honest novelty assessment

- Lemma Δ1: standard (Bloch–Srinivas, Kahn–Sujatha, Vial). Lemma Δ2: elementary bookkeeping; useful as a
  "no-go" statement for our programme, not a theorem anyone would publish alone.
- Proposition QS: each step is classical (Sebastiani–Thom / Shioda–Katsura cone structure, Bloch–Srinivas,
  Zhang's RC theorem); the combination "two quadric slots reduce a sixfold to a Fano fourfold" I have not seen stated.
  A quick literature search found no HC results for families of quartic sixfolds beyond Fermat (Shioda, Ran).
- The counts (169/183 quartic, 271/771 sextic sixfold components) are new bookkeeping on top of our atlas, conditional on
  ATL-1 / PERSISTENCE and on review of QS (in particular the twisted-group separation, as for PQ).
- Expected expert reaction: "correct and easy once the quotient is written down" — comparable to Lemma R.

## 5. Next
- recursion for `rec` (d = 6: D a sextic fourfold; apply F/FS/R/J to the D-family and the reduced character);
- paper4 (sixfolds) should switch from QB to QS: the counts above replace 126/183 and 181/771 (needs review first);
- the 120 level-obstructed quartic classes and the 393 sextic components with rec = 0 need non-diagonal ideas.
