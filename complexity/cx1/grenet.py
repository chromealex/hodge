import itertools, random
from fractions import Fraction
n=4
subs=[frozenset(c) for k in range(n+1) for c in itertools.combinations(range(n),k)]
# merge empty set and full set into vertex 0
idx={}
for S in subs:
    if len(S)==0 or len(S)==n: idx[S]=0
for S in subs:
    if S not in idx: idx[S]=len(set(idx.values()))
N=len(set(idx.values())); print("size",N)
def mat(X):
    M=[[Fraction(0)]*N for _ in range(N)]
    for i in range(1,N): M[i][i]=Fraction(1)
    for S in subs:
        if len(S)==n: continue
        for j in range(n):
            if j in S: continue
            T=S|{j}
            # edge S->T weight x[|S|][j]; matrix entry M[idx S][idx T] = -w (so that det = sum path weights * sign)
            M[idx[S]][idx[T]] += X[len(S)][j]
    return M
def det(M):
    M=[r[:] for r in M]; n_=len(M); d=Fraction(1)
    for c in range(n_):
        p=next((r for r in range(c,n_) if M[r][c]!=0),None)
        if p is None: return Fraction(0)
        if p!=c: M[c],M[p]=M[p],M[c]; d=-d
        d*=M[c][c]
        for r in range(c+1,n_):
            f=M[r][c]/M[c][c]
            if f:
                for k in range(c,n_): M[r][k]-=f*M[c][k]
    return d
def perm(X):
    return sum( __import__('math').prod(X[i][s[i]] for i in range(n)) for s in itertools.permutations(range(n)))
ratios=set()
for t in range(30):
    X=[[Fraction(random.randint(-50,50)) for _ in range(n)] for _ in range(n)]
    p=perm(X); d=det(mat(X))
    ratios.add(d/p if p else None)
print(ratios)
