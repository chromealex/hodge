# Fricke-Hadamard: new statements for review (paper6 v2, 2026-12-14)

Paper: `paper6/cm-fixed-point.tex` (21 pp). The JNT-submitted text is unchanged in `submissions/jnt-cm/`.

| id | statement (paper label) | type | how checked |
|---|---|---|---|
| FHG-1 | Sign rule: r_i = λ^{-2} h(z_i), so r_1 h(z_2) = r_2 h(z_1) (Prop. `prop:signrule`); forced degeneration if h(z_1)h(z_2) < 0 (Cor. `cor:forcing`) | proof | AESZ 258 (−1/512 apparent), hypergeometric (1/2)^4 (+1/256 conifold), six L*X (−z* apparent) |
| FHG-2 | Lemma `lem:blocksym`: s ↦ 1/(cs) with gauge s^{-1} is a symmetry of every θ²−s(aθ²+aθ+b)+cs²(θ+1)²; s ↦ −1/(cs) is one iff a=b=0 | proof | direct computation |
| FHG-3 | Lemma `lem:weightone`: a swap block with a smooth fixed fibre has r_X<0 and κ_X=−r_X, and the fibre has CM by Q(√r_X); the fixing involution of L has r=κ=+1 | proof (weight-1 Thm A) | τ(s*) table (`blocktau.py`), 7/7 |
| FHG-4 | Prop. `prop:product`: Φ_V² = r_X r_Y, similitude κ_X κ_Y | proof | — |
| FHG-5 | Thm `thm:dichotomy` + Cor. `cor:census`: r>0 (any two sporadic blocks) ⇒ no regular fixed point; a smooth one is an attractor over Q(√r) (Λ² class). L⁺⋆X⁻ ⇒ CM by K_X | proof | 21/21 products: both fixed points are zeros of the leading coefficient (6 conifolds + 30 apparent, `minus_exps.txt`); D*D t=1 split over Q; E*F t=1/48 split over Q(√3) (LLL, `results/fricke/h_9101*`, `h_9102*`) |
| FHG-6 | Thm `thm:Cgen`: Schoen models X_t = S_L ×_{P^1} φ_t^* S_X for all 7 L*X; HC for the CM class; K = K_X | proof (reuses Thm C) | Euler factors at 43 primes (`fit_all.py`, `census_traces.txt`); LLL: T² = −1152, −192, −518400, −3456 (A, C, D, F); controls empty |
| FHG-7 | Five new CY operators L*A, L*B, L*C, L*D, L*F (not in CYDB up to z ↦ λz), integral mirror maps | computation | `guessop.py`, `instanton.py`, CYDB JSON (614 ops) |

K_X for all blocks is now rigorous (reviewer, main 04376df: verification/proofs-review/fhg_block_cm_field_check.py): E_{s*} has CM over a field of degree <=2, so class number <=2; Hasse–Witt congruence (Stienstra–Beukers) + Deuring at 106 primes leaves one field per block. Paper §blocks updated. Irreducibility of V is no longer assumed in Thm dichotomy (Prop product supplies rationality/square/similitude). Open, not claimed: L*B at z=1/432: Euler factors vanish for all p ≢ 1 mod 12 (a second Q(√−3) endomorphism?), and there is no period test (complex conifolds).
