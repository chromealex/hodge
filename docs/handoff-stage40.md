# HODGE — handoff, stages 37–40

Base: 4ba3aa0c100a39a0f679da42b669b5891f8b192f.
Recovered and published stage 37–38 source: 016e2e7186e93b172c5b3911fd9ba70f27789b23.
Tests: 4950e9270618804da6217fed888e4abd7ad035ea.
Stage 39 source: c3514b06cd807cab35c52233365e5959979b1c47.
Stage 40 tests: 038d69aaf1809356160c9021a6b1e7fb06aab571.
Mathematical notes: 282cbdd2b6e71d67be558ed6442007a63c605092.

## Delivered

- Exact hypergeometric companion matrices and invariant quadratic form, finite logarithms and Lie brackets, a nonzero 10-dimensional Lie minor. Together with the Levelt theorem and the period identification this gives full connected geometric monodromy and very general Betti Mumford–Tate group SO(5), after Tate twist.
- At p=31 the common normalized Frobenius has a rank-two torus: the reciprocal quartic has splitting group D4 and the two independent roots have multiplicative rank two modulo torsion. Its irreducibility over Q_53 gives transitivity on the four short root spaces of B2.
- A connected arithmetic subgroup containing the torus must either contain all four short roots (which generate SO(5)) or fix the zero-weight line. The latter is excluded by the earlier two-prime determinant argument at l=53. Thus the connected l-adic Galois group is full SO(5) on both special fibers, without assuming general semisimplicity. Motivated-tensor comparison gives full connected geometric motivated Galois group as well.
- The arithmetic proof applies to every rational parameter satisfying z=23 mod 31 and z=32 mod 43, or z=23 mod 31 and z=8 mod 13 (with denominators prime to the indicated primes). For integer z the two classes are 333 mod 1333 and 333 mod 403; their union occupies 55/17329 of the integers. An independent recount on the sample z=333 matches all three reductions.
- Chebotarev gives densities 1/8 for each family's sufficient auxiliary-prime tests and 1/16 for their intersection. Verified 11 common auxiliary primes below 1000. These are sufficient-test densities, not a classification of all full-monodromy primes.
- The missing special-fiber Betti comparison is still conjectural. The unconditional inclusion MT_B subset G_mot is not enough for the reverse inclusion. No applicable theorem making an ordinary invariant rational Hodge vector motivated or adelic absolute was established. The exact conditional algebraic ranks 1200,1290 and the rational Hodge bounds 1200..1201,1290..1291 remain unchanged. No general Hodge conjecture proof, counterexample, or novelty claim.

## Verification

Python 3.13.5, SymPy 1.14.0, NumPy 2.3.5. The previous locally prepared but unpublished stage-38 source and tests were recovered from the working container and reproduced. All five stage-38 tests passed (0.815 s). The combined 30 tests available through stage 38 ran successfully in 57.666 s. The five new stage-40 tests passed separately in 5.758 s, including exact congruence and group enumeration, independent sample recount, negative controls and all 11 auxiliary primes. Thus 35/35 available tests passed across the two invocations. There was no complete historical repository checkout and no remote CI run.

New local and remote Git blob hashes agree:

- invariant_monodromy.py: a080524b755d1ac263416a419119ff6752e6e88d
- tests/test_invariant_monodromy.py: 2f09487197cb14b49b9a0e255ab465daf2d8f61d
- monodromy_families.py: 39776898cd3472f5f8fe6489e8eb75621d537b33
- tests/test_monodromy_families.py: 6bef364edf80f01caed2d268f4d9b10ce324c94d

The tests certify finite arithmetic, linear algebra and reductions. The passage to geometric and arithmetic algebraic groups and motivated comparison uses the proof in the notes and standard mathematical theorems; it still needs independent expert review. In particular the tests do not establish the ordinary Mumford–Tate conjecture.

## Next steps

The remaining target is a genuinely Betti-side or comparison theorem for the ordinary rational Hodge line in the rank-five invariant motive, not more evidence of the full arithmetic group. Investigate geometric correspondences or exact period/transcendence results and rigorously distinguish general absolute/motivated claims from the known abelian case. Independently audit the earlier coniveau and CM arguments, seek explicit cycles for the 90 directions, and run all historical tests from a complete checkout. Generic group equality cannot be specialized without a justified theorem.
