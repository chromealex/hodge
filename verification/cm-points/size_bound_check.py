# exact p-adic valuations of a_{j,n}: a_{j,n}/a_{j,n-1} = (6n-5+j)^5 / prod_{k=0..4}(6n+j-k)
from math import log
N=20000; M=6*N+10
spf=list(range(M+1))
for i in range(2,int(M**0.5)+1):
    if spf[i]==i:
        for k in range(i*i,M+1,i):
            if spf[k]==k: spf[k]=i
def fac(x):
    while x>1:
        p=spf[x]; e=0
        while x%p==0: x//=p; e+=1
        yield p,e
for j in range(5):
    v={}; mx={}; viol=0
    for n in range(1,N+1):
        for p,e in fac(6*n-5+j): v[p]=v.get(p,0)+5*e
        for k in range(5):
            for p,e in fac(6*n+j-k): v[p]=v.get(p,0)-e
        for p,val in v.items():
            if -val>mx.get(p,0): mx[p]=-val
        if n in (1000,5000,10000,20000):
            # check rigorous bounds on max_{i<=n}(-v_p)
            for p,m in mx.items():
                if p==2: ok=m<=6*n+4
                elif p==3: ok=m<=3*n+2
                else:
                    kmax=0;q=p
                    while q<=6*n+4: kmax+=1;q*=p
                    ok=m<=6*kmax
                if not ok: viol+=1
            S=sum(m*log(p) for p,m in mx.items())/n
            S2=mx.get(2,0)*log(2)/n; S3=mx.get(3,0)*log(3)/n
            print(f"j={j} n={n}: (1/n)sum log p*max(-v_p) = {S:.3f}  [2: {S2:.3f}, 3: {S3:.3f}, p>=5: {S-S2-S3:.3f}]  bound violations {viol}")
