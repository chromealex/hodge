import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sla, sys
S=1
sz=np.diag([1.,0,-1]); sp_=np.zeros((3,3)); sp_[0,1]=sp_[1,2]=np.sqrt(2); sm=sp_.T
h=np.kron(sz,sz)+0.5*(np.kron(sp_,sm)+np.kron(sm,sp_))
def H(L,th):
    b=np.cos(th)*h+np.sin(th)*h@h
    B=sp.csr_matrix(b); Ht=sp.csr_matrix((3**L,3**L))
    for j in range(L-1):
        Ht=Ht+sp.kron(sp.kron(sp.identity(3**j),B),sp.identity(3**(L-j-2)),format='csr')
    # periodic bond L-1,0 via permutation: build directly
    P=sp.csr_matrix((3**L,3**L))
    for a in range(3):
        for c in range(3):
            for a2 in range(3):
                for c2 in range(3):
                    v=b[a*3+c,a2*3+c2]
                    if abs(v)<1e-14: continue
                    # site L-1 index a->a2, site 0 c->c2 ; operator |c2><c| on site0, |a2><a| on site L-1
                    o0=sp.csr_matrix(([1.],([c2],[c])),shape=(3,3)); o1=sp.csr_matrix(([1.],([a2],[a])),shape=(3,3))
                    P=P+v*sp.kron(sp.kron(o0,sp.identity(3**(L-2))),o1,format='csr')
    return Ht+P
# restrict to Sz=0 sector
def sector(L):
    idx=[]
    for n in range(3**L):
        s=0;m=n
        for j in range(L): s+=1-(m%3); m//=3
        if s==0: idx.append(n)
    return np.array(idx)
for L in [int(x) for x in sys.argv[1:]]:
    I=sector(L)
    for th in np.linspace(0,np.arctan(1/3),6):
        M=H(L,th)[I][:,I]
        w=sla.eigsh(M,k=4,which='SA',return_eigenvectors=False)
        w=np.sort(w); print(L, round(th,4), w[0], w[1]-w[0], flush=True)
