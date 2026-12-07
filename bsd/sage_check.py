# Optional independent comparison; run with sage -python bsd/sage_check.py.
# Analytic rank from PARI is numerical, not a proof certificate.
from sage.all import EllipticCurve, QQ
for n, expected in [(1, 0), (5, 1), (6, 1), (17, 0), (34, 2), (41, 2)]:
    E = EllipticCurve(QQ, [0, 0, 0, -n*n, 0])
    rank = E.rank(proof=True)
    analytic, derivative = E.analytic_rank(algorithm="pari", leading_coefficient=True)
    print(n, "conductor", E.conductor(), "root", E.root_number(), "rank", rank,
          "numerical analytic rank", analytic, "first nonzero derivative (PARI)", derivative)
    assert rank == expected
    assert analytic == expected
