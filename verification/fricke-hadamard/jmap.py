# Exact j-map of each Zagier block: q-expansion via mirror map, j(q) series, Pade reconstruction, value at s*.
import sympy as sp
from blocks import BLOCKS
s=sp.symbols('s')
N=60
def series_u_v(abc,N):
    a,b,c=abc; e=sp.symbols('e')
    P0=lambda x:x**2; P1=lambda x:a*x**2+a*x+b; P2=lambda x:c*(x+1)**2
    u=[sp.Integer(1)]; v=[sp.Integer(0)]
    for n in range(1,N):
        un=(P1(n-1)*u[n-1]-(P2(n-2)*u[n-2] if n>=2 else 0))/sp.Integer(n*n)
        dn=(P1(n-1)*v[n-1]+(2*a*(n-1)+a)*u[n-1]-((P2(n-2)*v[n-2]+2*c*(n-1)*u[n-2]) if n>=2 else 0)-2*n*un)/sp.Integer(n*n)
        u.append(un); v.append(dn)
    return u,v
def trunc(e,N): return sp.series(e,s,0,N).removeO()
def jseries(abc,N):
    u,v=series_u_v(abc,N)
    y0=sum(u[n]*s**n for n in range(N)); w=sum(v[n]*s**n for n in range(N))
    q=sp.expand(trunc(s*sp.exp(trunc(w/y0,N)),N+1))
    # j = E4^3/Delta in q ; compute j(q) series up to q^N via known coefficients
    qq=sp.symbols('qq')
    E4=1+240*sum(sp.divisor_sigma(n,3)*qq**n for n in range(1,N+1))
    Dl=qq*sp.prod([(1-qq**n)**24 for n in range(1,N+1)])
    jq=sp.expand(trunc(E4**3*sp.series(qq/Dl,qq,0,N+1).removeO(),N+1).subs(s,qq)) if False else None
    jq=sp.series(E4**3/Dl,qq,0,N).removeO()   # = 1/qq + 744 + ...
    return q,jq
if __name__=='__main__':
    import sys
    X=sys.argv[1]; abc=BLOCKS[X]
    q,jq=jseries(abc,40)
    print(X,'q=',sp.series(q,s,0,5))
