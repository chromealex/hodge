import random, cypari2
from tate_prec import *
pari=cypari2.Pari()
rnd=random.Random(1); bad=0
for i in range(3000):
    p=rnd.choice([2,3,5])
    a=[rnd.randrange(-50,50)*p**rnd.choice([0,0,1,2,3]) for _ in range(5)]
    E=pari.ellinit(a)
    if pari('(e)->e.disc')(E)==0: continue
    f=int(pari.elllocalred(E,p)[0])
    try:
        t=tate([Zp(c,60,p) for c in a],p)
    except Insufficient: print('insuff',a,p); continue
    if t[1]!=f: bad+=1; print('MISMATCH',p,a,t,f)
print('bad',bad)
