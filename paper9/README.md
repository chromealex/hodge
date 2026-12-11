# paper9 — The second layer of the Hodge locus through the Fermat sextic fourfold

Source: `second-layer.tex`. Results: TL-1, TL-4 (verification/top_layers, GAP-20-31.md, ORIGINAL-PROOFS.md),
reviewer verdict in verification/PROOFS-REVIEW.md ("Верхние слои локуса Ходжа").

Reproduce (cloud, ~4 min, needs Singular + numpy):
- `python3 verification/top_layers/gap_d6_proof.py`            (Proposition 3.1, tangent gap)
- `sh verification/top_layers/all_fakes_certificate.sh`        (Theorem 4.4: three charts -> 1, control -> 0, one-factor e=18 -> 0)
- `python3 verification/top_layers/certify_components.py`      (Proposition 5.1)
