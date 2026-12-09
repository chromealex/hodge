import numpy as np
from itertools import product
rng=np.random.default_rng(20261210)
X=np.array(list(product((0,1), repeat=5)))
N=len(X); I=np.eye(N)
root=(0,1,2,3,4); left=(0,1,2); right=(2,3,4)
leaves=((0,1),(1,2),(2,3),(3,4))
counts=dict(node_angles=0, conditional_bad=0, bad_variance=0, recursive=0, aggregate=0, final_operator=0, noncommutation=0)
def proj(p,B):
    out=np.zeros((N,N));keep=tuple(i for i in root if i not in B); v=np.sqrt(p)
    for bits in set(map(tuple,X[:,keep])):
        a=v*np.all(X[:,keep]==bits,axis=1);out+=np.outer(a,a)/(a@a)
    return out

def fibre_gap(p,Q,A,B,good):
    keep=tuple(i for i in root if i not in Q); g=1.
    for bits in set(map(tuple,X[:,keep])):
        idx=np.flatnonzero(np.all(X[:,keep]==bits,axis=1))
        if not good[idx[0]]:continue
        pp=p[idx];pp=pp/pp.sum();v=np.sqrt(pp)
        def ep(C):
            mat=np.zeros((len(idx),len(idx)));k=tuple(i for i in Q if i not in C)
            for b in set(map(tuple,X[idx][:,k])):
                a=v*np.all(X[idx][:,k]==b,axis=1);mat+=np.outer(a,a)/(a@a)
            return mat
        e=np.linalg.eigvalsh(2*np.eye(len(idx))-ep(A)-ep(B));g=min(g,e[1])
    assert g>0
    return g
for trial in range(24):
    # Rare bits in a correlated law; deliberately boost selected configurations.
    logp=X@np.full(5,-rng.uniform(4.5,8.0))+rng.normal(0,.35,N)
    p=np.exp(logp-logp.max());p/=p.sum(); v=np.sqrt(p); P={B:I-proj(p,B) for B in (root,left,right,*leaves)}
    H=sum(P[B] for B in leaves)
    # Both child nodes use two exterior witnesses; the first block overlaps the node.
    nodes=[(left,leaves[0],leaves[1],[(leaves[2],3),(leaves[3],4)]),
           (right,leaves[2],leaves[3],[(leaves[1],1),(leaves[0],0)])]
    alpha=.5 if trial%2 else 1.
    gamma0=fibre_gap(p,root,left,right,np.ones(N,dtype=bool)); c0=1/gamma0
    assert np.linalg.eigvalsh(c0*(P[left]+P[right])-P[root])[0]>=-1e-10
    counts['node_angles']+=1
    bad_ops=[]; Acoef=0.; coeff={B:0. for B in leaves}; C=0.
    for Q,A,B,witness in nodes:
        flags=[X[:,i]==1 for W,i in witness]; J=np.sum(flags,axis=0)>=alpha*len(flags)
        gamma=fibre_gap(p,Q,A,B,~J);c=1/gamma
        Bad=J[:,None]*P[Q];bad_ops.append(Bad)
        assert np.linalg.norm(Bad-Bad.T)<1e-10
        assert np.linalg.eigvalsh(c*(P[A]+P[B])+Bad-P[Q])[0]>=-1e-10
        counts['node_angles']+=1; C=max(C,c0*c)
        pmax=0.
        for (W,i),flag in zip(witness,flags):
            assert i in W and i not in Q
            conditional=(proj(p,W)@(v*flag))/v
            pmax=max(pmax,conditional.max());counts['conditional_bad']+=1
            coeff[W]+=c0/(alpha*len(flags))
            if set(W)&set(Q):
                assert np.linalg.norm(P[Q]@P[W]-P[W]@P[Q])>1e-8
                counts['noncommutation']+=1
        Acoef+=c0*pmax/alpha
        for _ in range(8):
            f=rng.normal(size=N);f=P[root]@f;V=f@f
            ey=sum(f@P[W]@f for W,i in witness)
            assert f@Bad@f <= (np.sqrt(pmax*len(flags)*V)+np.sqrt(max(0,ey)))**2/(alpha*len(flags))+1e-9
            counts['bad_variance']+=1
    Bcoef=max(coeff.values()); assert Acoef<1
    D=c0*sum(bad_ops)
    assert np.linalg.eigvalsh(C*H+D-P[root])[0]>=-1e-10;counts['recursive']+=1
    K=((np.sqrt(Acoef*Bcoef)+np.sqrt(Bcoef+(1-Acoef)*C))/(1-Acoef))**2
    for _ in range(8):
        f=P[root]@rng.normal(size=N); V=f@f; h=f@H@f
        assert f@D@f <= (np.sqrt(Acoef*V)+np.sqrt(Bcoef*h))**2+1e-9;counts['aggregate']+=1
    assert np.linalg.eigvalsh(K*H-P[root])[0]>=-1e-9;counts['final_operator']+=1
print({'status':'PASS','counts':counts,'total':sum(counts.values())})
