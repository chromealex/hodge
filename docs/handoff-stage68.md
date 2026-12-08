# HODGE — handoff, stages 67–68: interval spin projectors and exact lattice exclusion

Base: 20ac4e1fddecccc2908dc111abe488a1fa664a4d.
Source: 4b606e37b198256f497e2c4b6046ef574332ba7c.
Tests: 89ccb9f9c87b4bd29778969625f25a9bcf14f65f.

## Results

The stage-66 symbolic certificate was executed successfully from a local copy with Git blob SHA 275c6d8ba543cc7f612cb4213817d1e8f36998be, matching the remote source. The stage-36 continuation and real-line cofactors were replayed for both special fibers, and the interval projector calculation returned strictly positive normalized spin norms. Both paths use order 220, 80 steps, scale 10^80, maximum local majorant 4 and pivot 0.

The computation used a local compact transcription of the relevant stage-36 interval functions, not a byte-identical checkout of invariant_periods.py (remote blob dd6df45fd98828ee9b03798633141dc939b516fa). Direct Git cloning was unavailable because the execution environment could not resolve github.com. The previous two-ratio bounds were reproduced exactly on both fibers, providing a useful numerical regression for the transcription. The new source and tests below have been checked byte-for-byte against their GitHub blobs. A checkout run of the whole new entry point with the original dependency remains a recommended independent verification.

The two complementary projector matrices at each fiber are enclosed entrywise; no choice of sign identifying the top Hodge plane was made. The normalized norm lower endpoints exceed 0.0575 and 0.1590, respectively. All entries of each pair of projector matrices have interval widths less than 2*10^(-26) and 2*10^(-33), respectively. These are rational outward-rounded enclosures, not assumed exact decimal coordinates.

## Simultaneous lattice method

For a fixed choice of m=2,3,4 nonpivot ratios r_i and scale T, choose nearest integer A_i to T times the interval midpoint and an exact error e_i bounding |A_i-T*r_i|. For an integer vector c on the real Hodge line, put q=c_0, p_i=c_i. Then

    v=(q,A_1*q-T*p_1,...,A_m*q-T*p_m)

belongs to the integer lattice with rows (1,A_1,...,A_m) and the m coordinate rows with T on their diagonal. It is nonzero because the pivot is nonzero. Its squared Euclidean norm is at most H^2*(1+sum e_i^2) whenever the coefficient height max |c_i| is at most H.

The stage-36 lower bound for a shortest vector was the minimum squared Gram-Schmidt norm of a reduced basis. Here we retain the verified unimodular basis change and compute the *exact* shortest nonzero squared norm D. For basis rows b_j, Gram-Schmidt coefficients mu_ji and squared norms d_i, the squared norm for integer coefficients z is

    sum_i d_i*(z_i+sum_(j>i) mu_ji*z_j)^2.

Start with D equal to the smallest squared norm of a basis row (an attained norm). Enumerate the coefficients backwards, restricting to strictly smaller norms than the current attained D. If the already accumulated norm is u<D and the known shift is a/b, in lowest terms, the necessary and sufficient condition at coordinate i is

    (b*z_i+a)^2 < b^2*(D-u)/d_i.

Using exact integer square roots and floor divisions, enumerate every integer satisfying this strict inequality. Accumulated norms are nonnegative, so discarding any branch with norm >=D loses no improving vector. At each nonzero leaf the exact squared norm is an integer; update D if smaller. A decreased bound can only prune additional non-improving branches. Exhaustion therefore establishes the exact minimum, not a heuristic shortest-vector estimate. LLL is an efficiency improvement only, and the unimodular change of basis is verified before using it. The largest certified height H is the largest integer satisfying

    H^2*(1+sum e_i^2) < D.

The search considers all subsets of two, three and four of the nonpivot ratios and a deterministic finite menu of scales 1,2,3,5,7 times powers of ten near the relevant interval widths. It is not a claim that the chosen scales are globally optimal. No rational independence of the ratios is assumed. The exact shortest-vector method and the additional scales both contribute to the improvements.

## Numerical certificates

All quantities here refer to coefficient height in the stage-36 specified transported rational Fermat-cycle basis.

| z | ratios used | best excluded integer height |
|---|---:|---:|
| 1331/8 | 2 | 108154972923175775666 |
| 1331/8 | 3 | 108066084307712557462 |
| 1331/8 | 4 | 87499635669551148693 |
| 125/27 | 2 | 2080483894395386287725824 |
| 125/27 | 3 | 2344749536442747173002883 |
| 125/27 | 4 | 1874875799421668332735320 |

The overall best for the first fiber uses indices (3,4), T=7*10^30 and exact shortest squared norm 112762768496535314741873025646638624919594. The enumeration visits 6 recursion nodes for this reduced basis.

The overall best for the second uses indices (2,3,4), T=2*10^37 and exact shortest squared norm 101591431831098571195799658099456183547072326535000. The enumeration visits 5 recursion nodes for this reduced basis.

Compared with the stage-36 heights 100489833687045723131 and 1723726728461758485592216, the new bounds are approximately 1.0763 and 1.3603 times larger. The best four-ratio certificates are not the best overall. In particular approximate near-linear relations among ratios do not justify assuming exact dependencies. No unrestricted algebraicity, rationality, or quadratic-field exclusion follows from these finite-height inequalities.

## Verification

- Exact algebraic stage-66 module: PASS, including Witt and Clifford identities and Fermat controls.
- Stage-36 interval replay on both fibers and interval projector construction: PASS (27.77 seconds in the local environment, using the compact transcription described above).
- Previous stage-36 best two-ratio heights reproduced exactly.
- New shortest-vector tests: 5/5 PASS, 1.995 seconds. Controls include a shortest vector that requires combining basis rows, exhaustive small lattice comparisons, a known rational line of height seven not excluded, containment of the exact Fermat projectors, and strict threshold/unimodularity checks.
- New best_bounds replay on the saved exact interval endpoints: PASS for both fibers; all returned witnesses equal the prior independent invocation of the same search.
- Local and remote source blob: f858ca7cac9c34394b08f610c1afa364ee239637.
- Local and remote test blob: a07791a3227a16ffbdf1691f5deb8f4ee6cb605d.

Reproduce from a checkout:

    python3 spin_period_coordinates.py
    python3 -m unittest discover -s tests -p test_spin_height.py -v
    python3 spin_height.py

The last command emits interval endpoints, both matrices, selected reduced bases, unimodular transforms, exact rational errors and Gram-Schmidt squared norms, exact shortest squared norms and height bounds. The complete historical suite and remote CI were not run. The new entry point was verified in pieces, not executed as a single checkout invocation.

## Next steps

Increase certified continuation precision with a rigorous gamma remainder and adaptive Taylor order. Independently determine the rational action of complex conjugation on the transported Fermat-cycle lattice; apparent linear relations are not proofs of this action. Investigate how the special-fiber Hodge-endomorphism problem can be addressed by exact algebraic or transcendence arguments rather than solely by increasing the finite-height bound. Both conditional primitive Hodge-rank ranges remain unchanged: 1200..1201 and 1290..1291. The Hodge conjecture, even for these two invariant blocks, is not proved.
