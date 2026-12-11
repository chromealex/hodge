exec(open('j8f.py').read().split("for variant in (0,1):")[0])
def cXt(X,t):
    e=kap121(X);s=((t+X[0])%p,X[1]%p);return mul(mul((3*e[0]%p,3*e[1]%p),X),inv(mul(s,s)))
for t in (63%11,):
    cl=cXt((R%p,0),t);cq=cXt((0,R%p),t);cv63=[cl[0]]*5+list(cq)*5
    for variant in (0,1):
        g=lambda v:conj(v) if variant else v
        q9=[g(tuple(q)) for n,q,l in G['9'] if tuple(q)!=(0,0)][0]; m=mul(q9,theta)
        combo=[(m[0]*a+m[1]*b)%p for a,b in zip(quad['91'],quad['9w'])]
        kill=[lin[k]+[0]*10 for k in (9,8,7,6)]+[[0]*5+combo]+[[0]*5+quad[k] for k in ('81','8w','71','7w','6','5')]+[Pv]
        ns=nullspace(kill,15)
        print("variant",variant,"c63",cl,cq,"f(c63):",[dot(f,cv63) for f in ns],"rank kill+c63",rank(kill+[cv63]), "rank kill(noP)+c63", rank(kill[:-1]+[cv63]))
