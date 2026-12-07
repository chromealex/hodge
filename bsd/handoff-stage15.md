# BSD Stage 15 — exhaustive 8-descent queue and fail-closed output audit

Stage 14 identifies 16 rank-zero controls with pure Selmer dimension 2, trivial Cassels pairing, proved #Sha[4]=16 and analytic Sha order 16. The exact full 2-primary order still needs an independent upper bound. This stage prepares both basis quartics for every target plus both basis quartics of E_17 (no 4-lift) and E_41 (rank 2, must have an 8-lift). Total 36 quartics. Recheck all Jacobian invariants and the degree before exporting.

## What an actual exhaustive 8-descent proves
At rank zero with finite Sha, its perfect alternating Cassels–Tate pairing and two-dimensional Sha[2] imply Sha[2^infty] is C_(2^e) x C_(2^e). Stage 14 gives e>=2. If e>=3 then every nonzero class of Sha[2] lies in 4 Sha[8], and the corresponding 2-Selmer class lifts from Sel_8: a lift of the Sha class can be adjusted by a rational Kummer class, since E(Q)/8E(Q) maps onto E(Q)/2E(Q). Conversely a nonzero class lifting from Sel_8 has a Sha lift of order 8. Therefore failure to lift either basis class to Sel_8 proves e=2. If both lift, the 2-primary order is >=64, inconsistent with the Stage 14 analytic prediction; review every premise and backend computation before treating it as a discrepancy. One lifts and one does not is inconsistent with the established finite symplectic structure.

The Magma handbook documents FourDescent on quartics and exhaustive EightDescent on its four-cover output. The driver uses provable class-group bounds, does not remove torsion or generators, does not ignore real solubility, does not skip bad primes, and does not stop at found points. Source: https://docs.magma-maths.org/v2.30-1/ArithmeticGeometry/EllipticCurvesOverQAndNumberFields/mordell-weil.html (FourDescent, EightDescent); T. Fisher, Higher descents, https://www.dpmms.cam.ac.uk/~taf1000/papers/higherdesc.pdf.

## Run
```sh
node bsd/eight-queue-run.mjs test
node bsd/eight-queue-run.mjs prepare
# Requires separately installed licensed Magma; from repo root:
magma bsd/eight-queue.m > bsd/eight-queue.log
node bsd/eight-queue-run.mjs audit bsd/eight-queue.log
```

The audit rejects missing completion, omitted quartics, missing/duplicate 4-cover child records, unexpected markers, and contradictory controls. It distinguishes exact-order candidates from survival and inconsistent outputs. The log parser is not an independent mathematical verifier of Magma's number-field computations; acceptance is conditional on a genuine, unmodified, successful backend run with the specified proof settings. The fixture tests deliberately include complete zero, surviving, mixed, truncated, duplicated and incomplete cases. They are synthetic tests of the audit, not mathematical 8-descent output.

The actual Magma executable has not been run here. No actual 8-descent result, additional exact Sha order, or general BSD theorem is asserted. The queue generation and parser tests were executed in JavaScript. Independent Mac replay and Magma execution are pending.
