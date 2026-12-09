# Test  I_m * x_theta(m) == c * R_m  (mod p^e) for all odd p^e || (m-1)/2, with ONE rational c per curve.
import json,sys
from fractions import Fraction
from sympy import factorint
def analyze(fn, idx='I', skip=()):
    d=json.load(open(fn)); rows=[r for r in d['rows'] if 'err' not in r]
    # step 1: collect c mod p^e from rows where R is a unit mod p
    cons={}
    for r in rows:
        for p,e in factorint(r['N']).items():
            if p==2 or p in skip: continue
            q=p**e; R=r['R']%q; L=(r['I']*r['xt']*pow(r['j'],-1,q) if r['j']%p else None)
            if L is None: continue
            L%=q
            if R%p: cons.setdefault(p,[]).append((q, L*pow(R,-1,q)%q, r['m']))
    # step 2: per p, consistency and best modulus
    modval={}; bad=[]
    for p,lst in cons.items():
        qmax=max(q for q,_,_ in lst); 
        ref=[v for q,v,_ in lst if q==qmax][0]
        for q,v,m in lst:
            if (ref-v)%q: bad.append((p,m,q,v,ref%q))
        modval[p]=(qmax,ref)
    # step 3: rational reconstruction of c from CRT over all p
    from sympy.ntheory.modular import crt
    ps=sorted(modval); M=1; 
    mods=[modval[p][0] for p in ps]; vals=[modval[p][1] for p in ps]
    x,M=crt(mods,vals); x=int(x); M=int(M)
    # small-height reconstruction
    best=None
    import math
    for den in range(1,200):
        num=(x*den)%M
        if num>M//2: num-=M
        if abs(num)<200: best=Fraction(num,den); break
    # step 4: check every row against c (incl. R non-unit rows)
    fails=[]; nchk=0
    if best is not None:
        for r in rows:
            for p,e in factorint(r['N']).items():
                if p==2 or p in skip or best.denominator%p==0: continue
                q=p**e; nchk+=1
                if (r['I']*r['xt']*best.denominator - best.numerator*r['j']*r['R'])%q: fails.append((r['m'],q))
    return dict(label=d['label'],rows=len(rows),errs=len(d['rows'])-len(rows),primes=len(ps),modulus_digits=len(str(M)),c=str(best),checks=nchk,fails=fails[:10],nfails=len(fails),inconsistent=bad[:5],calib=d['calib'][2][:8],info=d['info'])
if __name__=='__main__':
    for fn in sys.argv[1:]:
        print(analyze(fn))
