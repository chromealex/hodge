# HANDOFF-40 — fixed norm-family saturation

## Delivered

- PROOF-40.md: exact divisor-support lemma for the universal
  conic, two-dimensional norm-one family modulo cubes, and
  its specialized ordinary obstruction ranks (1,1,0).
- verify40.mjs and results/universal40.json: executed exact
  symbolic arithmetic, irreducibility and combination audit.

## Reproduce

From beal-search/:
```sh
node verify40.mjs > /tmp/universal40.json
cmp /tmp/universal40.json results/universal40.json
```

The audit function was executed on fetched inputs, not the
Node CLI wrapper separately. Two exact norm identities,
56 monic factor tests over F_7 and 27 coefficient
combinations passed. No independent new local arithmetic
or BNF run.

## Next

Do not enlarge the bounded search over functions with zeros
and poles confined to the same fixed universal divisor set:
the rank limit is proved. Obtain the actual class-group
result from the user's running BNF and explore supported
global units or principal ideal cubes outside this family.
The sufficient rank criterion is still r0>=9+c. No numerical
Selmer bound or new global exclusion. Current Mac computation
and search checkpoints untouched.
