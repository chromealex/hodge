import numpy as np, sys
# generic: surface parametrized by (tau,t), with a(tau) a branch of algebraic function; u_i = c_i(tau,a) P_i(t,tau) / P6
def cvec(tau,a):
    A0=-(tau + 1)*(tau**2 + 1)/(10*tau**2*(tau - 1)); A2=-(2*tau - 1)*(2*tau**2 - 2*tau + 1)/(10*tau**2*(tau - 1)**2)
    B=tau**2*(tau - 1)**2/10; C=tau**2/(10*(tau - 1)**2); E=-(tau - 1)**2/(10*tau**2)
    return np.array([A0-a,B,A2-a,C,a,E])
def Pv(tau,t): return np.array([(t-tau)**4,1+0j,(t-1)*(t-tau)**4,(t-1)**5,t*(t-tau)**4,t**5])
def P6(tau,t): return t*(t-1)*(t-tau)**2
which=sys.argv[1]
def abranch(tau,a0):
    if which=='S1': return -tau**2/(10*(tau-1)**2)
    # S2: 100 a^2 (tau^5 - tau^4) + a(40tau^4-20tau^3+20tau^2) + tau-1 = 0, branch nearest a0
    A=100*(tau**5-tau**4); B=40*tau**4-20*tau**3+20*tau**2; C=tau-1
    d=np.sqrt(B*B-4*A*C+0j); r=[(-B+d)/(2*A),(-B-d)/(2*A)]
    return min(r,key=lambda x:abs(x-a0)) if a0 is not None else r
def logu(tau,t,a): return np.log(cvec(tau,a)*Pv(tau,t)/P6(tau,t))
r=float(sys.argv[2]); lr=np.log(r); rng=np.random.default_rng(7); N=int(sys.argv[3])
h=1e-7
for I0,I5 in [(0,1),(0,2),(2,3),(4,5),(1,4)]:
    I=[i for i in range(6) if i not in (I0,I5)]; sols=[]
    for trial in range(N):
        tau=(rng.normal()+1j*rng.normal())*np.exp(rng.normal()*1.5); t=(rng.normal()+1j*rng.normal())*np.exp(rng.normal()*1.5)
        a=abranch(tau,None); 
        if which=='S2': a=a[rng.integers(2)]
        ok=False
        for it in range(80):
            try:
                f=np.real(logu(tau,t,a))[I]-lr
                at=abranch(tau+h,a); am=abranch(tau-h,a)
                Jt=(logu(tau+h,t,at)-logu(tau-h,t,am))/(2*h); Js=(logu(tau,t+h,a)-logu(tau,t-h,a))/(2*h)
                Jt=Jt[I]; Js=Js[I]
                JR=np.stack([np.real(Jt),-np.imag(Jt),np.real(Js),-np.imag(Js)],axis=1)
                dx=np.linalg.solve(JR,-f)
            except Exception: break
            tau=tau+dx[0]+1j*dx[1]; t=t+dx[2]+1j*dx[3]; a=abranch(tau,a)
            if not (np.isfinite(tau) and np.isfinite(t)): break
            if np.max(np.abs(f))<1e-11: ok=True; break
        if not ok: continue
        u=np.exp(logu(tau,t,a))
        if abs(u[I5])>=abs(u[I0]) or abs(sum(u)-1)>1e-6: continue
        key=np.round(u,6)
        if any(np.allclose(u,s,atol=1e-7) for s,_ in sols): continue
        sols.append((u,np.sign(np.linalg.det(JR))))
    print(which,I0,I5,'npts',len(sols),'signed',int(sum(s for _,s in sols)),flush=True)
