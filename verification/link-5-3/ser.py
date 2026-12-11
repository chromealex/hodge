import sympy as sp, pickle
from fractions import Fraction as Fr
x=sp.Symbol('x')
def polyop(c):
    den=sp.lcm([sp.denom(sp.together(ci)) for ci in c])
    return [[(m[0],Fr(int(cf))) for m,cf in sp.Poly(sp.expand(sp.cancel(ci*den)),x).terms()] for ci in c]
def ff(m,i):
    f=1
    for t in range(i): f*=(m-t)
    return f
def solve_series(ops, lo, n):
    # log-free series solutions sum_{k<n} a_k x^{lo+k}; return basis (exact) of those valid for rows that are fully determined
    s=max(i-min(d for d,_ in pol) for i,pol in enumerate(ops))
    cols=[]
    for k in range(n):
        m=lo+k; out={}
        for i,pol in enumerate(ops):
            f=ff(m,i)
            if f==0: continue
            for d,cf in pol:
                out[m-i+d]=out.get(m-i+d,0)+cf*f
        cols.append(out)
    emin=min(min(c) for c in cols if c); emax=lo+n-1-s
    A=sp.Matrix([[cols[k].get(e,0) for k in range(n)] for e in range(emin,emax+1)])
    return A.nullspace(), s
if __name__=='__main__':
    E=pickle.load(open('ExtD.pkl','rb'))
    ns,s=solve_series(polyop(E),-1,60)
    print('shift',s,'nullity',len(ns))
    for v in ns: print([str(v[i]) for i in range(4)], [str(v[i]) for i in range(-3,0)])
