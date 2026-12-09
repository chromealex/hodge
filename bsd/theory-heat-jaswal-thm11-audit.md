# BSD heat — audit of Jaswal Theorem 1.1 (i),(ii) (hexagonmath 2612.00903v1)

Full PDF read on 2026-12-09 (114 pp., text extracted locally; the site is blocked from the cloud sandbox). The audit covers Sections 2–5. Appendix A / Theorem 8.2 was NOT audited. No independent referee; the preprint declares itself AI-generated.

## What Theorem 1.1 says (precise)
For E_n: y^2=x^3-n^2x of rank 2, p>=5, p not dividing 2n, admissible q (q=1 mod 4, q not dividing 2n, p | (q-1)/2, p not dividing #E_n(F_q)): there is C_(n,p) in F_p with
(i) M_2(A_q) = -C_(n,p) #E_n(F_q) j_q^2 for all admissible q and all primes P above p;
(ii) C_(n,p)=0 iff Sha(E_n/Q)[p]!=0;
(iii) d_n C_(n,p) is a square (d_n=2 for even n).
**The theorem does not determine the value of C.** "C=#Sha*Tam/32" (which equals 1/2 for E34) is Question 5.5 (Tan's refined Mazur–Tate form). The values in Remark 5.4 are numerical, and the author says they are uncertified.

## External inputs and whether their hypotheses hold
- Split p: Kataoka, Tokyo J. Math. 2022, Thm 1.4 (equivariant main conjecture of Johnson-Leung–Kings). It needs p>=5 split, CM by O_K, good reduction at p, L/K finite abelian, and a set S with p-bar not in S. These hold for L_q and S={p}. Its Sel_S (Def. 6.5) is Jaswal's Y_T. The interpolation factor squared in Prop 3.1(i) was rechecked. The correction Fitting factor is trivial: in every decomposition group there is an element acting on E[p] by a scalar !=1. Constant factors (Gauss sum, Omega_p, f_D) were not compared with de Shalit; they do not depend on chi.
- Inert p, inclusion in the Fitting ideal: Kataoka–Sano (JAMR 2024) Thm 3.20, Kataoka (Osaka J. Math. 2022) Props 3.3–3.4, and Kato's explicit reciprocity (also valid at vanishing L-values). The hypothesis checks (L1)/(L2) on pp.16–19 were rechecked.
- Inert p, generation (equality of the Fitting ideal): Burungale–Flach (Camb. J. Math. 2024) Prop. 4.1 + Rohrlich. **Not checked against the source.** This is the main unverified external input.
- Bertolini–Darmon 1994 Thm 3.18 (kernel of the derived height): quoted, not compared with the source.

## Step-by-step verdict
Lemma 2.1, 2.2: correct (2.1 spot-checked). Prop 3.1: correct, matches Kataoka. Lemmas 3.3/3.4 and Prop 3.5: correct given the cited sources. There is an expository gap on p.22, where "coker = Sel^dual by Poitou–Tate" is stated in one phrase; the standard Selmer-complex argument gives it, so this is not an error. Lemmas 3.6–3.9 are correct, including s = 2 + dim Sha[p], since the K/Q twist of E_D is E_D itself. Prop 3.10 and Cor 3.11 are correct; for the bound ord_t>=s the inclusion alone suffices. Thm 4.2 (density) is correct. Thm 4.3: the cocycle algebra, the unramified places and the place lambda_q were rechecked. The reciprocity convention is the same for q and l, so there is one common sign, which is essential for j_chi=0. The sign convention against Bertolini–Darmon's definition was not compared; it affects only that global sign. Lemma 4.4, Cor 4.5, Lemma 5.1 (checked completely), Prop 5.2, Lemma 5.3 and the final algebra of §5.2 are correct. **Independence of C from q (§5.1, "two conductors") is correctly proved.** Prop 5.2 needs only the inclusion.

## Direction-by-direction
- Sha[p]!=0 => C=0. Here s>=3, so A_q lies in Fitt, which lies in I^3. Only the INCLUSION is needed, which comes from Kataoka (split) or Kataoka–Sano + Kato (inert).
- Sha[p]=0 => C!=0. This needs EQUALITY of the Fitting ideal (split: Kataoka/JLK; inert: Burungale–Flach + Rohrlich), together with existence of q with j_q!=0 (Thm 4.2).
- Consequence: the certificate direction "M_2(A_q)!=0 => Sha[p]=0" used for Thm 1.3 and for HEAT-029's p=840139 depends only on the inclusion. The remaining conditional input for those certificates is Theorem 8.2 (quaternion formula), which is unaudited.

## Status for C_(34,p)=1/2
- Unconditional (HEAT-038): Sha(E34/Q)[p^inf]=0 for all good 5<=p<=1000.
- With Thm 1.1 (audited Sections 2–5; open point: Burungale–Flach Prop 4.1 for inert p): C_(34,p)!=0 for those p.
- With Thm 8.2 in addition: C_(34,p) = -(34/q) S_q/(2 N_q j_q^2) can be computed exactly. HEAT-036 did this, and the result is 1/2 for all 689 primes there.
- The value 1/2 for all p is Tan's refined conjecture. It is stronger than Sha=1 and not implied by anything proved here.

Next useful step: audit Appendix A (Theorem 8.2) and Burungale–Flach Prop. 4.1. With both done, C_(34,p)=1/2 would be a theorem for every p checked in HEAT-036.
