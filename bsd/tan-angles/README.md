# HEAT-056. Tan's conjecture for E34: unconventional angles + first tests (2026-12-11)

Goal: a characteristic-0 reason for C_{34,p} = 1/2 (all p), i.e. Tan's refined Mazur–Tate conjecture in rank 2.

## Test 1 (done): cyclotomic constant is one rational number
cyc.gp: for all 33 ordinary p ≡ 1 mod 4, 29 ≤ p ≤ 400 (p ≠ 61; cyc.out), with c2 from heat-sha-primary-census (B = 16·Néron),
    c2(p) ≡ 16 · (1 − 1/α_p)² · Reg_p^{PARI}/p²   (mod p),
i.e. the exact p-adic BSD formula mod p with #Ш·Tam/tors² = 16/16 = 1 (Ш = 1). Same phenomenon as Chang–Xiao's
"T²-coefficient ≡ −2d_p". Known numerically in principle (p-adic BSD), but it shows that the cyclotomic direction
carries the same universal constant as the tame one (C = 1/2 = #Ш·Tam/32).

## Literature mechanism that fixes constants
- Tan 1995 (AIF 45, Thm 3.21): over function fields the constant = 1, fixed through the degree (constant-field)
  direction, where BSD for E/K is known exactly. No number-field analogue of that direction.
- Mazur–Rubin (0909.3916, 1312.4053): Darmon's conjecture for cyclotomic units (away from 2): both sides are
  (pre-)Kolyvagin systems, the module is free of rank 1, constant fixed at n = 1 by the classical class number formula.
  For E34 the base case n = 1 is rank-2 BSD itself → circular unless a different base case is found.

## Angles (with first cheap test)
1. Two-variable (cyclotomic × tame) theta element; Tan-type "one quadratic form = C·det(mixed height matrix)".
   Test: cross coefficient t_cyc·t_q at p = 5, q = 41 vs mixed det. Gives: Tan ⇔ exact p-adic BSD mod p (also open, known up to unit).
2. Mazur–Rubin rigidity with Rubin's elliptic units: Jaswal theta elements and Kolyvagin derivatives of elliptic units
   as two Kolyvagin systems in a free rank-1 module. Test: compare M2(A_q) with the derived elliptic unit at p = 5, q = 41.
   Missing: an exact base case.
3. (Mock) plectic points (Darmon–Vonk 2310.16758, Fornea–Gehrmann): candidate global element of ∧²E(Q); built for
   multiplicative/prime conductor — E34 is CM with additive reduction. Test: literature for CM/additive versions.
4. Elliptic Stark (DLR, Forum Pi 2015; DLR5): p-adic iterated integral = 2×2 det of logs / log unit (conjectural).
   Test: find weight-1 theta series g,h over Q(i) with 1 ⊂ V_gh and check numerically at p = 5.
5. "Degree direction" for Q: Weil-étale cohomology (Lichtenbaum, Flach–Morin). No quick test.
Honest assessment: every angle so far needs one exact rank-2 input (base case); chance of a full proof is very low.

## Addendum: one-constant model for the mixed form (angle 1), derived 2026-12-11
Basis of the 𝔓-part of E(K)⊗Z_p (p split, ι² = −1 in Z_p): Q_k = P_k − ι[i]P_k, paired with Q'_l = P_l + ι[i]P_l.
Cyclotomic heights: h_c([i]P,[i]Q) = h_c(P,Q), h_c(P,[i]Q) = 0 for P,Q ∈ E(Q). Anticyclotomic (tame q) heights:
h_q(P,Q) = 0 and h_q([i]P,[i]Q) = 0 for P,Q ∈ E(Q) (complex conjugation acts by −1 on G_q). With
B_kl = h_q([i]P_k, P_l), s = B_12 − B_21, A = cyclotomic height matrix of P1,P2:
    det( x·h_c + y·h_q )(Q_k,Q'_l) = 4x²·det A − y²·s².
Predictions of a single Tan constant for the two-variable element over Γ_c × G_q:
 (i) NO cross term t_c·t_q mod (𝔓, I³);  (ii) t_q² coefficient = −C·s² — the minus sign agrees with Jaswal (1.4);
 (iii) t_c² coefficient = 4C·det A — consistent with Test 1 (cyclotomic constant = #Ш·Tam/tors²).
Feasibility: exact reduction mod 𝔓 of the mixed values L(ψ·χ_c∘N·Ξ,1)/Ω is NOT cheap: Jaswal's Hermitian-square
formula (Thm 7.2) covers only ring-class characters (χ∘N is not one), lfun gives only complex numbers (recognition
in degree ≥ 25 fields), and formula (2.5) needs sums over (O_K/N)^×, N = 8·17·q·25 (~1e10 terms, wild at p).
Same obstruction for derived elliptic units (angle 2): ray class fields of conductor 17·q·p^k, degree in the hundreds.
