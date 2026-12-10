# PROOF-AR116 — Exhaustive non-P pair incidence in the logarithmic quotient

## Scope and theorem

Retain AR63–115 and their mathematical dependencies, including the conditional cubic descent and level lowering, AR99 rank bound <=7, AR112 occupied-disk bound 46, AR114 known nonzero logarithm ell, and AR115 local-center offsets and known-disk incidence. For the set T_F(Q) in AR113 at p=980893, prove **#T_F(Q)<=139**, down from 227. Hence at most 138 distinct primitive reduced coefficient quadruples of the indicated D=5 family can occur, by AR113's reconstruction. These are upper bounds, not actual point counts or an exponent-labelled solution bound. No complete Beal family exclusion is obtained. The unrestricted curve still has AR100's point bound 396.

## 1. Quotient by the known Mordell-Weil direction

Write S for the reduction of the saturated integral lattice in the common Q_p logarithm span, so dim S<=7. AR114 gives the actual nonzero ell in S. For each of the 158268 regular trace-passing disks B, let E_j(B) be the span of its first j actual scaled derivative jets and V_B its local-center logarithm from AR115. A local-center logarithm is not assumed to be the logarithm of a global rational divisor: AR115 proves that if B contains at least two rational points then V_B belongs to S, and if B contains at least j+1 then E_j(B) belongs to S by the integral-annihilator Strassmann argument.

Let pi:F_p^15 -> F_p^14 be the quotient by ell, in explicit coordinates
 pi(v)_j = v_(j+1) - (v_0/ell_0)*ell_(j+1), j=0,...,13.
Here ell_0=623692 is nonzero modulo p. Its kernel is precisely F_p ell. Thus dim pi(S)<=6. Define
 W_B = pi(E_3(B)+F_p V_B).
If B contains at least four distinct rational points then W_B is a subspace of pi(S). In every non-P disk, the computation below shows dim W_B=4. We treat the known P disk separately, exactly as in AR115.

## 2. Complete finite certificate

The Node export reuses AR115's saved local-center offsets, the AR114 known log and AR110 filtered census. It verifies the complete filtered parameter list against the identical AR110 trace logs, reconstructs all branch jets, checks all fifteen normalized columns against the differential recurrence and checks full matrix rank. For every one of 1308*121=158268 regular branches it applies the correct diagonal branch factors to the first three jets and the correct automorphism factors to the log of the center (AR115). Exclude only the known P disk (t=p-2, exponent pair (0,0) relative to U=(1,1,1)). For each of the remaining 158267 disks form the RREF of the quotient of the three jet rows and the center log. All have rank four; pivot histograms are 158246 with pivots (0,1,2,3) and 21 with pivots (0,1,2,4). The little-endian binary export stores every 4-by-14 matrix and its (t,a,b) identifier, with c=-a-b modulo 11. The input hashes match the AR115 recorded hashes.

For every unordered pair B,D of distinct non-P disks, test whether dim(W_B+W_D)<=6. For the 158246 common-pivot spaces, write their basis matrices as [I_4|A_B]. Elementary row elimination gives
 dim(W_B+W_D)=4+rank(A_D-A_B).
This standard graph-space/rank-metric identity is also familiar from lifted rank-metric codes (Silva, Kschischang and Koetter, A Rank-Metric Approach to Error Control in Random Network Coding, IEEE Trans. Information Theory 54 (2008), 3951–3967); no originality claim for it. If the leading 3-by-3 minor of A_D-A_B is nonzero modulo p, the pair has rank at least seven. This is a sufficient certificate to reject the pair, not a necessary test: every zero-minor pair is passed to exact Gaussian elimination on the full stacked 8-by-14 matrix, stopping only after finding seven independent rows. All pairs involving the 21 exceptional-pivot matrices are likewise passed to full elimination, counted exactly once. No probabilistic screening or sampling replaces any pair test. Entries of the determinant differences lie between -(p-1) and p-1, and its signed 64-bit calculation is safe because 6(p-1)^3<2^63-1. Gaussian elimination uses modular reduction between products. All counters are uint64_t.

The executed C++ result is:
  n=158267
  pairs=n(n-1)/2=12524142511
  common-pivot zero-minor pairs=12665
  full elimination fallback=3336041
  compatible pairs=0.
The binary checksum is e42bd711fe1c7654a41ec443b60fcaaf43a4d708c4ef7746337f564f606a2ef5. The independently written Python rank audit uses fraction-free row elimination modulo p, not the fast minor test or early-stop rank routine. It checks 6554 distinct pairs, including sampled pairs involving every exceptional-pivot matrix and all pairs among those 21 matrices. All audited ranks are exactly eight. Synthetic stacked matrices of ranks 4,7,6 also give the expected ranks. The full certificate claims rank AT LEAST seven for every pair, not exactly eight; the audit does not replace the exhaustive C++ run.

## 3. Rational-point consequence

If two distinct non-P disks each contained at least four rational points, both W spaces would lie in pi(S), of dimension at most six. Their sum has dimension at least seven by the certificate, a contradiction. Thus at most one non-P disk contains four or more points. This is a pairwise incompatibility, not proof that any particular disk is empty or that one such disk exists.

Retain AR115's facts: the known P disk contains between one and seven points; every other disk at most six; if n_P=j for 2<=j<=6 then each other disk has at most 7-j points; if n_P=7 no other disk is occupied. At most 45 other disks are occupied by AR112. If n_P=1, at most one other disk can have more than three points (at most six); the bound is 1+44*3+6=139. If n_P=2, that exceptional disk has at most five points, so 2+44*3+5=139. If n_P=3, at most four, giving 3+44*3+4=139. If n_P=4, every other disk has at most three points, giving 4+45*3=139. For n_P=5,6,7 the AR115 bounds are 95,51,7 respectively. The maximum over all seven cases is 139, which proves the theorem under the earlier dependencies. Removing P gives 138 reduced coefficient quadruples by AR113.

## 4. Replay and limitations

After reproducing AR108/110/112/114/115 inputs, run from the repository root on a little-endian machine:
  node --max-old-space-size=4096 beal-search/verifyAR116-export.mjs
  c++ -std=c++17 -O3 -march=native -Wall -Wextra -fopenmp beal-search/verifyAR116-pairs.cpp -o /tmp/ar116-pairs
  OMP_NUM_THREADS=4 /tmp/ar116-pairs /tmp/ar116-spaces.bin
  python3 beal-search/verifyAR116-audit.py
Actual Node export, C++ pair loop and Python audit completed successfully in the current container. The streaming terminal invocation was unsupported; the nonstreaming calculation completed, exit 0. The final source is archived from the executed logic (export includes an additional explicit ell_0 assertion); no separate fresh run of the committed files is asserted. The binary is regenerated rather than committed. Results and checksum in ar116-result.json. No new rational divisor, actual full logarithm basis, exact rank, particular additional empty disk, full rational-point classification, or family exclusion. Classical linear algebra, lifted rank-metric codes, and Chabauty are not new. Scientific priority of the specific incidence certificate is unresolved; no comprehensive independent review of preceding proofs. Next investigate compatibility of three disks with three or more points using quotient incidence, or prioritize new globally rational divisor classes. A collective point bound alone is not a proof of the conjecture.
