import random, sympy
from typeIII_disc import herm_det,is_norm,hilbert,quat_algebra_ram
random.seed(7)
bad=0;tot=0
for a in [-1,-2,-3,-5,-7,-11,-14,-15]:
  for b in [-1,-2,-3,-5,-6,-7,-10,-13,-21]:
    if hilbert(a,b,-1)!=-1: continue
    for t in range(4):
        mus=[(0,random.randint(-4,4),random.randint(-4,4),random.randint(-4,4)) for _ in range(3)]
        nr=[-a*m[1]**2-b*m[2]**2+a*b*m[3]**2 for m in mus]
        if 0 in nr: continue
        d=herm_det(a,b,mus); delta=nr[0]*nr[1]*nr[2]
        assert d==-64*(a*b)**3*delta, (d,delta)
        split=is_norm(-d,a)
        ps=set(sympy.primefactors(abs(a*b*delta)))|{2}
        pred=all(hilbert(a,b,p)==hilbert(a,-delta,p) for p in list(ps)+[-1])
        tot+=1; bad+= (split!=pred)
print('tests',tot,'mismatches',bad)
