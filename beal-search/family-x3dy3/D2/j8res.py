"""Raw logs Lambda(Q_t - infty) at both 11-adic places for local points with given rational t (j=8, D=2)."""
import json,sys
from loc import *
D=2;kap=(1,-2,1)
ts=[int(x) for x in sys.argv[1].split(',')]
out={}
for quad in (0,1):
    P=Place(D,kap,quad,NT=300)
    pari('root11K(z,f)=my(e=lift(Mod(11,11^f-1)^(-1)),tau=teichK(lift(z),f),w1=z/tau,s=sum(n=0,70,binomial(1/11,n)*(w1-1)^n)); tau^e*s')
    for t in ts:
        pari('tt=%d; wq=kp*(tt^3+%d)/(tt+X)^3; Uq=root11K(wq,%d); YQ=(tt-X)/(tt+X);'%(t,D,2 if quad else 1))
        chk=pari('Uq^11-b*(1+3*YQ^2)'); 
        L=P.log('H1*Uq','H1*YQ')
        res=[]
        for z in L:
            c=pari.lift(pari.polcoef(pari.lift(z),0,pari('y')))
            pr=[]
            for e in (0,1):
                q=pari.polcoef(c,e,pari('w'))
                pr.append((int(pari.valuation(q,11)) if q!=0 else 99, int(pari.lift(pari.Mod(pari.truncate(q*11**5),11**6))) if q!=0 else 0))
            res.append(pr)
        vals=[P.lamval('Mod(%s,Phi)'%pari.lift(z)) for z in L]
        print("quad",quad,"t",t,"chk val",P.lamval('Mod(1,Phi)*(%s)'%chk) if chk!=0 else 'exact',"lamvals",vals,flush=True)
        out.setdefault(str(t),{})[quad]=[[str(pari.lift(pari.polcoef(pari.lift(z),0,pari('y'))))] for z in L]
json.dump(out,open('j8-res-%s.json'%sys.argv[1].replace(',','_'),'w'))
