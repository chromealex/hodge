import sys,time
from driver import *
NP=60
pari('w'); pari('Kpol=w^2+w+1; Phi=subst(polcyclo(11,y),y,y+1); NP=%d;'%NP)
def setup(D,kap,quad):
    pari('R=polrootspadic(x^3-%d,11,NP)[1]; X=Mod(%s,Kpol); kp=%d+%d*X+%d*X^2; b=kp/4;'%(D,'R*w' if quad else 'R',*kap))
def finish(ctx,res,YQ_gp,shift):
    out=[]
    for j,T in enumerate(res):
        h0=T[0]
        hp='Mod(%s,Phi)'%('+'.join('Mod(%d+%d*w,Kpol)*y^%d'%(a,b,k) for k,(a,b) in enumerate(h0)))
        val=pari('(-2)*Mod(y,Phi)^(%d-%d)/(%s)*(%s)/11^3/%d'%(shift,j,YQ_gp,hp,ctx.SC))
        # size of other x-components (min valuation over coefficients, 11-adic, unscaled)
        oth=min([min(int(pari.valuation(z[0],11)) if z[0] else 999,int(pari.valuation(z[1],11)) if z[1] else 999) for h in T[1:] for z in h])-ctx.S
        out.append((val,oth))
    return out
def resid(val):
    v=pari.lift(val); c=pari.lift(pari.polcoef(v,0,pari('y')))
    return [int(pari.lift(pari.Mod(pari.truncate(pari.polcoef(c,e,pari('w')))*1,11))) if True else 0 for e in (0,1)]
if __name__=="__main__":
    ctx=Ctx(N=30,S=12,NT=int(sys.argv[1]) if len(sys.argv)>1 else 300)
    eE,gE=universal(ctx.NT)
    setup(5,(1,-4,2),1)
    pari('YP=(-2-X)/(-2+X); YQ=Mod(1,Phi)*YP;')
    UQ=[(1,0)]+[ZK]*9; b=pk(pari('b'),ctx.N+ctx.S)
    t0=time.time()
    res=run(ctx,UQ,b,None,eE,gE)
    out=finish(ctx,res,'YQ',0)
    for j,(v,o) in enumerate(out): print(j,resid(v),"other-x min val",o)
    print("time",time.time()-t0)
