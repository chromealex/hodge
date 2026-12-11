"""Local 11-adic generators and raw-log rows for C: U^11=b(1+3Y^2) at a place of E over 11 (all regimes),
using the exact engine (inflog.py/driver.py) for absolute logs of points in the good-model infinity disc."""
import sys,json
from test_engine import *
from p0 import p0setup
def Hstr(h,N):
    return 'Mod(%s,Phi)'%('+'.join('Mod(%d+%d*w+O(11^%d),Kpol)*y^%d'%(a,bb,N,k) for k,(a,bb) in enumerate(h)))
class Place:
    def __init__(s,D,kap,quad,NT=600,N=30):
        s.ctx=Ctx(N=N,S=12,NT=NT); s.quad=quad
        s.eE,s.gE=universal(NT)
        pari('w'); pari('Kpol=w^2+w+1; Phi=subst(polcyclo(11,y),y,y+1); NP=%d;'%(N+14))
        s0=p0setup(D,kap,quad) if quad else s.lin_setup(D,kap)
        s.s0=s0
        s.b=pk(pari('b'),N+12)
        pari('lamH=Mod(y,Phi)*(1+O(11^NP)); zet=1+lamH;')
    def lin_setup(s,D,kap):
        # linear place, allow sqrt residue in F121 (regime R2: Y0 in H'=H(w))
        setup(D,kap,0)
        pari('teichK(beta,f)=my(q=11^f, z=Mod(lift(beta)+O(11^NP),Kpol)); for(i=1,NP+2, z=z^q); z')
        pari('invsqrtH(uu,r0)=my(r=r0); for(i=1,14, r=r*(3-uu*r^2)/2); r')
        pari('bl=lift(b); bm=Mod(Mod(truncate(polcoef(bl,0,w)),11),Kpol); U0=teichK(lift(lift(bm)),1);')
        pari('Y02=(U0^11/b-1)/3; H1=Mod(1,Phi); lamH=Mod(y,Phi)*(1+O(11^NP)); u=H1*Y02/lamH^10;')
        pari('ures=Mod(Mod(truncate(polcoef(lift(polcoef(lift(u),0,y)),0,w))+truncate(polcoef(lift(polcoef(lift(u),0,y)),1,w))*w,11),Kpol)')
        for a in range(11):
            for c in range(11):
                if pari('Mod(Mod(%d+%d*w,11),Kpol)^2==ures'%(a,c)):
                    pari('ri=H1*Mod(lift(lift(1/Mod(Mod(%d+%d*w,11),Kpol)))+O(11^NP),Kpol); r=invsqrtH(u,ri); sq=u*r; Y0=lamH^5*sq; invsq=r;'%(a,c))
                    return (a,c)
    def log(s,UQ,YQ):
        """UQ,YQ: PARI H expressions (strings of GP variables). returns list of 5 PARI H elements Lambda_j(Q-infty)."""
        N=s.ctx.N
        UQh=ph(pari(UQ),N+12)
        res=run(s.ctx,UQh,s.b,None,s.eE,s.gE)
        out=[]
        for j,T in enumerate(res):
            v=pari('(-2)*lamH^(-%d)/(%s)*(%s)/11^3/%d'%(j,YQ,Hstr(T[0],N+12),s.ctx.SC))
            out.append(v)
        return out
    def point_from_Y(s,Yexpr,name):
        """U near U0 with U^11=b(1+3Y^2): sets GP variables U_name,Y_name."""
        pari('Y_%s=%s; rho=b*(1+3*Y_%s^2)/(H1*U0)^11;'%(name,Yexpr,name))
        # valuation of rho-1 in lambda units
        for it in range(3):
            d=s.lamval('rho-1')
            if d>=12: break
            assert d==11,("depth",d)
            # AS digit: (1+lam u)^11 = 1 + lam^11 (u^11-u) + ...; need u^11-u = eps11
            e11=pari('lift(polcoef(lift((rho-1)/lamH^11),0,y))')
            found=None
            for a in range(11):
                for c in range(11):
                    z=pari('Mod(Mod(%d+%d*w,11),Kpol)'%(a,c))
                    if pari('(%s)^11-(%s)==Mod(Mod(lift(%s),11),Kpol)'%(z,z,'Mod(Mod(truncate(polcoef(%s,0,w))+truncate(polcoef(%s,1,w))*w,11),Kpol)'%(e11,e11))):
                        found=(a,c);break
                if found:break
            assert found,"no AS root"
            pari('Vc=1+lamH*Mod(%d+%d*w+O(11^NP),Kpol); rho=rho/Vc^11; Vacc=if(type(Vacc)=="t_POLMOD",Vacc,1)*Vc;'%found)
        pari('Vb=sum(n=0,60,binomial(1/11,n)*(rho-1)^n);')
        pari('U_%s=H1*U0*Vb*if(type(Vacc)=="t_POLMOD",Vacc,1); kill(Vacc);'%name)
        chk=s.lamval('U_%s^11-b*(1+3*Y_%s^2)'%(name,name))
        return chk
    def lamval(s,expr):
        v=pari('my(z=lift(%s),m=oo); for(k=0,9,my(c=lift(polcoef(z,k,y))); for(e=0,1,my(q=polcoef(c,e,w)); if(q!=0,m=min(m,10*valuation(q,11)+k)))); m'%expr)
        return v
    def row(s,L,i,norm=False):
        """K-residue of Tr_{H/K}((1-zeta^(j+1))^i Lambda_j) (plus tau-conjugate if norm), j=0..4 -> list of 5 pairs mod 11"""
        pari('trHK(z)=my(p=lift(z)); 10*polcoef(p,0,y)+sum(m=1,9,11*(-1)^m*polcoef(p,m,y))')
        pari('tauK(c)=Mod(subst(lift(c),w,-1-w),Kpol)')
        out=[]
        for j in range(5):
            pari('LLj=0'); 
            t=pari('trHK((1-zet^%d)^%d*LLj)'%(j+1,i)) if False else None
            out.append(None)
        res=[]
        for j in range(5):
            v=pari('trHK((1-zet^%d)^%d*(%s))'%(j+1,i,'LL[%d]'%(j+1)))
            if norm: v=pari('(%s)+tauK(%s)'%(v,v))
            c=pari.lift(v)
            pr=[]
            for e in (0,1):
                q=pari.polcoef(c,e,pari('w'))
                assert q==0 or int(pari.valuation(q,11))>=0,("nonintegral",j,q)
                pr.append(int(pari.lift(pari.Mod(pari.truncate(q),11))) if q!=0 else 0)
            res.append(tuple(pr))
        return res
