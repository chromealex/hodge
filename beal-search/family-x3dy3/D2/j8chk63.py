import json,sys,cypari2
pari=cypari2.Pari()
exec(open('j8f.py').read().split("for variant in (0,1):")[0])
R_=json.load(open(sys.argv[1]))
def vec(t):
    v=[]
    for quad in ('0','1'):
        for s in R_[t][quad]:
            c=pari(s[0].replace('Kpol','(w^2+w+1)'))
            pr=[]
            for e in (0,1):
                q=pari.polcoef(pari.lift(c) if pari.type(c)=='t_POLMOD' else c,e,pari('w'))
                assert q==0 or pari.valuation(q,11)>=0
                pr.append(int(pari.lift(pari.Mod(pari.truncate(q),11))) if q!=0 else 0)
            if quad=='0': assert pr[1]==0; v.append(pr[0])
            else: v+=pr
    return v
for t in R_: print(t,vec(t))
print("stored P",Pv)
for variant in (0,1):
    g=lambda v:conj(v) if variant else v
    q9=[g(tuple(q)) for n,q,l in G['9'] if tuple(q)!=(0,0)][0]; m=mul(q9,theta)
    combo=[(m[0]*a+m[1]*b)%p for a,b in zip(quad['91'],quad['9w'])]
    kill=[lin[k]+[0]*10 for k in (9,8,7,6)]+[[0]*5+combo]+[[0]*5+quad[k] for k in ('81','8w','71','7w','6','5')]+[Pv]
    ns=nullspace(kill,15)
    for t in R_:
        d=[(a-b)%p for a,b in zip(vec(t),Pv)]
        print("variant",variant,"t",t,"f-values on Lambda(Q_t-P):",[dot(f,d) for f in ns],"rank kill+d",rank(kill+[d]))
names=['lin9','lin8','lin7','lin6','combo9','q81','q8w','q71','q7w','q6','q5','P']
for variant in (0,1):
    g=lambda v:conj(v) if variant else v
    q9=[g(tuple(q)) for n,q,l in G['9'] if tuple(q)!=(0,0)][0]; m=mul(q9,theta)
    combo=[(m[0]*a+m[1]*b)%p for a,b in zip(quad['91'],quad['9w'])]
    kill=[lin[k]+[0]*10 for k in (9,8,7,6)]+[[0]*5+combo]+[[0]*5+quad[k] for k in ('81','8w','71','7w','6','5')]+[Pv]
    t=list(R_)[0]; d=[(a-b)%p for a,b in zip(vec(t),Pv)]
    M=[[kill[i][j] for i in range(12)]+[d[j]] for j in range(15)]
    Rr,piv=rref(M); print("variant",variant,"t",t,dict(zip(names,[Rr[i][12] for i in range(12)])))
    # also decomposition with full 9-rows (no global relation)
    kill2=[lin[k]+[0]*10 for k in (10,9,8,7,6)]+[[0]*5+quad[k] for k in ('101','10w','91','9w','81','8w','71','7w','6','5')]
    print(" rank full local rows",rank(kill2))
