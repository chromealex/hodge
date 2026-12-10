import json,os
from math import comb, factorial as f
from seqs import load_ops, series
from scan import normalize
PR3=[29,31,37,41,43,47,53]
MULTS={'m2':(lambda n: comb(2*n,n)*f(3*n)//f(n)**3, 4*27),
       'm3':(lambda n: comb(2*n,n)*f(4*n)//(f(2*n)*f(n)**2), 4*64),
       'm4':(lambda n: comb(2*n,n)*f(6*n)//(f(3*n)*f(2*n)*f(n)), 4*432)}
ops=load_ops()
for name,(m,g) in MULTS.items():
    d=f'inputs3{name}'; os.makedirs(d,exist_ok=True)
    for o in ops:
        a=series(o['operator'],420)
        c,ai=normalize(a[:70])
        if ai is None: continue
        a=[x*c**n for n,x in enumerate(a)]
        rr=[abs(a[n]/a[n+1]) for n in range(395,419) if a[n+1]!=0]
        r=float(min(rr))/g
        b=[m(n)*int(a[n]) for n in range(60)]
        s=[f"{len(PR3)} {r*1.0001:.12e} {r/1e6:.12e}"]
        for p in PR3:
            M=p**3; s.append(str(p))
            for k in range(4): s.append(' '.join(str((n**k*b[n])%M) for n in range(p)))
        open(f"{d}/{o['new_number']}.in",'w').write('\n'.join(s)+'\n')
