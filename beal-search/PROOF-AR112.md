# PROOF-AR112 — Complete two-output threshold certificate and completed nonrational modular sieve

## Scope and theorem

Retain the hypotheses and mathematical dependencies of AR63–111. The long-running level-10800 nonrational computation has completed successfully: every one of its 24 nonrational Galois orbits is excluded for each j=4,10. Combined with AR101's level-1350 result and AR81's rational result, only the four rational forms at level10800 and j=4 survive the modular sieve. Therefore, under the preceding conditional cubic descent and level-lowering assumptions for primitive positive A^3+B^11=(5c^3)^r, r>=5 prime, r!=11, all remaining solutions must use the rational residual branch. This does not close that family.

On the AR110/111 Frey-filtered residue data at p=980893, the bound for occupied disks of that branch is **46**, improved from 146. This is a threshold certificate for the exact common two-output map problem, not an exact maximum over all maps, not a count of rational points, and not a list of 46 admissible disks. The unrestricted trace curve still has AR108's disk bound 688 and AR100's point bound 396.

## 1. Completed modular computation

GitHub Actions run 48498842231, job 148987801759, on AR104 setup 0d8067b5 completed SUCCESS. Actual selected logs are saved as ar112-10800-certified.log. The exact final record is:

    AR101_COMPLETE [10800, 152, 100, 24, [0, 0; 0, 0], []]

The nonrational-only driver ar104-newforms.gp counts all degrees, skips rational orbits already covered by AR81, and computes exact eigenvalues using mfeigenbasis and mftobasis. The 24 nonrational orbits are indices 101..124: 22 quadratic and 2 quartic, degree sum 52. The log has exactly 48 AR101_EXCLUDE_NORM records, one per (orbit,j) for j=4,10, all with nonzero residue modulo 11. No joint-prime fallback was necessary in these cases. No missing case or surviving nonrational orbit. A field norm not divisible by 11 rules out vanishing at every prime above 11, regardless of integrality of a particular power basis. The rational columns of the zero matrix in this nonrational-only job do NOT exclude the four rational survivors: the rational forms were skipped. AR101 already excluded both nonrational orbits at level1350, and AR81 excluded all rational forms there, so all level1350 is excluded under the preceding hypotheses. At level10800 AR81 leaves 10800n1,10800o1,10800ba1,10800bb1, all for j=4 only. This eliminates the formerly open nonrational branch from the conditional reduction. The original signed trace criteria and arithmetic descent/level lowering are still dependencies, not newly independently reviewed here. The other D=2 dyadic branch and its degree-26 class certification are separate and have not been treated by this calculation.

## 2. Two-output compatibility on a common plane

For fixed (beta,d,e) the rows of AR110/111 surviving the third and fourth constraints carry x=(s,k,u,v), y in F11^2. The exact common-map question is how many rows satisfy y=A*s+B*k+C*u+D*v with A,B,C,D in F11^2. Each row is a distinct residue disk, and multiplicities are retained. The known imprimitive P is included in the finite data (it need not be a primitive solution). For each of 14641 possible pairs (C,D), split the rows as follows:
* If (s,k)=(0,0), test y=C*u+D*v exactly. This includes the zero input: y=0 is always counted and y nonzero is impossible.
* Otherwise divide the entire equation by s if s!=0, and by k if s=0. The resulting first two input coefficients have form (1,l) for l=k/s in F11 or (0,1) for the direction infinity. In each of the 12 directions, form the exact histogram H_l of the normalized residual output y/s-C*(u/s)-D*(v/s), or the analogous division by k. Let b(C,D) be the number of matches with (s,k)=0. For a fixed quotient pair (A,B) the exact score is
    b(C,D) + sum_(l in F11) H_l(A+l B) + H_infinity(B).
The formula is just normalization by a nonzero scalar. The twelve three-dimensional input subspaces share the plane s=k=0; counting it separately avoids double counting.

In particular the sum of b and the individual histogram maxima is an upper bound U(C,D) even if the maximizing residual values are mutually incompatible. Taking the maximum over every pair (C,D) and all 1331 parameter triples gives 67, with per-beta values (65,65,67,65,66,65,66,66,66,64,64). There are 19487171 shared-plane pairs across all triples and 1747361 fourth-filtered rows when counted with parameter multiplicity. Maximum 67 occurs at (beta,d,e)=(2,3,9), common-plane index 11409, with 1371 rows. This already improves the independent-spread directional bound 146. This new relaxation enforces both outputs on the common plane, not full global compatibility outside it.

## 3. Exact threshold search enforcing every global coefficient

Let h be a requested score threshold. For each fixed (C,D) compute U and the twelve maxima m_l. Skip this pair only when U<h. Otherwise define the loss budget U-h. Select two distinct directions a,b (the implementation chooses the two largest histogram maxima for speed). If a map scores at least h then its two residual values y_a,y_b must satisfy
    (m_a-H_a(y_a))+(m_b-H_b(y_b)) <= U-h.
All other losses are nonnegative. Enumerate every pair of residual output values satisfying this inequality. The two direction vectors are independent, so each pair determines exactly one (A,B). For finite a,b:
    B=(y_b-y_a)/(b-a), A=y_a-a*B.
If one direction is infinity, its value directly gives B and the finite one determines A. Evaluate all remaining directions of this same map and add their nonnegative losses. Abort a candidate only when total loss exceeds U-h. The map scores at least h if and only if the total loss is at most that budget. This proves completeness of the threshold test without enumerating all 11^8 maps one by one. Integer histograms are bounded by 1407, so uint16_t counts do not overflow; the total candidate counters are uint64_t.

The actual C++ runs give:
 threshold55: 982469 shared-plane pairs survive the initial bound, 6035079 quotient value pairs examined, zero hits.
 threshold50: 10969730 shared-plane pairs, 851154113 quotient pairs, zero hits.
 threshold47: 17735328 shared-plane pairs, 9814187538 quotient pairs, zero hits.
The last run was split into eleven beta jobs of 121 parameter triples each, all completed. All 19487171 shared-plane pairs were considered and every potential hit was evaluated by the exact rule. Therefore no full common map for any parameter triple matches 47 or more rows. At most 46 disks can be occupied. The true maximum may be smaller; the zero value of the cap field in a threshold run with zero hits indicates no map above threshold, NOT that the true maximum is zero. There is no claim of actual rational points in all disks matching any one map.

## 4. Direct complete-enumeration audits

The independently structured direct loop (no threshold, no histogram-maximum or loss pruning) enumerated all 14641^2=214358881 maps for the common-plane relaxation maximizer (2,3,9). Its exact finite optimum is 37, shared-map index 7478, quotient-map index 58 (a pair of two-output columns is encoded by 121*firstColumn+secondColumn; each column is 11*y1+y2). Substitution into the original 1371 rows also gave exactly 37 matches. In addition every one of the 121 parameter triples with beta=0 was exhaustively evaluated by the direct code; the largest exact maximum for that beta is 39 at (0,1,3), shared index 523. This is 25937424601 map evaluations, with direct substitution of each maximizing map back into the original rows. This audit supports the threshold implementation but is not an exhaustive direct second replay for the other ten beta classes. The exact overall maximum is not known (finite lower bound at least 39 and upper bound 46). These are bounds on the finite optimization problem, not on the number of rational points.

## 5. Reproduction, actual executions, and limitations

Input was the retained AR111 binary /tmp/ar111-allrows.bin, regenerated by the commands in AR108–111. SHA256: 05ba28c8ed8e307a6901962c074bc29548a8e04eb7fd5cba0251eb3cbf80b30a. The input is little endian; retain the exact byte format. Compile with assertions on, e.g.:

    c++ -std=c++17 -O3 -march=native -Wall -Wextra -fopenmp beal-search/verifyAR112-common.cpp -o /tmp/ar112
    /tmp/ar112 /tmp/ar111-allrows.bin
    c++ -std=c++17 -O3 -march=native -Wall -Wextra -fopenmp beal-search/verifyAR112-threshold.cpp -o /tmp/ar112exact
    /tmp/ar112exact /tmp/ar111-allrows.bin 55
    /tmp/ar112exact /tmp/ar111-allrows.bin 50
    for b in $(seq 0 10); do /tmp/ar112exact /tmp/ar111-allrows.bin 47 "$b"; done
    c++ -std=c++17 -O3 -march=native -Wall -Wextra -fopenmp beal-search/verifyAR112-direct.cpp -o /tmp/ar112audit
    /tmp/ar112audit /tmp/ar111-allrows.bin 2 3 9
    c++ -std=c++17 -O3 -march=native -Wall -Wextra -fopenmp beal-search/verifyAR112-direct-beta.cpp -o /tmp/ar112full
    /tmp/ar112full /tmp/ar111-allrows.bin 0

The C++ calculations were actually executed in the current container using the source logic archived here; direct and threshold outputs are recorded in ar112-result.json. The final source files were transcribed from the executed temporary versions (formatting differs insignificantly); no separate fresh compilation of repository copies claimed. The initial attempt to start a streaming terminal was rejected by the container; nonstreaming runs worked. No new class-group certificate or independent comprehensive review of earlier descent hypotheses. No proof of novelty: finite linear optimization and exact modular norm tests are classical; the particular application and bound are PRIORITY UNRESOLVED. Concurrent cert26.txt updates of the separate D=2/q=13 line are preserved. Next: finish exact direct maxima across the other beta classes or use additional independent arithmetic restrictions, obtain actual global maps and classify within occupied disks. The finite optimization upper bound alone cannot prove Beal.
