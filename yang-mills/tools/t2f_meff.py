import numpy as np,sys
def ana(fn,lev,nb=20):
    E=np.loadtxt(fn); T=E.shape[1]//3; E=E[:,lev*T:(lev+1)*T]; n=E.shape[0]; E=E-E.mean()
    def corr(X):
        X=X-X.mean(0); c=np.zeros(T//2+1)
        for t in range(T//2+1): c[t]=np.mean(np.sum(X*np.roll(X,-t,axis=1),axis=1))/T
        return c
    bs=n//nb; cs=[]
    for b in range(nb):
        idx=np.r_[0:b*bs,(b+1)*bs:nb*bs]; cs.append(corr(E[idx]))
    cs=np.array(cs); c=corr(E[:nb*bs])
    def meff(c):
        m=[]
        for t in range(1,len(c)-1):
            r=c[t]/c[t+1] if c[t+1]>0 else np.nan
            # cosh effective mass
            f=lambda m:np.cosh(m*(T/2-t))/np.cosh(m*(T/2-t-1))-r
            if not (r>1) or not np.isfinite(r): m.append(np.nan); continue
            lo,hi=1e-6,10.0
            if f(lo)*f(hi)>0: m.append(np.nan); continue
            for _ in range(80):
                mid=(lo+hi)/2
                if f(lo)*f(mid)<=0: hi=mid
                else: lo=mid
            m.append((lo+hi)/2)
        return np.array(m)
    me=meff(c); mj=np.array([meff(x) for x in cs]); err=np.sqrt((nb-1)*np.nanvar(mj,0))
    return c,me,err
for fn in sys.argv[1:]:
  for lev in range(3):
    c,me,err=ana(fn,lev)
    print('lev',lev)
    print(fn, "C(t)/C(0):"," ".join("%.4f"%x for x in c[:6]/c[0]))
    print("   meff:"," ".join("%.3f(%.0f)"%(m,1000*e) for m,e in zip(me[:6],err[:6])))
