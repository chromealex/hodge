# HEAT-055. Ш(E34/Q)[p^∞] = 0 for infinitely many p: feasibility verdict

Date 2026-12-11. User chose the "infinitely many p (risk)" route. Verdict: **no known route; open for every
curve of rank ≥ 2.** Literature and our own reductions all end at the same missing statement.

## Literature (checked 2026-12-11)
- Banwait, arXiv:2609.08431, Thm B: for split good p ∉ S_E, c̃₂(p) unit ⇔ (v_p(Reg_p)=0 and Ш[p^∞]=0).
  States explicitly that Ш[p]=0 for infinitely many p "remains open" for every rank ≥ 2 curve.
  Questions 1–3 (Q3: is there a fixed algebraic number whose prime divisors contain every failure prime?).
  Heuristic: two independent criteria (cyclotomic + Coates–Liang–Sujatha) fail together with prob ~p⁻²,
  Σp⁻² < ∞ ⇒ finitely many failures expected. Heuristic only.
- Coates–Liang–Sujatha: per-prime criterion for ordinary p (used by Chang–Xiao as the source of Ш[p^∞]=0 at ordinary p<30000);
  per Banwait it cannot give vanishing for infinitely many p.
- Chang–Xiao, arXiv:2611.38422: y²=x³+39x (rank 2, CM by Z[i]), Ш[p^∞]=0 for all p < 30000 by the same
  Pollack–Rubin L^+ criterion; their own contribution is the 1632 supersingular p ≡ 3 mod 4, ordinary p are quoted
  from CLS and Banwait. **Prior art for HEAT-054-type range extensions** (other curve, larger range). They also
  compare numerically the T²-coefficient with −2d_p mod p (d_p from p-adic heights): a direct numerical analogue of (Ж).
- BCGS arXiv:2312.09301: Kolyvagin systems non-vanishing (ord κ = max r^± − 1); gives Selmer ranks / M_∞,
  not Ш(E/Q)[p^∞] = 0 for rank 2 over Q.

## Why each route stops
1. **Cyclotomic λ = 2 (HEAT-038/054).** c₂(p) ≡ unit·Reg_p/p²·#Ш[p^∞] (Schneider/Perrin-Riou). Infinitely many p
   with c₂ unit needs at least infinitely many p with Reg_p a p-adic unit — an elliptic "non-Wieferich" statement
   for a rank-2 regulator; even the rank-1 analogue (log_p of one point a unit) is known only under abc
   (Silverman-type). And Reg_p unit alone does not give Ш[p] = 0.
2. **Kolyvagin / derived Heegner (HEAT-052).** Over F with rank E^F = 1, the structure theorem gives
   #Ш(E/F)[p^∞] ~ p^{2(M_ν − M_∞)}; even with M_∞ = 0 (Zhang/BCGS-type), Ш[p]=0 needs M_ν = 0, i.e. one
   non-divisible κ_{ℓ1ℓ2} — chosen depending on p. No uniformity in p.
3. **Jaswal tame theta / sign law (HEAT-036/041/053).** Ш[p]=0 ⇔ C_{34,p} ≠ 0 ⇔ c_p ≠ 0. Data: C_p = 1/2 for all
   p ≤ 5000. A characteristic-0 quantity Z with C_p ≡ Z (mod p) for all p would give Ш[p]=0 for all p ∤ Z, hence
   finiteness of Ш. This is exactly Banwait's Q3 / Tan's refined conjecture. HEAT-045: mod-p non-vanishing
   transfer methods fail (S_q mod p is all-or-nothing in q; no char-0 object reduces to C_p).
4. **Kato/Kolyvagin over Q, Rubin elliptic units.** Bound Selmer in analytic rank ≤ 1 only.

## The single missing statement
(Ж) There is Z ∈ Q^× (or algebraic) such that C_{34,p} ≡ Z mod p (equivalently c̃₂(p) ≡ Z·Reg_p/p²) for
infinitely many p. Conjecturally Z = 1/2 = #Ш·Tam/32. Any proof of (Ж) for infinitely many p already yields
"Ш[p] = 0 for infinitely many p", which would be the first such result in rank ≥ 2. We see no tool for (Ж).

## What we can still do (low value)
- HEAT-054 numerics (p ≤ 12433) stand; method not new (Chang–Xiao, Banwait).
- Lemma T (HEAT-053) numerical check at composite conductor qℓ: running.

Reviewer (main 8b0100d): reduction (Ж) ⇒ Ш[p]=0 for infinitely many p correct (via HEAT-039, conditional on Jaswal).
Banwait 'Thm B', 'remains open' and Questions 1–3 quoted from the arXiv HTML (2609.08431), not re-checked by reviewer.
