import numpy as np
from itertools import product
rng=np.random.default_rng(20261209)
counts={'gram':0,'one_end':0,'virtual':0,'contact':0,'conditional_moments':0}
max_violation=0.
def check(x,y,key):
    global max_violation
    assert x<=y+2e-11,(key,x,y)
    max_violation=max(max_violation,x-y)
    counts[key]+=1
def norm(x): return np.linalg.norm(x,2)
# Conditional product moment test, exact discrete symmetric 4-vector law
# q= +/- one coordinate unit vector. Haar first/second moments mimicked,
# perturb by a biased point mass, then product over private reservoirs.
for m in (1,2,4,8,12):
    for eps in (.001,.02,.1,.4):
        for _ in range(12):
            directions=rng.normal(size=(m,4)); directions/=np.linalg.norm(directions,axis=1)[:,None]
            q0=rng.normal(size=(m,4)); q0/=np.linalg.norm(q0,axis=1)[:,None]
            p=np.sum(directions*q0,axis=1)
            means=eps*p; seconds=(1-eps)/4+eps*p*p
            G=np.outer(means,means); np.fill_diagonal(G,seconds)
            check(norm(G-np.eye(m)/4),.75*eps+(m-1)*eps**2,'conditional_moments')
# Product Mehler-like finite sign controls: A is diagonal in Walsh basis,
# each W_i flips one independent label with amplitude 1/2. Spectator block
# allows each incoming physical vector to differ. No Wilson simulation.
for m in (1,2,3,4,5):
    labels=np.array(list(product((0,1),repeat=m)))
    n=len(labels)*3
    for tau in (.4,.7,.95,.99):
        for _ in range(12):
            a=.1
            r=rng.uniform(.005,.15,size=m)*tau
            spectator=np.array([1.,rng.uniform(tau,1),rng.uniform(tau,1)])
            spec=(np.prod(np.where(labels==1,r[None,:],1),axis=1)[:,None]*spectator).ravel()
            lo=np.flatnonzero(spec>=tau); hi=np.flatnonzero(spec<tau)
            assert len(lo)==3
            W=[]; eps=[]; Vs=[]
            for i in range(m):
                perm=np.arange(n).reshape(-1,3)[np.arange(2**m)^(1<<(m-i-1))].ravel()
                U=np.eye(n)[perm]*.5
                W.append(U); eps.append(norm(spec[:,None]*U*spec[None,:])); Vs.append(U[np.ix_(hi,lo)])
            eps=max(eps); h=.75*eps+(m-1)*eps**2
            V=np.concatenate(Vs,axis=1); d=np.sqrt(m)*eps/tau
            err=h/tau**2+m*eps**2/tau**4
            check(norm(V.T@V-np.eye(3*m)/4),err,'gram')
            check(norm(spec[hi,None]*V),d,'one_end')
            check(norm(V),np.sqrt(.25+err),'contact')
            H=-np.log(spec[hi])/a; E0=-np.log(tau)/a
            for eta in (.1*tau,.5*tau,.9*tau):
                for z in (0.,.5*E0):
                    R=V.T@((1/(H-z))[:,None]*V)
                    upper=(.25+err)/(-np.log(eta)/a-z)+d*d/(eta*eta*(E0-z))
                    check(norm(R),upper,'virtual')
print(dict(status='PASS',counts=counts,total=sum(counts.values()),max_violation=max_violation))
# Correlated finite controls with a genuine matrix-valued bridge Gram bound.
counts2={'matrix_bridge':0,'gram':0,'relative':0}
for d in (4,8,16):
    for m in (2,3,5):
        for _ in range(12):
            X=rng.normal(size=(d,3)); b=np.exp(rng.normal(size=d)*.3)
            A=b[:,None]*np.exp(-.4*np.sum((X[:,None]-X[None,:])**2,axis=2))*b[None,:]
            eig,U=np.linalg.eigh(A); A/=eig[-1]; eig/=eig[-1]
            W=rng.uniform(-1,1,size=(d,m))
            A2=A@A
            mu=np.einsum('xy,yi,yz->xzi',A,W,A)/A2[:,:,None]
            gram=np.einsum('xy,yi,yj,yz->xzij',A,W,W,A)/A2[:,:,None,None]
            h=max(norm(g-np.eye(m)/4) for g in gram.reshape(-1,m,m))
            M=np.block([[(A*(W[:,i]*W[:,j])[None,:])@A for j in range(m)] for i in range(m)])
            assert norm(M-np.kron(np.eye(m),A2)/4)<=h+2e-11
            counts2['matrix_bridge']+=1
            eps=max(norm((A*W[:,i][None,:])@A) for i in range(m))
            tau=.7; E=U[:,eig>=tau]; Q=U[:,eig<tau]; high=eig[eig<tau]
            V=np.concatenate([Q.T@(W[:,i,None]*E) for i in range(m)],axis=1)
            G=V.T@V; htot=h/tau**2+m*eps**2/tau**4
            assert norm(G-np.eye(G.shape[0])/4)<=htot+2e-11
            counts2['gram']+=1
            if len(high) and V.size:
                R=V.T@((1/(-np.log(high)))[:,None]*V)
                assert np.linalg.eigvalsh(G/(-np.log(tau))-R)[0]>=-2e-11
                counts2['relative']+=1
print(dict(status='PASS',additional=counts2,total=sum(counts.values())+sum(counts2.values())))
