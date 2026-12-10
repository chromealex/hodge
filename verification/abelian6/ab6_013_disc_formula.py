"""AB6-013: closed formula for the Weil discriminant of new parts of cyclic covers.
Claim: (A,K) split  <=>  N_{F/Q}(P_a) in N_{K/Q}(K^*),  P_a = prod_i (1 - zeta_n^{a_i}),  F = Q(zeta_n)^+ (= Q if L=K).
Checks the claim against the det_K H computed (Kita-Yoshida + topology) for all families in
ab6_010_output.txt (4 points, L sextic) and ab6_012_enum8_output.txt (8 points, L = K); also checks P_a > 0 per
embedding sign rule and the corollaries (Schoen-simple => split; n=6: non-split <=> #(a_i = 3) odd)."""
import re, sys
from math import gcd
import sympy as sp
sys.path.insert(0, '.')
from ab6_012_kita_yoshida_N import is_norm
KSUB = {7: [1, 2, 4], 14: [1, 9, 11], 9: [1, 4, 7], 18: [1, 7, 13], 3: [1], 4: [1], 6: [1]}
DISC = {7: -7, 14: -7, 9: -3, 18: -3, 3: -3, 6: -3, 4: -1}
def NFP(n, a):
    z = sp.exp(2 * sp.pi * sp.I / n)
    val = 1
    for j in KSUB[n]:
        val *= sp.prod([1 - z**(j * x) for x in a])
    v = complex(sp.N(val, 50))
    assert abs(v.imag) < 1e-30
    r = sp.nsimplify(round(v.real, 20), rational=True)
    assert abs(float(r) - v.real) < 1e-12
    return r
def simple(a, n):
    from collections import Counter
    c = Counter(x % n for x in a)
    return all((c[x] % 2 == 0) if (2 * x) % n == 0 else c[x] == c[(-x) % n] for x in c)
rows = []
for fn in ('ab6_010_output.txt', 'ab6_012_enum8_output.txt'):
    for line in open(fn):
        m = re.match(r'\s*n=\s*(\d+) a=\(([\d, ]+)\).*?(NON-SPLIT|SPLIT)', line) or \
            re.match(r'(\d+) \(([\d, ]+)\).*?(NON-SPLIT|SPLIT)', line)
        if m: rows.append((int(m.group(1)), tuple(map(int, m.group(2).split(','))), m.group(3)))
ok = 0
for n, a, cls in rows:
    P = NFP(n, a)
    pred = 'SPLIT' if is_norm(P, DISC[n]) else 'NON-SPLIT'
    assert P > 0, (n, a, P)
    assert pred == cls, (n, a, P, pred, cls)
    if simple(a, n): assert pred == 'SPLIT'
    if n == 6: assert (pred == 'NON-SPLIT') == (a.count(3) % 2 == 1)
    ok += 1
    print(f'n={n:2d} a={a}  N_F(P)={P} = {sp.factorint(P)}  predicted {pred}  computed {cls}')
print(f'formula matches {ok}/{len(rows)} families')
