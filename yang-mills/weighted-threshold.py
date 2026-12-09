# QM-7 threshold: gap >= kappa*(gamma_n - tau_n), kappa=(Sum c)^2/(n^D A), tau_n = B n^D/(Sum c)^2,
# c(u)=prod phi(u_i), K(v)=prod k(v_i), A=min_{v in N} K(v), B=sum_v (K(v)-A)_+ (all v incl 0).
import numpy as np, itertools, sys
def kfun(phi,s):
    s=abs(s); n=len(phi); return float(np.dot(phi[:n-s],phi[s:])) if s<n else 0.0
def thresh(phi,D,R,V=None):
    n=len(phi); V=V or (R+6)
    k=np.array([kfun(phi,s) for s in range(-V,V+1)])  # index s+V
    A=min(np.prod([k[vi+V] for vi in v]) for v in itertools.product(range(-R,R+1),repeat=D) if any(v))
    # B = sum over all v of (prod k - A)_+ ; product structure -> enumerate
    B=0.0; edge=0.0
    for v in itertools.product(range(-V,V+1),repeat=D):
        Kv=np.prod([k[vi+V] for vi in v])
        if Kv>A:
            B+=Kv-A
            if max(map(abs,v))==V: edge+=1
    S=phi.sum()**D
    kappa=S**2/(n**D*A) if False else (phi.sum()**D)**2/(n**D*A)
    tau=B*n**D/(phi.sum()**D)**2
    return kappa,tau,edge
D=int(sys.argv[1]) if len(sys.argv)>1 else 4
for R in [1,2]:
  for n in [20,50,100,200,400]:
    t=np.arange(n)
    for name,phi in [("flat",np.ones(n)),("sine",np.sin(np.pi*(t+1)/(n+1))),("quad",(n+(n-1)*t-t**2).astype(float)),("sine+0.3",0.3+np.sin(np.pi*(t+1)/(n+1)))]:
        V=R+6 if name!="flat" else 4*R+2
        kap,tau,edge=thresh(phi,D,R,V)
        print(f"D={D} R={R} n={n} {name:9s} kappa={kap:.3f} tau_n={tau:.4g} n*tau={n*tau:.1f} n^2*tau={n*n*tau:.0f} edgeflag={edge}")
