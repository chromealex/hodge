# HODGE — handoff, stages 09–10

## Delivered

- Classification of all coordinate-pair hyperplane sections for nonzero
  smooth Dwork parameter: smooth, 216-node plus/minus, or isolated vertex.
- Explicit finite flat degree-48 cover of the torus open subset of the
  isolated-vertex section by an open subset of a smooth Fermat threefold
  of degree 12.
- Chow localization and finite-flat push-pull argument proving that
  every surface in the isolated-vertex section has ambient cohomology class.
- Combined with the stage-08 nodal argument, exclusion of every
  hyperplane involving at most two coordinates as a source of type C
  for t != 0 and t^6 != 1.

Source and tests through 2ba94bc15479caea5479e0c592ad8b175343d8bd.
Mathematical notes: f772af935c4b4bbe74c049e6abe5fbcc71d28171.

## Verification

Executed in an isolated Python environment using SymPy 1.14.0:

    python3 sections.py
    python3 -m unittest discover -s tests -v

Both commands exited zero. Six new tests passed in 0.075 seconds.
The test workspace contained only tests/test_sections.py; the previous
21 tests were not rerun. An unrelated environment startup warning did
not affect either exit status or the test results.

The certificate verifies the singularity identities and homogeneous
cover identity, monic extension degrees (2,2,2,6) with product 48,
and the independent nodal character count: 204 observed, 12 missing,
99 type-C restrictions, intersection zero.

GitHub source/test blob hashes matched the locally tested contents:
- sections.py: b76bc3001ed03f78012d6fd228b3f53eea2a5abb
- tests/test_sections.py: b9ce8c226a312782f01353d3dbbf03072d641caa

The Chow argument is a written mathematical proof relying on standard
theorems, not a proof-assistant certificate. The nodal exclusion depends
on the prior stage-08 geometric argument, not only the finite character
crosscheck. No independent mathematical review or remote CI was run.

## Next steps

Constructive coverage on deformed fibers remains 810/1170; the
360 type-C directions are not yet represented by algebraic families.
Do not count exclusions as new algebraic directions.

Investigate hyperplanes involving three or more coordinates and
nonlinear surface equations. Search for relative cycles over the
degree-six monodromy cover. Certify containment, dimensions, flatness,
and nonzero projections before claiming new coverage.

The argument does not apply to the special Fermat fiber t=0.
No proof of the general Hodge conjecture or priority claim.
