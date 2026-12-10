# PROOF-AR117 — Three-disk incidence via exact difference minors

## Scope and theorem

Retain AR63–116 and their mathematical dependencies, including the conditional cubic descent and level lowering, AR99 rank bound <=7, AR112 occupied-disk bound 46, AR114 known nonzero logarithm ell, and AR115/116 incidence bounds. In the Frey-filtered set T_F(Q) at p=980893 of AR113, we prove **#T_F(Q)<=98**, improving AR116's 139. Consequently at most 97 distinct primitive reduced coefficient quadruples of the indicated D=5 family can occur. These are upper bounds, not actual point counts, an exponent-labelled solution bound, or a full family exclusion. The unrestricted curve still has AR100's point bound 396.

## 1. Three-point disk spaces and a complete partition

Use the saturated logarithm reduction S of AR113–116, dim S<=7, and the quotient pi by the nonzero global logarithm ell of P. Then dim pi(S)<=6. At a local disk B, AR115 gives its center offset V_B and its actual derivative jet spaces E_j(B). If B contains at least three distinct rational points, E_2(B) and V_B both belong to S: Strassmann forces the two jets, and the presence of at least two points forces the center offset into S. Consequently the three-dimensional space
    W_B=pi(E_2(B)+F_p V_B)
must be contained in pi(S). The computation verifies dimension three at every non-P disk; P is treated separately. Three such disks can be occupied with three or more points only if their sum has dimension at most six.

Export the W_B matrices from the identical AR110 filtered census, AR114 known log and AR115 offsets, in the same fixed quotient basis as AR116. There are 158267 non-P disks. Before a common invertible column shear, the RREF pivot patterns are (0,1,2) for 158246 and (0,1,4) for 21. Replace column 2 by column 2+column 4, leaving all other columns unchanged (indices zero-based), and normalize rows. The new column-2 pivot is a unit for every disk, checked exactly. Thus all spaces are graphs [I_3|A_B], with A_B a 3-by-11 matrix. This single invertible change preserves all incidence ranks.

Partition all non-P disks by the parity of the canonical integer representative S_abs in {0,...,10} of the absolute second coordinate from AR108. This is simply a disjoint partition of the finite census, not an arithmetic hypothesis on possible solutions or a new invariant. Group sizes are 86030 for even and 72237 for odd. The result below rules out compatible triples *within each group*, not mixed triples. The complete partition is sufficient for the point bound.

## 2. Exact triple test via anchored difference matrices

For three distinct graph spaces with matrices A,B,C, elementary row elimination gives
    dim(W_A+W_B+W_C)=3+rank(stack(B-A,C-A)).
Fix A as the least-index anchor of the triple and let D=B-A, E=C-A. Write d(D) for the 3-by-3 minor on columns 0,1,2, n(D) for columns 0,1,3, and h(D) for columns 0,2,3 (all indices in the 11-column graph matrices). If both d(D),d(E) are nonzero and the stacked difference has rank <=3, then D and E both have rank three and exactly the same row space. Since all maximal minors scale by the determinant of an invertible row operation, necessarily
    n(D)/d(D)=n(E)/d(E),
    h(D)/d(D)=h(E)/d(E).
These are necessary tests, not sufficient conditions for rank <=3.

For each anchor, insert every later nondegenerate partner into a direct-address table indexed by the first exact normalized minor, maintaining a linked list of partners with the same residue and storing their denominators. Stamps reset table membership per anchor. Every matching first ratio is visited, with the second ratio tested by cross multiplication. Every matching second ratio is then passed to exact Gaussian elimination on the full stacked 6-by-11 difference matrix, stopping only upon attaining rank four. No probabilistic hashing is used.

Every partner with d=0 is examined by full difference-matrix rank calculation. For two zero-denominator partners perform the full stacked test. For a mixed pair of partners, if the singular-projection difference has full rank three, its row space cannot equal that of the other difference: their chosen three-column projections have different ranks. Hence the mixed triple cannot have stacked rank <=3. If the degenerate difference instead has rank below three, explicitly test it with every nondegenerate partner. In the executed data no rank-deficient pair occurred. These cases exhaust all unordered triples in each group, with no omission on zero minors. The 64-bit determinant arithmetic is safe because 6(p-1)^3<2^63-1; all other products are reduced exactly and counters are unsigned 64-bit.

## 3. Actual finite certificates

Both partition runs completed exit code 0:
  even: n=86030, pairs=3700537435, zeroDen=509797, first-ratio matches=108159572, second-ratio matches=104, degenerate triple tests=2071953, lowRank=0, compatible triples=0.
  odd: n=72237, pairs=2609055966, zeroDen=363859, first-ratio matches=64037457, second-ratio matches=64, degenerate triple tests=1096739, lowRank=0, compatible triples=0.

Total anchored pairs: 6309593401. Total full stacked triple eliminations: 3168860. In particular every potential compatible triple in either group was eliminated. This is not a brute-force direct elimination of every triple, nor an assertion about triples spanning both groups. The independent Python audit performs direct fraction-free rank computations on all triples from 24 sampled matrices per group (4048 triples, all rank nine), checks the graph rank identity and the shortcut's answer, and tests four synthetic cases including compatible nondegenerate, compatible mixed rank-deficient, compatible all-degenerate and incompatible mixed triples. This audit supports the implementation, not an exhaustive independent repetition of both runs.

## 4. Consequence for rational points

Each of the two groups can have at most two non-P disks containing >=3 rational points. Thus at most four non-P disks contain >=3. AR116 further says at most one non-P disk contains >=4. AR115 gives the known disk P at least one and at most seven points, every other disk at most six, and the stronger upper bound 7-j for all other disks when n_P=j in {2,...,6}; for n_P=7 no other disk is occupied. AR112 gives at most 45 occupied non-P disks.

For n_P=1, use one disk with at most six, three more with at most three, and 41 more with at most two: 1+6+3*3+41*2=98. For n_P=2 the same calculation with the exceptional cap five gives 98; for n_P=3 with cap four gives 98. For n_P=4, at most four other disks with three and 41 with two give 4+4*3+41*2=98. For n_P=5,6,7 the earlier caps 95,51,7 hold. These estimates also cover cases with fewer occupied disks or fewer high-multiplicity disks. The maximum is 98. Subtract the known nonprimitive P and use AR113's reconstruction to get at most 97 reduced primitive quadruples. No claim that any additional point exists or any particular disk is empty.

## 5. Separate bounded search for an independent rational divisor direction

To look for another rational point of C/E, not merely a trace-curve point, search nonzero U=(a+bX+cX^2)/d with |a|,|b|,|c|<=20, 1<=d<=8, gcd(a,b,c,d)=1. Since epsilon^(-1)=41+24X+14X^2, put V=4 epsilon^(-1)*(a+bX+cX^2)^11-d^11. The curve equation requires Y^2=V/(3d^11). At split primes 13,67,127,163,181,199, d is a unit; thus this element must be a square, including zero, in each of the three residue components. Also its field norm must be a rational square; equivalently the integer 3*d*Norm(V) must be a square, because it would equal (9*d^17*Norm(Y))^2. The exact cubic norm is a^3+5b^3+25c^3-15abc for coefficients (a,b,c).
The bounded search actually tested 509418 normalized coordinates, with 13 surviving the finite local tests and only U=1 surviving the integer norm-square condition. Its two curve points are P and its hyperelliptic conjugate, giving opposite divisor classes, not a second independent direction. This does not classify C(E), bound its rank above, or rule out additional divisor classes represented by divisors of higher degree or coordinates outside the search box. U=0 itself gives no E-point since Y^2=-1/3 and E has a real embedding. No full class-group or 2-descent computation is performed here.

## 6. Reproduction and limitations

After generating AR108/110/114/115 inputs, run on a little-endian machine:
    node --max-old-space-size=4096 beal-search/verifyAR117-export.mjs
    c++ -std=c++17 -O3 -march=native -Wall -Wextra -fopenmp beal-search/verifyAR117-triples.cpp -o /tmp/ar117-triples
    OMP_NUM_THREADS=4 /tmp/ar117-triples /tmp/ar117-spaces.bin 0
    OMP_NUM_THREADS=4 /tmp/ar117-triples /tmp/ar117-spaces.bin 1
    python3 beal-search/verifyAR117-audit.py
    python3 beal-search/verifyAR117-point-search.py

The Node export, both C++ partition runs, Python audit and bounded search actually ran successfully in the current container. The final archived point-search file adds a direct inverse-unit identity assertion; the archived copies were not independently rerun. The streamed terminal request was unsupported; nonstreaming subprocess runs finished. The binary SHA256 is 1570fa92d9ffbe9e905bace735540a3eba5ca20aad5d734c7909bef3bc533707. Results in ar117-result.json. Mode -1 exists in the code for an optional all-disk run, but was NOT executed and is NOT used in this proof. No classification, new actual MW direction, individual additional empty disk or completed family exclusion. Elementary graph-space linear algebra, maximal minors and Chabauty are classical; priority of this particular application is unresolved, and earlier dependencies have not received a comprehensive independent proof audit. Next prioritize actual global divisor representatives and the log basis or use additional independent arithmetic restrictions to identify individual disks, rather than relying solely on collective point bounds.
