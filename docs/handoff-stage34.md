# HODGE — handoff, stages 33–34

Base: 29f0e939674212a9d342fcf44fd2ae9bc5c4b2ad.
Source: cb0a1fa0750a0656be01b82bab5cdfb95dcd1433, byte-for-byte normalization 58132d14dcbc7f9a19fb39f2c782f4b7fd21d960.
Tests: 07f61d3c1d8579da72610c8a8e8ec90518096703.
Stage-32 correction: fb24ff06615f1c0cc555acfb08d14367034c415c.
Mathematical notes: 0e20915018d3e46b0a5d1d06e207776301f536e4.

## Delivered

- Independent exact projective quotient counts for the invariant primitive block, including its boundary; crosschecks against stage-30 twisted Fourier traces.
- Unique rank-five Frobenius characteristic polynomials at the chosen good reductions, using both determinant signs and exact Weil inequalities.
- Two-prime discriminant obstruction to potentially Tate vectors in the characteristic-zero invariant primitive Q_193 representation. For z=1331/8 the complement determinant square classes are 193 and 282 (p=31,43). For z=125/27 they are 166 and 193 (p=13,31). In each pair the 193-adic valuations have different parity.
- Consequently the invariant algebraic rank is zero on both special fibers. The independent arithmetic upper bound for the full primitive algebraic rank improves from 1321 to 1320. Conditional on the earlier coniveau and CM/period arguments, the full primitive algebraic ranks are exactly 1200 and 1290, respectively.
- The invariant rational Betti Hodge rank is NOT determined by this arithmetic argument. It can still be zero or one. The conditional rational Hodge rank bounds remain 1200..1201 and 1290..1291. No counterexample to the Hodge conjecture or proof for these two fibers is claimed.
- Exact local period criterion: a nonzero rational invariant flat vector is a Hodge vector precisely at a double zero of its holomorphic period; the second derivative is nonzero there by the invariant Jacobian-ring generators and Hodge-Riemann pairing. No claim to have classified such zeros.
- Audit correction to stage 32: the image of the lowest weight part of H^k(Y) under restriction is W_k H^k(V), not necessarily the image of all of H^k(Y). The actual coniveau proof needs only the lifting direction of this identity, so its conclusions are unchanged, subject to independent review.

## Verification

Python 3.13.5, SymPy 1.14.0, NumPy 2.3.5. Executed locally:

    python3 invariant_block.py
    python3 -m unittest discover -s tests -p test_invariant_block.py -v
    python3 -m unittest discover -s tests -v

Five new tests PASS (9.170 s); all 20 tests available in the local workspace PASS (27.930 s). These include independent direct enumeration of the quotient torus and boundary at p=7, agreement with twisted counts at all witnesses over prime and quadratic extension fields, unique characteristic polynomials, complete cyclotomic checks, a symbolic Pfaffian identity for an explicit orthogonal form, and ambiguous/all-Tate synthetic controls.

The local tested Git blob hashes are:

- invariant_block.py: 12ba5e7bc4179f8020a989986b76c90e7b3c5ca9
- tests/test_invariant_block.py: 34db03f49d6471dbcb0afd23ecc3beef9f69f612

The full historical repository was not available locally; no remote CI or full historical PASS is claimed. The mathematical arguments still need independent expert review. This is a research prototype, not a proof of the general Hodge conjecture or a novelty claim.

## Next steps

1. Investigate the rational Hodge line in the invariant rank-five local system on the two special fibers independently of the arithmetic obstruction. In particular, study whether a relevant Hodge class would be potentially Tate via a justified absoluteness or motivated-correspondence theorem. Such a theorem cannot be assumed for this weight-four block.
2. Develop certified period and monodromy methods for the double-zero criterion. Finite-height integer relation searches can supply evidence but do not decide existence of rational vectors of unrestricted height.
3. Independently review all earlier geometric, CM and arithmetic arguments; obtain explicit representatives of the 90 CM directions and run the entire historical test suite.
