# Crazy idea: Collatz in base 6 is a local cellular automaton -> look for a LOCAL Lyapunov
# Phi(n)=sum_windows f(window of w base-6 digits) with Phi(T^k n) <= Phi(n)-1 for all 2<=n<=N.
import numpy as np, sys
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
def T(n): return n//2 if n%2==0 else (3*n+1)//2
def digits(n):
    d=[]
    while n: d.append(n%6); n//=6
    return d[::-1]
def feats(n,w):
    d=[0]*(w-1)+digits(n)+[0]*(w-1)
    v={}
    for i in range(len(d)-w+1):
        idx=0
        for x in d[i:i+w]: idx=idx*6+x
        v[idx]=v.get(idx,0)+1
    return v
def run(w,N,k):
    nv=6**w; rows=[]
    A=lil_matrix((N-1,nv))
    for r,n in enumerate(range(2,N+1)):
        m=n
        for _ in range(k):
            if m==1: break
            m=T(m)
        for i,c in feats(m,w).items(): A[r,i]+=c
        for i,c in feats(n,w).items(): A[r,i]-=c
    b=-np.ones(N-1)
    res=linprog(np.zeros(nv),A_ub=A.tocsr(),b_ub=b,bounds=[(-1e4,1e4)]*nv,method='highs')
    return res.status
for w in [1,2,3,4]:
    for k in [1,2,3,5,8]:
        N=3000 if w<4 else 4000
        st=run(w,N,k)
        print('w=%d k=%d N=%d:'%(w,k,N), 'FEASIBLE' if st==0 else 'infeasible' if st==2 else st, flush=True)
