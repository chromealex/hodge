"""Задача 1: структура конуса второго порядка (120 квадрик Q_A, A in K) и тест третьего порядка на его линейных
компонентах (координатные подпространства C^I, I — независимое множество графа мономов s_i s_j)."""
import sys, time, pickle, itertools
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds
from deform_v import *
t0 = time.time()
nK = len(KI); KPOS = {m: a for a, m in enumerate(K)}
quad = {}   # A (index in K) -> {(i,j) unordered: coef}
for a in range(nK):
    for b in range(a, nK):
        M = add(K[a], K[b])
        for A in partnersA(M):
            if A in KPOS:
                c = 3*val(add(A, M))*(2 if a != b else 1)
                if abs(c) > 1e-30: quad.setdefault(KPOS[A], {})[(a, b)] = c
edges = sorted({e for d in quad.values() for e in d})
print('quadrics', len(quad), 'monomials', len(edges), 'diag', sum(1 for e in edges if e[0] == e[1]))
cnt = {}
for d in quad.values():
    for e, c in d.items(): cnt[e] = cnt.get(e, 0)+1
print('max quadrics per monomial', max(cnt.values()))
vals = sorted({round(abs(c), 8) for d in quad.values() for c in d.values()})
print('|coef| values:', vals[:10])
# example quadric
A0 = 0; print('Q_A for A =', K[A0], ':', [(K[i], K[j], np.round(c, 6)) for (i, j), c in quad[A0].items()])
# max independent set: maximize sum x_i, x_i + x_j <= 1 for edges
nE = len(edges)
Acon = np.zeros((nE, nK))
for r, (i, j) in enumerate(edges): Acon[r, i] += 1; Acon[r, j] += 1
res = milp(c=-np.ones(nK), constraints=LinearConstraint(Acon, -np.inf, 1), integrality=np.ones(nK), bounds=Bounds(0, 1),
           options={'time_limit': 600})
I = [i for i in range(nK) if res.x[i] > 0.5]
print('max independent set size', len(I), 'status', res.status, res.message, time.time()-t0, flush=True)
pickle.dump({'quad': quad, 'edges': edges, 'I': I}, open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone.pkl', 'wb'))
print('I =', [K[i] for i in I])
