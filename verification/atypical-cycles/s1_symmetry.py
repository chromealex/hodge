# Is the S1 monomial set {m_i} permuted by S_5 acting on the 5 marked points of M_{0,5}?
import itertools, numpy as np
from sympy import Matrix, Rational
# points: 1=0, 2=1, 3=inf, 4=tau, 5=t ; affine exponents on (t,t-1,tau,tau-1,t-tau) = pairs (5,1),(5,2),(4,1),(4,2),(5,4)
pairs=[(a,b) for a in range(1,6) for b in range(a+1,6)]
def homog(e):
    t,t1,ta,ta1,tt=e
    E={(1,5):t,(2,5):t1,(1,4):ta,(2,4):ta1,(4,5):tt}
    # unknowns e12,e13,e23,e34,e35 ; degree at each vertex = 0
    import sympy
    x=sympy.symbols('x0:5'); E[(1,2)]=x[0];E[(1,3)]=x[1];E[(2,3)]=x[2];E[(3,4)]=x[3];E[(3,5)]=x[4]
    eqs=[sum(v for k,v in E.items() if a in k) for a in range(1,6)]
    sol=sympy.solve(eqs,x)
    return tuple(int(sympy.sympify(E[p]).subs(sol)) for p in pairs)
# S1: u_i = eps/10 * t^a (t-1)^b tau^c (tau-1)^d (t-tau)^e
S1=[(-1,-1,-2,-2,2),(-1,-1,2,2,-2),(-1,0,-2,2,2),(-1,4,2,-2,-2),(0,-1,2,-2,2),(4,-1,-2,2,-2)]
H=[homog(e) for e in S1]
for h in H: print(h)
S=set(H); cnt=0; stab=[]
for g in itertools.permutations(range(1,6)):
    gm={i+1:g[i] for i in range(5)}
    img=set()
    for h in H:
        d={}
        for (a,b),v in zip(pairs,h):
            A,B=sorted((gm[a],gm[b])); d[(A,B)]=v
        img.add(tuple(d[p] for p in pairs))
    if img==S: stab.append(g)
print('stabiliser of the set in S5:',len(stab))
fixed=[i for i in range(1,6) if all(g[i-1]==i for g in stab)]
print('points fixed by the whole stabiliser:',fixed)
from collections import Counter
print('cycle types:',Counter(tuple(sorted(len(c) for c in __import__('sympy.combinatorics',fromlist=['Permutation']).Permutation([x-1 for x in g]).cyclic_form)) for g in stab))
