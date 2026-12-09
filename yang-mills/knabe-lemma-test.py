# Sanity test of the Knabe-type lemma: gap(H) >= gamma_n - theta_n,
# theta_n = sum_{v in N} (1 - prod_i (1-|v_i|/n)), H = sum_x P_x (projections, distant ones commute).
import numpy as np, itertools
rng=np.random.default_rng(1)
def gap(M,tol=1e-9):
    w=np.linalg.eigvalsh(M); w=w[w>tol]; return w.min() if len(w) else np.inf
# (1) quantum: periodic qubit chain, random rank-k projector on sites (x,x+1): terms indexed by x, N={+-1}
def proj_pair(k):
    A=rng.normal(size=(4,k))+1j*rng.normal(size=(4,k)); Q,_=np.linalg.qr(A); return Q@Q.conj().T
def op_on(P,x,L):
    # P acts on sites x,x+1 mod L
    d=2**L; M=np.zeros((d,d),complex)
    for s in range(d):
        bits=[(s>>(L-1-i))&1 for i in range(L)]
        a,b=bits[x],bits[(x+1)%L]; col=2*a+b
        for r in range(4):
            amp=P[r,col]
            if abs(amp)<1e-14: continue
            nb=bits[:]; nb[x]=r>>1; nb[(x+1)%L]=r&1
            t=int(''.join(map(str,nb)),2); M[t,s]+=amp
    return M
worst=1e9
for trial in range(6):
    L=10; P=proj_pair(1)  # rank-1 => frustration-free (generic? check)
    terms=[op_on(P,x,L) for x in range(L)]
    H=sum(terms); e0=np.linalg.eigvalsh(H).min()
    if e0>1e-8: continue
    gH=gap(H)
    for n in range(2,6):
        Hn=sum(terms[:n]); gn=gap(Hn); th=2*(1/n)
        print(f"q trial{trial} n={n} gamma_n={gn:.4f} theta={th:.3f} bound={gn-th:.4f} gap(H)={gH:.4f} ok={gH>=gn-th-1e-9}")
# (2) classical: periodic Ising chain, single-site heat-bath, L=12 (blocks=sites, N={+-1}, theta_n=2/n)
L=12
confs=np.array(list(itertools.product([-1,1],repeat=L)))
for beta in [0.1,0.3,0.6,1.0]:
    E=-sum(confs[:,i]*confs[:,(i+1)%L] for i in range(L))
    mu=np.exp(-beta*E); mu/=mu.sum(); D=np.sqrt(mu)
    terms=[]
    for k in range(L):
        flip=np.arange(len(confs))^(1<<(L-1-k))
        M=np.zeros((len(confs),)*2); a=np.arange(len(confs)); Z=mu+mu[flip]
        M[a,a]=mu/Z; M[a,flip]=mu[flip]/Z
        terms.append(np.eye(len(confs))-(D[:,None]*M)/D[None,:])
    gH=gap((sum(terms)+sum(terms).T)/2)
    for n in [2,3,4,6]:
        Hn=sum(terms[:n]); gn=gap((Hn+Hn.T)/2); th=2/n
        print(f"ising beta={beta} n={n} gamma_n={gn:.4f} theta={th:.3f} bound={gn-th:+.4f} gap(H)={gH:.4f} ok={gH>=gn-th-1e-9}")
