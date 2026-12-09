import numpy as np, sympy as sp, itertools
from ihc_core import *
M = idem_coeffs()
e = sp.exp(sp.I*sp.pi/6)
def plane(match, ks):
    forms=[]
    for (i,j),k in zip(match,ks):
        et = e*sp.exp(sp.I*sp.pi*k/3)
        forms += [X[i]-et*X[j], sum(X[i]**(5-m)*(et*X[j])**m for m in range(6))]
    return forms
c = None
base = phi_raw(jac_dict(plane(((0,1),(2,3),(4,5)),(0,0,0))))
c = base[np.argmax(abs(base))]
def vec(forms): 
    v = phi_raw(jac_dict(forms))/c
    assert abs(v - np.round(v.real)).max() < 1e-8
    return np.round(v.real)
planes = {
 'P0': (((0,1),(2,3),(4,5)),(0,0,0)),
 'P1': (((0,1),(2,3),(4,5)),(1,0,0)),   # meets P0 in line
 'P2': (((0,1),(2,3),(4,5)),(1,1,0)),   # point
 'P3': (((0,1),(2,3),(4,5)),(1,1,1)),   # empty
 'Q':  (((0,2),(1,3),(4,5)),(0,0,0)),
}
V = {k: vec(plane(*v)) for k,v in planes.items()}
for k in V: print(k, int(abs(V[k]).sum()))
for a,b in itertools.combinations_with_replacement(V,2):
    print(a,b, np.round(pairing(V[a],V[b],M),6))
