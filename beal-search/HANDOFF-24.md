# HANDOFF-24 — rational Jacobian factors

## Delivered
- PROOF-24.md: G-equivariant cellular homology character, exact
  projector Z/26 for B (dimension 14), two complementary
  projectors W/91 for C (dimension 36), arithmetic descent
  of the sums and rank inequalities through quotient Jacobians.
- proof-factor24.mjs: exact finite group algebra audit.
- results/factor24.json: executed audit output.

## Actual verification
JavaScript audit executed in the tool environment. PSL group
order 1092, H1 dimension 100, fourteen unipotent subgroups,
traces up to fourth power, both normalizer orbit counts 91
and 78, both projector-square trace identities zero and
cross traces zero. Quotient genera 2,8,3,8,3 and contributions
to B/C checked. The Node CLI wrapper was not executed here.
No actual numerical Mordell-Weil rank or rank upper bound,
Jacobian equations for the larger quotient fields, Selmer
calculation, or point completeness result. No new exclusion
of any target/twist pair. Search engine and checkpoints unchanged.

## Reproduction
From beal-search/:
```sh
node proof-factor24.mjs /tmp/factor24.json
cmp /tmp/factor24.json results/factor24.json
```

## Next
Try to prove rank Jac(Y)(K) <= 13 for each of the degree-14
genus-two twists (or directly bound rank B(Q)). This would
supply an annihilating differential for the genus-50 curve,
not automatically classify its rational points. Do not
reuse a rank result for the untwisted classical modular
curve as if it were a rank result for these arithmetic twists.
