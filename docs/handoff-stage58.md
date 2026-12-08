# HODGE — handoff, stages 57–58

Base: 20a3a9f589d28f7966a1dfed5f9caa3e6eb8c68f.
Source: 2cac8b734e127fa200236a128604bb0c75286adb.
Tests: e834fa84d5bbdbe452f8f0de7c13d5938186c01d.
Mathematical notes: 233e9e1d2f71ab76499d3c403b99c0aa5fae4cee.

## Delivered

- Exact Yifan Yang fourth-order scalar operator for the sextic invariant fifth-order hypergeometric equation, identified with the known AESZ 95 case. The six gauged exterior products satisfy the full fifth-order equation by a symbolic differential-module identity, and the rank-five minor at x=1/2 is -247/18.
- Exact quadratic pullback x=-4r/(1-r)^2 and gauge (1+r)/(1-r)^2 to the Hadamard product of two Legendrian Gauss periods. A polynomial tensor-recurrence identity verifies the Hadamard recurrence at all orders n>=7 with the first seven orders checked separately. Both special z values give reciprocal quadratic parameters over Q(sqrt(33)) and Q(sqrt(10)); these are parameter fields, not Hodge endomorphism fields.
- Two explicit elliptic curves with exact differential certificates for their Gauss Picard–Fuchs equations. Their parabolic tensor cohomology on a four-punctured projective line has rank four, with local fixed dimensions (2,0,0,2). The notes give a weight-three pure variation and a contour-period identification with the full irreducible scalar spin system.
- Candidate rational VHS comparison: on the common quadratic cover the primitive exterior square, Tate twisted by one, of this parabolic weight-three variation is isomorphic to the Dwork invariant weight-four variation. The proof uses the earlier irreducible monodromy, exact scalar comparison, rational intertwiner descent and the theorem of the fixed part for a one-dimensional rational weight-zero Hom space. The analytic and Hodge-theoretic steps need independent mathematical review.
- This is not a motivated or algebraic correspondence, and no arithmetic compatibility of the rational VHS isomorphism is established. The two special-fiber ordinary Hodge endomorphism cases remain unexcluded. No new rational Hodge rank or proof of the general Hodge conjecture. The independent scalar route reproduces known methods; no priority claim. The original Patrikis PDF remained inaccessible, but the primary Almkvist–van Straten–Zudilin article and Doran–Malmendier table were inspected.

## Verification

Python 3.13.5, SymPy 1.14.0. In an isolated local workspace with the prior stage-54 and stage-56 code:

    python3 spin_operator.py
    python3 -m unittest discover -s tests -v

Standalone certificate completed successfully. The combined available suite of 15 tests (five new and ten regression tests) passed in 15.971 seconds, exit code zero. The initial symbolic recurrence implementation exceeded a 20-second execution limit; replacing repeated rational-function cancellation by a common denominator and polynomial matrix products resolved it. Tests check the full wedge operator, independent infinitesimal wedge identity, pullback and cover identities, all-order Hadamard recurrence and first 51 coefficients, both Gauss pullbacks, and elliptic model identities and local tensor fixed dimensions.

Verified local and remote Git blobs:

- spin_operator.py: 553d2b7b0887d7b4c929d2eadac060513e898657
- tests/test_spin_operator.py: 4819174a3ea44a20d33f791da38ec543354bc0d5

The four previous spin source/test blobs used in regression also match the earlier handoffs. No complete historical suite or remote CI run. The computations verify finite linear algebra and all-order rational identities, not the general parabolic purity or fixed-part theorems or the whole proposed Hodge comparison.

## Next steps

Independently audit the relative parabolic VHS construction, period-class local restrictions, and rational fixed-part argument. With that comparison justified, study the ordinary Hodge endomorphisms of the explicit parabolic weight-three object. In the split case the lower-level rank-two summand would be an elliptic Hodge structure with a Tate twist; its inclusion is not automatically motivated. The real quadratic case also remains open. Seek a genuine correspondence or a theorem on absoluteness of these particular Hodge morphisms rather than inferring it from geometric origin. No new total rank bound is claimed.
