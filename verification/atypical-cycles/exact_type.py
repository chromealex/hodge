# Exact analysis of a bt_scan type line over Q(tau): kernel per block, c-value, dimension of image.
import sys, re as rx
from sympy import *
import re as rx
t,tau,tau2=symbols('t tau tau2'); a1,a2=symbols('a1 a2')
def parse(line):
    k=int(rx.search(r'k=(\d)',line).group(1))
    blocks=[]
    for q,b in rx.findall(r'\|q=(\d+) b=([\d,]+)',line):
        blocks.append(([int(x) for x in q],[[int(x) for x in v] for v in b.split(',')]))
    return k,blocks
def poly(e,pts):
    r=Integer(1)
    for j,ej in enumerate(e):
        if j==2: continue
        r*= (t-pts[j])**ej
    return r
def analyse(line,spec):
    k,blocks=parse(line)
    pts=[0,1,None,tau,tau2][:k]
    ms=[[int(x) for x in b.split(',')] for b in spec.split('|')]
    params=[a1,a2]; pi=0
    ys=[]; cval=Integer(1); free=[]
    for (q,bs),m in zip(blocks,ms):
        D=sum(q)
        cols=[Poly(poly(b,pts),t).all_coeffs()[::-1] for b in bs]+[Poly(-poly(q,pts),t).all_coeffs()[::-1]]
        M=Matrix(D+1,len(cols),lambda r,c: cols[c][r] if r<len(cols[c]) else 0)
        ns=M.nullspace()
        v=ns[-1]
        for extra in ns[:-1]:
            v=v+params[pi]*extra; free.append(params[pi]); pi+=1
        v=[simplify(x/v[-1]) for x in v]
        for i,b in enumerate(bs):
            yi=v[i]*poly(b,pts)/poly(q,pts); ys.append(yi); cval*=v[i]**m[i]
    cval=factor(simplify(cval))
    vars_=[t]+([tau] if k>=4 else [])+([tau2] if k>=5 else [])+free
    J=Matrix([[diff(y,x) for x in vars_] for y in ys])
    import random
    sub={x:Rational(random.randint(2,50),random.randint(51,97)) for x in vars_}
    rk=J.subs(sub).rank()
    return cval,rk,ys,vars_
if __name__=='__main__':
    spec=sys.argv[1]
    for line in sys.stdin:
        if not line.startswith('T'): continue
        c,rk,ys,v=analyse(line,spec)
        print(line.split(' f=')[0], '| c =',c,'| image dim =',rk)
