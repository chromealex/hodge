# HODGE — handoff, stages 17–18

## Delivered

- Exact rational character projector for the 180 type-C blocks:
  denominator 216, 936 nonzero coefficients, 360-dimensional image.
- Rank-four rational target projector for a conjugate pair of
  rank-two complex blocks. Kernel subgroup order 216.
- Conditional one-seed criterion: the monodromy irreducibility and
  coordinate permutation orbit imply that one relative algebraic
  cycle with nonzero type-C projection suffices for all 360 directions.
- Explicit torus quotient by the kernel and simultaneous transposition,
  of generic degree 432, with quartic equation defining a genus-one
  fibration over a three-dimensional torus.
- Exclusion of surfaces projecting to curves in this model, relying on
  the stage-10 pair-section exclusion at the split locus.
- Literature note on the distinction between absolute Hodge classes,
  hypergeometric correspondence hypotheses and algebraicity.

Base: d20dca8470d4d60ffc11540857ae25414a694d63.
Source and tests through a86af6874afaab5dbb8ca247fecc82225b966f37.
Mathematical notes: 7f6c3784aa3323b27ca38057a83c3ae516fc4042.

## Verification

Python 3.13.5, SymPy 1.14.0, isolated local workspace:

    python projectors.py
    python -m unittest discover -s tests -v

The first implementation run detected an incorrect sign in the
split-locus pairing identity; this was corrected before publication.
Both final commands exited zero. All seven new tests passed in
1.637 seconds. The workspace contained only the new source and tests;
the previous 42 tests were not rerun.

Exact checks include the Fourier value of both projectors at all
1296 characters, the type-C rank and kernel order, a six-element
matrix group and symbolic Laurent-field quotient identities.
The tests do not independently prove the geometric monodromy
identification or the geometric exclusion of vertical surfaces;
those arguments are in the notes and depend on earlier stages.

The tested source and test files match the GitHub readback hashes:

- projectors.py: 9c3d4bea692c301520a35ce5681cf88bbdc33c31
- tests/test_projectors.py: d62a143877f09561c753c93da7ab8228557ae89c

Remote CI and independent mathematical review were not performed.
Terasoma's theorem was inspected as a possible route, not applied;
its geometric hypotheses and the algebraicity of the Fermat factor
still require verification.

## Next steps

Seek a surface with two-dimensional base image in the explicit
elliptic quotient (a multisection over a divisor), compute its
lifted class and certify a nonzero projection on the target
rational pair for a generic parameter. A geometric generic
cycle is enough by the one-seed criterion. Alternatively,
develop and verify an algebraic hypergeometric correspondence.

Generic constructive coverage remains 810/1170. No new generic
type-C algebraic class was constructed in this stage. No general
Hodge conjecture proof or novelty claim.
