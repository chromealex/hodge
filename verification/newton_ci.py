"""Numerical continuation of a complete-intersection surface {A1=A2=A3=0} on
X_s = Fermat + s0 x^m0 + s1 x^m1, with A_i, B_i fully general polynomials
(Gauss-Newton with least squares, all ~400 coefficients free).

If the residual of F_s - sum A_i B_i stays at machine precision along a path, the
surface deforms (numerically); if it grows linearly in s, there is an obstruction.
Run: python3 newton_ci.py
"""
import numpy as np, sys
from itertools import product
from sympy import symbols, Poly, expand, root, sqrt, I as sI, Integer
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cycle_span as cs
X=symbols('x0:6')
def mons(k): return [m for m in product(range(k+1),repeat=6) if sum(m)==k]
M={k:mons(k) for k in range(7)}; idx6={m:i for i,m in enumerate(M[6])}
tables={}
for p in range(1,6):
    q=6-p; I_,J_,K_=[],[],[]
    for i,a in enumerate(M[p]):
        for j,b in enumerate(M[q]):
            I_.append(i);J_.append(j);K_.append(idx6[tuple(x+y for x,y in zip(a,b))])
    tables[(p,q)]=(np.array(I_),np.array(J_),np.array(K_))
def vec(poly,k):
    P=Poly(expand(poly),*X); v=np.zeros(len(M[k]),complex)
    idx={m:i for i,m in enumerate(M[k])}
    for e,c in P.terms(): v[idx[e]]=complex(c.evalf())
    return v
def mul(a,p,b,q):
    I_,J_,K_=tables[(p,q)]; out=np.zeros(len(M[6]),complex); np.add.at(out,K_,a[I_]*b[J_]); return out
def jac_a(b,p,q):  # d(prod)/da
    I_,J_,K_=tables[(p,q)]; Jm=np.zeros((len(M[6]),len(M[p])),complex); np.add.at(Jm,(K_,I_),b[J_]); return Jm
def target(s0,s1,monos=((0,0,0,0,3,3),(1,1,1,1,1,1))):
    v=np.zeros(len(M[6]),complex)
    for i in range(6): v[idx6[tuple(6 if j==i else 0 for j in range(6))]]+=1
    v[idx6[monos[0]]]+=s0; v[idx6[monos[1]]]+=s1; return v
def run(G0,degs,path,perm=None,label=''):
    vs=[vec(g,d) for g,d in zip(G0,degs)]
    sizes=[len(v) for v in vs]; z=np.concatenate(vs)
    def split(z):
        out=[];o=0
        for n in sizes: out.append(z[o:o+n]); o+=n
        return out
    def F(z,s):
        p=split(z); return sum(mul(p[2*i],degs[2*i],p[2*i+1],degs[2*i+1]) for i in range(3))-target(*s)
    def J(z):
        p=split(z); blocks=[]
        for i in range(3):
            a,b=p[2*i],p[2*i+1]; da,db=degs[2*i],degs[2*i+1]
            blocks+= [jac_a(b,da,db), jac_a(a,db,da)]
        return np.hstack(blocks)
    print(label,'start resid',np.abs(F(z,(0,0))).max())
    for s in path:
        for it in range(30):
            r=F(z,s); 
            if np.abs(r).max()<1e-13: break
            dz=np.linalg.lstsq(J(z),-r,rcond=None)[0]; z=z+dz
        print(label,s,'resid %.2e'%np.abs(F(z,s)).max(),flush=True)
    return z


if __name__ == '__main__':
    r, d, lam = symbols('r d lam')
    path = [(0.02*k, 0) for k in range(1, 6)] + [(0.1, 0.02*k) for k in range(1, 6)]
    G, _ = cs.families(Integer(0))['C']   # a,b,c = x3,x4,x5: x4,x5 are two of (a,b,c)
    run([g.subs({r: root(2, 3), d: sqrt(3)*sI}) for g in G], [2, 4, 2, 4, 3, 3], path, label='C, x4,x5 in (a,b,c)')
    G, _ = cs.families(Integer(0))['I']   # control: x4,x5 in one triple
    run([g.subs({lam: sI}) for g in G], [2, 4, 2, 4, 3, 3], path, label='I control')
