# PROOF-AR115 — Logarithmic center offsets and incidence with the known point disk

## Scope and theorem

Retain AR63–114 and their mathematical dependencies, including the conditional cubic descent/level lowering, AR99 rank bound <=7, AR106 common finite Jacobian order, AR110 trace filter, and AR112 bound of 46 occupied disks. For AR113's set T_F(Q) at p=980893, we prove **#T_F(Q)<=227**, down from 277. By AR113's reconstruction, at most 226 distinct primitive reduced coefficient quadruples of the indicated D=5 family can occur. This is not a classification, an exponent-labelled solution bound, or a full family exclusion. The unrestricted curve still has AR100's point bound 396. No new individual disk is proved empty without further hypotheses about its neighbors.

## 1. Logarithms of all local centers

Write N=910127612729241570710471880389 for the common finite Jacobian order of AR106, p=980893. Fix the 15 invariant differentials of AR114. Let S be the reduction of the saturated integral lattice in the global Q_p logarithm span, so dim S<=7. Let ell=Lambda(N[P-infinity])/p mod p be AR114's known nonzero vector in S.

For each of 1308 regular trace-passing residues t_0, take the actual integer representative 0<=t_0<p and the stored norm-one U residue triple. The relation U^11=epsilon(t^3+5)/(t+X)^3 determines the unique Hensel lift in each of the three embeddings. Compute
    V_B=Lambda(N[Q_B(t_0)-infinity])/p mod p
in the fixed 15 coordinates, using the translated Cantor ladder of AR114. Unlike ell, V_B need not lie in S: the disk center is only a local point, not necessarily a rational point. All these points reduce smoothly and multiplication by N sends the divisor to the formal kernel. Generalize the AR114 routine by giving it the selected U residue rather than always 1; the monic model, auxiliary degree-five divisor, unit-pivot CRT, doubling, reduction, Hensel and tiny-integral argument are unchanged. Nonunit pivots abort a path; seven projections needed a later translation. All 3924 projections succeeded. Repeated translation checks for 66 projections agree.

For the other 120 branches in each fiber, use the action U->zeta^a U, Y unchanged, with the three exponents (a,b,-a-b) mod11. It fixes infinity and pulls U^j dU/Y back to zeta^((j+1)a) U^j dU/Y. Hence each block of V_B transforms by these same coordinate factors. This follows by functoriality of the abelian logarithm, and only the residue zeta=232407 matters after reducing modulo p. An independent direct replay of 12 shifted U choices and 12 parameter shifts t_0->t_0+p checked the transformation and normalization:
    V_B(t_0+p)-V_B(t_0) = N v_0(B) mod p,
where v_0 is the first derivative jet of AR113. The two sets of checks use the same arithmetic method with different translation starts, not a second software package.

## 2. Necessary log-space incidence

Let E_j(B) be the span of the first j actual derivative coefficient rows. As in AR113, at least j+1 distinct rational points in B imply E_j(B) subset S by saturated-annihilator Strassmann. For any occupied B, expansion of the first-order log at t_0 shows
    V_B + N w v_0(B) in S
for some w in F_p, namely w=(t-t_0)/p mod p at a rational point. Higher integral terms vanish after division by p modulo p. Thus V_B belongs to S+E_1(B) whenever the disk is occupied. If the disk contains at least two points then E_1(B) subset S, so V_B itself lies in S. This does not assert that logs of arbitrary local centers are rational-group directions.

Compute, for every B, the canonical RREFs of E_5(B)+span(ell,V_B) and E_6(B)+span(ell,V_B), with all previous finite jet and differential recurrence checks retained. For the first space the dimensions are 6 once and 7 for 158267 disks; for the second they are 7 once and 8 for 158267 disks. In both cases the exceptional disk is precisely B_P, t=p-2, U=(1,1,1). The 158267 seven-dimensional spaces in the first case are all distinct, using the entire canonical RREF signature, not a probabilistic digest. All computations take place in F_p.

Consequently any non-P disk has at most six rational points: seven would force the rank-eight space into S. At most one non-P disk can have six points, since its seven-dimensional space must equal S and these spaces are distinct. The P disk may have at most seven by AR114. Together with the 46-disk cap this gives the preliminary point bound 5*46+2+1=233.

## 3. Coupling every other disk to B_P

Define W_j=span(ell,E_(j-1)(B_P)), dimension j for j=1..7 by AR114's independence checks. Because P is an actual rational point, W_1 subset S unconditionally, and W_j subset S if B_P contains at least j points. For every other disk B and each j=2,...,6 compute the rank of
    W_j + E_(7-j)(B) + span(V_B).
All five times 158267=791335 ranks are exactly 8, with no exceptions. If B_P contains at least j points and B contains at least 8-j, then 8-j>=2 and section 2 puts every summand in S, a contradiction. This proves the claimed pairwise incompatibility. In the case B_P has seven points, S=W_7 exactly; even one other occupied disk would require V_B in W_7+E_1(B). The ranks were tested for all 158267 other disks and there are zero such incidences. Thus no other disk is occupied in that case.

Let n_P be the number of rational points in B_P, with 1<=n_P<=7. At most 45 other disks are occupied. If n_P=1, each other disk has at most 5 points except at most one with 6, giving 1+45*5+1=227. If n_P=2, all other disks have at most 5, also giving 227. If n_P=j for 3<=j<=6, each other disk has at most 7-j points, giving bounds 183,139,95,51 respectively. If n_P=7 there are no other occupied disks and the bound is 7. The maximum over all seven cases is 227, hence at most 226 primitive reduced coefficient quadruples after removing the known P by AR113. This is an upper bound and does not claim existence of any of the other points.

## 4. Replay and limitations

Actual Python/SymPy and standalone Node runs completed in the current container, including the full offset generation, the preliminary and pair-incidence checks, and direct sampled sigma/parameter shifts. The final repository jet source adds the explicit assertions and case maximum arithmetic to the executed pair checker; those final assertions encode its recorded output and were not separately rerun from the repository. The large offset file is regenerated rather than committed. SHA256 of the generated /tmp/ar115-offsets.json is 2a4775ad342da9f4bb2c8193abbbefcf4cbf6f71e55d215c565af38779fbc9ca. The base input and known log hashes are in ar115-result.json. Recreate AR108/110/112/114 prerequisites and use:

    python3 beal-search/ar115_local.py > /tmp/ar115-offsets.json
    python3 beal-search/verifyAR115-audit.py > /tmp/ar115-audit.json
    node --max-old-space-size=4096 beal-search/verifyAR115-jets.mjs

The initial streaming process request was unsupported by the container; nonstreaming computations with polling completed. An initial 30-second pair checker invocation timed out; the subsequent complete run succeeded. No complete global log basis, actual non-P point, unconditional elimination of a particular non-P disk, height bound, full classification or new full Beal family exclusion. Classical abelian logarithms, Cantor arithmetic, Strassmann and restriction-of-scalars Chabauty are not new (Siksek, Explicit Chabauty over Number Fields, Algebra Number Theory 7 (2013), 765–793, arXiv:1010.2603). Priority of the particular center-offset incidence certificate is unresolved; no independent comprehensive audit of all preceding mathematical dependencies. Next: use incidence among non-P disks, or find additional genuinely independent rational divisor directions; these bounds alone do not prove the conjecture.
