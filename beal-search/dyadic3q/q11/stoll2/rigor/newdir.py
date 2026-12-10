from setup import *
import random, sys
My=[gd for gd,_,_ in gens]; r0=rank(My)
g('rnf3=rnfinit(K, x^3+2); M=nfinit(rnf3.polabs); PM=idealprimedec(M,3); wP=PM[1];')
print('M primes over 3', g('apply(p->[p.e,p.f],PM)'))
g('piM=nfbasistoalg(M, idealappr(M, Mat([wP,1]))); if(nfeltval(M,piM,wP)!=1, error("pi"));')
g('aM=rnfeltreltoabs(rnf3, Mod(x,x^3+2)); zM=rnfeltreltoabs(rnf3, Mod(y,y^2+y+1));')
g("mulmat3(c0,c1,c2)= [c0, -2*c2, -2*c1; c1, c0, -2*c2; c2, c1, c0];")
def delta_of(sabs):
    g('sr=lift(rnfeltabstorel(rnf3, %s)); cs=vector(3,i,Mod(polcoef(sr,i-1,x),y^2+y+1)); h=charpoly(mulmat3(cs[1],cs[2],cs[3]),x);'%sabs)
    return [int(c) for c in g('hh=sum(i=0,3, subst(lift(polcoef(h,i)),y,zz)*th^i); lift(loc3(hh))')]
random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 7)
n=0
for it in range(3000):
    u=[random.randrange(-3,4) for _ in range(6)]
    k=random.choice([1,1,1,2,3,5])
    sabs='piM^%d*nfbasistoalg(M,%s~)'%(k,str(u).replace(' ',''))
    if int(g('nfeltval(M,%s,wP)'%sabs))>40: continue
    d=delta_of(sabs); n+=1
    if rank(My+[d])>r0:
        print('NEW', k, u, d, 'v_w(s)=', g('nfeltval(M,%s,wP)'%sabs), flush=True)
        open('newpt.txt','w').write(repr((k,u,d))); break
print('tested',n)
