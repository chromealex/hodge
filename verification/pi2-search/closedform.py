from math import comb
from itertools import product
from seqs import load_ops, series
O={o['new_number']:o for o in load_ops()}
targets={i:[int(x) for x in series(O[i]['operator'],8)] for i in ['2.62','2.64','2.69']}
def C(n,k): return comb(n,k) if 0<=k<=n else 0
F=[('C(n,k)',lambda n,k:C(n,k)),('C(2k,k)',lambda n,k:C(2*k,k)),('C(2n-2k,n-k)',lambda n,k:C(2*n-2*k,n-k)),
   ('C(n+k,k)',lambda n,k:C(n+k,k)),('C(2k,n)',lambda n,k:C(2*k,n)),('C(3k,k)',lambda n,k:C(3*k,k)),('C(4k,2k)',lambda n,k:C(4*k,2*k)),
   ('C(2n,n)',lambda n,k:C(2*n,n)),('C(n+k,n-k)',lambda n,k:C(n+k,n-k)),('C(3k,2k)',lambda n,k:C(3*k,k)),('C(2n-k,n)',lambda n,k:C(2*n-k,n))]
res=[]
for es in product(range(4),repeat=len(F)):
    if sum(es)>6 or sum(es)==0: continue
    for c in [1,-1,2,-2,3,-3,4,-4,8,-8,16,-16,9,-9,27,-27]:
        for side in (0,1):
            vals=[]
            for n in range(6):
                s=0
                for k in range(n+1):
                    t=1
                    for (nm,f),e in zip(F,es):
                        if e: t*=f(n,k)**e
                    s+=t*(c**(k if side==0 else n-k))
                vals.append(s)
            for i,tv in targets.items():
                if vals==tv[:6]:
                    print(i, [(nm,e) for (nm,f),e in zip(F,es) if e], 'c^',('k' if side==0 else 'n-k'), c, flush=True)
