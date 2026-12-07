# BSD Stage 42 — audited two-cover inputs and genuine 8-descent backend

Stage 17 established the abstract finite 2-power Selmer tower for this subfamily, under the cited published corank and parity theorems. In particular its abstract 8-Selmer group has order 256. Finite Selmer cardinalities alone cannot distinguish Mordell-Weil rank two from a divisible contribution to Sha. The aim of higher descent now is explicit rational-point discovery, not another abstract group-size inference.

## Executed independent input audit

For each remaining rank-one target, recompute its exact Kummer/Monsky rank certificate, verify the Stage 26 analytic rank entry, enumerate the positive Selmer classes and choose the Stage 29 class outside the span of the known rational point and positive torsion. Replay all 16 stored twist-local certificates with the earlier exact p-adic root and tangent verifier. For each of those local samples and every positive Selmer class evaluate the ordinary Cassels pairing by the primitive tangent Hilbert symbol formula, using the existing exact Hilbert-symbol code. The real contribution is zero because the second class is positive, and the good-place contributions vanish as in Stage 09. Every global pairing computed is zero. This verifies the missing-class row of the ordinary pairing; the known rational-point row is in its radical by the pairing theorem. Counts of twist models do not assert pairwise distinct isomorphism classes.

Parametrize all three conics of each selected 2-cover, calculate the resulting binary quartic, and reduce it using the verified invariant transforms. Check nonzero discriminant, J=0 and the rational fourth-power ratio 27I/n^2, so the Jacobian y^2=x^3-27I*x-27J is isomorphic over Q to E_n. The local solubility of these inputs follows from the original verified 2-cover. Select the least coefficient-height model for a fresh backend. A positive control maps an existing E_41 point through every source chart; a separate importer control replays the known independent E_7747 point and rejects invalid records.

## Actual higher-descent backend

The generated Magma program uses a genuine 2-cover (not one of the projected norm pencils). It computes FourDescent, CasselsTatePairing on two- and four-coverings, and EightDescent with all local checks enabled, then searches the degree-eight curves and maps points back to E. It checks the missing Kummer coset before emitting candidate coordinates. Default Magma class-group rigor is retained; --grh is an optional faster discovery mode and makes only the class-group-dependent backend assertions conditional. Regardless of mode, a positive point and its independence are rechecked with exact repository arithmetic, so an imported rank certificate needs no GRH assumption.

References: T. Fisher, Higher descents on an elliptic curve with a rational 2-torsion point, https://arxiv.org/abs/1509.03234; Magma handbook, https://docs.magma-maths.org/v2.30-1/ArithmeticGeometry/EllipticCurvesOverQAndNumberFields/mordell-weil.html.

## Executed summary

```json
{
  "targets": 6,
  "missingCosetRepresentatives": 6,
  "verifiedLocalFourCoverTwists": 96,
  "casselsPairingEvaluations": 768,
  "nonzeroCasselsPairings": 0,
  "verifiedTwoCoverQuartics": 18,
  "magmaJobsPrepared": 6,
  "eightCoveringsComputed": 0,
  "newRankTwo": 0,
  "rankOneOnly": 6
}
```

Control: {"chart":{"n":41,"charts":3,"point":["841","1","24360"],"rank":1},"import":{"n":7747,"rank":2,"duplicateRejectedAsDependent":true,"invalidRejected":true}}. All audit inputs and controls ran using the pinned JS implementations. Magma is not installed in the current execution environment. The emitted Magma source is based on the documented intrinsics and has NOT been executed or syntax-validated by Magma. No actual 8-coverings or new rank-two cases have been computed in this stage. Backend errors, missing output and empty searches are not insolvability certificates. No new higher-pairing results are claimed.

## Mac replay and search

```sh
node bsd/eight-descent-run.mjs
mkdir -p /tmp/bsd-stage42
for n in 3593 4481 5602 9281 9377 9442; do
  node bsd/eight-descent-run.mjs --emit-magma "$n" > "/tmp/bsd-stage42/$n.m"
  magma -b "/tmp/bsd-stage42/$n.m" | tee "/tmp/bsd-stage42/$n.log"
done
cat /tmp/bsd-stage42/*.log > /tmp/bsd-stage42/combined.log
node bsd/eight-descent-run.mjs --import /tmp/bsd-stage42/combined.log /tmp/bsd-stage42/verified.json
```

Magma requires a separate installation/license. Each job is independent; no claims about runtime or eventual discovery are made. To vary limits pass --four=1000000 or --eight=1000000000 to the emitter. Import accepts only exact point markers, verifies every point and rank increase, and does not infer a rank from backend status messages.

The six remaining curves retain rank bounds 1 <= r <= 2 and prior analytic rank two certificates. No general BSD proof is claimed.
