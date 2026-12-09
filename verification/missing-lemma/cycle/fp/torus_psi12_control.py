import sys, numpy as np
from sympy import *
t,tau,a=symbols('t tau a')
def build(m,bs,D,asol):
    pts=[t, t-1, None, t-tau]
    def P(e):
        r=Integer(1)
        for j,ej in enumerate(e):
            if pts[j] is not None: r*=pts[j]**ej
        return r
    Ps=[P(e) for e in bs]; P6=P(m)
    cols=[[Poly(expand(q),t).coeff_monomial(t**i) for i in range(D+1)] for q in Ps]+[[Poly(expand(-P6),t).coeff_monomial(t**i) for i in range(D+1)]]
    M=Matrix(D+1,7,lambda r,c: cols[c][r]); ns=M.nullspace()
    c=[a*ns[0][i]+ns[1][i] for i in range(7)]
    u=[factor(simplify((c[i]*Ps[i]/(c[6]*P6)).subs(a,asol))) for i in range(6)]
    return u
m=[1,1,2,2]; bs=[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[3,0,1,2],[3,0,2,1]]
u=build(m,bs,6,(tau-1)/(3*tau))
for x in u: print(x)
print('sum',simplify(sum(u)),'prod',simplify(prod(u)))
lu=[lambdify((tau,t),log(x),'numpy') for x in u]
du=[[lambdify((tau,t),diff(log(x),v),'numpy') for v in (tau,t)] for x in u]
r=0.1; lr=np.log(r); rng=np.random.default_rng(3)
for I0,I5 in [(0,1),(0,2),(2,3),(4,5),(1,4),(3,5)]:
    I=[i for i in range(6) if i not in (I0,I5)]; sols=[]
    for trial in range(6000):
        z=(rng.normal(size=2)+1j*rng.normal(size=2))*np.exp(rng.normal(size=2)*1.5); ok=False
        for it in range(60):
            try:
                with np.errstate(all='ignore'):
                    f=np.array([np.real(lu[i](*z)) for i in I])-lr
                    J=np.array([[du[i][0](*z),du[i][1](*z)] for i in I],dtype=complex)
                JR=np.concatenate([np.real(J[:,[0]]),-np.imag(J[:,[0]]),np.real(J[:,[1]]),-np.imag(J[:,[1]])],axis=1)
                dx=np.linalg.solve(JR,-f)
            except Exception: break
            z=z+np.array([dx[0]+1j*dx[1],dx[2]+1j*dx[3]])
            if not np.all(np.isfinite(z)): break
            if np.max(np.abs(f))<1e-12: ok=True; break
        if not ok: continue
        uu=np.exp([lu[i](*z) for i in range(6)])
        if abs(uu[I5])>=abs(uu[I0]): continue
        if any(np.allclose(z,s,atol=1e-8) for s,_ in sols): continue
        sols.append((z,np.sign(np.linalg.det(JR))))
    print(I0,I5,'npts',len(sols),'signed',int(sum(s for _,s in sols)),flush=True)
