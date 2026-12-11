import json
from loc import *
D=2;kap=(1,100,-80)
P=Place(D,kap,1,NT=300)
pari('YP=(-5/4-X)/(-5/4+X)')
L=P.log('H1*Mod(1+O(11^NP),Kpol)','H1*YP')
res=[]
for z in L:
    c=pari.lift(pari.polcoef(pari.lift(z),0,pari('y')));pr=[]
    for e in (0,1):
        q=pari.polcoef(c,e,pari('w')); assert q==0 or pari.valuation(q,11)>=0
        pr.append(int(pari.lift(pari.Mod(pari.truncate(q),11))) if q!=0 else 0)
    res.append(pr)
print("P quad",res,"y0",P.s0)
json.dump({'P2':res,'y0':P.s0},open('j10-P.json','w'))
