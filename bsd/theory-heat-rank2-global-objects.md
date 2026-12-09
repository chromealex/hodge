# HEAT-046 — rank 2: is there a global object? Literature audit and census of the p-free identity (T)

Request (2026-12-09): prove finiteness of Sha for at least one rank-2 curve (test curve E34: y^2=x^3-1156x, LMFDB 18496.j3, CM by Z[i]). **Verdict: not proved. Finiteness of Sha for an elliptic curve over Q with ord_{s=1}L=2 is open; no paper up to Dec 2026 claims it.** Below: (1) what is and is not known, (2) every candidate "global object" from the request and why it works only one prime p at a time, (3) the sharpest reduction we have (a single p-free identity (T) per auxiliary prime q), (4) a large census of (T), extending 8df0308.

## 1. What "rank 2 with finite Sha" means, and what is trivially known

- Over a number field F, rank 2 with finite Sha is *known* whenever the L-function splits into two simple zeros. Example: E/Q of analytic rank 1 and a quadratic F with L(E^F,s) of order 1. Then E(F) has rank 2 and Sha(E/F) is finite up to its 2-part by Gross–Zagier–Kolyvagin for E and E^F. Likewise for modular abelian surfaces A_f with L(f,s), L(f^sigma,s) each of order 1. Over function fields, BSD is known for many curves of any rank (Tate, Milne, Ulmer). Yun–Zhang's higher Gross–Zagier is about function fields and does not bear on Sha over Q.
- The open problem is an *irreducible* double zero: E/Q (or an irreducible motive) with ord_{s=1}L=2. There every known result is "vertical", i.e. for one prime p at a time.

## 2. Candidate global objects (all checked against the sources)

| candidate | what it gives in rank 2 | why it does not give finiteness |
|---|---|---|
| Kolyvagin systems + Kolyvagin's conjecture (W. Zhang 2014; Burungale–Castella–Grossi–Skinner; Sweeting; C.-H. Kim arXiv:2609.15328) | For good p>=5 with large image (non-CM): structure of Sel_{p^inf}. Kim Thm 1.1 (cork Sel>=2): Sha[p^inf] finite **iff** the derived Heegner points D_l P_l for one-prime l lie in p^d(E(Q)+p^k E(K[l])). Kim, Question 4.6: which principle forces it is open. | The derived points are global (characteristic 0), but the Kolyvagin prime l depends on p^k. This is the same break as HEAT-045: the auxiliary datum moves with p. Also, E34 is CM, so the large-image hypothesis fails. |
| Generalised Kato classes, CM rank 2 (Castella arXiv:2204.09608, after Castella–Hsieh, Darmon–Rotger, BSV) | Thm B: for p split in K, kappa_p != 0 ⟹ dim Sel(Q,V_pE)=2, i.e. Sha[p^inf] finite. Thm C gives a basis kappa_p plus a derived elliptic unit, assuming Sha[p^inf] finite and ord L_p=2. | kappa_p is a p-adic limit along Hida families (weight-1 specialisation). There is no characteristic-0 cycle behind it. Its nonvanishing is equivalent to a p-adic L-value condition, again per p. |
| Elliptic units / Rubin's main conjecture; second derivative of Katz L (Banwait arXiv:2609.08431; Chang–Xiao arXiv:2611.38422 for y^2=x^3+39x, p<30000) | Sha[p^inf]=0 when the normalised T^2 coefficient is a p-adic unit (split p: Banwait Thm A; supersingular: Pollack–Rubin signed). Equivalent to nondegenerate p-adic height with v_p(Reg_p)=0 (Banwait Thm B). | The unit criterion fails whenever p divides the p-adic regulator. Example for E34: p=61. Heuristically this happens for infinitely many p (Banwait Q1). Banwait Q3 asks exactly for "a fixed algebraic number whose prime divisors contain all failures"; it is open. |
| Coates–Liang–Sujatha (arXiv:0901.3832, 1005.4206) | Uniform in p, but only cork Sha[p^inf] <= (1/2+eps)p - rank for large ordinary p. | This is a corank bound, not corank 0. |
| Stark–Heegner / Darmon points, BDP, Rubin's p-adic variant (Agboola) | Rank-1 objects (one point, one log). | In rank 2 the leading term needs a 2x2 regulator, which these do not produce. |
| Diagonal cycles (Gross–Kudla–Schoen) | Genuine global cycles. | They bound Selmer of V_f⊗V_g⊗V_h, not of V_f. Chow–Heegner points come from L' of the triple product. |

Common pattern: **every** criterion is either (a) p-adic by construction, or (b) global but with an auxiliary choice tied to p. Finiteness needs "for all p" from one fact, e.g. one nonzero rational number whose reductions control every p. In ranks 0 and 1 that number is L(E,1)/Omega or a Heegner index. In rank 2 none is known.

An unverified "complete proof of BSD for analytic rank two" appears on ResearchGate (publication 401385931). It is not on arXiv, its page could not be fetched, and it is not credible without review. It is ignored.

## 3. The sharpest reduction: a p-free identity (T), one per auxiliary prime q

The tame route (Jaswal arXiv:2612.00903, audited HEAT-039/041) is the only one we know whose criterion is **sharp**: C_p != 0 ⟺ Sha[p]=0 (Thm 1.1). There are no spurious failures at p | Reg_p, unlike the p-adic unit criterion. Following 8df0308 (composite pairing j_(q,m), Delta_q), for a prime q ≡ 1 mod 4, q != 17, put

  n_q = the odd part of q-1, with every prime dividing 17·N_q removed     (N_q = #E34(F_q)),

and S_q (quaternion log-square sum, with discrete logs mod q-1) and j_q = j_(q,n_q) as in HEAT-033 / 8df0308. Note that p=3 is *kept*.

  **(T_q)   (34/q)·S_q + N_q·j_q^2 ≡ 0   (mod n_q).**

This is one congruence per q. It does not mention p: all p | n_q at once, including prime powers.

**Reduction (unconditional modulo the audited preprint Thms 1.1, 8.2).** If (T_q) holds for all q, then Sha(E34/Q)[p]=0 for every prime p ∉ {2,3,17}.
Proof. Fix such p. Admissible q (q ≡ 1 mod 4p, p ∤ N_q) with j_(q,p) ≢ 0 mod p exist, with relative density 1-1/p (HEAT-034, Jaswal Thm 4.2). Reducing (T_q) mod p gives (34/q)S_q ≡ -N_q j^2 ≢ 0. By Thm 8.2, M_2=(34/q)S_q/2 ≢ 0. By Thm 1.1(i), C_p ≢ 0. By Thm 1.1(ii), Sha[p]=0. ∎
Together with Sha[2]=0 (descent), the 3-primary signed main-conjecture certificate (HEAT-029), and the still-open Sha[17^inf], (T) would give: **Sha(E34) is finite ⟸ (T_q) for all q, plus finiteness of Sha[17^inf].** Earlier formulations needed "C_p = 1/2 for all p" (HEAT-041/045); (T) is the same content, but its auxiliary datum is only q, as 8df0308 anticipated.

What a proof of (T) would mean: S_q is the I^2/I^3 coefficient of the Mazur–Tate theta element at level q (second moment of quaternion-theta weights over F_q^x). j_q^2 is the tame regulator of the marked Gaussian points (the rational-point kernel product V_q of 376d765). So (T) is the integral Mazur–Tate refined conjecture for E34 at level q (constant #Sha·Tam/32 = 1/2), i.e. a **tame Gross–Zagier formula in rank 2**. No method for it is known. Bertolini–Darmon derived heights and Darmon's refined conjectures cover rank ≤ 1.

## 4. Census (new, extends 8df0308 from q<2500 with p^2|q-1 to all q<300000)

Scripts: heat-c34-full-modulus-check.mjs (T_q at the full modulus n_q) and heat-c34-prime-power-check.mjs (C ≡ 1/2 mod p^e). Both are minimal edits of heat-c34-census-check.mjs: same quaternion model, same independent division-polynomial pairing.

- **(T_q) holds for every prime q ≡ 1 mod 4 with 5 ≤ q < 300000 and n_q>1: 258 + 845 + 11823 = 12,926 primes, 0 failures.** Largest modulus n_q = 74983. Commands: `QMIN=5 QMAX=4000`, `QMIN=4000 QMAX=20000` (2.3 s), `QMIN=20000 QMAX=300000` (7 min 50 s).
- C_(34,p) ≡ 1/2 mod p^e (whenever j is a unit mod p): e=2 for all p ≤ 100 (3–4 q each, 79 rows); e=3 for p=3,5,7,11,13; e=4 for p=3,5. 0 failures. The case p=3 is included, although Jaswal's theorems assume p ≥ 5.

Interpretation. Before this, only C_p mod p was known to equal 1/2 (689 primes). Agreement modulo the full n_q, including p^4, is strong evidence that C is the reduction of one characteristic-0 number (1/2), exactly what Banwait Q3 and HEAT-045 ask for. It is evidence, not proof. Caveat: at composite or prime-power moduli, the identification of S_q with the actual theta coefficient (Thm 8.2) and of M_2 with -C N j^2 (Thm 1.1(i)) is *not* proved. The census tests the model identity (T) itself, which is all the reduction in §3 needs mod p.

## 5. Most plausible direction and concrete next statements

1. (Main target) Prove (T_q) for all q. Both sides are explicit finite-field objects:
   - the left side is a second moment of the weights c_q(x) over x ∈ F_q^x (quaternions of norm q, mod-17 signs);
   - the right side is (log of the kernel product V_q at two fixed Gaussian points)^2 / (16 N_q).

   A route: write c_q(x) as twisted modular symbols of E34 (Mazur–Tate) and look for an Eisenstein–Kronecker / Coleman-type expression of the second moment as a tame height. This is the rank-2 analogue of the tame Gross–Zagier formulas behind Darmon's refined conjectures.
2. (Weaker, still enough) Prove (T_q) mod p for **one** admissible q per p. By the all-or-nothing lemma (HEAT-045) this is equivalent to C_p != 0. This version is no easier.
3. Sha[17^inf] (bad prime) needs a separate argument in any case.

No new theorem. New: the literature verdict (§2), the reduction in p-free form with p=3 kept (§3), and the census of 12,926 q plus prime powers up to p^4 (§4). Novelty of the census: computational; priority not claimed for the idea, which 8df0308 already formulated.
