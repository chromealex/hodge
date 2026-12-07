# BSD Stage 29 — explicit 4-cover fibers for the remaining rational classes

The user's Mac reproduced Stages 27–28, including the complete bounded quartic search, with PASS. There are 66 remaining curves in the 440-curve target census, 62 with one known independent point and four with none. Stage 29 uses the already established 2-cover tangent-ratio construction of Stage 10, not a new general 4-descent algorithm.

## Missing classes and exact cover construction

The positive Kummer space has eight elements and includes the positive rational 2-torsion class. Starting with the span of the known rational points and this torsion class, select independent positive Selmer triples until the span has size eight. This only selects classes in the abstract Selmer group; it does not assert rational solubility. For each candidate construct all three primitive tangent forms L_i using rational contacts on the respective diagonal conics. Contact search is bounded through 2048, with an exact sum-of-two-squares fallback for A²−p B²=p T²: if p=u²+v², the contact is (A,B,T)=(p,u,v). The three previously unresolved prime cases have p>8192, outside the rectangular bound on A. The fallback removes that artificial restriction. Any other failure remains unresolved. Then construct the function-field models with equations Z²L_2=aL_0 and W²L_2=bL_1 over the original intersection of two quadrics. As justified in Stage 10, their normalizations are 4-coverings. The construction follows the tangent divisor method; compare Fisher, Higher descents on an elliptic curve with a rational 2-torsion point, https://arxiv.org/abs/1509.03234, section 7.

Stage 10 computes local tangent-ratio images with the full local cardinality check, and Stage 13 independently checks root precision, tangent coefficients, real interval signs and local square classes. This stage reuses both, without assuming that any locally soluble model has a global point. Every retained class has sixteen distinct supported twist pairs (a,b), as expected for a fiber of the surjective 4-Selmer to 2-Selmer map in these cases. We count the explicit twist models, not pairwise distinct isomorphism classes of curves. A failed bounded contact or local sample search is not an obstruction certificate.

The stored reports deduplicate repeated place witnesses; all model pairs are verified independently after unpacking. Good-place solubility uses the same smooth proper etale cover argument as Stage 10. Controls E_17 (no 4-lift) and E_41 (sixteen locally soluble twists over the selected class) are rechecked.

## Executed summary
{
  "targets": 66,
  "missingPureClasses": 70,
  "attemptedClasses": 70,
  "missingContacts": 0,
  "localSearchFailures": 0,
  "emptySupportedFibers": 0,
  "coveredClasses": 70,
  "completeCurves": 66,
  "unresolvedCurves": [],
  "locallySolubleTwistModels": 1120
}

No rational points on the new 4-cover models were found in this stage. These are explicit function-field equations, not minimized degree-four models in P³. This is the input needed for constructing and reducing smaller models in the next stage. No general rank-two converse or new rank-two proof is claimed here.

Run:
```sh
node bsd/four-target-run.mjs
node bsd/four-target-run.mjs --recompute
```

All stored local witnesses and the full bounded construction were checked in JavaScript before commit; independent Node replay on Mac pending.