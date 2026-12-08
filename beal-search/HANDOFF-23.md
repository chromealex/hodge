# HANDOFF-23 — dual Jacobian isogeny

## Delivered
- PROOF-23.md: identification of the pointed cusp-cover torsor
  with the pullback of the dual of J->J/D (up to an invertible
  scalar on the kernel); exact criterion for zero evaluation;
  good-prime local quotient formulas, finite flat calculation at
  7, and resulting ambient E_S dimensions.
- proof-isogeny23.mjs: exact finite matrix audit.
- results/isogeny23.json: actual executed audit, including each
  of the good-place dimension pairs and distributions.

## Actual verification
JavaScript function executed in the tool environment on the
Stage 15 and 22 certificate data. 135 partitions, 810 generic
matrix/formula comparisons, 665 good primes per target and
3990 specialized dimension comparisons passed. At seven the
forward dimensions are 1,1,3; dual local dimensions are 12,12,12;
E_S after the seven-local condition has dimensions 8,9,9.
No fresh factorization, PARI run, global Selmer calculation or
Mordell-Weil rank computation; Node CLI wrapper not executed here.
The arithmetic proof uses standard duality, good reduction of
full-level modular curves, Lang's theorem, unramified formal
logarithms, finite flat Kummer theory and local Euler characteristic.
All Beal candidates already have zero evaluation, so this new
local result does not itself exclude any of the four global cases.
Search files and Mac checkpoint directories were not modified.

## Reproduction
From beal-search/:
```sh
node proof-isogeny23.mjs /tmp/isogeny23.json
cmp /tmp/isogeny23.json results/isogeny23.json
```

## Next
Find a usable Q-defined abelian quotient or obtain actual
Mordell-Weil/rank information for the twisted Jacobians. Do not
confuse a zero isogeny class with a zero Jacobian point or a
complete rational-point classification. All four global
target/twist pairs remain open.
