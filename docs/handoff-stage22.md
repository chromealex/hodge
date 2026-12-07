# HODGE — handoff, stages 21–22

## Delivered

- Independent character census of all 2605 primitive dimensions: 1296 blocks, twelve symmetry orbits, four pure and eight mixed orbits.
- Independent recomputation of the earlier two Fermat determinant supports (36 and 40) and rank 810; recheck of the stage-20 rank 360 and combined persistent rank 1170.
- Necessary symmetry constraints on exceptional rational Hodge ranks: 222 allowed primitive rank values, all congruent to 0 or 1 modulo 5.
- Exact characteristic-zero full symmetry-orbit rank of each of the two stage-14 special surfaces: 600 at t^6=1331/8 and 810 at t^6=125/27.
- Thirty additional nonpersistent algebraic directions on each fiber, saturating the mixed orbit represented by (1,1,1,1,3,5). Constructed primitive lower bound 1200 on each fiber.
- Exact witness coefficients and separate geometric explanation. No claim that all other exceptional Hodge classes are algebraic.

Base: 3034f66537a99f374214dcbad7bcd99d4602ce55.
Source: 5468c79aa2f7928780bd5a69e10efd8ddcaa4eb9.
Tests: 486c906fcb25ac7c8bea9f5b8b1bcc2308624a64.
Notes: dcf526924954b0b77526764934fe3b957ecdd98e.
README: bb064135bc8836bd46346b9b6729d10adad6576b.

## Verification

Python 3.13, SymPy 1.14.0, local isolated workspace. The stage-20 source and tests already present locally matched the published Git blob hashes. Executed:

    python3 exceptional_loci.py
    python3 -m unittest discover -s tests -v

The CLI exited successfully. All nine tests present in the workspace passed (four new and five stage-20 regression tests), in 17.966 seconds. The other 49 historical tests were not run: the local workspace contains only stages 19–22 and direct GitHub clone is unavailable in this environment. No remote CI run was performed.

GitHub readback blob hashes match the tested files:

- exceptional_loci.py: 0edd0b31b710c5e34e55e2ae51f5b1cbca42a746
- tests/test_exceptional_loci.py: e7d6c895fe3e9c48762d8e5bfd3952faf55f622d
- type_c_family.py: c2519529562c7332849c92634938b1302fb519da
- tests/test_type_c_family.py: 0ff9f375d0d9eff4a079cb509e6be2950b689983

This is an internal mathematical and computational audit, not an external independent review. The references to the cycle-class formula and the known Fermat case were checked in a preliminary literature search. No comprehensive novelty or priority review has been completed.

## Next steps

Derive the period equations for the eight mixed orbits; determine rational Hodge loci for the seven remaining mixed orbits at the two exceptional parameters; distinguish algebraic rank lower bounds from exact rational Hodge ranks. Run the entire historical test suite in a full checkout. Seek external mathematical review of the persistent-family theorem. The general Hodge conjecture remains outside the scope of these results.
