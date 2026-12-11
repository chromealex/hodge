import sys,json
from loc import *
D=2;kap=(1,-2,1)
P=Place(D,kap,0,NT=int(sys.argv[1]) if len(sys.argv)>1 else 400)
print("lin sqrt residue",P.s0)
L0=P.log('H1*U0','Y0'); pari('LP0=%s'%('['+','.join(str(z) for z in L0)+']'))
print("v(Lambda(P0)):",[P.lamval('LP0[%d]'%(j+1)) for j in range(5)])
rows={}
for k in range(10,5,-1):
    chk=P.point_from_Y('Y0+H1*lamH^%d'%k,'q')
    L=P.log('U_q','Y_q'); pari('LL=%s-LP0'%('['+','.join(str(z) for z in L)+']'))
    rows[str(k)]=P.row(None,10-k,norm=True)
    print(k,"chk",chk,"v",[P.lamval('LL[%d]'%(j+1)) for j in range(5)],"row",rows[str(k)])
# P (U=1) log at linear place via engine
pari('YP=(-2-X)/(-2+X)')
LPt=P.log('H1*Mod(1+O(11^NP),Kpol)','H1*YP')
print("P raw log res:",[ [int(pari.lift(pari.Mod(pari.truncate(pari.polcoef(pari.lift(pari.polcoef(pari.lift(z),0,pari('y'))),e,pari('w'))),11))) for e in (0,1)] for z in LPt])
json.dump(rows,open('j8-lin-rows.json','w'))
