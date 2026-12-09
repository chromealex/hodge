# BSD heat — Theorem 8.2 / Burungale–Flach audit, C_(34,p)=1/2 for p<=5000, and what finiteness of Sha(E34) reduces to

Continuation of HEAT-038/039.

## Part I. Remaining preprint inputs for C_(34,p)

### I.1 Theorem 8.2 (quaternion formula M_2(A_q) = (34/q) S_q/2), Jaswal §7–8 and Appendix A
The full PDF was read locally on the owner's machine (§7.1–7.3, App. A.1–A.3). No error was found.
- The link between A_q and L-values is NOT Gross/Waldspurger. It is Thm 7.2, an elementary identity |theta_chi(tau_q)|^2 = q*L^(q)(psi Xi_chi,1) (up to constants), obtained by Poisson summation and generalizing Guo–Ye–Yin. Quaternions arise from theta functions on (C/Z[i])^2 and a descent to a level subgroup. The congruences come from Shimura reciprocity, Bengoechea's formula and quadratic reciprocity in Z[i]. External inputs: L(E,1)=0 only.
- Numerical checks in PARI, independent of the text:
  - identity (7.1) to ~1e-50 for all q<=41, all chi, both choices of lambda, both b mod 17;
  - chi(A_q) = L^(q)(psi_34 Xi_chi,1)/Omega_34 with Omega_34 = varpi/sqrt(34), varpi = Gamma(1/4)^2/(2 sqrt(2 pi)), at (q,p) = (41,5),(89,11),(113,7);
  - Lemma A.6 exactly at q=29,41,113;
  - end to end, M_2(A_q) mod P computed from the actual A_q (norm from L_q to K, rounded to a Gaussian integer) equals (34/q)S_q/2 at (5,41),(5,61),(7,29),(7,113),(7,197),(11,89),(11,353),(13,53),(13,157),(19,229), for both lambda.
  - The author's example M_2=4 at (5,41) is reproduced.
- One step cannot be checked from the text: Lemma A.5 at r=5, which is a computer calculation of the author. Lemma A.6 and the end-to-end checks confirm it indirectly.
- Two typos come from PDF text extraction: the constant in (7.1) is pi/(sqrt2*n), and Cor 7.8(i) has alpha_r/sqrt r.
- Theorem 8.2 does not depend on §3, Theorem 1.1, or Burungale–Flach.
Our own cloud check: L(psi_34 Xi_chi,1) for (5,41), all 4 nontrivial chi, computed with PARI lfun on the explicit Hecke character (scripts hecke.gp, theta.gp; lfuncheckfeq = -126..-143). The products L(chi)L(chi^-1)/Omega^2 are (70±30 sqrt5)/41, which are algebraic as expected.

### I.2 Burungale–Flach Prop. 4.1 (arXiv:2206.09874v3)
- What it states: a basis of det^-1 RGamma(O_K[1/pf], T(phi)(1)) for a single Hecke character phi over a DVR, assuming L_pf(phi-bar,1) != 0. There is no restriction on p (inert p, 2, 3 and p | h are all allowed).
- How Jaswal uses it: literally and correctly, only in Lemma 3.4(ii), to make z_F a basis after specializing to one character nu. Rohrlich supplies nu of order p^j, j>=1, with L(E,nu-bar,1) != 0. The equality Fitt = (A_q^(w)) is Jaswal's own argument (local ring lemma + Poitou–Tate + Prop 3.5(i)).
- Gaps in exposition, no errors:
  1. The identification of the BF CM pair with the twist of T_pE is not written out.
  2. The citation "[14, Prop 2.1]" for coker = Sel^dual is wrong; Nekovar or Poitou–Tate is the right source.
  3. When q divides f, BF Remark 7 (the reduction to Rubin) does not apply, and Johnson-Leung–Kings carries the argument.
  4. Kataoka–Sano Thm 3.20 and the integral form of Prop 3.5(i) were not rechecked.
- Rohrlich's paper itself could not be downloaded; its standard formulation was used.

### I.3 Consequence: C_(34,p)=1/2 for all good 5<=p<=5000
C_(34,p) = -M_2(A_q)/(#E(F_q) j_q^2) for ANY admissible q with j_q != 0 (Thm 1.1(i)). HEAT-033/036 computed exactly:
- j_q by Def. 4.1, matching the author's j=4 at (5,41);
- S_q by the quaternion sum;
- C_model for 4–5 admissible q at every good p<=5000 and 23 primes near 1e5.
There is always some q with j_q != 0, and C_model = 1/2 at all 689 primes. With Theorem 8.2 (audited, no error found) and Theorem 1.1(i) (audited in HEAT-039, no error found), this gives:

**C_(34,p) = 1/2 for every good prime 5<=p<=5000 and for the 23 primes 100000<=p<=100300.**

Status: conditional on the correctness of Theorems 1.1(i) and 8.2 of an unrefereed preprint. Both were read in full and checked numerically by us, and no errors were found. This is NOT a referee-grade proof. Remaining items: Lemma A.5 at r=5 (author's computation), the exposition gaps above, and the sign convention against Bertolini–Darmon (irrelevant for C, which uses j_q^2).

## Part II. Unconditional Sha census extended to p<=2000
cert.c on all 135 primes 1001<=p<=2000: all certified with L = T^2*unit at the first try (output res2000.txt). Together with HEAT-038: **Sha(E34/Q)[p^inf]=0 for all good 5<=p<=2000 (300 primes)**, unconditionally. Exceptions to "lambda=2 at first try": p=19 (plus sign; the minus sign works) and p=61 (ordinary, 61 | Reg_gamma).

## Part III. What finiteness of Sha(E34) reduces to

Notation: for good ordinary p (p=1 mod 4) let L_p, c2(p), Reg_gamma(p) be as in HEAT-038. For supersingular p (p=3 mod 4) use the signed L^±.

**Proposition (per-prime equivalence, ordinary).** Let p>=5 be split. By the Rubin main conjecture (equality) and Schneider/Perrin-Riou:
(a) Sha[p^inf] is finite and Reg_gamma(p) != 0 iff ord_T L_p = 2.
(b) In that case v_p #Sha[p^inf] = v_p(c2(p)) - v_p(Reg_gamma(p)), since Tam, torsion and 1-1/alpha are units (no anomalous p).
(c) lambda_p=2 and mu_p=0 iff Sha[p^inf]=0 and p does not divide Reg_gamma(p).
This is Banwait, arXiv:2609.08431 (Sept 2026), Theorems A/B, for rank-two CM curves at split primes. It treats y^2=x^3+34x and four other curves, not the congruent number curve E34; its unit test is our c2 test. **Prior art: our HEAT-038 ordinary half is the same method; the new parts are E34, the supersingular half, and p=61.**

**Theorem (conditional reduction; corrected after review).**
(A) [Unconditional direction.] Assume:
1. Sha[17^inf] is finite (bad prime; open, see HEAT-037);
2. ord_T L_p = 2 at every good ordinary p, and ord_t L^sign = 2 for one sign at every good supersingular p;
3. v_p(c2(p)) = v_p(Reg_gamma(p)) for all but finitely many good p (and the signed analogue).
Then Sha(E34/Q) is finite.
Proof. For ordinary p, (a) gives Sha[p^inf] finite, and (b) with 3 gives Sha[p^inf]=0 for almost all p. For supersingular p, finiteness follows from Pollack-Rubin and the signed analogue of (a). p=2,3 are closed unconditionally (HEAT-028/029). A torsion group with finitely many nonzero primary parts, each finite, is finite. The only inputs are the main conjectures (Rubin; Pollack-Rubin) and the Schneider/Perrin-Riou leading-term formula, which is valid when the order of vanishing equals the rank.
(B) [Converse, conditional.] If Sha(E34/Q) is finite AND the cyclotomic p-adic height pairing is nondegenerate at every good p (Schneider's conjecture; signed analogue at supersingular p), then 2 and 3 hold. Without Schneider's conjecture, finiteness of Sha does not imply 2: at a prime where Reg_gamma(p)=0, the order ord_T L_p exceeds 2 even if Sha[p^inf]=0. Nondegeneracy is known for rank-one CM curves (Bertrand). It is not known in rank 2 for any curve, so (B) is genuinely conditional. In our range, condition 2 itself is verified for every good p<=2000. At ordinary p, ord_T L_p=2 forces Reg_gamma(p)!=0 by (a); it is a unit except at p=61, where v=1. At supersingular p, ord_t L^sign=2 holds for one sign; we did not compute signed regulators separately.
So: finiteness of Sha(E34) <=> 1+2+3, where "<=" is a theorem and "=>" assumes Schneider's conjecture.

**Why "lambda_p=2 for almost all p" is the wrong single condition.** Sha finite plus lambda_p=2 for almost all p is equivalent to Sha finite plus "p does not divide Reg_gamma(p) for almost all p". The latter is Banwait's open Question 1. Heuristically it is FALSE: if Reg_gamma(p)/p-unit behaves randomly mod p, the expected number of p<=x with p | Reg_gamma is about sum 1/p, roughly log log x, which is unbounded. Data: E34 has 1 such ordinary prime (61) below 2000. Banwait finds 3 among 8050 split primes below 30000 for five curves. Both are consistent with the log log x heuristic, which predicts about 1–2 per curve in this range. So the honest single condition is (3), the p-adic BSD unit statement for almost all p. That is a restatement, not a simplification.

**Addendum: from Rubin to the cyclotomic main conjecture over Q (requested by review; cited, not re-proved).** The statement used in HEAT-038 for split p is char_Lambda(Sel_(p^inf)(E/Q_infty)^dual) = (L_MSD). It is Rubin, "Elliptic curves with complex multiplication and the conjecture of Birch and Swinnerton-Dyer", Arithmetic theory of elliptic curves (Cetraro 1997), LNM 1716 (1999), Theorem 12.3, which is stated for E/Q with CM and good ordinary p. Its proof consists of:
(i) Sel_(p^inf)(E/Q_infty) = (Sel_P^inf + Sel_Pbar^inf over K Q_infty)^(Gal(KQ_infty/Q_infty)). Complex conjugation swaps the two branches, so projection to the P-branch is an isomorphism for odd p (Perrin-Riou, Mem. SMF 17 (1984), Ch. II, Lemme 9, Prop. 12, Th. 18; Rubin op. cit. p.66).
(ii) The dual is Lambda-torsion (Rubin, Invent. Math. 103 (1991), Thm 4.4, using Rohrlich's nonvanishing).
(iii) Rubin's two-variable main conjecture over K (Invent. Math. 103 (1991)) for the P-branch, specialized to the cyclotomic line.
(iv) Restriction of the Katz-Yager two-variable L-function (Yager, Ann. Math. 115 (1982), Thm 1) to the cyclotomic line equals L_MSD up to a unit (Rubin op. cit. p.67).
Normalization: L_MSD uses Neron-normalized modular symbols. Our B is 16 times those (checked in HEAT-038), and rho_E,p is irreducible for p>=5 (only 2-isogenies), so the ideals agree at every p>=5. This chain is also checked against the hypotheses in Banwait, arXiv:2609.08431, §3.4 (Step 2 of the proof of Thm 3.8), with the same references. We did not open LNM 1716 ourselves. Theorem numbers are as cited there.

**What would prove "almost all p".** There is no known mechanism, which is the honest status.
- In rank 0/1, uniformity in p comes from ONE global object: L(E,1)/Omega, or the Heegner point index. Its prime divisors are finite in number (Kolyvagin; Rubin for CM).
- In rank 2 the analogous object would be a "derived" global class whose index controls Sha at all p simultaneously. Candidates:
  - Kolyvagin derivative classes / Kolyvagin systems: Mazur–Rubin core rank 1, with the first nonzero kappa_n of order 1 for rank 2. Uniform nonvanishing in p is open, and W. Zhang's proof of Kolyvagin's conjecture is per p.
  - Darmon's derived Heegner points and Bertolini–Darmon derived heights.
  - The Jaswal scalar C_(n,p) itself: a fixed rational number C with C_(n,p) = C mod p for all p would give Sha[p]=0 for p not dividing the numerator of C. That is exactly Tan's refined Mazur–Tate conjecture (C = #Sha*Tam/32).
- So the most concrete route to "almost all p" for E34 is to prove that the residues C_(34,p) come from one rational number. Numerically they are 1/2 for every p<=5000. This is a statement about the tame theta elements and the point pairing, independent of p-adic regulators. It avoids the infinitely-many-exceptions problem, since 1/2 has no odd prime divisors. Supporting this: at p=61, where 61 divides the cyclotomic regulator, the tame scalar is still C_(34,61)=1/2 (HEAT-036). The tame route does not see the cyclotomic-regulator exceptions.

Open, and stated plainly:
- finiteness of Sha for any rank-2 curve;
- Banwait's Questions 1–3;
- a uniform-in-p comparison between tame theta coefficients and j_q;
- Sha(E34)[17^inf].
