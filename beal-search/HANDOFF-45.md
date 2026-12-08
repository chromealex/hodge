# HANDOFF-45 — explicit elliptic 3-isogeny

## Delivered

- PROOF-45.md: explicit degree-three morphism, conjugate
  composition [-3], norm-kernel Kummer fields and exact
  relative Mordell-Weil isogeny quotient.
- verify45.mjs and results/elliptic45.json: exact symbolic
  verification and actual result.

## Verification

The JS audit function ran in the connector environment:
six polynomial identities and six quadratic-field identities
PASS. The standalone Node wrapper was not separately run.
No new GP/Sage, local arithmetic, class group or Selmer run.

From beal-search/:
```sh
node verify45.mjs > /tmp/elliptic45.json
cmp /tmp/elliptic45.json results/elliptic45.json
```

## Next

The elliptic descent over K' uses the alternative degree-56
field of PROOF-37, but over F it uses degree 168. The exact
relative rank criterion is dim Sel_{phi^kappa}(E'/F)
minus the dimension of the image of the ACTUAL base-point
quotient <=6. Do not subtract a base Selmer dimension without
certifying rational point generation. Investigate whether the
cyclic cubic structure bounds the relative term using base
arithmetic, or continue the existing degree-56 descent with
actual BNF/compact products. No numerical rank upper bound,
new obstruction or global case exclusion. Do not restart the
user's current Mac computation.
