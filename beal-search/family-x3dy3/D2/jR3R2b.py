"""linear R3 rows via engine + P logs (engine) for j=1/j=7. usage: name k0,k1,k2 t0 NT"""
import sys,json
from loc import *
name=sys.argv[1]; kap=tuple(int(c) for c in sys.argv[2].split(',')); t0=sys.argv[3]; NT=int(sys.argv[4])
D=2
def res5(L):
    out=[]
    for z in L:
        c=pari.lift(pari.polcoef(pari.lift(z),0,pari('y'))); pr=[]
        for e in (0,1):
            q=pari.polcoef(c,e,pari('w'))
            assert q==0 or pari.valuation(q,11)>=0,("nonintegral",q)
            pr.append(int(pari.lift(pari.Mod(pari.truncate(q),11))) if q!=0 else 0)
        out.append(pr)
    return out
out={}
# quadratic: P log by engine (cross-check of the AR143 formula)
Pq=Place(D,kap,1,NT=NT)
pari('YP=(%s-X)/(%s+X)'%(t0,t0))
out['Pquad_engine']=res5(Pq.log('H1*Mod(1+O(11^NP),Kpol)','H1*YP'))
print("P quad engine",out['Pquad_engine'],flush=True)
# linear R3
P=Place(D,kap,0,NT=NT)
print("lin sqrt residue",P.s0,flush=True)
assert P.s0[1]==0,"not R3 at linear"
L0=P.log('H1*U0','Y0'); pari('LP0=%s'%('['+','.join(str(z) for z in L0)+']'))
print("v(Lambda(P0)):",[P.lamval('LP0[%d]'%(j+1)) for j in range(5)])
rows={}
pari('LL=2*LP0'); rows['5']=P.row(None,5)
for k in range(10,6,-1):
    chk=P.point_from_Y('Y0+H1*lamH^%d'%k,'q')
    L=P.log('U_q','Y_q'); pari('LL=%s-LP0'%('['+','.join(str(z) for z in L)+']'))
    rows[str(k)]=P.row(None,10-k)
    print(k,"chk",chk,"v",[P.lamval('LL[%d]'%(j+1)) for j in range(5)],"row",rows[str(k)],flush=True)
pari('YP=(%s-X)/(%s+X)'%(t0,t0))
out['Plin']=res5(P.log('H1*Mod(1+O(11^NP),Kpol)','H1*YP'))
out['lin']=rows; out['y0lin']=P.s0
print("P lin",out['Plin'])
json.dump(out,open('%s-lin.json'%name,'w'))
