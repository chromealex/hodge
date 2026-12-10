# AR135 — One-disk Chabauty with a certified logarithm at 241

## Scope

Retain AR85, AR93, the certified rank upper bound 7 of AR99-RUN-01/AR100, the exact 2-local line of AR127, and the good-prime profile/principal-ideal certificates of AR130/AR134. In particular the 18 prime ideals of the auxiliary degree-33 field L over p=241 are all certified principal. We prove that the entire rational trace curve T: Tr(epsilon^4 z^11)=0 has at most seven rational points, under these previously established dependencies. Thus the retained primitive coefficient reconstruction of AR113 has at most six distinct reduced primitive coefficient quadruples, since the known imprimitive P is one of the trace points. This is not a classification of those points or a bound on the number of exponent-labelled original solutions. It does not certify c_S(L)=0. The earlier conditional reduction from Beal to this curve retains all its modular and arithmetic dependencies.

## 1. Only one residue disk

For every rational point of T, AR93 gives an affine point of C/E with
    Y=(t-X)/(t+X), U^11=epsilon*(t^3+5)/(t+X)^3.
The full local 2-Selmer line and its nonzero coefficient at 3 (AR126/127), and the completed exact principalization of the 18 primes over 241 (AR130/134), force its 18-bit good-prime Kummer profile to equal the known P profile. AR130's complete census of P^1(F_241) leaves only t=-2 mod241, including exclusion of singular/infinite reductions. Here X^3-5 has roots 108,174,200. The unique eleventh root in F_241 exists because gcd(11,240)=1, and all three U residues are 1. Since 241 does not divide 11 and the denominators are units, Hensel's lemma gives one analytic branch at each embedding, uniquely parametrized by h=t+2 in 241 Z_241. By AR93, a parameter in this branch represents at most one rational trace point.

## 2. Differential jets

Use the simultaneous 15 differential coordinates of AR93/113: U_i^j dU_i/Y_i, i=1,2,3 and j=0,...,4, in the stated root order. Put H(h)=-3+12h-6h^2+h^3, V_i(h)=X_i-2+h. The pullback coefficient is
    F_ij(h) = 3 epsilon_i X_i/(11 V_i(h)^2) * U_i(h)^(j-10).
It has integral coefficients on this disk and U_i(0)=1. Its Taylor coefficients modulo p are computed using
    H V_i F'=(A H' V_i+B H)F,
    A=(j-10)/11, B=-2-3A,
with the exact constant F(0). Independently compute the same coefficients through degree 7 by truncated binomial expansions of (H(h)/H(0))^A (V_i(h)/V_i(0))^B. All 120 coefficients agree. Let v_0,...,v_7 denote the resulting rows in F_241^15. Gaussian elimination gives rank 8 for these rows. This already implies at most eight points in the single disk by AR113's argument.

## 3. Actual known logarithm, not a full Mordell-Weil basis

We compute the formal logarithm ell=(Lambda(242[P-infinity])/241) mod241, using the same invariant differentials and the translated Cantor arithmetic of AR114. No assertion about the order of the entire finite Jacobian is needed: the algorithm explicitly checks that 242[P-infinity] reduces to zero in each embedding. Use the integral monic model x=aU, y=3a^5 Y, a=12/epsilon, y^2=x^11-3a^10. Work modulo 241^2, with a divisor R formed by five distinct affine points with nonzero y residue. Lift each root/point by Hensel and verify the curve equation. Maintain D=R+[prefix]P via doubling, subtraction of R, and optional addition of P; use exact CRT and Hensel-Cantor reduction as in AR114. All inversions are checked units; a failed nonunit chart is rejected, never divided through. The final Mumford coefficients have the same residues as R, proving the formal-kernel condition. Lift its five roots to the original residue disks, verify matching y residues and compute tiny integrals from their displacements, multiplied by 3*a^(4-j) to recover the U differentials.

Two distinct valid auxiliary translations in each embedding give identical log coordinates. Independent doubled scalars give twice the vector, and independently shifting t by p changes the first-order log by 242 times the tangent of the parameterized branch, as predicted. All checks actually ran in the connector JS runtime.
    ell = [40,133,199,33,143,30,67,106,108,146,188,78,118,51,171].
In particular ell is nonzero and belongs to the saturated reduction of the global log space: Lambda(242[P-infinity])/p belongs to the Q_p span of global logarithms and is integral. Exact elimination verifies
    rank(v_0,...,v_6,ell)=8.
The pivot columns (zero-based) are [0,1,2,3,4,5,6,7]. The six-jet augmented rank is 7. These are exact checks for the one disk, not a genericity assumption or a claim that the entire log space is known.

## 4. Strassmann argument

Let V be the simultaneous Q_p logarithm span of J(E), dim V<=7 by AR99/100. Its integral lattice V intersect Z_p^15 is saturated, with reduction S of dimension <=7. Its integral annihilator reduces onto S^perp. If the disk contains at least eight distinct rational trace points, then all first seven jet rows v_0,...,v_6 must belong to S: otherwise take the least index k<=6 outside S, lift a functional in S^perp pairing nontrivially with v_k to an integral annihilator, and apply it to the logarithm relative to P. The resulting analytic scalar function vanishes at all rational points in the disk. Its derivative has integral coefficients with unit coefficient at index k. For h=pw its coefficient at w^(k+1) has valuation k+1, while every later coefficient at degree m has valuation at least m-v_p(m)>k+1 for p=241, k<=6. Strassmann therefore bounds the number of distinct zeros by k+1<=7, contradiction. (The constant term causes no difficulty, and in fact vanishes at P.) But the seven jet rows together with the actual ell in S have rank 8, again contradicting dim S<=7. Hence #T(Q)<=7. This argument works with every rank at most seven, without requiring the rank to equal seven or the global 2-class group to be trivial.

This replaces the previous bound 396 on the whole trace curve (AR100) and hence also the more specialized bound 98 for the Frey-filtered subset (AR117). The known P is not a primitive positive solution by AR113. The residual bound for reduced primitive coefficient quadruples is therefore 6, not an actual count. The class-parity obstacle and the full Beal conjecture remain open; this stage does not claim that any additional point exists.

## 5. Reproduction and limitations

Run node beal-search/verifyAR135.mjs. Exact modular arithmetic was executed in the connector runtime; this archived standalone Node script has not yet been rerun in CI. The initial exploratory log code had an omitted evaluation argument in Hensel lifting; corrected before the successful runs. All final successful paths check the reductions and exact divisor identities, and the two-translation, doubling and parameter-shift tests. Arithmetic modulo p^2 is safe with exact JS integers at p=241, reducing products as specified. The saved CI workflow will replay the certificate. No new BNF computation or class parity claim. AR123 unconditional quotient was still running and AR134 independent small census queued at the initial observation. No novelty claim: the method is classical restriction-of-scalars Chabauty (Siksek, arXiv:1010.2603), Strassmann, Hensel lifting and Cantor/tiny-integral arithmetic, already credited in AR93, AR113 and AR114. The specific bound with the completed good-prime Kummer certificate is an explicit application in this research; scientific priority not established. Next target an actual global log annihilator or another independent restriction that rules out the six remaining possible points, while monitoring the unconditional class certificate.
