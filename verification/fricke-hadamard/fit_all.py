import sys
from desc import run
from sympy import legendre_symbol as leg
from blocks import BLOCKS
P=int(sys.argv[1]); sgn=int(sys.argv[2]) if len(sys.argv)>2 else 1
for X in BLOCKS:
    a,b,c=BLOCKS[X]
    rows=run(X,P,sgn,False)
    amb=[p for p,v,g in rows if len(v)!=1]
    rows=[(p,v[0]) for p,v,g in rows if len(v)==1]
    zero=[p for p,v in rows if v==0]
    fields=[D for D in range(-60,61) if D not in (0,) and all(D%(q*q) for q in (2,3,5,7)) and all((leg(D%p,p)==-1)==(p in zero) for p,_ in rows if D%p)]
    print(X,(a,b,c),'z*=%s'%('1/%d'%(16*c*sgn)),'n=',len(rows),'amb',amb,'zeros',len(zero),'fields',fields, 'a_p',rows[:5])
