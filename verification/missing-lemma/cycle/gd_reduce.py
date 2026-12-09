"""Редукция Гриффитса–Дворка инвариантных мономов на пучке Дворка F = sum x^6 - 6 psi prod x при psi = 5/3 (точно).
Моном x^m (|m| = 6k) с полюсом k+1 -> sum_j c_j eta_j, eta_j = Res(P^j Omega/F^{j+1}) = d^j eta_0/(6^j j!).
Та же рекурсия, что invariant_residue() в invariant_deformations.py (stage 42), но без ограничения на порядок полюса."""
from fractions import Fraction as Fr
from functools import lru_cache
import sys
sys.setrecursionlimit(100000)
PSI = Fr(5, 3)
def is_inv(m): return len({v % 6 for v in m}) == 1 and sum(m) % 6 == 0
@lru_cache(None)
def red(m):
    k = sum(m)//6
    if len(set(m)) == 1: return ((k, Fr(1)),)
    i = max(range(6), key=lambda j: m[j])
    a = tuple(v+1-6*(j == i) for j, v in enumerate(m))
    b = tuple(v-6*(j == i) for j, v in enumerate(m))
    out = {}
    for j, c in red(a): out[j] = out.get(j, 0) + PSI*c
    if m[i] != 5:
        for j, c in red(b): out[j] = out.get(j, 0) + Fr(m[i]-5, 6*k)*c
    return tuple(sorted((j, c) for j, c in out.items() if c))
if __name__ == '__main__':
    print(red((0, 0, 0, 6, 6, 6)))
    print(red((3,)*6))
