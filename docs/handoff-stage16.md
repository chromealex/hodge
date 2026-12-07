# HODGE — handoff, stages 15–16

## Delivered

- Exact characteristic-zero weighted Jacobian quotient in degrees 12 and 18.
- Full 720-permutation orbit rank in a representative type-C block,
  independently checked in the stage-14 modular reductions.
- Exact type-C orbit ranks 180 at t^6=1331/8 and 360 at t^6=125/27.
  Adding the rank-810 earlier families exhausts the persistent primitive
  subspace on the latter special fiber.
- Exact Groebner first-order decomposition obstruction and independent
  degree-18 Hodge obstruction for each original surface class.
- Verification that the type-C projected classes have no first-order
  obstruction; no relative cycle representing them has been constructed.

Base: 7b62cc0eeae2633b18f58d2ec9ba4b5224393396.
Source and tests through a41af4b09796c272f7cfc15b3987a5bcb3e431cd.
Mathematical notes: 4b6442449d9d1f49f0d1dd96aceb2e6a2dd66de9.

## Verification

Python 3, SymPy 1.14.0, isolated local workspace. Executed:

    python special_orbits.py
    python -m unittest discover -s tests -v

The CLI ran successfully; the final regression on the published source
contents passed 10/10 tests in 11.292 seconds (five new and five stage-14).
The other 32 older tests were not rerun. No remote CI was run.

The exact degree-12 and degree-18 quotient dimensions are 1751 and 426.
The two exact vectors at t^6=125/27 have determinant
-435456*sqrt(30)/5, independently verified by the test. The modular
minor is 40 mod 103. The t^6=1331/8 orbit has exact rank one per block.
Both original surfaces have nonzero ideal remainder and six nonzero
Hodge-obstruction coordinates. No type-C degree-18 character occurs.

GitHub readback hashes for the tested source files:

- cubic_squares.py: e6e46bd723db520e6118073f9e843f1d87a9e47b
- tests/test_cubic_squares.py: e7221490e3db5a1eb264f1f2680ddf779d80680c
- special_orbits.py: 6bc46bfb943b80ae90692176a7a397a23d94e81b
- tests/test_special_orbits.py: 9dab3211196c01874484da83f99dcf2103a3393e

The earlier files were reproduced from their GitHub contents and
verified by blob hash. Independent mathematical review and literature
priority verification remain outstanding.

## Next steps

Do not count special-fiber coverage as generic algebraicity. The exact
generic constructed rank remains 810/1170. The t^6=125/27 result
concerns the persistent subspace only; extra rational Hodge classes
may exist at that special parameter.

Search for relative algebraic cycles realizing the rational type-C
projection, or algebraic correspondences over the monodromy cover.
Do not attempt to deform the full individual stage-14 classes along
the Dwork pencil, since their Hodge loci fail the first-order test.
No general Hodge conjecture proof or priority claim.
