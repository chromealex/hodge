# Physics open problems — fresh shortlist (round 4, 2026-12-11)

Strict filter: checked arXiv Sep–Dec 2026, the OpenAI collection github.com/openai/math
(736 manuscripts / 376 result families, Oct 2026 + history), whataifound.org, cairn-commons
"open problems solved by AI", TheoremDB, Zenodo AI-math monthly reports, Quanta (9 Dec 2026).

## 0. Main lesson

OpenAI's October 2026 release swept almost all *famous* mathematical-physics conjectures.
Within weeks, AI-assisted groups (Lu 2611.11049, Grover 2611.07400, hobbyist Lean repos on GitHub/Zenodo) then extended its methods.
Bounded "computer + proof" problems (Thomson N, Tammes N, percolation bounds, I3322, MUB/SIC) are solved
within 2–6 weeks of becoming popular. Our edge is narrow: **arithmetic of physical periods**
(Bessel/Feynman moments vs L-values). Here we have tooling (PARI, motives, Deligne periods) and
competitors only *conjecture*. Our edge is also **new ideas where the standard machine method provably fails**.

### Correction to earlier rounds
Old P4 (Lieb–Thirring d=1, 1/2<γ<3/2) was **already proved** by OpenAI result 262 (5 Oct 2026, matrix
potentials, all equality cases). Round 3 missed it. AKLT-type 1D gaps are now a crowded field.

## 1. Newly excluded (solved/claimed in 2026)

| Problem | Who / where |
|---|---|
| Spin-1 Haldane gap (even periodic; odd open with field) | OpenAI 268; Lu 2611.11049 (Δ>0.0729, Lean) |
| + 7 more RP chains/ladders (S=1/2 ladder, dimerized, single-ion, staggered, Ising) | Lu 2611.11049; ladder repos timkmecl, rs9io |
| 2+1D toric code / TFIM gap regimes, SMG phase | Grover 2611.07400 |
| Néel order, S=1/2 square Heisenberg | 2611.03241 (bootstrap) |
| Laughlin gap; ionization; BEC hard spheres; Anderson 2D/3D; Bloch T^{3/2}; BFSS bound state; area law 2D | OpenAI 269, 263, 267, 261, 271, 270, 265 |
| O(3) continuum + mass gap; BKT; triangular-lattice universal optimality; Simon continuum transition | OpenAI 215, 216, 090, 228 |
| Lieb–Thirring 1D γ∈(1/2,3/2) (old P4) | OpenAI 262 |
| Thomson N=7,8,9,11; Tammes N=15,16 (claims) | Vals AI; KLT 2609.22077; GitHub n9 repos; 2612.10505; Zenodo |
| I3322 infinite dim; MUB d=6 ≤3; SIC all d; AME(7,d) | 2608.29734/2609.06038/2609.29693; OpenAI 266; Radchenko–Wheeler |
| Site percolation square, new rigorous bounds | percolation-lean repo; Wierman–Oberly 0.666894 |
| Penrose inequality (spacetime), SCC near Kerr, NS/Euler blow-up | OpenAI 260, 264; Alpöge–Buckmaster |
| AESZ34 attractor modularity (old P6) | Xiao–Wu 2612.04977 |

## 2. New ranked list (open as of 2026-12-11)

**N1. Matuzas fifth-Bessel conjecture (posed 15 Sep 2026, arXiv 2609.22318).**
 ∫_0^∞ K0(t)^5 dt = (π/4)[(125−13√5) Re L² + (41√5−125) Im L²], L = L(f,2), f = 60.3.b.a (weight 3, Q(i,√5)).
 Matuzas proves only modular identities (Petersson norm, Sym² twists). The Bessel equality is a 10^-358 numerical check, made by AI.
 This is a CRITICAL value (Deligne level, not Beilinson), so it is far more tractable than old P3.
 Route: 5-Bessel ↔ K3 of Peters–Top–van der Vlugt (Picard 19); the quadratic shape suggests Shioda–Inose (T(X) rank 3 ⇒ periods = Sym² of elliptic periods);
 then Zhou / Rogers–Zudilin modular parametrisation.
 Cheap test: (a) confirm the formula to 60 digits in PARI; (b) find the weight-2 form g with f ~ Sym²g ⊗ χ (or a theta-lift), and check whether A0 is a product of two periods of g.
 Risk: Matuzas' AI pipeline; Zhou could prove it. Odds of a proof in weeks: medium. Payoff: a solid math.NT/hep-th paper.

**N2. Haldane gap for spin 2 (pure Heisenberg S=2 chain).**
 Lu Prop. S1: every bilinear chain is reflection positive, so the OpenAI doubling theorem applies. All that's needed is a finite "seed" (n0, β0) inside the convergence region.
 S=2 is NOT in Lu's table. Gap ≈0.0876, ξ≈49 (vs ξ≈6 for S=1), so the seed is roughly ×8 longer and ×5 colder: heavy, certified numerics (Mac).
 Cheap test: run Lu's public code / our own transfer computation on small S=2 rings and measure distance to the convergence region.
 Risk: HIGH race (Lu, Grover, OpenAI — the obvious next step). Payoff: very high ("Haldane conjecture S=2").

**N3. Heisenberg → AKLT path, spin-1 BLBQ, θ∈(0, arctan 1/3).**
 Lu Prop. S2: the chain is reflection positive only for θ∈[−π+arctan2, 0], so the doubling method fails on the path from Heisenberg (θ=0) to AKLT. Yarotsky covers only a small neighbourhood of AKLT.
 A uniform gap on the whole segment would be the first rigorous "Heisenberg and AKLT are in the same phase".
 A new idea is needed: a non-RP purity bootstrap, or a gap comparison H(θ) ≥ c·H(0) + ... built from local SDP certificates.
 Cheap test: numerical minimum of the gap along θ (DMRG/ED) plus an SDP for a local operator inequality h(θ) ≥ a·h_AKLT + b·h_Heis − const.
 Risk: medium; a new method is needed, so the race is smaller. Payoff: high.

**N4. 5-body central configurations, finiteness in the Albouy–Kaloshin exceptional mass families (old P2b).**
 Symbolic (msolve/Singular, tropical). No AI rival found. 2601.01165 covers only sample points. Mac compute.

**N5. Broadhurst–Roberts determinants (old P3).** Beilinson level; weeks of work. Keep only as a sequel to N1 (same machinery).

**N6. AKLT spin-2 square / honeycomb (old P1).** Lu: "spatial gluing open" because the bond projector is not RP. Our ε test failed. Low.

**N7. Laporta 4-loop g−2 elliptic constants:** closed forms via K3/banana periods. Discovery-type, low odds.

## 3. Recommendation
Main: **N1** (our arithmetic edge, critical value, fresh). In parallel: **N3** (new idea; the machine method provably does not apply).
**N2** only after a cheap seed-size test, because the race risk is high. N4 runs as background symbolic compute.

## Sources
openai/math CONTENTS.md (results 215–271, 090, 228); arXiv 2611.11049 (Lu), 2611.07400 (Grover), 2611.03241, 2609.22318 (Matuzas) +
github Matuzas77/bessel5-reproducibility; 2612.10505; 2608.29734; 2609.06038; Quanta 2026-12-09; whataifound.org; cairn-commons.com; theoremdb.org R781.
