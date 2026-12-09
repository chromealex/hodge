# Union of own QS coverage (qs_cov_*.pkl) with own J and J3 (qb_recount.py implementation)
import sys, pickle
sys.argv=['x','/home/user/hodge/verification/fano6/qb_d4_n8.txt']
_s=open('/tmp/rv/qb_recount.py').read()
exec(_s.split('bad=0;')[0])
exec('def blocks_of'+_s.split('def blocks_of')[1].split('T=dict(')[0])
cov={}
for i in range(4):
    for Sw,c in pickle.load(open(f'/tmp/rv/qs4_cov_{i}.pkl','rb')): cov[' '.join(sorted(Sw))]=set(map(tuple,c))
T=dict(P=0,QS=0,JQ=0,J3Q=0,fJQ=0,fJ3Q=0,fQ=0)
for (P0,Q0,J0,new0,JQ0,S) in rows:
    key=' '.join(sorted(S)); C=cov[key]
    Sv=np.array([list(map(int,s)) for s in S]); L=span(S)
    pers=np.array([HODGE[i] and all((lambda a2:(lambda Cc:(Cc.sum(1)//d==Cc.sum(1)[0]//d).all())(((a2[None,:]+L)%d)[np.all(((a2[None,:]+L)%d)>0,axis=1)]))((t*a)%d) for t in (1,3)) for i,a in enumerate(chars)])
    Pc=chars[pers]; bl=blocks_of(Sv); G={tuple(B):np.unique(L[:,B],axis=0) for B in bl}
    def cov3(a,allow3):
        for B in bl:
            ab=a[B]; dim,p_=piece(ab)
            if dim>=5 or (dim==4 and (not allow3 or p_!=2)) or (dim==3 and not allow3) or (dim==2 and p_!=1): return False
            types=set()
            for g in G[tuple(B)]:
                c=(ab+g)%d
                if (c==0).any(): continue
                dm,pp=piece(c)
                if dm!=dim: return False
                types.add(pp)
            if len(types)>1: return False
        return True
    q=np.array([tuple(int(x) for x in a) in C for a in Pc])
    cj=np.array([cov3(a,False) for a in Pc]); c3=np.array([cov3(a,True) for a in Pc])
    T['P']+=len(Pc); T['QS']+=q.sum(); T['JQ']+=(cj|q).sum(); T['J3Q']+=(c3|q).sum()
    T['fQ']+=q.all(); T['fJQ']+=(cj|q).all(); T['fJ3Q']+=(c3|q).all()
print({k:int(v) for k,v in T.items()})
