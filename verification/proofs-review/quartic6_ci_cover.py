# Own recount: coverage of the quartic sixfold atlas (183 components from fano6/qb_d4_n8.txt) by persistent CI supports
# (char-0 supports q6_supports_char0.json, all S_8 relabelings). Own persistence (Galois-stable pure middle cosets).
import re, json, itertools, numpy as np
d,n=4,8
def hnf(gens):
    rows=[list(g) for g in gens]+[[d if i==j else 0 for j in range(n)] for i in range(n)]
    H=[]
    for col in range(n):
        piv=[r for r in rows if r[col]]; rest=[r for r in rows if not r[col]]
        while len(piv)>1:
            piv.sort(key=lambda r:abs(r[col])); p=piv[0]; new=[p]
            for r in piv[1:]:
                q=r[col]//p[col]; r2=[x-q*y for x,y in zip(r,p)]
                (new if r2[col] else rest).append(r2)
            piv=new
        p=piv[0]; p=[-x for x in p] if p[col]<0 else p; H.append(p); rows=rest
    return np.array(H,dtype=np.int64)
chars=np.array([a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0],dtype=np.int64)
cidx={tuple(a):i for i,a in enumerate(chars)}
gal=np.array([cidx[tuple((3*a)%d)] for a in chars]); middle=chars.sum(1)==2*d*2  # sum=16
def P_of(S):
    Hn=hnf(S); X=chars.copy()
    for i in range(n):
        q=np.floor_divide(X[:,i],Hn[i,i]); X-=q[:,None]*Hn[i][None,:]
    _,lab=np.unique(X,axis=0,return_inverse=True); lab=lab.ravel()
    bad=np.zeros(lab.max()+1,bool); np.logical_or.at(bad,lab[~middle],True); Q=~bad[lab]
    return Q&Q[gal]
sup=json.load(open('/tmp/rv/q6/q6_supports_char0.json'))
imgs=set()
for name,su in sup.items():
    su=[tuple(x) for x in su]
    for pi in itertools.permutations(range(n)):
        imgs.add(frozenset(cidx[tuple(a[pi[k]] for k in range(n))] for a in su))
imgs=[np.array(sorted(i)) for i in imgs]
print('distinct relabelled supports',len(imgs),flush=True)
tot=cov=full=0
for line in open('/home/user/hodge/verification/fano6/qb_d4_n8.txt'):
    m=re.match(r'\s*\|S\|=(\d+) \|P\|=(\d+)\s.*?\s((?:[0-9]{8}\s*)+)$',line)
    if not m: continue
    S=[tuple(int(c) for c in w) for w in m[3].split()]
    P=P_of(S); assert P.sum()==int(m[2]),(S,P.sum(),m[2])
    c=np.zeros(len(chars),bool)
    for im in imgs:
        if P[im].all(): c[im]=True
    tot+=P.sum(); cov+=c.sum(); full+=(c.sum()==P.sum())
print('classes',int(tot),'covered',int(cov),'components fully covered',full)
