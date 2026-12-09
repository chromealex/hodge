# Count uncovered (not J3 u QB) persistent classes a with (1,...,1) in <S, a> mod 4
import sys
sys.argv=['x',__import__('os').path.join(__import__('os').path.dirname(__file__),'..','fano6','qb_d4_n8.txt')]
_s=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'quartic6_atlas_recount.py')).read()
exec(_s.split('bad=0;')[0])
exec('def blocks_of'+_s.split('def blocks_of')[1].split('T=dict(')[0])
tot=0; unc=0; failall=0
for (P0,Q0,J0,new0,JQ0,S) in rows:
    Sv=np.array([list(map(int,s)) for s in S]); good=np.all(np.isin(Sv,[0,h]),axis=0)
    L=span(S); bl=blocks_of(Sv); G={tuple(B):np.unique(L[:,B],axis=0) for B in bl}
    Lset=set(map(tuple,L))
    for a in chars:
        if not HODGE[idx[tuple(a)]]: continue
        ok=True
        for t in (1,3):
            a2=(t*a)%d; C=(a2[None,:]+L)%d; C=C[np.all(C>0,axis=1)]
            if not (C.sum(1)//d==C.sum(1)[0]//d).all(): ok=False
        if not ok: continue
        def cov(a,allow3):
            for B in bl:
                ab=a[B]; dim,p=piece(ab)
                if dim>=4 or (dim==3 and not allow3) or (dim==2 and p!=1): return False
                types=set()
                for g in G[tuple(B)]:
                    c=(ab+g)%d
                    if (c==0).any(): continue
                    dm,pp=piece(c)
                    if dm!=dim: return False
                    types.add(pp)
                if len(types)>1: return False
            return True
        one=np.ones(n,int)
        inspan=any(tuple((one-k*a)%d) in Lset for k in range(d))
        failall+=inspan
        covered=cov(a,True) or (((a==h)&good).sum()>=4)
        if not covered:
            unc+=1; tot+=inspan
print('uncovered',unc,'of which (1..1) in <S,a>:',tot,'; all persistent failing level test:',failall)
