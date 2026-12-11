import sys,time,json
from test_engine import *
GP2=r'''
teichK(beta,f)=my(q=11^f, z=Mod(lift(beta)+O(11^NP),Kpol)); for(i=1,NP+2, z=z^q); z;
invsqrtH(uu,r0)=my(r=r0); for(i=1,14, r=r*(3-uu*r^2)/2); r;
'''
def p0setup(D,kap,quad):
    setup(D,kap,quad)
    pari('teichK(beta,f)=my(q=11^f, z=Mod(lift(beta)+O(11^NP),Kpol)); for(i=1,NP+2, z=z^q); z')
    pari('invsqrtH(uu,r0)=my(r=r0); for(i=1,14, r=r*(3-uu*r^2)/2); r')
    f=2 if quad else 1
    pari('bl=lift(b); bm=Mod(Mod(truncate(polcoef(bl,0,w))+truncate(polcoef(bl,1,w))*w,11),Kpol); U0=teichK(lift(lift(bm^(11^(%d-1)))),%d);'%(f,f))
    pari('Y02=(U0^11/b-1)/3; H1=Mod(1,Phi); lamH=Mod(y,Phi)*(1+O(11^NP)); u=H1*Y02/lamH^10;')
    ur=pari('[lift(lift(polcoef(lift(u),0,y)))]')
    # residue sqrt search
    pari('ures=Mod(Mod(truncate(polcoef(lift(polcoef(lift(u),0,y)),0,w))+truncate(polcoef(lift(polcoef(lift(u),0,y)),1,w))*w,11),Kpol)')
    s0=None
    for a in range(11):
        for c in range(11 if quad else 1):
            if pari('Mod(Mod(%d+%d*w,11),Kpol)^2==ures'%(a,c)): s0=(a,c);break
        if s0:break
    if s0 is None: return None
    pari('ri=H1*Mod(lift(lift(1/Mod(Mod(%d+%d*w,11),Kpol)))+O(11^NP),Kpol); r=invsqrtH(u,ri); sq=u*r; Y0=lamH^5*sq; invsq=r;'%s0)
    chk=pari('valuation(lift(lift(polcoef(lift(Y0^2-H1*Y02),0,y)))+O(11^NP),11)')
    return s0
if __name__=="__main__":
    D=int(sys.argv[1]); kap=tuple(int(c) for c in sys.argv[2].split(',')); quad=int(sys.argv[3]); NT=int(sys.argv[4])
    ctx=Ctx(N=30,S=12,NT=NT)
    eE,gE=universal(NT)
    s0=p0setup(D,kap,quad); print("sqrt residue",s0)
    UQ=ph(pari('H1*U0'),ctx.N+ctx.S); b=pk(pari('b'),ctx.N+ctx.S)
    t0=time.time(); res=run(ctx,UQ,b,None,eE,gE)
    # finish with lambda^5 Lambda = -2 lambda^(-j) * invsq * T /11^3
    for j,T in enumerate(res):
        h0=T[0]
        hp='Mod(%s,Phi)'%('+'.join('Mod(%d+%d*w,Kpol)*y^%d'%(a,bb,k) for k,(a,bb) in enumerate(h0)))
        val=pari('(-2)*Mod(y,Phi)^(-%d)*invsq*(%s)/11^3/%d'%(j,hp,ctx.SC))
        oth=min([min(int(pari.valuation(z[0],11)) if z[0] else 999,int(pari.valuation(z[1],11)) if z[1] else 999) for h in T[1:] for z in h])-ctx.S
        lv=pari.lift(val); c0=pari.polcoef(lv,0,pari('y'))
        vals=[int(pari.valuation(pari.polcoef(pari.lift(pari.polcoef(lv,k,pari('y'))),e,pari('w')),11)) if pari.polcoef(pari.lift(pari.polcoef(lv,k,pari('y'))),e,pari('w'))!=0 else 99 for k in range(10) for e in (0,1)]
        print(j,"res(lam^5 Lambda)=",resid(val),"min coeff val",min(vals),"other-x",oth)
    print("time",time.time()-t0)
