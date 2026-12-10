"""Discriminant of the Weil structure on the 'new part' of J(C), C: y^n = prod (x-b_i)^{a_i} (4 branch pts),
via an explicit Delta-complex model of the cyclic cover and the cup product. K = Q(sqrt(-3)) or general iota."""
import sys, itertools
import numpy as np
from fractions import Fraction as Fr
from flint import fmpz_mat, fmpq_mat, fmpq
from math import gcd

def build(n, a):
    N=len(a); M=N-2
    import math
    P=np.array([[math.cos(2*math.pi*k/M),math.sin(2*math.pi*k/M),0.0] for k in range(M)]+[[0,0,1.0],[0,0,-1.0]])
    faces=[]
    for k in range(M):
        faces.append((k,(k+1)%M,M)); faces.append((k,(k+1)%M,M+1))
    pedges=sorted(set(tuple(sorted(p)) for f in faces for p in itertools.combinations(f,2)))
    O = [('v',i) for i in range(N)]
    E = [('e',)+e for e in pedges]
    F = [('f',)+tuple(sorted(f)) for f in faces]
    verts = O+E+F
    pos = {('v',i):P[i] for i in range(N)}
    for e in E: pos[e]=(P[e[1]]+P[e[2]])/2
    for f in F: pos[f]=(P[f[1]]+P[f[2]]+P[f[3]])/3
    idx = {v:k for k,v in enumerate(verts)}
    tris=[]
    for f in F:
        for e in E:
            if set(e[1:])<=set(f[1:]):
                for i in e[1:]:
                    tris.append((('v',i),e,f))
    # orientation sign relative to sorted order
    def osign(t):
        t=sorted(t,key=lambda v:idx[v])
        p0,p1,p2=[pos[v] for v in t]
        nrm=np.cross(p1-p0,p2-p0); c=(p0+p1+p2)/3
        return (t, 1 if np.dot(nrm,c)>0 else -1)
    tris=[osign(t) for t in tris]
    isb = lambda v: v[0]=='v'
    # monodromy s on e-f edges, oriented e->f ; unknowns
    ef=[(e,f) for f in F for e in E if set(e[1:])<=set(f[1:])]
    efi={x:k for k,x in enumerate(ef)}
    # holonomy around v: for each triangle containing v, ccw order v->x->y gives link edge x->y
    rows=[]; 
    links={}
    for i in range(N):
        v=('v',i); row=[0]*len(ef); ledges=[]
        for t,sg in tris:
            if v not in t: continue
            # ccw ordering: sorted t with sign sg; rotate so v first
            tt=list(t) if sg==1 else [t[0],t[2],t[1]]
            k=tt.index(v); tt=tt[k:]+tt[:k]
            x,y=tt[1],tt[2]
            ledges.append((x,y))
            if (x,y) in efi: row[efi[(x,y)]]+=1
            else: row[efi[(y,x)]]-=1
        rows.append(row); links[v]=ledges
    target=list(a[:-1])+[a[-1]-n*((sum(a))//n)]  # integer lift summing to 0
    assert sum(target)==0
    import random
    rng=random.Random(1); s=None; R=N-1
    for _ in range(200000):
        cols=sorted(rng.sample(range(len(ef)),R))
        sub=fmpz_mat([[rows[r][c] for c in cols] for r in range(R)])
        if abs(sub.det())!=1: continue
        sol=fmpq_mat(sub).solve(fmpq_mat([[target[r]] for r in range(R)]))
        s=[0]*len(ef)
        for c,k in zip(cols,range(R)): s[c]=int(sol[k,0].p)
        break
    hol=[sum(r[k]*s[k] for k in range(len(ef))) for r in rows]
    assert hol==target,(hol,target)
    def S(x,y):
        if (x,y) in efi: return s[efi[(x,y)]]
        return -s[efi[(y,x)]]
    # offsets around branch vertices
    off={}
    for i in range(N):
        v=('v',i); le=dict(links[v])  # x->y
        x0=next(iter(le)); o={x0:0}; x=x0
        while True:
            y=le[x]; 
            if y==x0: break
            o[y]=o[x]+S(x,y); x=y
        off[v]=o
    g={('v',i):gcd(a[i],n) for i in range(N)}
    # cells
    cv=[]; cvi={}
    for v in verts:
        for k in range(g[v] if isb(v) else n):
            cvi[(v,k)]=len(cv); cv.append((v,k))
    def vlabel(v, ref, k):
        """label of vertex v in the sheet that has label k at non-branch ref"""
        if v==ref: return k%n
        if isb(v): return (k-off[v][ref])%g[v]
        return (k+S(ref,v))%n
    base_edges=set()
    for t,sg in tris:
        for p,q in ((0,1),(0,2),(1,2)): base_edges.add((t[p],t[q]))
    base_edges=sorted(base_edges,key=lambda e:(idx[e[0]],idx[e[1]]))
    ce=[];cei={}
    def eref(e): return e[0] if not isb(e[0]) else e[1]
    for e in base_edges:
        for k in range(n):
            cei[(e,k)]=len(ce); ce.append((e,k))
    def edge_cell(e, ref, k):
        r=eref(e); return cei[(e, vlabel(r,ref,k))]
    ct=[]
    for t,sg in tris:
        ref=next(v for v in t if not isb(v))
        for k in range(n):
            d0=edge_cell((t[1],t[2]),ref,k); d1=edge_cell((t[0],t[2]),ref,k); d2=edge_cell((t[0],t[1]),ref,k)
            ct.append((d0,d1,d2,sg,t,ref,k))
    # coboundaries
    D0=[[0]*len(cv) for _ in ce]
    for j,(e,k) in enumerate(ce):
        r=eref(e)
        D0[j][cvi[(e[1],vlabel(e[1],r,k))]]+=1
        D0[j][cvi[(e[0],vlabel(e[0],r,k))]]-=1
    D1=[[0]*len(ce) for _ in ct]
    for j,(d0,d1,d2,sg,t,ref,k) in enumerate(ct):
        D1[j][d0]+=1; D1[j][d1]-=1; D1[j][d2]+=1
    # deck transformation on edges: copy k -> k+1  (pullback: (tau^*g)(e,k)=g(e,k+1))
    Tperm=[cei[(e,(k+1)%n)] for (e,k) in ce]
    return dict(cv=cv,ce=ce,ct=ct,D0=D0,D1=D1,Tperm=Tperm,s=s)

def analyze(n,a,iota_pow_fn,Kname):
    X=build(n,a)
    ce,ct=X['ce'],X['ct']
    D1=fmpz_mat(X['D1']); D0=fmpz_mat(X['D0'])
    chi=len(X['cv'])-len(ce)+len(ct); genus=(2-chi)//2
    Z,nz=D1.nullspace()
    Zc=[[Z[i,j] for i in range(Z.nrows())] for j in range(nz)]
    B=[[D0[i,j] for i in range(D0.nrows())] for j in range(D0.ncols())]
    # pick H^1 basis: columns of Z independent modulo span(B)
    cur=fmpq_mat(B).transpose() if B else None
    rk=cur.rank(); basis=[]
    for z in Zc:
        test=fmpq_mat([list(r) for r in B]+[z]+basis).transpose()
        if test.rank()>rk+len(basis): basis.append(z)
    assert len(basis)==2*genus,(len(basis),genus)
    Mfull=fmpq_mat(B+basis).transpose()   # columns
    nb=len(B)
    def coords(vec):
        # solve Mfull c = vec (least: use rref of augmented)
        A=fmpq_mat(Mfull.nrows(),Mfull.ncols()+1)
        Aug=fmpq_mat([[Mfull[i,j] for j in range(Mfull.ncols())]+[vec[i]] for i in range(Mfull.nrows())])
        R,rank=Aug.rref()
        # find solution: pivots
        sol=[fmpq(0)]*Mfull.ncols()
        piv=[]
        for i in range(rank):
            row=[R[i,j] for j in range(Aug.ncols())]
            p=next(j for j,x in enumerate(row) if x!=0)
            assert p<Mfull.ncols()
            sol[p]=row[-1]
        return sol[nb:]
    # This rref approach requires pivots to be free-var-zero solution; fine since other vars set 0
    Tp=X['Tperm']
    Tmat=[]
    for z in basis:
        tz=[z[Tp[i]] for i in range(len(ce))]
        Tmat.append(coords(tz))
    T=fmpq_mat(Tmat).transpose()  # columns = images
    # cup form
    Emat=[[fmpq(0)]*len(basis) for _ in basis]
    for (d0,d1,d2,sg,t,ref,k) in ct:
        for i,x in enumerate(basis):
            if x[d2]==0: continue
            for j,y in enumerate(basis):
                if y[d0]: Emat[i][j]+=sg*x[d2]*y[d0]
    Em=fmpq_mat(Emat)
    return genus,T,Em

if __name__=='__main__':
    n=int(sys.argv[1]); a=tuple(map(int,sys.argv[2].split(',')))
    g,T,E=analyze(n,a,None,None)
    print('genus',g)
    import pickle
    pickle.dump(( [[int(T[i,j].p) if T[i,j].q==1 else (int(T[i,j].p),int(T[i,j].q)) for j in range(T.ncols())] for i in range(T.nrows())],
                  [[str(E[i,j]) for j in range(E.ncols())] for i in range(E.nrows())]), open(f'/tmp/w9/TE_{n}_{"_".join(map(str,a))}.pkl','wb'))
    print('T=');print(T);print('E=');print(E)
