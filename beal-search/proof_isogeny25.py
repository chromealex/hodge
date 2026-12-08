#!/usr/bin/env python3
"""Exact polynomial and local certificates for the alternative 3-isogeny descent."""
import argparse
import json
from pathlib import Path
import sympy as sp

TARGETS = [('864a1', -216), ('864b1', -13824), ('864c1', 1536)]


def require(ok, label):
    if not ok:
        raise ValueError(label)


def det(a):
    a = [r[:] for r in a]; n = len(a); prev = 1; sign = 1
    for k in range(n-1):
        i = next((i for i in range(k,n) if a[i][k]), None)
        if i is None: return 0
        if i != k: a[i],a[k] = a[k],a[i]; sign = -sign
        pivot = a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                q,r = divmod(pivot*a[i][j]-a[i][k]*a[k][j],prev)
                require(r == 0,'Bareiss divisibility'); a[i][j] = q
            a[i][k] = 0
        prev = pivot
    return sign*a[-1][-1]


def mul(a,b):
    return [[sum(x*y for x,y in zip(row,col)) for col in zip(*b)] for row in a]


def norm_checker(f):
    n = f.degree(); cs = list(map(int,f.all_coeffs()))
    I = [[int(i==j) for j in range(n)] for i in range(n)]
    C = [[int(i==j+1) if j<n-1 else -cs[n-i] for j in range(n)] for i in range(n)]
    powers = [I,C]
    for _ in range(2,5): powers.append(mul(powers[-1],C))
    def evaluate(c):
        return det([[sum(a*P[i][j] for a,P in zip(c,powers)) for j in range(n)] for i in range(n)])
    return evaluate


def generate():
    v,t,x = sp.symbols('v t x')
    P = v*v+3*v+9; R = v**4+3*v**3+5*v*v-4*v-4; delta=(v+2)**2+4
    N = v*(x**3-3*x-1)-9*x*(x+1); D=x**3+3*x*x-1+v*x*(x+1)
    G=(N+2*D)**2+4*D**2; tau=-1/(x+1)
    for z,d,sign in [(N,3,-1),(D,3,-1),(G,6,1)]:
        require(sp.cancel((x+1)**d*z.subs(x,tau)-sign*z)==0,'automorphism')
    require(sp.rem(N-3*x*D,x*x+x+1,x)==0,'fixed x map')
    require(sp.rem(G-D**2*(3*x-1),x*x+x+1,x)==0,'fixed point radicand')
    require(sp.rem((x+1)**3+1,x*x+x+1,x)==0,'fixed point lift')
    require(sp.expand((3*x-1)*(3*(-1-x)-1)-13) == -9*(x*x+x+1),'radicand norm')
    models=[]; checks=0
    for name,j in TARGETS:
        f=sp.Poly(P*R**3-j*(v-1),v)
        q=sp.Poly(sp.resultant(f.as_expr(),(t-v)**2+(t-v)+1,v),t)
        l=sp.Poly(sp.resultant(f.as_expr(),t**4+5*delta*t*t+13*delta**2,v),t)
        for a,n in [(q,28),(l,56)]:
            require(a.degree()==n and a.LC()==1 and sp.gcd(a,a.diff()).degree()==0,'separable resultant')
        # Independent check at degree+1 distinct integers via multiplication
        # matrices of the degree-14 field and exact Bareiss determinants.
        norm=norm_checker(f)
        for a,degree,pol in [(q,28,lambda t:[t*t+t+1,-2*t-1,1]),(l,56,lambda t:[t**4+40*t*t+832,20*t*t+832,5*t*t+416,104,13])]:
            for k in range(-degree//2,degree//2+1):
                require(norm(pol(k))==a.eval(k),'independent resultant evaluation'); checks+=1
        nd=int(sp.resultant(f.as_expr(),delta,v)); require(nd%13==0 and nd%169!=0,'delta norm valuation')
        require(set(sp.factorint(abs(nd)))=={2,3,13},'delta norm support')
        # The local root omega=9 lifts to 9+13*1 modulo 169.
        require((22*22+22+1)%169==0 and (3*22-1)//13==5,'omega lift')
        if j==-216:
            local13={'ramified':2,'inert':0,'split':0}
        else:
            df=int(f.diff().eval(1)); a=(-pow(df,-1,13))%13
            require(f.eval(1+13*a)%169==0,'simple v root lift')
            r=(1+6*a)*5%13
            require(pow(r,6,13)==12,'simple-place nonsquare')
            v0=4 if j==-13824 else -2
            require(pow(((v0+2)**2+4)*8%13,6,13)==12,'ramified-place nonsquare')
            local13={'ramified':2,'inert':2,'split':0,'simple_root_shift':a,'simple_unit_residue':r}
        models.append({'name':name,'j':j,'F_degree':28,'L_degree':56,'F_descending':[str(c) for c in q.all_coeffs()],'L_descending':[str(c) for c in l.all_coeffs()],'delta_norm':str(nd),'local13':local13})
    return {'status':'PASS','symbolic_checks':7,'resultant_evaluations':checks,'squarefree_degree_checks':6,'models':models}

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--out',type=Path);a=p.parse_args()
    r=generate();out=json.dumps(r,indent=2)+'\n'
    if a.out:a.out.write_text(out)
    print(json.dumps({**r,'models':[{k:v for k,v in m.items() if not k.endswith('_descending')} for m in r['models']]},indent=2))
