import sys
from math import log10
from fpylll import IntegerMatrix, LLL
thr=float(sys.argv[1]); out=[]
A=IntegerMatrix(6,6)
for line in sys.stdin:
    f=line.split()
    k,mult,num,den,used=f[0],f[1],f[2],f[3],f[4]
    N=int(f[5]); U=[int(x) for x in f[6:11]]
    for i in range(6):
        for j in range(6): A[i,j]=0
    A[0,0]=N
    for j in range(1,6): A[j,0]=U[j-1]; A[j,j]=1
    LLL.reduction(A)
    best=None
    for i in range(6):
        v=[A[i,t] for t in range(6)]; m=max(abs(x) for x in v)
        if best is None or m<best[1]: best=(v,m)
    sc=log10(max(best[1],1))/(log10(N)/6)
    if sc<thr: print(k,mult,num,den,*best[0],round(sc,3),used,flush=True)
