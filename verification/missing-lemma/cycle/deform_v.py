"""Задача 1: деформация класса v с X_{5/3} в полных модулях секстик (формальный локус Ходжа, порядки 1-3).
F_s = F + sum_m s_m m (m — все 462 монома степени 6). Условия: h_A(s) = <v, Res(A Omega/F_s^2)> = 0 для всех A степени 6,
h_A = sum_k (k+1)(-1)^k <v, Res(A S^k Omega/F^{k+2})>, S = sum s_m m. Ненулевые слагаемые — только инвариантные мономы
(v инвариантен относительно группы Дворка), они сводятся к eta_j (gd_reduce.py), а <v,eta_j> — из v_taylor.py.
<v,eta_0> = <v,eta_1> = 0 (класс Ходжа) кладём точно нулём."""
import itertools, pickle, sys, time
import numpy as np
import mpmath as mp
from fractions import Fraction as Fr
from gd_reduce import red, is_inv
mp.mp.dps = 45
ETA = [complex(t.strip('()').replace(' ', '')) for t in pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/v_eta.pkl', 'rb'))]
EV = np.array([complex(t) for t in ETA]); EV[0] = 0; EV[1] = 0
def comps(n, k=6):
    if k == 1: return [(n,)]
    return [(i,)+r for i in range(n+1) for r in comps(n-i, k-1)]
MON = comps(6); IDX = {m: i for i, m in enumerate(MON)}
K = sorted(set(itertools.permutations((0, 0, 0, 1, 2, 3)))); KI = [IDX[m] for m in K]
def add(*ms): return tuple(map(sum, zip(*ms)))
_cache = {}
def val(a):
    """<v, Res(x^a Omega/F^{|a|/6+1})>/<v,eta_2>, 0 for non-invariant."""
    if not is_inv(a): return 0
    if a not in _cache:
        _cache[a] = sum(complex(c)*EV[j] for j, c in red(a))
    return _cache[a]
# residues mod 6 -> list of A with A + M invariant
from collections import defaultdict
AREP = defaultdict(list)
for A in MON:
    key = tuple((x - A[0]) % 6 for x in A)
    AREP[key].append(A)
def partnersA(M):
    """all degree-6 A with A + M invariant."""
    key = tuple((-(x - M[0])) % 6 for x in M)
    return AREP.get(key, [])
def J1():
    J = np.zeros((462, 462), complex)
    for m in MON:
        for A in partnersA(m):
            J[IDX[A], IDX[m]] = -2*val(add(A, m))
    return J
def H2_tensor(dirs1, dirs2=None):
    """dict A -> list of (i, j, coef) with i in dirs1, j in dirs2 (indices into MON) : coefficient of s_i s_j in h_A
    (symmetric convention: order-2 term = sum_{i,j} coef s_i s_j over ORDERED pairs)."""
    out = defaultdict(list)
    dirs2 = dirs1 if dirs2 is None else dirs2
    for i in dirs1:
        for j in dirs2:
            M = add(MON[i], MON[j])
            for A in partnersA(M):
                c = 3*val(add(A, M))
                if c: out[IDX[A]].append((i, j, c))
    return out
if __name__ == '__main__':
    t0 = time.time()
    print('<v,eta_j>/<v,eta_2>:', [complex(np.round(x, 12)) for x in EV[:6]])
    J = J1()
    u, sv, vh = np.linalg.svd(J)
    r1 = int((sv > 1e-9*sv[0]).sum())
    print('J1: rank', r1, ' sv around cut:', sv[r1-2:r1+2])
    # kernel check: K directions are in the kernel of J1 (columns zero)
    print('K columns zero:', np.abs(J[:, KI]).max())
    pickle.dump({'J': J}, open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_J1.pkl', 'wb'))
    print('time', time.time()-t0)
