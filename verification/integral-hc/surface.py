"""Fermat sextic SURFACE: does the Aut-orbit lattice of lines + Aoki-Shioda curves equal NS(S)?"""
import numpy as np, itertools, flint, sympy as sp, sys
from ihc_n import *
from index3 import v3
S = Fermat(2); x0,x1,x2,x3 = S.X
rho = sp.root(2,3); I = sp.I
print('hodge chars', S.hodge_count())
gens = {}
for mt in matchings((0,1,2,3)):
    gens[('line', mt)] = S.phi_int(S.jac_dict(S.plane(mt)))
AS = [x0**2-rho*x1*x2, x0**4+rho*x0**2*x1*x2+rho**2*x1**2*x2**2, x1**3+x2**3+I*x3**3, x1**3+x2**3-I*x3**3]
print('AS CI', S.check_ci(AS))
jd = S.jac_dict(AS)
for pi in itertools.permutations(range(4)):
    gens[('AS', pi)] = S.phi_int(permute_dict(jd, pi))
# check line self-intersection via simple K formula
def raw(a,b): return sum(c*b.get(tuple(4-np.array(g)),0) for g,c in a.items())
jl = S.jac_dict(S.plane(((0,1),(2,3))))
K = (-4-1/6)/raw(jl,jl)
print('AS.AS (K-formula) =', 6*6/6 + K*raw(jd,jd))
# Q-rank via full translate span (small: 6^3 group) and exact index via SNF over Z
pts = np.array(list(itertools.product(range(6), repeat=3)))
def translates(v):
    T = S.full(v)
    return [np.roll(T, tuple(g), axis=(0,1,2)).ravel() for g in pts]
for sel in (['line'], ['line','AS']):
    rows = [r for k,v in gens.items() if k[0] in sel for r in translates(v)]
    M = flint.fmpz_mat([[int(x) for x in r] for r in rows])
    D = M.snf()
    diag = [int(D[i,i]) for i in range(min(D.nrows(),D.ncols())) if D[i,i]!=0]
    from collections import Counter
    print(sel, 'rank', len(diag), 'invariants', Counter(diag))
