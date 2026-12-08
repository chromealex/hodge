# HANDOFF-21 — geometric Kummer structure

## Delivered
- PROOF-21.md: cusp divisor orders, exact seven-primary Kummer
  rank 12, unramified covering structure and relation to the
  Stage 20 projective power systems; guidance to avoid expanding
  their huge geometric cover.
- proof-kummer21.mjs and results/kummer21.json: finite group,
  representation, divisor and exact arithmetic audit.

## Verification
The audit function was executed in the JavaScript tool environment.
PSL order 1092, 14 lines, 84 cusps, 182 ordered pairs, split Cartan
order 6, 1008 inertia checks, 91 pairwise divisor checks, augmentation
rank 13/nontrivial rank 12, and eta orders -7,0,7: PASS.
Degree 13841287201, genus 678223072850 for each connected
geometric component on the indicated open locus. The standalone
Node CLI wrapper was not executed in this session. The external
mathematical dependency is the standard Newman-Ligozat
eta-quotient criterion and cusp order formula, alongside modular
curve theory and Kummer theory; finite audit is not formal
verification of those theorems. No GP rerun; Stage 20 Mac evidence
unchanged. No new rational-point computation or excluded
target/twist pair. No search-engine or checkpoint changes.

## Reproduction
From beal-search/:
```sh
node proof-kummer21.mjs /tmp/kummer21.json
cmp /tmp/kummer21.json results/kummer21.json
```

## Next
Do not attempt direct rational-point enumeration on a genus
678223072850 cover. Use the cusp 7-torsion submodule and its
arithmetic Galois descent on the genus-50 twists, or combine with
the degree-14 genus-two projection. Need actual arithmetic
descent and effective rational-point completeness. All four
global target/twist pairs are still open.
