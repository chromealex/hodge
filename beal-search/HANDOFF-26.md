# HANDOFF-26 — independent local work while the Mac BNF runs

## Delivered
- PROOF-26.md: explicit descent function via the conic quotient,
  pairing justification and degree-two resultant implementation;
  exact local dimension targets for 864b1 from the user Mac data.
- results/local26-mac.json: structured transcription of the partial
  Mac field data (bnfinit still running, no class group).
- proof-local26.mjs and results/local26.json: actual executed
  finite audit.

## Verification
JavaScript audit executed on the Stage 16 order data and Mac
decomposition record. Discriminant factors 2^84*3^60*13^54;
M has 5 places at 2, 4 at 3, with 2 and 4 split in L/M.
Local ambient/image dimensions 4/2 at 2, 36/18 at 3.
25 parameter choices, 16388 direct formula comparisons,
16423 alternate chart comparisons, 16463 inverse checks,
5713 split and 15324 oriented nonsplit degree-two divisor
tests passed. The Node CLI wrapper was not independently
executed here. The local arithmetic from the Mac was not
rerun; no bnfinit result reported. The finite-field tests do
not compute p-adic local image bases.

## Reproduction
From beal-search/:
```sh
node proof-local26.mjs /tmp/local26.json
cmp /tmp/local26.json results/local26.json
```

## Next
Do not restart the currently running Mac BNF merely to run
this stage. Compute the local multiplicative coordinates and
evaluate certified local divisors using the new resultant
formula. Stop at the proved local dimensions 2 and 4,7,7
for 864b1's four nonzero local images, then intersect with
global S-class data when available. Rank and Selmer bounds
remain unproved. No search or checkpoint changes.
