# Mirror map and instanton numbers for z-operators L*X (CY-operator integrality test).
import sys, sympy as sp
from fractions import Fraction as Fr
exec(open('ops_exact.py').read()) if False else None
from guessop import seq, guess
th,z,e=sp.symbols('theta z eps')
def operator(X):
    a=seq(X,80); v=guess(a,4)[0]; P=[sum(v[j*5+d]*th**d for d in range(5)) for j in range(5)]
    lead=sp.Poly(P[0],th).LC(); return [sp.expand(p/lead) for p in P]
def frob(P,N):
    # c_n(eps) as truncated series in eps up to eps^3
    c=[sp.Integer(1)]
    for n in range(1,N):
        s=-sum(P[j].subs(th,n+e-j)*c[n-j] for j in range(1,len(P)) if n-j>=0)
        c.append(sp.series(s/P[0].subs(th,n+e),e,0,4).removeO())
    return c
def inst(X,N=9):
    P=operator(X); c=frob(P,N)
    y=[[sp.expand(cn).coeff(e,k) for cn in c] for k in range(4)]  # y_k coefficients (times log^k/k!)
    zz=sp.symbols('zz')
    f0=sum(y[0][n]*zz**n for n in range(N)); f1=sum(y[1][n]*zz**n for n in range(N))
    t=sp.series(f1/f0,zz,0,N).removeO()
    q=sp.series(zz*sp.exp(t),zz,0,N).removeO()
    return P, [q.coeff(zz,n) for n in range(1,N)]
for X in sys.argv[1:]:
    P,qc=inst(X)
    print(X,'mirror map q(z) coeffs:',qc, 'integral:',all(sp.Rational(x).q==1 for x in qc))

def instantons(X,N=8):
    P=operator(X); c=frob(P,N+1)
    y=[[sp.expand(cn).coeff(e,k) for cn in c] for k in range(4)]
    zz,qq=sp.symbols('zz qq')
    f=[sum(y[k][n]*zz**n for n in range(N+1)) for k in range(3)]
    g=sp.series(f[1]/f[0],zz,0,N+1).removeO()
    h=sp.series(f[2]/f[0]-g**2/2,zz,0,N+1).removeO()
    # theta_Q = theta_z / (1 + theta_z g)
    D=sp.series(1+zz*sp.diff(g,zz),zz,0,N+1).removeO()
    tq=lambda F: sp.series(zz*sp.diff(F,zz)/D,zz,0,N+1).removeO()
    K=sp.expand(1+tq(tq(h)))
    q=sp.series(zz*sp.exp(g),zz,0,N+1).removeO()
    # invert q(z) -> z(q)
    zq=qq
    for it in range(N): zq=sp.series(qq - (q.subs(zz,zq)-zq),qq,0,N+1).removeO()
    Kq=sp.series(K.subs(zz,zq),qq,0,N+1).removeO()
    ks=[Kq.coeff(qq,d) for d in range(1,N+1)]
    # K = 1 + sum n_d d^3 q^d/(1-q^d)
    n={}
    for d in range(1,N+1):
        s=ks[d-1]-sum(n[k]*k**3 for k in n if d%k==0)
        n[d]=sp.Rational(s,d**3)
    return n
if __name__=='__main__' and False: pass
