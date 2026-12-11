import numpy as np, scipy.sparse.linalg as sla, sys, time
S=2; d=5
m=np.arange(S,-S-1,-1.0)
Sz=np.diag(m); Sp=np.zeros((d,d))
for i in range(1,d): Sp[i-1,i]=np.sqrt(S*(S+1)-m[i]*(m[i]+1))
Sx=(Sp+Sp.T)/2; Sy=(Sp-Sp.T)/(2j)
I=np.eye(d)
SS=sum(np.kron(a,a) for a in (Sx,Sy,Sz)).real
C=SS*2+2*S*(S+1)*np.eye(d*d)  # total S^2
P=np.eye(d*d)
for s in range(0,2*S):
    P=P@(C-s*(s+1)*np.eye(d*d))/(4*5-s*(s+1))
P=(P+P.T)/2
w=np.linalg.eigvalsh(P); assert np.allclose(sorted(w)[-9:],1) and np.allclose(sorted(w)[:-9],0)
P4=P.reshape(d,d,d,d)
def edges(Lx,Ly,px,py):
    E=[]
    idx=lambda x,y:x*Ly+y
    for x in range(Lx):
        for y in range(Ly):
            if x+1<Lx or (px and Lx>2): E.append((idx(x,y),idx((x+1)%Lx,y)))
            if y+1<Ly or (py and Ly>2): E.append((idx(x,y),idx(x,(y+1)%Ly)))
    return E
def matvec_factory(N,E):
    def mv(v):
        v=v.reshape([d]*N); out=np.zeros_like(v)
        for (a,b) in E:
            t=np.tensordot(P4,v,axes=([2,3],[a,b]))  # new axes 0,1 = a,b first
            t=np.moveaxis(t,[0,1],[a,b])
            out+=t
        return out.reshape(-1)
    return mv
def dense(N,E):
    H=np.zeros((d**N,d**N))
    for (a,b) in E:
        ops=[I]*N
        # build via permutation: kron for adjacent only -> use general
        T=np.eye(d**N).reshape([d]*N+[d**N])
        T=np.moveaxis(np.tensordot(P4,T,axes=([2,3],[a,b])),[0,1],[a,b])
        H+=T.reshape(d**N,d**N)
    return H
mode=sys.argv[1]; Lx,Ly=int(sys.argv[2]),int(sys.argv[3])
N=Lx*Ly
if mode=='open':
    E=edges(Lx,Ly,0,0); H=dense(N,E); w=np.linalg.eigvalsh(H)
    z=(w<1e-9).sum(); print(Lx,Ly,'open edges',len(E),'GS deg',z,'gap',w[z], flush=True)
else:
    E=edges(Lx,Ly,1,1)
    op=sla.LinearOperator((d**N,d**N),matvec=matvec_factory(N,E),dtype=float)
    t=time.time(); w=sla.eigsh(op,k=6,which='SA',tol=1e-8,return_eigenvectors=False)
    print(Lx,Ly,'torus edges',len(E),sorted(w),time.time()-t,flush=True)
