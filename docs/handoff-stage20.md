# HODGE — handoff, stages 19–20

## Delivered

- Explicit relative complete-intersection surfaces of degrees (2,2,3) on the sextic Dwork fourfold, over the finite etale cubic cover r^3-3t^2r-2=0.
- Exact polynomial containment identity and regular-sequence/flatness argument.
- Exact characteristic-zero Fermat determinant, independently checked against a factorized expression. Its 24 nonzero terms split equally between the two missing type-C multisets; their full diagonal and permutation orbit has rank 360.
- Independent characteristic-zero symbolic rank-two minor for a representative type-C block at every nonzero finite smooth parameter. Its nonvanishing follows from Vieta and t^6 != 1.
- Modular cross-checks over F_37, F_43, F_103, with minors 29, 1, 34 respectively.
- Constructed persistent primitive rank 1170=810+360, conditional on the mathematical arguments in the notes and the earlier classification.

Requested starting HEAD: d20dca8470d4d60ffc11540857ae25414a694d63.
Actual base: e168591f1e5d0d0dd3eb91de8828e55a7579bd0d (stage 18, preserved).
Source: 2c37efd6470b7ff506fd8d54687b74119ace41e1.
Tests: 3ed28823f8777909bb418056681c6f7da54ece34.
Mathematical notes: eda079135a7cd59fae16112959cea890d2c5ca06.
README: 8b64cc7e0ad7a9fa342ac0b2e8824d6426dfd527.

## Reproduce

    python3 type_c_family.py
    python3 -m unittest discover -s tests -p 'test_type_c_family.py' -v

Python 3.13.5, SymPy 1.14.0, isolated workspace. The CLI exited zero and gave a deterministic JSON certificate. The five new regression tests passed (5.742 seconds on final rerun). Source and tests were read back from GitHub and their blob hashes match the tested local files:

- type_c_family.py: c2519529562c7332849c92634938b1302fb519da
- tests/test_type_c_family.py: 0ff9f375d0d9eff4a079cb509e6be2950b689983

The initial explicit factorized determinant had a sign error in its r term; the exact determinant comparison detected it, and it was corrected before the final test and publication. The 49 earlier tests and remote CI were not run during this stage. No independent review or formal proof-assistant verification was performed.

## Limitations and next work

The new result concerns the persistent primitive rational Hodge subspace of this one sextic Dwork pencil. If the preceding classification is correct, the construction also establishes the rational Hodge conjecture for very general members of that pencil. Neither the general Hodge conjecture nor the additional Hodge classes on all exceptional fibers are settled. The Fermat case was already known. No claim of novelty or publication priority is made.

Next: perform independent line-by-line mathematical audit of the classification, cycle-class formula, flatness, and orbit arguments; run the full regression suite; compare with the literature; investigate exceptional Hodge loci and additional algebraic classes. Do not equate 1170/1170 with progress toward a proof of the general Hodge conjecture.
