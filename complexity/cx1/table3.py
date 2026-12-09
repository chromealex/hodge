import itertools
from sympy import *
cell=lambda i,j:4*i+j
X=symbols('X0:16')
f=sum(prod(X[cell(i,s[i])] for i in range(4)) for s in itertools.permutations(range(4)))
H=[[diff(f,X[a],X[b]) for b in range(16)] for a in range(16)]
grad=[diff(f,X[a]) for a in range(16)]
def run(name,S,cont,x0):
    k=len(S); out=[c for c in range(16) if c not in S]
    qcells=[c for c in out if c not in cont]
    xs=symbols('x0:%d'%k)
    X0={X[c]:0 for c in range(16)}
    for t,s in enumerate(S): X0[X[s]]=xs[t]
    q={(t,c):Symbol('q_%d_%d'%(t,c)) for t in range(k) for c in qcells}
    qs=list(q.values())
    # singularity linear forms
    forms=[]
    Hx=[[H[a][b].subs(X0) for b in range(16)] for a in range(16)]
    for m in range(16):
        lin=expand(sum(q[(t,c)]*xs[t]*Hx[c][m] for t in range(k) for c in qcells))
        if lin==0: continue
        P=Poly(lin,*xs)
        forms+= [cf for cf in P.coeffs()]
    def rk(fs):
        M=Matrix([[ff.coeff(v) for v in qs] for ff in fs]); return M.rank()
    r_sing=rk(forms)
    # minors part at x=x0
    sub=dict(zip(xs,x0))
    Hn=Matrix(16,16,lambda a,b: Hx[a][b].subs(sub))
    r=2*(k-3)
    # choose principal block I of size r, invertible
    import random
    rows=[a for a in range(16) if any(Hn[a,b]!=0 for b in range(16))]
    I=None
    for comb in itertools.combinations(rows,r):
        if Hn.extract(list(comb),list(comb)).det()!=0: I=list(comb);break
    assert I is not None, "no block"
    Pinv=Hn.extract(I,I).inv()
    # dH in direction q: d/dG_{t,c} H_ab = x_t * d_c H_ab
    dH=[[ (expand(sum(q[(t,c)]*xs[t]*diff(H[a][b],X[c]).subs(X0) for t in range(k) for c in qcells)).subs(sub) if True else 0) for b in range(16)] for a in range(16)]
    zero_rows=[a for a in range(16) if a in cont]  # container variable rows vanish when q=0
    assert all(Hn[a,b]==0 for a in zero_rows for b in range(16))
    mf=[]
    for i in zero_rows:
        for j in range(16):
            e=dH[i][j]-sum(dH[i][I[u]]*sum(Pinv[u,w]*Hn[I[w],j] for w in range(r)) for u in range(r))
            e=expand(e)
            if e!=0: mf.append(e)
    r_all=rk(forms+mf)
    print(name,"#q",len(qs),"rank sing",r_sing,"rank with minors",r_all,flush=True)
row=lambda i:[cell(i,j) for j in range(4)]
col=lambda j:[cell(i,j) for i in range(4)]
tworows=row(0)+row(1); cross=sorted(set(row(0)+col(0)))
run("2x3 less cell",[0,1,2,4,5],tworows,[1]*5)
run("row+two cells",[0,1,2,3,4,5],tworows,[1]*6)
run("cross arms 2 (x=1)",[0,1,2,4,8],cross,[1]*5)
run("cross arms 2 (x=1,2,3,5,7)",[0,1,2,4,8],cross,[1,2,3,5,7])
run("K6",[0,1,2,3,4,8],cross,[1]*6)
