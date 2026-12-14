import sys, cypari2, subprocess
sys.path.insert(0,'..')
from trVX import pari, CX
from sympy import isprime
X=sys.argv[1]; P=int(sys.argv[2]); a,b,c=__import__('blocks').BLOCKS[X]
out=open(f'cp_{X}.txt','w')
for p in range(7,P):
    if not isprime(p) or (a*a-4*c)%p==0 or c%p==0: continue
    t1,b1=pari(f'trX("{X}",{CX[X]},{p},1)'); t2,b2=pari(f'trX("{X}",{CX[X]},{p},2)')
    a2=int(t2)-2*(1+p*p)
    cands=[int(t1)-(1+p)*e for e in (-2,0,2)]
    res=[]
    for a1 in cands:
        e2=(a1*a1-a2)
        if e2%2: continue
        e2//=2
        f=pari(f'x^4-({a1})*x^3+({e2})*x^2-{p**3}*({a1})*x+{p**6}')
        ok=all(abs(abs(complex(r))-p**1.5)<1e-6*p**1.5 for r in pari.polroots(f))
        if ok: res.append((a1,e2,str(pari.factor(f)[0]).replace(' ',''), str(pari.polredabs(pari.factor(f)[0][0])) if len(pari.factor(f)[0])==1 else ''))
    line=f'{p} a2={a2} {res}'; print(line); out.write(line+'\n'); out.flush()
