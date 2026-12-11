# epsilon = ||G_A G_B - G_{A u B}|| for spin-2 AKLT regions, via principal angles in Sz=0 sector
import numpy as np, itertools, sys, time
from collections import defaultdict
d=5; S=2
m=np.arange(S,-S-1,-1.0)
Sz=np.diag(m); Sp=np.zeros((d,d))
for i in range(1,d): Sp[i-1,i]=np.sqrt(S*(S+1)-m[i]*(m[i]+1))
Sx=(Sp+Sp.T)/2; Sy=(Sp-Sp.T)/(2j)
SS=sum(np.kron(a,a) for a in (Sx,Sy,Sz)).real
C=2*SS+2*S*(S+1)*np.eye(25)
P=np.eye(25)
for s in range(4): P=P@(C-s*(s+1)*np.eye(25))/(20-s*(s+1))
P=(P+P.T)/2; P4=P.reshape(d,d,d,d)
mz=lambda idx: 2-idx   # basis index -> m value

def sector_states(n, M):
    # all tuples of length n with sum of m = M
    out=[t for t in itertools.product(range(d),repeat=n) if sum(2-x for x in t)==M]
    return out

def ground_space(n, bonds):
    """returns dict M -> (states list, Q matrix columns = null vectors in that sector)"""
    res={}
    for M in range(-2*n,2*n+1):
        st=sector_states(n,M)
        if not st: continue
        index={t:i for i,t in enumerate(st)}
        D=len(st); H=np.zeros((D,D))
        for (a,b) in bonds:
            for i,t in enumerate(st):
                x,y=t[a],t[b]
                for xp in range(d):
                    for yp in range(d):
                        if xp+yp!=x+y: continue
                        v=P4[xp,yp,x,y]
                        if abs(v)<1e-14: continue
                        tp=list(t); tp[a]=xp; tp[b]=yp
                        H[index[tuple(tp)],i]+=v
        w,V=np.linalg.eigh(H)
        Q=V[:,w<1e-9]
        if Q.shape[1]>0: res[M]=(st,Q)
    return res

def eps(union_n, A, B, bondsA, bondsB):
    """A,B: lists of union-site indices; bonds given in local region indices"""
    t0=time.time()
    GA=ground_space(len(A),bondsA); GB=ground_space(len(B),bondsB)
    rest_A=[s for s in range(union_n) if s not in A]
    rest_B=[s for s in range(union_n) if s not in B]
    # union Sz=0 basis
    U=sector_states(union_n,0); Uidx={t:i for i,t in enumerate(U)}
    def basis(G,R,rest):
        cols=[]  # list of sparse columns (dict idx->val)
        rows=[];colsi=[];vals=[];c=0
        for M,(st,Q) in G.items():
            others=sector_states(len(rest),-M) if rest else ([()] if M==0 else [])
            for k in range(Q.shape[1]):
                q=Q[:,k]; nz=np.nonzero(np.abs(q)>1e-14)[0]
                for o in others:
                    for j in nz:
                        full=[0]*union_n
                        for p,s in enumerate(R): full[s]=st[j][p]
                        for p,s in enumerate(rest): full[s]=o[p]
                        rows.append(Uidx[tuple(full)]); colsi.append(c); vals.append(q[j])
                    c+=1
        import scipy.sparse as sp
        return sp.csc_matrix((vals,(rows,colsi)),shape=(len(U),c))
    Q1=basis(GA,A,rest_A); Q2=basis(GB,B,rest_B)
    Mx=(Q1.T@Q2).toarray()
    s=np.linalg.svd(Mx,compute_uv=False)
    ones=(s>1-1e-9).sum()
    return ones, (s[ones] if ones<len(s) else 0.0), Q1.shape, len(U), time.time()-t0

if __name__=="__main__":
    # test: 2x2 block vs shifted 2x2 block; union 2x3 sites indexed x*3+y? use explicit
    def grid_bonds(sites):
        S=set(sites); loc={s:i for i,s in enumerate(sites)}; b=[]
        for (x,y) in sites:
            for (dx,dy) in ((1,0),(0,1)):
                if (x+dx,y+dy) in S: b.append((loc[(x,y)],loc[(x+dx,y+dy)]))
        return b
    def run(Asites,Bsites,name):
        U=sorted(set(Asites)|set(Bsites)); ui={s:i for i,s in enumerate(U)}
        r=eps(len(U),[ui[s] for s in Asites],[ui[s] for s in Bsites],grid_bonds(Asites),grid_bonds(Bsites))
        print(name, 'ones',r[0],'eps',r[1],'dims',r[2],r[3],'t',round(r[4],1),flush=True)
    sq=lambda x0,y0,w,h:[(x,y) for x in range(x0,x0+w) for y in range(y0,y0+h)]
    star=lambda x,y:[(x,y),(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    which=sys.argv[1]
    if which=='small':
        run(sq(0,0,2,2),sq(1,0,2,2),'2x2 vs shift1')
        run(sq(0,0,1,3),sq(0,1,1,3),'1x3 vs shift1 (chain check)')
        run(sq(0,0,2,3),sq(1,0,2,3),'2x3 vs shift1 (overlap 1x3)')
    if which=='star':
        run(star(0,0),star(1,0),'star nn')
        run(star(0,0),star(1,1),'star diag')
        run(star(0,0),star(2,0),'star dist2')
    if which=='mid':
        run(sq(0,0,3,2),sq(1,0,3,2),'3x2 vs shift1 (overlap 2x2)')
        run(sq(0,0,3,1),sq(1,0,3,1),'3x1 vs shift1')
        run(sq(0,0,4,1),sq(1,0,4,1),'4x1 vs shift1')
