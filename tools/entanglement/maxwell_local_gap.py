"""ENT-1 numerics: exact local block gap of the Gaussian (non-compact U(1) = linearised SU(2) colour) Maxwell
block heat-bath in a 4D window of n^4 closed cubes of side b, frozen exterior.
gamma = min_{v in S_Q} sum_B ||Pi_{S_B} v||^2 / ||v||^2,  S_Q = ran d_Q, S_B = ran d_B   (QM-10 eq. (1)).
Also scalar massless Gaussian local gap for comparison.
"""
import sys, itertools, numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sla
D=4
def run(n,b,scalar=False):
    L=n*b
    # links with both endpoints in [0,L]^4: base x, direction mu, x_mu<L
    idx={}
    for x in itertools.product(range(L+1),repeat=D):
        for mu in range(D):
            if x[mu]<L: idx[(x,mu)]=len(idx)
    nl=len(idx)
    if scalar:
        return run_scalar(n,b)
    # plaquettes touching Q links: base y, mu<nu; links (y,mu),(y+mu,nu),(y+nu,mu),(y,nu)
    rows=[];cols=[];vals=[];P=0
    pl={}
    def add(y,mu,nu):
        nonlocal P
        key=(y,mu,nu)
        if key in pl: return
        ymu=list(y);ymu[mu]+=1;ymu=tuple(ymu)
        ynu=list(y);ynu[nu]+=1;ynu=tuple(ynu)
        ent=[((y,mu),1),((ymu,nu),1),((ynu,mu),-1),((y,nu),-1)]
        if not any(e in idx for e,_ in ent): return
        pl[key]=P
        for e,s in ent:
            if e in idx: rows.append(P);cols.append(idx[e]);vals.append(s)
        P+=1
    for (x,mu) in idx:
        for nu in range(D):
            if nu==mu: continue
            a,c=min(mu,nu),max(mu,nu)
            add(x,a,c)
            y=list(x);y[nu]-=1;add(tuple(y),a,c)
    d=sp.csr_matrix((vals,(rows,cols)),shape=(P,nl)).astype(float)
    # gauge: interior vertices (all coords in 1..L-1) gradients
    vid={};gr=[];gc=[];gv=[]
    for x in itertools.product(range(1,L),repeat=D):
        vid[x]=len(vid); v=vid[x]
        for mu in range(D):
            gr.append(idx[(x,mu)]);gc.append(v);gv.append(-1.0)
            y=list(x);y[mu]-=1;gr.append(idx[(tuple(y),mu)]);gc.append(v);gv.append(1.0)
    G=sp.csr_matrix((gv,(gr,gc)),shape=(nl,len(vid)))
    assert abs(d@G).max()<1e-12
    # K = sum_B d^T Pi_{S_B} d
    K=sp.csr_matrix((nl,nl))
    Kr=[];Kc=[];Kv=[]
    dc=d.tocsc()
    for k in itertools.product(range(n),repeat=D):
        lo=[ki*b for ki in k];hi=[ki*b+b for ki in k]
        cols_B=[idx[(x,mu)] for x in itertools.product(*[range(lo[j],hi[j]+1) for j in range(D)]) for mu in range(D) if x[mu]<hi[mu]]
        dB=dc[:,cols_B]
        prow=np.unique(dB.indices)
        dBd=dB[prow,:].toarray()
        Pi=dBd@np.linalg.pinv(dBd)   # projector onto ran dB in local plaquette coords
        # d^T Pi d restricted: rows prow of d
        dloc=d[prow,:]
        M=(dloc.T@sp.csr_matrix(Pi)@dloc).tocoo()
        Kr.append(M.row);Kc.append(M.col);Kv.append(M.data)
    K=sp.csr_matrix((np.concatenate(Kv),(np.concatenate(Kr),np.concatenate(Kc))),shape=(nl,nl))
    Lm=(d.T@d).tocsr()
    Pg=(G@G.T).tocsr()
    Kp=(K+Pg).tocsc(); Lp=(Lm+Pg).tocsr()
    import os
    if os.environ.get('ITER'):
        Kp=Kp.tocsr()
        dg=1/Lp.diagonal()
        ilu=sla.spilu(Lp.tocsc(),drop_tol=1e-3,fill_factor=5)
        Mpre=sla.LinearOperator((nl,nl),matvec=ilu.solve)
        rng=np.random.default_rng(0); X=rng.standard_normal((nl,3))
        w,V=sla.lobpcg(Kp,X,B=Lp,M=Mpre,largest=False,tol=1e-7,maxiter=4000)
        return float(np.min(w))
    lu=sla.splu(Kp)
    op=sla.LinearOperator((nl,nl),matvec=lambda x: lu.solve(Lp@x))
    w,_=sla.eigs(op,k=3,which='LR',tol=1e-10)
    lam=1/np.max(w.real)
    return lam
def run_scalar(n,b):
    L=n*b  # sites: interior 1..L-1 free? blocks closed cubes of sites [kb,(k+1)b] ; Dirichlet at 0,L
    # use sites 1..L-1 free, boundary frozen; blocks = sites in closed cube intersected with free sites
    sites=list(itertools.product(range(1,L),repeat=D)); sid={s:i for i,s in enumerate(sites)}; N=len(sites)
    r=[];c=[];v=[]
    for s,i in sid.items():
        r.append(i);c.append(i);v.append(2.0*D)
        for mu in range(D):
            for e in (1,-1):
                t=list(s);t[mu]+=e;t=tuple(t)
                if t in sid: r.append(i);c.append(sid[t]);v.append(-1.0)
    Q=sp.csr_matrix((v,(r,c)),shape=(N,N))
    # Rayleigh: sum_B a_B^T Q_BB^{-1} a_B / a^T Q^{-1} a ; a=Q phi -> num sum_B (Q phi)_B^T Q_BB^-1 (Q phi)_B, den phi^T Q phi
    Kr=[];Kc=[];Kv=[]
    for k in itertools.product(range(n),repeat=D):
        B=[sid[s] for s in itertools.product(*[range(k[j]*b,k[j]*b+b+1) for j in range(D)]) if s in sid]
        QBB=Q[B][:,B].toarray(); inv=np.linalg.inv(QBB)
        QB=Q[B,:]
        M=(QB.T@sp.csr_matrix(inv)@QB).tocoo()
        Kr.append(M.row);Kc.append(M.col);Kv.append(M.data)
    K=sp.csr_matrix((np.concatenate(Kv),(np.concatenate(Kr),np.concatenate(Kc))),shape=(N,N)).tocsc()
    lu=sla.splu(K)
    op=sla.LinearOperator((N,N),matvec=lambda x: lu.solve(Q@x))
    w,_=sla.eigs(op,k=2,which='LR',tol=1e-10)
    return 1/np.max(w.real)
if __name__=='__main__':
    sc = len(sys.argv)>3
    n,b=int(sys.argv[1]),int(sys.argv[2])
    lam=run(n,b,scalar=sc)
    print(f"{'scalar' if sc else 'maxwell'} n={n} b={b} gamma={lam:.6f} n^2*gamma={n*n*lam:.4f}",flush=True)
