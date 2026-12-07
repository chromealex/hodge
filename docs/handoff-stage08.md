# HODGE — handoff, stages 07–08

## Delivered

- Exact rank-two period equation for the representative type-C block,
  derived by Fermat residue reduction and cancellation of the six-step
  recurrence.
- Explicit radical solutions and the six-sheeted genus-four cover
  uv=t^2, u^3+v^3=2, with deck group S3 and discriminant 108(t^6-1).
- Exact nodal coordinate-pair hyperplane analysis: 216 ordinary nodes,
  204 independent degree-seven evaluation characters and defect 12.
- Saturation of the twelve-dimensional primitive image of each nodal
  pair section by the existing pair surfaces and their symmetries.
  No type-C character occurs in this image.

Source and tests through ba2d2f087e59213697a7b67f7663105410ca539a.
Mathematical notes in 296e5c40b10bfd9f0c927fded9b2d68ba1f352b3.

## Verification

Python 3.13.5, SymPy 1.14.0, isolated local workspace. Executed:

    python periods.py
    python -m unittest discover -s tests -v

All six new tests passed in 0.336 seconds (zero failures).
The 15 previous-stage tests were not rerun in this isolated workspace.
The test command therefore ran only tests/test_periods.py.

The recurrence was checked symbolically and with exact coefficients
through order 120; both radical solutions were verified by polynomial
reduction. The nodal certificate reported 216 nodes, rank 204,
defect 12, 12 pair-orbit characters and zero intersection with type C.
The Hessian determinant was 559872. This is computational evidence
for the finite calculations, not a proof-assistant verification of
the geometric arguments.

The source and test files read back from GitHub match their tested
Git blob hashes:

- periods.py: 1afa881ae16d161908bbfb6c260070343bba823e
- tests/test_periods.py: ee317ee4d57819163203e4dfd75a7daea34f276a

Remote CI was not run. Independent mathematical review and literature
priority verification remain outstanding.

## Remaining research

The 360 type-C classes still lack explicit algebraic representatives
on the deformed fibers. Constructive coverage remains 810/1170.
Trivialization of monodromy is not an algebraic cycle construction.
The nodal obstruction does not cover non-nodal coordinate-pair
hyperplanes, hyperplanes involving three or more coordinates, or
general surfaces.

Next: investigate the non-nodal sections with alpha^6=-1 and t != 0,
whose projection gives a double cover of P^3 branched over the Fermat
sextic surface and the coordinate planes. Alternatively, seek a
relative cycle on the explicit six-sheeted parameter cover and
certify its type-C projections at the Fermat point.
