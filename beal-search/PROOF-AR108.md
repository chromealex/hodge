# PROOF-AR108 — Shared descent maps across all second classes and a finite spread bound

## Scope and theorem

Retain the mathematical dependencies of AR85–107, particularly the AR99 class certificate and AR104/106 injective localizations. Let T be the degree-eleven trace curve and P its known rational image on C as in AR93. At p=980893, **at most 688 of the 989813 projective reduction disks of T can be occupied by rational points**, including all 33 untreated singular disks. This is a collective upper bound on the number of occupied disks, not a list of 688 individually admissible residues, not a bound of 688 on #T(Q), and not a classification of points. The existing global point-count bound 396 at p=67 is unchanged. The Beal application retains the earlier conditional descent and level-lowering assumptions.

## 1. Complete coordinate replay

Use the length-five cyclic primary groups, the four ambient localization bases, and the common-reference convention of AR106/107. Reproduce the 8180 regular fibers (8179 finite and infinity), with 121 branches per fiber, and retain all three singular fibers of 11 branches each, for 989813 disks total. At each regular fiber the absolute first coordinates are zero, and absolute second coordinates equal a common S in F11. The second-class counts from S=0 to 10 are (732,736,696,786,777,729,729,777,786,696,736). The known P has arrays (0,2,6,9,4),(0,2,3,1,3),(0,2,6,8,8).

The standalone Node.js base verifier uses the hyperelliptic conjugation on the first local curve: t' = X_1^2/t (interchanging zero and infinity) gives Y(t')=-Y(t) and the same U^11, hence the identical chosen eleventh root. The class [Q-infinity] negates under (U,Y)->(U,-Y). This saves one projection per pair; 4090 exact Cantor projections suffice to reconstruct all 8180. It is a computational identity on the first local curve, not a claimed rational transformation on the global trace curve. The implementation checks the conjugate Y and U, and all reconstructed norm-one branch equations at the three embeddings. The previous census, exact local group order and unit certificates are reused from AR106/107.

For each of 8180*121 regular branches, subtract the coordinates of P, and denote the successive vectors of second, third, fourth and fifth coordinates by (s,s,s), v, u, w, where s=S-2. The binomial shift formula of AR107 accounts for every norm-one triple. These coordinates are additive on reductions; a higher auxiliary coordinate is a genuine descent invariant only when earlier global invariants vanish. The exact branch census verifies
 sum(v_i)=2s
for every regular branch. This does not claim that every element of the global Mordell-Weil group has this sum, or that a nonzero s is realized globally.

## 2. A single set of global maps

Use the filtration M_i of AR89, so for any rational image Q, D=[Q-P] lies in M1 by AR88. On M1 the simultaneous second localization is injective on its global invariant (weight nine), by AR106. Let H be the subgroup of M1 whose second local vectors are diagonal; every regular rational image difference D belongs to H. The homomorphism s:H->F11 has kernel M2 (and M2 is contained in H). By AR106, on M2 the genuine third invariant lies on L3=span(6,5,0). Thus both sum(v_i) and v3 vanish on M2, so each factors linearly through s. In particular there exists one beta in F11 such that v3=beta*s on H; if the second image of H is zero, any extension works. On the regular point candidates the sum is already verified to be 2s.

Define k=2*v1 in F11. If s=k=0 for D in H, then D belongs to M2 and v lies in L3, so v=0, and injectivity of weight eight gives D in M3. The additive scalar n=2u1+4u2+5u3 vanishes on M3 by the ambient weight-seven plane in AR106. Consequently it factors through (s,k), giving common coefficients d,e in F11:
 n=d*k+e*s.
If x=(s,k,u1,u2)=0, then D belongs to M3, n=0 and u=0 (5 is invertible). Injectivity at weight seven gives D in M4. The fifth quotient y=(w1+w3,w2) vanishes on M4 by the weight-six line span(1,0,10). Therefore ker(x) is contained in ker(y) on H, so y factors through the image of x. Extend the induced F11-linear map to F11^4. There is a single linear map L:F11^4->F11^2 such that y=L(x) for all regular rational image differences. The images are F11-spaces because they are additive groups of exponent eleven. No equality between actual and ambient Selmer images is assumed.

These conditions link all eleven absolute second classes, unlike an independent per-class affine-map fit. In particular at s=0 they reduce to exactly the AR107 conditions, with the same d. We do not set a higher quotient to zero when its lower invariant is nonzero.

## 3. Exact third and fourth counts

For each regular branch, if s!=0, beta is uniquely v3/s; if s=0 retain only v3=0 and allow all beta. For each beta and d, a row with s!=0 determines e=(n-d*k)/s. For s=0 retain n=d*k for every e. All branch enumerations and count accumulations were executed in Node.js. The regular maxima over beta for the third test, and over (beta,d,e) for the fourth, are 90882 and 8454 respectively. No division by the absolute S is used; its zero class is fully included. With the 33 exceptional disks these yield 90915 and 8487. Replaying s=0 separately with all 19487171 pairs of fifth maps of AR107 yields the exact same per-d caps (24,22,21,22,22,23,24,23,21,22,25). This is an independent computational replay from the newly generated coordinate rows, not an assumption that all maxima are realized globally.

## 4. A rigorous relaxation of the fifth-layer maximum

For s!=0 write x=(s,k,u1,u2) as (z0,z1)=(s+i*k,u1+i*u2) in F121^2, where i^2=-1. Since -1 is not a square modulo 11, z0 is nonzero and the 121 possible lambda=z1/z0 partition these nonzero-input rows into disjoint pieces of the 2-dimensional F11 subspaces
 V_lambda = {(z,lambda*z): z in F121}.
The omitted vertical subspace contains no s!=0 row. This is a partition of the inputs, not an extra assumption on global maps.

Fix beta,d,e and retain the rows satisfying the third and fourth tests. Any linear map L restricts to an F11-linear map on each V_lambda. It is specified on V_lambda by the two output vectors A=(A1,A2), B=(B1,B2) in F11^2, with y=s*A+k*B. For each row precisely 121 of the 14641 possible maps on that subspace satisfy its output equation, since s!=0 fixes A uniquely given B. Enumerate these maps, count exact integer multiplicities, and take the largest count in each piece. Summing these maxima gives an upper bound even if restrictions on different V_lambda cannot come from the same L. This independent-piece relaxation is intentionally weaker than exact global map maximization, but avoids that infeasible brute-force calculation. Add the independently replayed zero-second cap for the same d. Maximizing over the 1331 triples (beta,d,e) gives the upper bound for all regular occupied disks. No assertion that this maximum is attained by a global map or global points.

The C++ verifier checks the division formula for lambda and constructs exactly 121 compatible map indices for every nonzero input pair and output. Every nonzero-second row is examined once per d for its unique e. In total 9961204 row examinations and 1205305684 exact counter updates were performed. The counters use unsigned 16-bit integers; for a single parameter triple there are at most 8454 total fourth-passing rows, so overflow is impossible. The maxima over (d,e) at beta=0,...,10, after adding the zero-second caps, are
 (645,644,655,648,651,646,650,647,641,644,648).
The largest relaxed upper bound is 655 at (beta,d,e)=(2,0,9), with 631 for the nonzero-second rows and 24 for the zero-second class. This parameter triple maximizes the relaxation, not the actual global system. Retaining all 33 exceptional disks yields 688, so at least 989125 of the 989813 disks are unoccupied. There is no new individually identified exclusion list outside the already established AR107 class.

## 5. Reproduction and limitations

Run from the repository root on a little-endian machine (the binary export is little endian):
    node beal-search/verifyAR106.mjs
    node beal-search/verifyAR108-base.mjs
    node beal-search/verifyAR108-sieve.mjs
    node beal-search/verifyAR108-known.mjs
    node beal-search/verifyAR108-export.mjs
    c++ -std=c++17 -O3 -Wall -Wextra beal-search/verifyAR108-spread.cpp -o /tmp/ar108-spread
    /tmp/ar108-spread /tmp/ar108-rows.bin
The scripts intentionally use the temporary /tmp/ar108-* files (the largest intermediate is approximately 69 MB). Standalone Node.js and compiled C++ arithmetic were actually executed in this session, with exact results recorded in ar108-result.json. An earlier unoptimized Code Mode replay timed out; the successful Node.js replay uses hyperelliptic pairing. The C++ compile emitted only a misleading-indentation warning for the single-line conditional print, not a failed build; the executed arithmetic completed successfully. The known-class recheck is an independent implementation of the AR107 finite maxima, not an independent review of all prior mathematical proofs. The new statement is a rigorous upper bound conditional on the preceding proofs, not a full rational-point classification, exact rank computation, or new completed Beal family exclusion. Classical linear algebra, descent, and finite-field arithmetic are not original; scientific priority for this specific shared-map and spread bound is unresolved. Level10800 nonrational job 148987801759 was in progress at last observation; no modular conclusion is asserted here. Next: reduce the relaxation using overlapping subspace constraints or actual global representatives, couple other primes, and classify points within occupied disks.
