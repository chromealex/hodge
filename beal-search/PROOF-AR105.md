# PROOF-AR105 — Full regular-fiber sieve and shared third-invariant labels

## Scope and theorem

Continue AR85–104. Let T: Tr(epsilon^4 z^11)=0, E=Q(X), X^3=5, and C: 1+3Y^2=4 U^11/epsilon. At p=98473, under the preceding descent and class-group proofs, at most **9625 of the 97559 projective reduction points of T** can be occupied by rational points. Of these reduction points, 8580 individually identified disks are impossible (8470 additional to AR104). This is an upper bound on the number of occupied residue disks, not a bound on the number of rational points in them. The AR100 global point bound 396 is unchanged. The application to Beal retains earlier conditional level-lowering and descent hypotheses.

## 1. Complete reduction census

Use the ordered cubic roots X_i=(47697,69744,79505), zeta3=2993 cycling them, zeta11=43855, and epsilon_i=(68812,24427,5237). The three epsilon_i are eleventh powers in F_p. Good reduction of T follows as in AR95 from the smooth diagonal degree-eleven equation in the conjugate coordinates (p does not divide 11 or the cubic discriminant).

The projective trace-zero vector w_i=epsilon_i^4 z_i^11 has form w_i=h X_i(t+X_i) with t finite, h nonzero, or w_i=h X_i for t=infinity. Each nonzero component must have the same order-eleven character before multiplication by h, since epsilon_i^4 is an eleventh power. Conversely equality of the nonzero component characters suffices to choose h and eleventh roots. At a regular parameter all three components are nonzero. There are (p-1)/11 allowed scalars h, and each has 11^3 root choices; dividing by p-1 for projective scaling gives 121 points. For a singular parameter t=-X_i one component vanishes and the remaining two are negatives, hence have the same character (-1 is an eleventh power). There are 11 projective points per such fiber. No two components can vanish. At infinity all three characters agree because the ratios of X_i are cube roots of unity.

Exact enumeration gives 805 finite regular parameters and one at infinity, together with the three singular parameters 18968,28729,50776. Thus #T(F_p)=806*121+3*11=97559. The primary verifier enumerates by the equivalent AR93 equation U_i^11=epsilon_i(t^3+5)/(t+X_i)^3, and the independent census verifier uses the common-scalar character criterion above. The latter confirms the full list and all three singular values. At infinity use U_i^11=epsilon_i and Y_i=1; at zero use Y_i=-1. Neither residue condition requires an actual global t equal to infinity or zero. The norm-one U triples parametrize the 121 regular branches also at infinity: the forward map from nonzero z_i gives product U_i=1, and its injectivity follows since two projective triples with equal U_i have all ratios of z_i cubed equal, and the fixed w direction gives all ratios to the eleventh power equal. Coprimality of 3 and 11 forces the ratios equal. The 121 norm-one triples are consequently all branches. Singular branches are retained without any higher-descent claim.

## 2. Simultaneous local coordinates

AR101 certifies the order N=9214226505370399939558913=11^3*m for all three finite Jacobians, with m prime to 11. The independent census script recomputes all three orders via the Jacobi-sum norms and exact Bareiss determinants. The phi-primary group (phi=1-sigma) is cyclic of length three; the first evaluation is zero on every regular trace-curve reduction point by AR88 or direct character calculation. The three local curves are isomorphic by (U_i,Y_i)->(f_i U_i,Y_i) where f_i^11=epsilon_1/epsilon_i. This commutes with sigma and fixes infinity, and the normalized first evaluation differs only by an eleventh power (epsilon ratios are powers). Hence the normalized second and third invariants also agree under these isomorphisms. Since Y_i(t)=Y_1(t*zeta3^(-i+1)), compute only 806 Cantor projections on the common curve, not 2418.

On the first local curve use reference R=(11,45119) with first log l=4, and K=phi^2(m[R-infinity]) of order 11. Let D1=3 phi(m[R-infinity]); phi(D1)=3K and its normalized second coordinate is 1. For a point Q with first log zero write D=m[Q-infinity] and define S,T by phi(D)=(S/l)K and D-S D1=(T/l)K, with the integer residues taken modulo 11. This is possible and unique because the primary module is cyclic of length three and 11 annihilates it (11 is a unit times phi^10). All projections and exact group divisions are computed with finite-field Cantor arithmetic. For two points with equal S, the normalized third invariant of their difference is T'-T; the reference cancels. Multiplying Q's U by zeta11^a changes D by -a phi(D), so its T changes by -a S, with S fixed. This is the AR102 shift formula.

For each regular t choose one norm-one U triple, with S=(S1,S2,S3) and T=(T1,T2,T3) in the three embeddings. The verifier obtains the norm-one triple by transforming the common-curve points back and multiplying the last coordinate by the inverse of their product (an eleventh root of unity); T is adjusted by the shift formula. Every other branch corresponds to exponents (i,j,-i-j) and has third coordinates
  V=(T1-S1*i, T2-S2*j, T3+S3*(i+j)) modulo 11.
All 806 fibers have S1=S2=S3; in particular each local second vector for the difference Q-P, equal to S-(9,9,9), belongs to the plane from AR104. The second test alone eliminates no regular t. For S nonzero (740 fibers), third coordinates vary with shifts spanning the sum-zero plane; for S=0 (66 fibers), they do not vary. These are exact finite results, not inferred from generic dimension arguments.

## 3. Shared global labels and concrete excluded disks

AR104 proves injectivity of simultaneous localization of the ambient second-layer virtual-unit space. Thus for any two rational points of T with equal vector S (even in different t fibers), their global second invariants relative to P coincide, so their difference is in M2 globally. By AR102 the local third invariant of this difference lies in the line L3=span(4,4,3)=span(1,1,-2). Therefore their third vectors have the same image in F11^3/L3. Use the quotient coordinates
  label(V)=(V1-V2, V1+V2+V3) mod11,
whose joint kernel is exactly L3. For each fixed S vector, all rational points must have one common label, even across distinct regular fibers. There is no assumption that a label is occupied, or that labels for different S can be chosen independently; allowing independent choices gives a valid upper bound. For S=(9,9,9), the known rational point P gives the required label (2,9) using the fixed D1 normalization; this label is not an arbitrary maximizer.

The exact verifier enumerates 806*121 regular branches and aggregates their labels by S. For each group it uses the maximum number of branches of any single label, except for S=9 where the known label is forced. For nonzero S there are eleven labels and each fiber has eleven branches per label. For S=0 all 121 branches of each fiber have one label, and the largest group contains 12 fibers, hence 1452 branches. The table (S; number of fibers; allowed upper bound) is:
 0;66;1452
 1;60;660
 2;78;858
 3;76;836
 4;81;891
 5;75;825
 6;75;825
 7;81;891
 8;76;836
 9;78;858 (label fixed to 2,9)
 10;60;660.
The sum is 9592. Adding all 33 singular branches yields 9625 as claimed. By contrast applying the same test separately per fiber gives 16126 regular branches; the additional reduction comes from shared labels in the zero-second group.

For the 78 fibers with S=9 the allowed exponents satisfy i-j=5*(T1-T2-2) mod11 relative to the stored base U triple (the inverse of 9 modulo 11 is 5). Thus 110 per fiber are specifically identified as impossible, 8580 in total including the 110 of AR104, or 8470 newly identified. The complete compact list of t, base U and allowed exponent difference is ar105-known-label.json; all other label choices are upper bounds without individual identification. The total minimum number of unoccupied disks is 97559-9625=87934. None of the allowed disks other than the one containing P is proved occupied.

## 4. Replay and limitations

verifyAR105.mjs performs the 806 exact Cantor projections and all 97526 regular branch label calculations; equivalent JS arithmetic actually executed in this session, and its full data are saved in ar105-regular-sieve.json. verifyAR105-counts.mjs independently recomputes the three exact finite Jacobian orders, the projective common-scalar census, and all label counts from those data; equivalent JS arithmetic executed PASS. These tests are not a new independent audit of every prior theorem. Standalone Node executions not performed. Reproduce in repo root:
  node beal-search/verifyAR105.mjs /tmp/ar105.json
  node beal-search/verifyAR105-counts.mjs /tmp/ar105.json
No fourth-layer claim at this prime: phi^3 already kills the local 11-primary groups, so a genuine fourth test needs another auxiliary prime with higher length or a different local/global method. The level10800 nonrational job 148987801759, run 48498842231, was still in progress at the last observation. No new family closure, no improvement to the 396 point bound, no full point classification. Classical Cantor arithmetic and descent credited; specific common-label census and explicit exclusions are PRIORITY UNRESOLVED, no exhaustive literature audit or independent review.
