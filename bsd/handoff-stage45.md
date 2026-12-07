# BSD Stage 45 — higher-descent bridge and exact 2-saturation of imported points

## Result and limitations

The five remaining targets are 3593, 4481, 5602, 9377, 9442. There are ten generated Magma jobs (two modes per curve); **zero Magma executions and zero new 8-coverings** in this environment. No new rank-two cases. The census remains 435/440. Neither a general BSD proof nor a proof of rank two for any of the five is claimed.

Magma, Sage and PARI/GP are not installed; network git clone is unavailable in the local container. The core JavaScript functions were executed in an isolated JS runtime with pinned Stage 42–44 data, including all controls below. The Node CLI, filesystem integration and generated Magma syntax have not been independently executed. Backend output is untrusted until exact point verification. An absent END marker is not a negative result; an END marker and reported counts are not independently certified search completeness.

## Independent backend routes

- auto: MordellWeilShaInformation(E : Effort:=2, RankOnly:=false), documented as enabling the higher methods including 8- and 3-descent if needed. It may terminate earlier if sufficient generators are found. Return exact generators as point markers.
- targeted: start from the genuine selected Stage 42 quartic; map two- and four-cover points back to E; evaluate Cassels–Tate pairing on each four-cover and skip a branch with a reported nonzero value, rather than abort the entire job. EightDescent is invoked with all local checks enabled, and its maps are composed with the four-cover map. Backend statuses are never used as rank certificates.

References: Magma Handbook, https://docs.magma-maths.org/v2.30-1/ArithmeticGeometry/EllipticCurvesOverQAndNumberFields/mordell-weil.html (MordellWeilShaInformation, FourDescent, CasselsTatePairing, EightDescent); https://docs.magma-maths.org/AlgebraicGeometry/Schemes/anfs.html (PointSearch).

## Exact recovery of a masked Kummer class

For E_n: y^2=x(x-n)(x+n), use the full rational 2-torsion Kummer map to Q*/Q*^2 squared, with the usual special values at torsion points. The existing certificate provides a rank lower bound from linear independence modulo 2E(Q) and torsion, not a converse test of linear dependence.

If the imported point R has no new Kummer class, subtract eP (e=0 or 1) and add a rational two-torsion point T so that the resulting D has zero Kummer class. When D is nonzero, x(D), x(D)-n, x(D)+n are rational squares. Choose roots r,s,t with rst=-y(D). Put w=rs+rt+st. Then H=(x(D)+w,-y(D)-(r+s+t)w) is a rational half. The implementation uses only exact reduced fractions and verifies 2H=D by the elliptic group law and the curve equation. Iterate up to eight times by default. A new class certifies a rank increase; a failed bounded attempt certifies no dependence. All accepted witnesses are rechecked with the preexisting repository Monsky/Kummer certificate by the CLI. This is bounded saturation of supplied points, not another Selmer-group computation.

## Executed controls

```json
{
  "control": 9281,
  "priorCertificates": 5,
  "maskedControls": [
    {
      "doublings": 1,
      "halvings": 1,
      "rank": 2
    },
    {
      "doublings": 2,
      "halvings": 2,
      "rank": 2
    },
    {
      "doublings": 3,
      "halvings": 3,
      "rank": 2
    }
  ],
  "mixedPointHalvings": 3,
  "knownCombinationRejected": true,
  "boundedSearchRejected": true,
  "partialLogRecovered": true,
  "duplicateLogDeduplicated": true,
  "invalidLogsRejected": 5,
  "emitterModes": 2
}
```

The positive controls on the already solved E_9281 use its Stage 43 second point Q, then mask it as 2Q, 4Q, 8Q and P+8Q+T. In each case the unmasked class is recovered; doubling identities are exact. These are regression controls, not discoveries. The five prior Kummer rows were recomputed, and their doubling/halving identities tested. Malformed, foreign, off-curve and out-of-order marker streams are rejected. Partial streams can supply a positive witness.

## Mac replay / run

```sh
node bsd/higher-descent-bridge-run.mjs
dir="$(mktemp -d)/jobs"
node bsd/higher-descent-bridge-run.mjs --prepare "$dir"
for n in 3593 4481 5602 9377 9442; do
  magma -b "$dir/$n-auto.m" > "$dir/$n-auto.log" 2>&1 || echo "backend failed: $n"
done
node bsd/higher-descent-bridge-run.mjs --import "$dir"/*-auto.log
```

For targeted jobs repeat using targeted in the filenames. Only logs with a START marker can be imported; inspect failed jobs individually. Logs containing malformed point records are rejected, not silently ignored. A rank-two report is conditional only on the already established upper bound and exact coordinates, not on Magma's rank claims. The optional CLI uses no automatic upload of backend logs. A separate Magma installation/license is required.
