# HODGE — handoff, stages 13–14

## Delivered

- Exhaustive binary cubic-square coefficient classification for nonzero
  hyperplane coefficients a,b: four normalized rows and two possible
  smooth values t^6=1331/8,125/27.
- Explicit complete-intersection surfaces of degrees (1,2,3) on both
  special fibers, with verified characteristic-zero decompositions
  and a written regular-sequence argument.
- Exact degree-12 Jacobian quotient by weighted monomial relations
  over good reductions F_79 and F_103.
- Nonzero type-C projections in 18 blocks in each reduction and a
  characteristic-zero lifting and symmetry argument proving algebraic
  rank at least 180 within type C on each special fiber.

Source and tests through 1ee05d6c562b237568220d563c97d8a2e41f3238.
Mathematical notes: a7d866ec9536b58675af4a18cd32373a523da464.

## Verification

Python 3.13.5, SymPy 1.14.0, isolated local workspace:

    python3 cubic_squares.py
    python3 -m unittest discover -s tests -v

Both commands exited zero. Five new tests passed in 0.992 s.
The workspace contained only the new tests; the previous 32 tests
were not rerun. An unrelated spreadsheet-runtime startup warning
did not affect execution or exit status.

The CLI reports four exact square identities; Jacobian quotient
dimension 1751 in both reductions; 36 nonzero type-C coordinates
in 18 blocks, with witness coefficients 24 mod 79 and 34 mod 103;
special-fiber orbit rank lower bound 180. GitHub readback matched
the tested source/test Git blob hashes:

- cubic_squares.py: e6e46bd723db520e6118073f9e843f1d87a9e47b
- tests/test_cubic_squares.py: e7221490e3db5a1eb264f1f2680ddf779d80680c

The modular certificates are exact finite algebra computations.
The classification, complete-intersection formula, good-reduction
lifting, and rational projector arguments are supplied in the
mathematical notes and are not independently reviewed or formalized.
No remote CI was run. No priority claim is made.

## Remaining research

The 180 lower bound is for each of the two special fibers
separately. Do not add these ranks to one another or to generic
coverage. The exact special-fiber rank may exceed the certified
lower bound. The cubic-square ansatz cannot dominate the
parameter line. Generic constructive coverage remains 810/1170.

Next: investigate nonlinear relative cycle equations or algebraic
correspondences over the type-C monodromy cover, and certify
nonzero projections of actual families. Special-fiber algebraicity
does not by itself prove variational algebraicity. No general
Hodge conjecture proof is claimed.
