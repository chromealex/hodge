from blocks import BLOCKS
from traces import hasse
from sympy import isprime, sqrt_mod, legendre_symbol as leg
for X,(a,b,c) in BLOCKS.items():
    for sg,kap in (('swap',1),('fix',-1)):
        if X!='L' and sg=='fix': continue
        rows=[]
        for p in range(7,400):
            if not isprime(p) or c%p==0 or (a*a-4*c)%p==0: continue
            r=sqrt_mod(pow(c,p-2,p)*kap%p,p)
            if r is None: continue
            H=hasse((a,b,c),p); rows.append((p,H[r],H[p-r]))
        zero=[p for p,x,y in rows if x==0]
        fields=[D for D in range(-60,0) if all(D%(q*q) for q in (2,3,5,7)) and all((leg(D%p,p)==-1)==(p in zero) for p,_,_ in rows if D%p)]
        print(X,sg,'s*^2=',('1/%d'%(c*kap)),'fields(mod Q(s*))',fields,rows[:4])
