import json
exec(open('j8f.py').read().split("L=json.load(open('j8-lin-rows.json'))")[0])
Lj=json.load(open('j10-lin.json')); Q=json.load(open('j10-quad-rows.json')); Pj=json.load(open('j10-P.json')); G=json.load(open('glob-D2.json'))
fl=lambda r:[c for pr in r for c in pr]
lin=dict(zip(('10','9','8','7','6'),Lj['lin'])); quad={k:fl(v) for k,v in Q.items()}
P1=Lj['P1']; P2=fl(Pj['P2']); Pv=P1+P2
print("lin rank",rank(list(lin.values())),"deep",rank([lin[k] for k in ('9','8','7','6')]),"quad rank",rank(list(quad.values())),"k<=9",rank([quad[k] for k in ('91','9w','81','8w','71','7w','6','5')]))
M=[[lin[k][j] for k in ('10','9','8','7','6')]+[P1[j]] for j in range(5)]
R_,piv=rref(M);print("P lin coeffs:",[R_[i][5] for i in range(5)])
R=73;tt=(-5*pow(4,-1,11))%11;kap=(1,100,-80)
def kap121(X): return ((kap[0]+kap[1]*X[0]+kap[2]*mul(X,X)[0])%p,(kap[1]*X[1]+kap[2]*mul(X,X)[1])%p)
def cX(X):
    e=kap121(X);s=((tt+X[0])%p,X[1]%p);return mul(mul((3*e[0]%p,3*e[1]%p),X),inv(mul(s,s)))
cl=cX((R%p,0));cq=cX((0,R%p));cv=[cl[0]]*5+list(cq)*5
print("c",cl,cq)
theta=mul((1,2),(pow(3,-1,p),0));it=inv(theta);y0=tuple(Pj['y0'])
for variant in (0,1):
    g=lambda v:conj(v) if variant else v
    line=mul(y0,it)
    amb=[list(g(tuple(q)))+list(mul(theta,tuple(l))) for n,q,l in G['5']]
    _,piv=rref([list(r) for r in zip(*amb)])
    cond=[]
    for i in piv:
        n,q,l=G['5'][i]; qq=g(tuple(q)); tl=mul(theta,tuple(l)); cond.append([tl[0],(qq[0]*line[1]-qq[1]*line[0])%p])
    print("variant",variant,"d5 condition matrix",cond,"rank",rank(cond))
    q9=[g(tuple(q)) for n,q,l in G['9'] if tuple(q)!=(0,0)][0]; m=mul(q9,theta)
    combo=[(m[0]*a+m[1]*b)%p for a,b in zip(quad['91'],quad['9w'])]
    kill=[lin[k]+[0]*10 for k in ('9','8','7','6')]+[[0]*5+combo]+[[0]*5+quad[k] for k in ('81','8w','71','7w','6','5')]+[Pv]
    ns=nullspace(kill,15)
    print("  constraints rank",rank(kill),"f-space",len(ns),"f(c):",[dot(f,cv) for f in ns])
