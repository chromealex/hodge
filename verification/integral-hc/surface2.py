import numpy as np, itertools, flint, sympy as sp
from collections import Counter
from ihc_n import *
S = Fermat(2); x0,x1,x2,x3 = S.X
rho = sp.root(2,3); I = sp.I; c = sp.sqrt(3)*I
def cub(a,b,d): return a*a+b*b+d*d-a*b-b*d-d*a
types = {
 'AS': [x0**2-rho*x1*x2, x0**4+rho*x0**2*x1*x2+rho**2*x1**2*x2**2, x1**3+x2**3+I*x3**3, x1**3+x2**3-I*x3**3],
 'C3': [x0**3-c*x1*x2*x3, x0**3+c*x1*x2*x3, x1**2+x2**2+x3**2, cub(x1**2,x2**2,x3**2)],
}
gens = {}
for mt in matchings((0,1,2,3)):
    gens[('line', mt)] = S.phi_int(S.jac_dict(S.plane(mt)))
for name, f in types.items():
    print(name, 'CI', S.check_ci(f))
    jd = S.jac_dict(f)
    for pi in itertools.permutations(range(4)):
        gens[(name, pi)] = S.phi_int(permute_dict(jd, pi))
pts = np.array(list(itertools.product(range(6), repeat=3)))
def translates(v):
    T = S.full(v); return [np.roll(T, tuple(g), axis=(0,1,2)).ravel() for g in pts]
def snf(sel):
    rows = [r for k,v in gens.items() if k[0] in sel for r in translates(v)]
    D = flint.fmpz_mat([[int(x) for x in r] for r in rows]).snf()
    diag = [int(D[i,i]) for i in range(min(D.nrows(),D.ncols())) if D[i,i]!=0]
    return len(diag), Counter(diag)
for sel in (['C3'], ['line','C3'], ['line','AS','C3']):
    print(sel, snf(sel))
