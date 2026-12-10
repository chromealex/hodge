# PROOF-AR111 — Common global scalar restrictions on the full finite spread

## Scope and theorem
Retain AR65–110 and their mathematical dependencies. For the rational residual branch (j=4 and one of the four rational newforms in AR81), at p=980893 at most **146 of 989813 projective reduction disks** can be occupied by rational points corresponding to hypothetical primitive Beal solutions. The former AR110 collective bound was 338. This is a count of occupied disks, not a bound of 146 on the number of rational points and not a classification of individual residues. The unrestricted trace curve still has AR108's disk bound 688 and AR100's point bound 396. The nonrational level-10800 computation is not assumed complete.

## 1. Input and global maps
Reuse the exact AR110 Frey-filtered coordinate census and shared descent conditions. For a fixed parameter triple (beta,d,e), retain the rows satisfying v3=beta*s and n=d*k+e*s. The remaining fifth constraint for D=Q-P is
    y = L(x),   x=(s,k,u1,u2) in F11^4,   y=(w1+w3,w2) in F11^2
for a single F11-linear map L on all rows, by AR108. All 33 singular disks are excluded by AR110's signed trace test in this branch. No choice of parameters or maps is asserted to arise globally.
Unlike AR110, include the s=0 rows in the same optimization; the 1353 third-compatible rows of this class appear in each beta input list. The export validates distinct (t,exponent triple) identifiers within each list. The 11 lists have lengths 14586,14707,14586,14102,14586,14707,14586,14223,13981,13981,14223. Their fourth-filtered counts are bounded by 1407, as already established in AR110 and checked in the verifier.

## 2. Full spread and the exact local tables
Write F121=F11[i]/(i^2+1); -1 is not a square modulo 11. Identify x with (s+i*k,u1+i*u2). The 121 planes V_lambda={(z,lambda*z):z in F121}, lambda in F121, together with the vertical plane V_inf={(0,z)}, partition the nonzero vectors into pairwise disjoint two-dimensional F11 subspaces. Unlike AR108/110's nonzero-second-only optimization, the vertical plane is retained.
For x nonzero let (a,b) be its coordinates in the plane: (s,k) on V_lambda, (u1,u2) on V_inf. Each local map to F11^2 consists of two scalar forms A,B on F11^2, each having 121 possibilities. For each piece define the integer table C_lambda(A,B) counting its rows satisfying the two output equations. Every nonzero-input row increments precisely 121 of the 14641 pairs of forms, since either a or b is invertible. Multiplicities count distinct residue disks and must not be deduplicated by coordinate equality. Rows with x=0 and y=0 add one each to every global fit; rows with x=0 and y nonzero cannot be satisfied. In the following write z0 for the number of the former rows in a fixed triple.
These tables are exact and include all surviving known-second and other-second rows; no use of AR107's separately optimized cap is required.

## 3. Enforcing a common scalar form globally
For a nonzero output functional rho:F11^2->F11 define
    M_lambda,rho(h)=max{C_lambda(A,B): rho(A,B)=h}
where h is a scalar form on the two-dimensional piece. For a global linear map L, g=rho composed with L is a scalar form on F11^4. All its restrictions g|V_lambda are linked by the same four coefficients. Hence the number of rows matched by L is at most
    z0 + sum_lambda M_lambda,rho(g|V_lambda).
Maximize over all 11^4=14641 global g, obtaining U_rho. This is an upper bound for **every** L. In particular min_rho U_rho is still an upper bound, even though the maximizing g can differ across rho. This is a relaxation of the exact common two-output map problem, not an assertion that the other output can in fact vary independently by piece.
The restriction formula is explicit. Write g=A*s+B*k+C*u1+D*u2 and lambda=r+i*j. On V_lambda, u1=r*s-j*k and u2=j*s+r*k, so the two restriction coefficients are (A+C*r+D*j, B-C*j+D*r). On the vertical plane they are (C,D). This is the compatibility omitted by the earlier independent-piece maxima.
The projective output directions are the two coordinate projections and rho_r(y1,y2)=y1+r*y2, r=1,...,10, for 12 directions in all. Scaling rho by a nonzero scalar does not change the bound. Taking the two coordinate directions gives a maximum 152 over the 1331 parameter triples. Including all 12 directions improves it to 146. The loops can stop evaluating further directions for a triple once its existing bound is no larger than the largest fully evaluated bound already seen for that beta: any subsequent minimum can only decrease it. This proves that the final per-beta maximum of the directional relaxation is exact, without claiming an exact global two-output maximum.
The table entries and summed bounds are at most 1407, so the uint16_t counters cannot overflow.

## 4. Actual finite calculation
Reused AR110's saved /tmp/ar110-sieve-data.json, not a fresh computation of the curve or descent. The export and C++ runs were completed. The per-beta bounds for all 12 directions, beta=0,...,10, are
(146,145,145,143,144,145,146,144,141,141,145).
For two coordinate directions only they are
(149,152,151,145,149,148,150,148,144,144,147).
The all-direction maximum 146 is reached as a relaxation at (beta,d,e)=(0,0,7) and (6,0,2); this does not exhibit 146 globally compatible disks. All 1331 triples were covered, 1747361 row examinations, 211269630 local counter increments, 2377390939 restriction lookups for the coordinate pair, and 680 additional direction evaluations with 1214602719 additional restriction lookups. The pruning is monotone as proved above.
An independent Node.js audit for the two maximizing triples and the two-direction maximizer (1,1,3) recomputes local tables by directly evaluating all pairs of local forms, rather than using the fast compatible-pair lookup. It reproduces respectively the directional minima 146,146,144 and the last triple's two coordinate bounds 155 and 152. It is an independent replay of three selected cases, not a second complete search over all 1331 triples or an independent review of the preceding descent proofs.
Thus at least 989667 residue disks cannot be occupied simultaneously in this branch. The actual surviving set and actual common global map remain unknown, and no new individually identified exclusions follow solely from this count.

## 5. Reproduction and limitations
Recreate /tmp/ar110-sieve-data.json following PROOF-AR110.md (the input was retained from that stage). On a little-endian machine:
    node beal-search/verifyAR111-export.mjs
    c++ -std=c++17 -O3 -Wall -Wextra beal-search/verifyAR111.cpp -o /tmp/ar111
    /tmp/ar111 /tmp/ar111-allrows.bin --two
    /tmp/ar111 /tmp/ar111-allrows.bin
    node beal-search/verifyAR111-audit.mjs
Both C++ modes and the audit were actually run, PASS. The combined final source was recompiled and the all-direction JSON matched its earlier run byte for byte. Initial draft compilation produced a misleading-indentation and an unused-variable warning; both were removed in the final compiled source. Results in ar111-result.json. Concurrent q11/D=2 Stoll-method files at 9e046990 preserved unchanged. No new class-group calculation, exact Jacobian rank, full rational point classification or Beal family closure. Scientific priority of this particular coupled bound remains unresolved; linear algebra and finite spread partition themselves are classical. Level10800 nonrational job 148987801759 still running at last check. Next seek consistency of both output forms globally (or additional independent restrictions), then actual classification; reducing collective disk counts alone does not solve the equation.
