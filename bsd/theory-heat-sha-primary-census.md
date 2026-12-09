# BSD heat — unconditional Sha(E34/Q)[p^inf]=0 for every good prime 5<=p<=1000

Continuation of HEAT-036. Goal set by the project owner: prove the per-prime version of C_(34,p)=1/2 rigorously. What is proved here is the Sha-side: **Sha(E34/Q)[p^infinity]=0 for all 165 good primes 5<=p<=1000 (p!=17), unconditionally**, i.e. using only published theorems (Rubin; Pollack–Rubin; Greenberg; Schneider/Perrin-Riou; Cassels) and exact integer computation. It does NOT use Jaswal's preprint. Consequence for C_(34,p): IF Jaswal Theorem 1.1(ii) holds, then C_(34,p)!=0 for these p; the exact value 1/2 still rests on the preprint (Theorem 8.2 + 1.1(i)) or on Tan's refined Mazur–Tate conjecture — see Section 5.

E=E34: y^2=x^3-1156x, conductor 2^6*17^2, E(Q)_tors=(Z/2)^2, Tam=16, rank E(Q)=2 with basis P1=(-16,120), P2=(-2,48) (inherited, HEAT-033/034). Good p>=5 means p!=17. For p=1 mod 4 the reduction is ordinary (p split in K=Q(i)); for p=3 mod 4 supersingular, a_p=0. No good p>=5 is anomalous: a_p is even (full 2-torsion) and |a_p|<2 sqrt(p)<p, so a_p=1 mod p is impossible.

## 1. Exact modular symbols

E34 is the quadratic twist of E1: y^2=x^3-x (32a) by the even character chi of conductor 136. Put
    B(r) = sum_(u mod 136) chi(u) * S1(r + u/136),
where S1(r) is the plus modular symbol of E1 on the path {infty -> r}, normalized by S1(0)=1. S1 is evaluated exactly by continued fractions from a table of its 768 Manin-symbol values on Gamma_0(32), exported from PARI 2.15.4 (msfromell) — script tab.gp. The C evaluator (ms.h) agrees with PARI mseval on 200 random rationals with denominators up to 10^6 (all 200 equal).

Normalization: for m=5, 29, 37 (even characters chi_m, nonzero twisted L-value) we get sum_a chi_m(a) B(a/m)=64 while sqrt(m) L(E34 x chi_m,1)/Omega = 4.0000... (PARI lfun, 38 digits; Omega = full Neron real period 2*omega_1, Delta>0). For m=13 both vanish. So B = 16 * (Neron-normalized plus symbol), in agreement with the earlier branch factor-16 claim. 16 is a unit at every p>=5, so all valuations below are those of the Neron-normalized objects.

## 2. The criterion lambda=2, mu=0

Let X be the Pontryagin dual of the p-primary Selmer group of E over the cyclotomic Z_p-extension Q_infty (ordinary case), resp. the signed X^± (supersingular case), Lambda=Z_p[[T]].

Inputs (all published):
- (MC) char_Lambda(X) divides L_p (ordinary, p split: Rubin, Invent. Math. 103 (1991), the CM main conjecture; as recalled in the introduction of Pollack–Rubin). char(X^±)=(L^±) (supersingular: Pollack–Rubin, Ann. of Math. 159 (2004), Theorem 7.3; p>2, CM by the maximal order).
- (NF) X, X^± have no nonzero finite Lambda-submodule (ordinary: Greenberg, LNM 1716, Prop. 4.14, since E(Q)[p]=0 and X is torsion; supersingular: Pollack–Rubin Theorems 4.3/6.3 as used in their proof of Theorem 8.2).
- (C) Sel_(p^inf)(E/Q) injects into Sel(Q_infty)^Gamma (resp. the signed one), since E(Q_infty)[p^inf]=0.

Lemma. If L (=L_p or one of L^±) satisfies L = T^2 * unit in Lambda, then Sha(E/Q)[p^inf]=0.
Proof. By (MC), char(X) divides T^2, so mu(X)=0 and X is a finitely generated Z_p-module of rank lambda<=2; by (NF) it is Z_p-free, X=Z_p^lambda. By (C), Sel(E/Q)[p^inf] embeds into the dual of X_Gamma, of Z_p-corank <=lambda<=2; it contains E(Q) x Q_p/Z_p of corank 2. Hence lambda=2, Gamma acts trivially, the dual of X_Gamma is (Q_p/Z_p)^2, and Sel(E/Q)[p^inf] equals its divisible Kummer subgroup. So Sha[p^inf]=0. (This is the argument already used in the branch for p=3,7,11,19.)

L = T^2 * unit is equivalent to: c0 = c1 = 0 mod p and c2 != 0 mod p for the coefficients c_k of L.

Computation of c_k mod p (exact; Riemann sums are exact modulo (p, T^p) because the measure is integral and (1+T)^(p) = 1+T^p mod p):
- ordinary: mu(a+p^2 Z_p) = alpha^-2 B(a/p^2) - alpha^-3 B(a/p), alpha = a_p mod p the unit root; c_k = sum_(a mod p^2, p not dividing a) mu * binom(j(a),k), where <a> = (1+p)^j(a).
- supersingular, plus sign: L^+ = -Theta_1/16 mod (p, t^(p-1)) with Theta_1 = sum_(a mod p^2) B(a/p^2)(1+t)^(j(a)) (Pollack–Rubin eq. (10), exactly as in theory-rank-two-supersingular-kato-certificates.md).
- supersingular, minus sign (fallback): t^(p-1) L^- = Theta_2/16 mod (p, t^(p(p-1))), so [t^2]L^- = [t^(p+1)]Theta_2/16 mod p, evaluated by Lucas' theorem from j mod p^2.

## 3. Results (script cert.c, all good p<=1000; output res1000.txt)

    good primes 5<=p<=1000, p!=17:          165
    L=T^2*unit certified at the first try:  163  (78 ordinary, 85 signed-plus)
    failures:                               p=19 (ss, plus coefficient 0), p=61 (ordinary, c2=0 mod 61)
Every one of the 165 primes gives c0=c1=0 mod p, consistent with rank 2.

Agreement with earlier independent branch computations: p=7: [t^2]L^+ = -4/16 = 5 mod 7, [t^2]L^- = 6/16 = 3 mod 7; p=11: [t^2]L^+=6; p=19: [t^2]L^+=0, [t^2]L^- = 9/16 = 16 mod 19. These are exactly the values in the table of theory-rank-two-supersingular-kato-certificates.md (computed there with a different JS implementation).

p=19. The minus coefficient is 16 != 0 mod 19 (cert2.c, also the earlier branch certificate), so L^- = t^2*unit and the lemma gives Sha[19^inf]=0.

p=61 (ordinary, a_61=-10). Here lambda>2, so a sharper bound is needed. cert2.c computes c2 mod 61^2 from the level-61^3 measure (alpha mod 61^2 by Hensel; exact modulo (61^2, T^3) since the coefficients of omega_2=(1+T)^(p^2)-1 below degree p^2 are divisible by p^2): c0=c1=0, c2 = 1525 = 25*61 mod 61^2. So v(c2)=1, and ord_T L_p = 2 exactly. Then:
1. By (MC), char(X)*h = L_p with h in Lambda; ord_T char(X) >= corank Sel(Q) >= 2 by (C), so ord_T char(X)=2 and v(lead char(X)) <= v(c2) = 1.
2. By Schneider / Perrin-Riou (Stein–Wuthrich Thm 6.1), ord_T char(X)=r=2 means Reg_gamma != 0 and Sha[61^inf] is finite, and
       lead char(X) = (1-1/alpha)^2 * Reg_gamma * #Sha[p^inf] * Tam / #tors^2   (times a p-unit).
   Here 1-1/alpha = 1+1/10 is a unit mod 61, Tam=16 and #tors=4 are units.
3. Reg_gamma = Reg_p / log_p(1+p)^2. PARI ellpadicregulator for the basis P1,P2 gives v_61(Reg_p)=3 (value 42*61^3+38*61^4+... + O(61^8)), so v(Reg_gamma)=1. Normalization check: at the certified ordinary primes 5,13,29,37,41,53, where c2 is a unit and Sha[p^inf]=0 is already proved, PARI gives v(Reg_p)=2 in every case, so the PARI normalization differs from Reg_gamma*log_p(1+p)^2 by a p-unit. (Moreover PARI's ellpadicbsd on the 136-twist has the same valuation as Reg_p at all seven primes.)
4. Therefore v(#Sha[61^inf]) <= 1 - 1 = 0. (Alternatively: since v(Reg_gamma)>=0, the bound is <=1, and #Sha[p^inf] is a square by Cassels, so it is 1.)

**Conclusion.** Sha(E34/Q)[p^inf]=0 for every good prime 5<=p<=1000. Together with the branch results for p=2 (HEAT-028) and p=3 (HEAT-029), the only prime <=1000 not covered is the bad prime 17. (The 17-part of Sha is treated separately in HEAT-037.)

Runtime: 2 min 22 s on 4 cores for all p<=1000 (cert.c, about 136*p^2 symbol evaluations per prime). Larger ranges are cheap: about p^2*136 evaluations; p~10^4 is about 1.4e10 evaluations per prime, which is realistic on the Mac.

## 4. What exactly is used and what is not

Used: the published CM main conjectures (Rubin 1991; Pollack–Rubin 2004), the no-finite-submodule results, Schneider/Perrin-Riou's leading-term formula (only at p=61), Cassels' square property (optional at p=61), PARI only for (a) the 768-entry Manin table of the level-32 curve (cross-checked on 200 random paths) and (b) the 61-adic regulator. Not used: Jaswal's preprint, complex BSD, any analytic-rank statement beyond what is computed. The inherited inputs are rank E(Q)=2 with the integral basis P1,P2 (needed only for the p-adic regulator at 61) and the absence of p-torsion.

Caveats: (i) the ordinary main conjecture is quoted from Rubin 1991 through the Pollack–Rubin introduction; the reduction from Rubin's two-variable statement over K to the cyclotomic one-variable statement for E/Q is standard but was not re-derived here. (ii) The p=61 step relies on PARI's p-adic regulator; the normalization was cross-checked on 6 primes rather than proved from PARI's source. Independent recomputation of the 61-adic heights (e.g. with the Mazur–Stein–Tate sigma-function algorithm as in theory-rank-two-auxiliary-sha-vanishing.md) would remove this dependence.

## 5. Consequence for C_(34,p)

- Unconditional: Sha(E34/Q)[p]=0 for all good 5<=p<=1000.
- If Jaswal Theorem 1.1 (i),(ii) holds: C_(34,p) != 0 for these p (its value is not determined by Theorem 1.1).
- If additionally Theorem 8.2 holds: C_(34,p)=1/2 for every p<=5000 checked in HEAT-036.
- If Tan's refined Mazur–Tate conjecture holds: C_(34,p)=#Sha*Tam/32 = 1/2 for these p, now with #Sha[p^inf]=1 proved.
So "C_(34,p)=1/2" for an individual p is still conditional on the preprint (or on the refined conjecture); the Sha-side is now unconditional. Interesting coincidence to note: p=61 is both the one ordinary prime where lambda>2 (61 divides Reg_gamma) and a prime with a vanishing tame pairing j_q=0 at q=4637 (HEAT-036).

Novelty: the method (lambda/mu certificates from main conjectures, leading-term bound) is standard (Stein–Wuthrich; Pollack–Rubin). The contribution is a complete unconditional verification for all good p<=1000 for this specific rank-two CM curve, including the exceptional prime 61. No priority claimed for the method.
