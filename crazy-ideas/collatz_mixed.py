# P3: Phi(n)= c*log n + f(n mod 2^a) + g(n mod 3^b); require Phi(T^k n) <= Phi(n) - delta for all 2<=n<=N
import numpy as np, math
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
def T(n): return n//2 if n%2==0 else (3*n+1)//2
def run(a,b,k,N,delta=1e-3):
    A2=2**a; B3=3**b; nv=1+A2+B3
    M=lil_matrix((N-1,nv)); rhs=np.full(N-1,-delta)
    for r,n in enumerate(range(2,N+1)):
        m=n
        for _ in range(k):
            if m==1: break
            m=T(m)
        M[r,0]+=math.log(m)-math.log(n)
        M[r,1+m%A2]+=1; M[r,1+n%A2]-=1
        M[r,1+A2+m%B3]+=1; M[r,1+A2+n%B3]-=1
    bounds=[(0,100)]+[(-1e3,1e3)]*(A2+B3)
    res=linprog(np.zeros(nv),A_ub=M.tocsr(),b_ub=rhs,bounds=bounds,method='highs')
    return res.status
for a,b in [(4,2),(6,3),(8,4),(10,5),(12,6)]:
    for k in [1,3,6,10,20,40]:
        st=run(a,b,k,30000)
        print('a=%d b=%d k=%d:'%(a,b,k),'FEASIBLE' if st==0 else 'infeasible' if st==2 else st,flush=True)
