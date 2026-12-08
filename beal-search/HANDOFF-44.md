# HANDOFF-44 — elliptic rank reduction

## Delivered

- PROOF-44.md: explicit elliptic quotients, cyclic cubic
  extension, exact trace-zero rank identity and descent
  involution over the original field.
- elliptic44.py: symbolic formulas and exact irreducibility
  witnesses and degree-42 absolute field equations.
- results/stage44-summary.json: actual executed checks and
  full-output/polynomial hashes.

## Reproduce

From beal-search/ with Python and SymPy:

```sh
python3 elliptic44.py --out /tmp/elliptic44.json
shasum -a 256 /tmp/elliptic44.json
python3 elliptic44.py --out /tmp/elliptic44-replay.json
cmp /tmp/elliptic44.json /tmp/elliptic44-replay.json
```

Compare with fullOutputSha256 in the compact summary.
The full JSON includes all three degree-42 polynomial
coefficient lists. Both executions succeeded and matched.
No new GP/Sage rank computation or BNF result.

## Rank target

K'=K(sqrt(13)), H/K cyclic cubic of degree 3, F=H(sqrt(13)).
E/K' is given explicitly in PROOF-44. Exact formula:
rank J(K')=rank E(F)-rank E(K'). A sufficient criterion is
that this difference be <=12. The exact K-rank is the
fixed dimension under the involution of Section 5.
Do not assume it equals half the difference.

## Next

Assess a direct elliptic descent or another exact rank
bound exploiting the cyclic cubic and conjugate 3-isogeny.
This field has degree 84, so no speedup is promised.
Continue the existing degree-56 descent when real BNF
and compact unit data are available. No numerical upper
rank bound or global case exclusion. Do not restart the
current Mac job.
