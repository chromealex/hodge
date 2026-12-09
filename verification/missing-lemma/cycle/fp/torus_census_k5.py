import sys, numpy as np
from sympy import *
sys.argv_saved=list(sys.argv)
exec(open('/tmp/ana5.py').read().split("T=sys.argv[1]")[0])
t,x,y=symbols('t x y')
T=sys.argv_saved[1]; xsol=sympify(sys.argv_saved[2])
m,bs=parse(T); Ps,P6,c,cv=setup(m,bs,5)
u=[factor(simplify((c[i]*Ps[i]/P6).subs(x,xsol))) for i in range(6)]
print([str(q) for q in u]); print('sum',simplify(sum(u)),'prod',factor(simplify(prod(u))))
lu=[lambdify((y,t),log(q),'numpy') for q in u]
du=[[lambdify((y,t),diff(log(q),v),'numpy') for v in (y,t)] for q in u]
r=0.1; lr=np.log(r); rng=np.random.default_rng(3)
for I0,I5 in [(0,1),(0,2),(2,3),(4,5),(1,4),(3,5),(2,5),(1,3)]:
    I=[i for i in range(6) if i not in (I0,I5)]; sols=[]
    for trial in range(5000):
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
        with np.errstate(all='ignore'): uu=np.exp([lu[i](*z) for i in range(6)])
        if abs(uu[I5])>=abs(uu[I0]): continue
        if any(np.allclose(z,s,atol=1e-8) for s,_ in sols): continue
        sols.append((z,np.sign(np.linalg.det(JR))))
    print(I0,I5,'npts',len(sols),'signed',int(sum(s for _,s in sols)),flush=True)
