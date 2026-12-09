import sys,numpy as np
def tau_bin(x):
    x=np.asarray(x)-np.mean(x); v=x.var(); n=len(x); out=[]
    b=1
    while n//b>=32:
        m=x[:n//b*b].reshape(-1,b).mean(1); out.append((b,0.5*b*m.var()/v)); b*=2
    return out
def acf(x,tmax):
    x=np.asarray(x)-np.mean(x); v=x.var(); return [np.mean(x[:-t]*x[t:])/v if t else 1.0 for t in range(tmax)]
for fn in sys.argv[1:]:
    d=np.loadtxt(fn); names=["E","Ek","Fk","W22","Wll","P","Q"]
    print(fn)
    for k,nm in enumerate(names):
        x=d[:,k]
        if np.std(x)==0: continue
        tb=tau_bin(x); print(f"  {nm:4s} tau_bin(b)= "+" ".join(f"{b}:{t:.1f}" for b,t in tb), " acf1-5:", " ".join(f"{a:.2f}" for a in acf(x,6)[1:]))
