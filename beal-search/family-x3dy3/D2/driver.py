import sys,json
from inflog import *
def pk(z,N):
    """PARI K element (Mod(poly in w with padic/rational coeffs, w^2+w+1) or padic) -> integer pair mod 11^N"""
    M=p**N
    z=pari.lift(z) if str(pari.type(z))=="t_POLMOD" else z
    out=[]
    for e in (0,1):
        c=pari.polcoef(z,e,pari('w'))
        if str(pari.type(c))=="t_PADIC": c=pari.truncate(c)
        c=pari.Mod(c,M); out.append(int(pari.lift(c)))
    return tuple(out)
def ph(h,N):
    """PARI H element Mod(poly in y over K, Phi) -> list of 10 integer pairs"""
    hl=pari.lift(h)
    return [pk(pari.polcoef(hl,k,pari('y')),N) for k in range(10)]
GP=r'''
Kpol=w^2+w+1; Phi=subst(polcyclo(11,y),y,y+1);
NT=%d; lamE=Mod(y,Phi);
gE=vector(10,i,binomial(11,i)/lamE^i);
eE=vector(NT+1); eE[1]=Mod(1,Phi);
for(n=1,NT, my(s=Mod(0,Phi)); for(i=1,min(10,n), s+=gE[i]*(n-i/2)*eE[n-i+1]); eE[n+1]=-s/n);
'''
def universal(NT):
    pari('w'); pari(GP%NT)
    return pari('eE'), pari('gE')
def run(ctx,UQ,b,YQinvlam5,eE,gE,lamshift=5):
    """returns list over j of H elements (PARI) equal to lambda^lamshift * Lambda_j, as computed; YQinvlam5 = lambda^lamshift/YQ in H (PARI)"""
    N=ctx.N;NT=ctx.NT
    en=[ph(e,N+ctx.S) for e in eE]   # exact -> integers
    eng=Eng(ctx,UQ,b)
    c0=eng.cx[0]
    hp='Mod(%s,Phi)'%('+'.join('Mod(%d+%d*w+O(11^%d),Kpol)*y^%d'%(a,bb,N+ctx.S,k) for k,(a,bb) in enumerate(c0)))
    ci=pari('(%s)^(-1)*%d'%(hp,ctx.SC))   # scaled inverse, coefficients integral
    ciH=ph(ci,N+ctx.S)
    # V = x^10 - sum_{i=1}^{10} c_i x^(i-1)
    V=[[ZK]*10 for _ in range(11)]
    V[10]=[(1,0)]+[ZK]*9
    for i in range(1,11):
        V[i-1]=[kadd(z,(-q[0],-q[1])) for z,q in zip(V[i-1],eng.cx[i])]
    SC=ctx.SC
    xinv=eng.norm([hmul_raw(h,ciH) for h in V])
    lam=[ZK,(1,0)]+[ZK]*8
    X=[[ZK]*10,[(SC,0)]+[ZK]*9]+[[ZK]*10 for _ in range(9)]
    UmX=eng.add(eng.const(UQ),[[(-a,-b) for (a,b) in h] for h in X])
    t=eng.mul(eng.hscal(lam,UmX),xinv)
    # check x*xinv=1
    one=eng.mul(X,xinv); assert one[0][0][0]%p**N==SC%p**N and all(z==ZK or (z[0]%p**(N)==0 and z[1]%p**N==0) for h in one for z in h if z is not one[0][0]),"inverse check"
    L3=p**3
    Ssum=[eng.norm([[ZK]*10 for _ in range(11)]) for _ in range(5)]
    Esum=eng.norm([[ZK]*10 for _ in range(11)])
    tp=eng.const([(1,0)]+[ZK]*9)
    # lambda powers in H
    lp=[[(1,0)]+[ZK]*9]
    for k in range(5):lp.append(hmul_raw(lp[-1],lam))
    for n in range(NT+1):
        Esum=eng.add(Esum,eng.hscal(en[n],tp))
        for j in range(5):
            num=[ZK]*10
            for i in range(0,min(j,n)+1):
                h=hmul_raw(lp[j-i],en[n-i]); num=[kadd(a,(comb(j,i)*z[0],comb(j,i)*z[1])) for a,z in zip(num,h)]
            den=9-2*j+2*n; vd=0;dd=den
            while dd%p==0:dd//=p;vd+=1
            mult=(L3//p**vd)*pow(dd,-1,ctx.MOD)
            num=[(z[0]*mult,z[1]*mult) for z in num]
            Ssum[j]=eng.add(Ssum[j],eng.hscal(num,tp))
        tp=eng.mul(tp,t)
    # g(t)
    g=eng.const([(1,0)]+[ZK]*9); tpw=eng.const([(1,0)]+[ZK]*9)
    gH=[ph(z,N+ctx.S) for z in gE]
    for i in range(1,11):
        tpw=eng.mul(tpw,t); g=eng.add(g,eng.hscal(gH[i-1],tpw))
    gE_=eng.mul(g,Esum)
    xp=X; res=[]
    for j in range(5):
        xp=eng.mul(xp,X) if j>0 else X
        T=eng.mul(eng.mul(xp,gE_),Ssum[j])
        res.append(T)
    return res
