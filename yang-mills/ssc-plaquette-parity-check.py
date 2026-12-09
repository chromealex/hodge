import numpy as np
from itertools import product
from math import sqrt

checks=0
min_ratio=float('inf')
for N in range(81):
    D=sqrt(N*(N+2))
    bound=1/(sqrt(D*D+4)+D)
    for l in range(N+1):
        m=N-l+1
        A=np.zeros((m+1,m))
        alpha=l+1
        for k in range(m):
            A[k+1,k]=.5*sqrt((k+1)*(k+2*alpha)/((k+alpha)*(k+alpha+1)))
            if k:
                A[k-1,k]=.5*sqrt(k*(k+2*alpha-1)/((k+alpha-1)*(k+alpha)))
        sig=np.linalg.svd(A,compute_uv=False)[-1]
        assert sig+1e-12>=bound
        min_ratio=min(min_ratio,sig/bound)
        checks+=1

def rank2(xs):
    b={}
    for x in xs:
        while x:
            k=x.bit_length()-1
            if k in b:x^=b[k]
            else:b[k]=x;break
    return len(b)

geo=[]
for shape in [(2,2,2),(3,3,3),(4,4,4),(4,5,6),(5,5,5)]:
    verts=list(product(*map(range,shape)))
    idx={v:i for i,v in enumerate(verts)}
    def shift(v,i):
        w=list(v);w[i]=(w[i]+1)%shape[i];return tuple(w)
    def edge(v,i):return 3*idx[v]+i
    faces=[(1<<edge(v,i))^(1<<edge(shift(v,i),j))^(1<<edge(shift(v,j),i))^(1<<edge(v,j)) for v in verts for i in range(3) for j in range(i+1,3)]
    edge_bounds=[(1<<idx[v])^(1<<idx[shift(v,i)]) for v in verts for i in range(3)]
    rank1=rank2(edge_bounds)
    rank_b=rank2(faces)
    assert 3*len(verts)-rank1-rank_b==3
    for f in faces:
        boundary=0
        for e in range(3*len(verts)):
            if (f>>e)&1:boundary^=edge_bounds[e]
        assert boundary==0
    geo.append((shape,rank1,rank_b,len(faces)))
print(dict(status='PASS',singular_checks=checks,min_ratio=min_ratio,grid_checks=len(geo),boundary_checks=sum(g[3] for g in geo),geometry=geo))
