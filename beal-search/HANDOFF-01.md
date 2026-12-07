# Stage 01 — exact Beal counterexample search
Date: 2026-12-08

## Delivered
A standalone C++17 CPU search with exact unsigned-128-bit arithmetic, integer roots, pairwise gcd rejection, a residue-class wheel, additional prime residue filters, all inequivalent signature permutations, and inclusive outer-base sharding. A Python oracle tests both filtered and unfiltered execution. No theorem beyond the elementary reductions in PROOF-01 is claimed.

## Expanded search, measured in Linux
All four exponent multisets were searched in all three RHS assignments (12 ordered jobs); each outer range was complete.

| Exponents | C^z bound | Rectangular pair space | Wheel visits | Exact root checks | Hits |
|---|---:|---:|---:|---:|---:|
| 3,4,13 | 10^30 | 19,258,270,584 | 490,800,232 | 33,669 | 0 |
| 3,5,11 | 10^30 | 1,599,000,000 | 39,555,014 | 2,500 | 0 |
| 3,5,7 | 10^28 | 11,943,210,000 | 295,501,928 | 18,710 | 0 |
| 4,5,7 | 10^28 | 11,943,210,000 | 148,614,302 | 38,864 | 0 |
| Total | — | 44,743,690,584 | 974,471,476 | 93,743 | 0 |

Sum of recorded ordered-job times: approximately 15.39 seconds (excluding compilation and independent tests). Rectangular pair space includes pairs later rejected for sign, bound or coprimality; it is not the number of executed operations. Baseline runs are provided separately and overlap the extended range, so they are not added to the totals. Tests: 136 differential signature/mode runs, additional positive, boundary, sharding, invalid-input and high-power checks, PASS.

## Literature / limitations
- Ratcliffe and Grechuk, 2025, survey of solved generalized Fermat equations: https://doi.org/10.1016/j.exmath.2025.125688 ; https://arxiv.org/abs/2412.11933
- Chocian, 2026-09-22, claims a computer-assisted proof of (3,5,7): https://arxiv.org/abs/2609.26996 . Jaswal, 2026-09-25, independent preprint claim: https://doi.org/10.5281/zenodo.22949748 . Neither claim was independently audited in this stage. Treat (3,5,7) as a control, not a priority target.
- Norvig reports earlier distributed searches: https://www.norvig.com/beal.html
- A recent online research report describes targeted searches up to 10^36: https://isitsolved.com/journal/iis%3A2611.00299 . Its coverage and correctness have not been independently verified here. No world-record or novel bound is claimed.
- Only four multisets were searched; no global bound on a hypothetical counterexample is known. Finite negative results do not prove Beal. Mac/Metal, multi-process scheduling, automatic checkpointing, arbitrary-precision values above 10^36 and formal Lean verification are not implemented. No GitHub repository was created or modified.

## Next
1. Audit coverage of prior searches by exact signature, orientation and bound, excluding literature-proved signatures only with source evidence.
2. Implement a resumable parallel CPU dispatcher and reproducible shard manifests, including exact coverage checks.
3. Optimize wheel generation and add independent large-value oracle and arbitrary-precision fallback; benchmark against CPU baselines on Apple Silicon before designing Metal kernels. GPU is an optimization, not a mathematical requirement.
4. Continue separately on Beal Proof: formally verify normalization and residue rules (Lean 4), and investigate provable infinite-family restrictions without assuming unproved ABC or a bound on exponents.
