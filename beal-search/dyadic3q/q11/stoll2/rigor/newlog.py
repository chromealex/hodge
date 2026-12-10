exec(open('newdir.py').read().split("random.seed")[0])
from fractions import Fraction
k,u,dnew=eval(open('newpt.txt').read())
NW=330; MOD=3**NW; E=7; OUTP=37
g('sabs=piM^%d*nfbasistoalg(M,%s~); sv=nfalgtobasis(M,sabs);'%(k,str(u).replace(' ','')))
assert delta_of('sabs')==dnew
def v3(x):
    x=Fraction(x)
    if x==0: return 10**9
    n,d=x.numerator,x.denominator; v=0
    while n%3==0: n//=3; v+=1
    while d%3==0: d//=3; v-=1
    return v
def binom(r,n):
    out=Fraction(1)
    for t in range(n): out*= (r-t)
    for t in range(1,n+1): out/=t
    return out
forms=[(0,1),(1,1),(2,1),(0,2),(1,2),(2,2),(3,2),(4,2),(5,2),(6,2)]
g('spow=vector(1,i,0);')
# precompute powers s^k as nf-basis integer vectors mod 3^NW
KMAX=11*170+8
pows=[None]*(KMAX+1)
g('cur=nfalgtobasis(M,1);')
pw=[]
import time; t0=time.time()
g('SP=vector(%d); cur=nfalgtobasis(M,1); for(t=1,%d, cur=nfeltmul(M,cur,sv); cur=apply(c->c%%(3^%d),cur); SP[t]=cur);'%(KMAX,KMAX,NW))
print('powers', time.time()-t0, flush=True)
res=[]
for (i,j) in forms:
    acc=g('vector(6,t,0)~')
    nmax=None
    for nn in range(0,171):
        q=binom(Fraction(-j,3),nn)*Fraction(-1,2)**nn/(11*nn+i+1)*3**E
        kk=11*nn+i+1
        m=v3(q)
        vec=g('SP[%d]'%kk)
        if m<0:
            ok=int(g('my(v=SP[%d]); vecmin(apply(c->if(c,valuation(c,3),999),v))'%kk))
            assert ok>=-m+OUTP+5 or ok>=-m, (i,j,nn,ok,m)
            if ok < -m: raise Exception('not divisible')
            vec=g('SP[%d]/3^%d'%(kk,-m))
            qq=q*3**(-m)
        else:
            qq=q
        # qq is a 3-adic unit times 3^max(m,0); reduce rational to integer mod MOD
        num,den=qq.numerator,qq.denominator
        r=(num*pow(den,-1,MOD))%MOD
        acc=g('(%s + %d*%s)'%('acc' if False else acc, r, vec)) if False else pari('(%s)+(%s)*(%s)'%(acc,r,vec)) if False else acc+pari(r)*vec
        tv=int(g('my(v=%d*SP[%d]); 1'%(1,kk)))
        # stopping: valuation bound of remaining terms
        vt=(kk)/6.0+m
        if nn>20 and vt> OUTP+12: nmax=nn; break
    G=g('nfbasistoalg(M,%s)*aM^(-%d)'%(acc,j))
    tr=g('lift(rnfelttrace(rnf3, rnfeltabstorel(rnf3, %s)))'%G)
    c0=g('polcoef(%s,0,y)'%tr); c1=g('polcoef(%s,1,y)'%tr)
    def red(c):
        c=Fraction(int(g('numerator(%s)'%c)), int(g('denominator(%s)'%c)))
        assert v3(c)>=0, ('neg val', v3(c))
        return (c.numerator*pow(c.denominator,-1,3**OUTP))%3**OUTP
    res.append((red(c0),red(c1))); print((i,j),'nmax',nmax,'v3',v3(Fraction(int(g('numerator(%s)'%c0)),int(g('denominator(%s)'%c0)))),flush=True)
open('newlog.txt','w').write(repr(res))
print('done', time.time()-t0)
