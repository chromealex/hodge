"""Задача 1: оценка размерности компонент конуса второго порядка через носители S (MILP):
на торе C*^S каждая «активная» квадрика (>= 2 выживших монома) режет коразмерность 1, квадрика с 1 мономом запрещена.
Ожидаемая размерность компоненты = |S| - #активных. Максимизируем."""
import pickle, sys
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds
D = pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone.pkl', 'rb'))
quad, edges = D['quad'], D['edges']
nK = 120; nE = len(edges); nQ = len(quad)
eidx = {e: r for r, e in enumerate(edges)}
# variables: x (nK), z (nE), y (nQ)
nv = nK + nE + nQ
rows, lo, hi = [], [], []
def row(): return np.zeros(nv)
for r, (i, j) in enumerate(edges):
    # z_e = x_i AND x_j
    a = row(); a[nK+r] = 1; a[i] = -1; rows.append(a); lo.append(-np.inf); hi.append(0)
    a = row(); a[nK+r] = 1; a[j] = -1; rows.append(a); lo.append(-np.inf); hi.append(0)
    a = row(); a[nK+r] = 1; a[i] = -1; a[j] = -1; rows.append(a); lo.append(-1); hi.append(np.inf)
for q, (A, d) in enumerate(sorted(quad.items())):
    es = [eidx[e] for e in d]
    for r in es:   # y_A >= z_e
        a = row(); a[nK+nE+q] = 1; a[nK+r] = -1; rows.append(a); lo.append(0); hi.append(np.inf)
    a = row(); a[nK+nE+q] = -2   # sum z_e >= 2 y_A
    for r in es: a[nK+r] = 1
    rows.append(a); lo.append(0); hi.append(np.inf)
c = np.zeros(nv); c[:nK] = -1; c[nK+nE:] = 1
res = milp(c=c, constraints=LinearConstraint(np.array(rows), lo, hi), integrality=np.ones(nv), bounds=Bounds(0, 1),
           options={'time_limit': float(sys.argv[1]) if len(sys.argv) > 1 else 900})
x = res.x
S = [i for i in range(nK) if x[i] > 0.5]; act = [q for q in range(nQ) if x[nK+nE+q] > 0.5]
print(res.message, ' |S| =', len(S), ' active quadrics =', len(act), ' expected dim =', len(S)-len(act), ' bound', -res.mip_dual_bound if hasattr(res, 'mip_dual_bound') else None)
pickle.dump({'S': S, 'act': act}, open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone2.pkl', 'wb'))
