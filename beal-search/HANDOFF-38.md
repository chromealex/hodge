# HANDOFF-38 — ordinary-class reduction

## Delivered

- PROOF-38.md: exact ordinary-support Selmer decomposition;
  uniform sufficient rank criterion r0>=9+c; equality in
  the valuation term for 864c1.
- verify38.mjs and results/relative38.json: executed exact
  finite audit of all nine triadic local matrices, including
  explicit zero-valuation basis vectors.
- export38.gp: proposed ordinary-unit and optional principal
  ideal cube exporter; not runtime-tested.

## Verification

The JS audit function was executed on fetched committed data.
It enumerated 17685 local vectors and independently checked
the computed zero-valuation spans and valuation projections.
For all three models: dim V0=32, dim W0=17, dim V0/W0=15.
Reference valuations nonzero only for 864c1. The Node wrapper
itself was not executed separately. No new local field
computation or actual global unit/class computation.

## Reproduce

From beal-search/:
```sh
node verify38.mjs > /tmp/relative38.json
cmp /tmp/relative38.json results/relative38.json
```

## GP workflow (proposed, untested)

Same options and completed BNF checkpoint naming as
export37.gp. Use mode 0 preflight first. In a compatible
checkpoint directory mode 2 can export ordinary units,
and optionally ideal cube candidates (beal_ideals=1).
If the BNF lacks unit data, beal_units=0 can attempt just
the compact ideal cube candidates. Mode 3 certifies the
class-group quotient; mode 4 computes a new class-only BNF.
Mode 1 requests exact BNF and immediately saves it before
export. Do not start a duplicate heavy job just for this
stage. Do not append a second BNF checkpoint to the same file.
The current Mac job remains untouched.

After a complete, verified ordinary-support export in the
original field:
```sh
python3 convert36.py 864b1 /path/to/complete-export.log /tmp/products38.json
python3 localize36.py 864b1 /tmp/products38.json --out /tmp/obstructions38.json
```
For alternative fields use transfer37.py instead. The
ordinary-product rank in the existing quotient V/W equals
its rank in V0/W0, because V0/W0 injects into V/W.
Do not apply the new threshold to a general S-unit export
without verifying zero valuations at all finite places.

## Next

Obtain the running BNF outcome and certify an upper bound
c on the ordinary relative class 3-rank (an upper bound on
the ordinary absolute 3-rank of L or L' suffices).
Get ordinary units and/or principal cube candidates with
verified support, then aim at rank r0>=9+c. No actual
positive obstruction rank or numerical upper rank bound
has yet been obtained. All four global cases remain open.
