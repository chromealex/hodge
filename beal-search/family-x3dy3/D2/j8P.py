import json
from loc import *
D=2;kap=(1,-2,1)
out={}
for quad in (0,1):
    P=Place(D,kap,quad,NT=200)
    pari('YP=(-2-X)/(-2+X)')
    L=P.log('H1*Mod(1+O(11^NP),Kpol)','H1*YP')
    res=[[int(pari.lift(pari.Mod(pari.truncate(pari.polcoef(pari.lift(pari.polcoef(pari.lift(z),0,pari('y'))),e,pari('w'))),11))) if pari.polcoef(pari.lift(pari.polcoef(pari.lift(z),0,pari('y'))),e,pari('w'))!=0 else 0 for e in (0,1)] for z in L]
    vals=[P.lamval('Mod(%s,Phi)'%pari.lift(z)) for z in L]
    out['P%d'%quad]=res; print(quad,"P log residues",res,"vals",vals)
json.dump(out,open('j8-P.json','w'))
