import sys,json
from loc import *
D=2;kap=tuple(int(c) for c in sys.argv[2].split(","));NAME=sys.argv[3]
out={}
# ---- quadratic place (regime R3: b non-11th power, leading square D a square in F121)
P=Place(D,kap,1,NT=int(sys.argv[1]) if len(sys.argv)>1 else 600)
print("quad sqrt residue",P.s0)
L0=P.log('H1*U0','Y0')
pari('LP0=%s'%('['+','.join(str(z) for z in L0)+']'))
print("v(Lambda(P0)) lam-units:",[P.lamval('LP0[%d]'%(j+1)) for j in range(5)])
rows={}
# D5 = P0 - iota P0 : Lambda = 2 Lambda(P0-inf), i=5
pari('LL=2*LP0'); rows['5']=P.row(None,5)
for k in range(10,6,-1):
    for cname,cexpr in (('1','1'),('w','Mod(w,Kpol)')):
        chk=P.point_from_Y('Y0+H1*%s*lamH^%d'%(cexpr,k),'q')
        L=P.log('U_q','Y_q')
        pari('LL=%s-LP0'%('['+','.join(str(z) for z in L)+']'))
        vv=[P.lamval('LL[%d]'%(j+1)) for j in range(5)]
        rows['%d%s'%(k,cname)]=P.row(None,10-k)
        print(k,cname,"point check val",chk," v(Lambda(D_k)):",vv," row",rows['%d%s'%(k,cname)])
# k=6: c with Tr(6 y0 c)=0 : c=(1+2w)/(6 y0res)
y0=P.s0
pari('cc=lift(lift(Mod(Mod(1+2*w,11),Kpol)/(6*Mod(Mod(%d+%d*w,11),Kpol))))'%y0)
chk=P.point_from_Y('Y0+H1*Mod(cc+O(11^NP),Kpol)*lamH^6','q')
L=P.log('U_q','Y_q'); pari('LL=%s-LP0'%('['+','.join(str(z) for z in L)+']'))
rows['6']=P.row(None,4)
print(6,"point check",chk,"v",[P.lamval('LL[%d]'%(j+1)) for j in range(5)],"row",rows['6'])
print("D5 row",rows['5'])
json.dump({k:v for k,v in rows.items()},open(NAME+'-quad-rows.json','w'))
