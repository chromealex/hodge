# exact prime-power local tests at M=9 (joint x,y) and M=q^2 (x side) for the label sieve; returns allowed sets per s
import itertools
def pmul(a,b,n,M):
    r=[0]*n
    for i,ai in enumerate(a):
        if ai:
            for j,bj in enumerate(b):
                if bj:
                    k=i+j
                    if k>=n: r[k-n]=(r[k-n]+2*ai*bj)%M
                    else: r[k]=(r[k]+ai*bj)%M
    return r
def ppow(a,e,n,M):
    r=[1]+[0]*(n-1); b=a[:]
    while e:
        if e&1: r=pmul(r,b,n,M)
        b=pmul(b,b,n,M); e>>=1
    return r
def powers_set(n,M,e,reps):
    S=set()
    for c in itertools.product(range(reps),repeat=n):
        S.add(tuple(ppow(list(c),e,n,M)))
    return S
def tpow(n,s,M):  # theta^s in Z[theta]/(theta^n-2)
    r=[0]*n; r[s%n]=pow(2,s//n,M); return r
