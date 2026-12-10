# HEAT-051 — exact residue of the tame derivative DΘ_q (E34) and the sign law

Theory: [../theory-heat-theta-derivative-reciprocity.md](../theory-heat-theta-derivative-reciprocity.md).

Requirements: python3 with mpmath, sympy, numpy; node.

- `dtheta.py p q` — residue of D̂_q, V_q mod p (exact, via Lagrange resolvents), quaternion S_q mod p, N_q. JSON.
- `jq.mjs` — j_q (HEAT-033/036 pairing code), `PAIRS='[[5,41]]' node jq.mjs`; `FLIPB=1` uses the root q−b.
- `gen.py PMAX QPER QMAX` — admissible pairs; `batch.py pairs.json out.json` — 4 processes; `cmp.py trows.json jrows.json` — checks (I), Ṽ ∈ F_p, Ṽ ≡ ±j; `sgn.py batch.log` — sign vs (q/17) (needs the batch log).
- Data: pairs.json/trows.json/jrows.json (108 pairs, p ≤ 97), pairs2/trows2/jrows2 (204 pairs, p ≤ 31, q ≤ 7937), pairsF/trowsF/jrowsF (30 pairs with b → q−b).

Runtime: batch 1 ~35 min, batch 2 ~25 min on 4 cores (cloud).
