import cypari2, sys
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__))); import unp
pari=cypari2.Pari(); pari.allocatemem(4*10**9); g=pari
g('K=bnfinit(y^2+y+1,1); rnf=rnfinit(K, x^11-2); Lpol=rnf.polabs; L=nfinit(Lpol);')
g('tt=rnfeltreltoabs(rnf, Mod(x,x^11-2)); zz=rnfeltreltoabs(rnf, Mod(y,y^2+y+1)); lam=1-zz; th=tt;')
g('P3=idealprimedec(L,3);')
g('bidv=vector(#P3,i,idealstar(L, idealpow(L,P3[i],floor(3*P3[i].e/2)+2), 1));')
g('''loc3(x)= my(res=[]); for(i=1,#P3, my(a=nfeltval(L,x,P3[i]), u=nfeltdiv(L,x,nfeltpow(L,lam,a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%3==0, res=concat(res,[lg[j]]) ) )); Mod(res,3);''')
M3=3**80
gens=unp.load(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','gens4.pkl'))
def loc(expr): return [int(c) for c in g('lift(loc3(lift(%s)))'%expr)]
# F3 linear algebra
def rref(rows):
    R=[list(r) for r in rows]; piv=[]; out=[]
    for r in R:
        r=[x%3 for x in r]
        for (pc,pr) in zip(piv,out):
            if r[pc]: c=r[pc]; r=[(a-c*b)%3 for a,b in zip(r,pr)]
        nz=[i for i,x in enumerate(r) if x]
        if nz:
            i=nz[0]; inv=1 if r[i]==1 else 2; r=[(x*inv)%3 for x in r]
            # reduce existing
            for k in range(len(out)):
                if out[k][i]: c=out[k][i]; out[k]=[(a-c*b)%3 for a,b in zip(out[k],r)]
            piv.append(i); out.append(r)
    return piv,out
def rank(rows): return len(rref(rows)[0])
