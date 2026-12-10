import pickle, itertools
from fractions import Fraction as Fr
import sys
sys.argv=['x','11','30','Y^4-Y^3+3*Y^2-2*Y+1','Y^3+Y^2-Y+2']
# reuse rows from logsn by exec up to rows
src=open('logsn.py').read(); cut=src.index("def v2(q)")
exec(src[:cut])
def v2(q):
    q=Fr(q)
    if q==0: return 10**9
    v=0; nu,de=q.numerator,q.denominator
    while nu%2==0: nu//=2; v+=1
    while de%2==0: de//=2; v-=1
    return v
ds,LP,LD=pickle.load(open('logs_D1.pkl','rb'))
print('ds',ds)
good=[]
for tr in itertools.combinations(ds,3):
    d1,d2,d3=tr
    M23=LP[d2]*LD[d3]-LP[d3]*LD[d2]; M13=LP[d1]*LD[d3]-LP[d3]*LD[d1]; M12=LP[d1]*LD[d2]-LP[d2]*LD[d1]
    co={}
    for d,cM in ((d1,M23),(d2,-M13),(d3,M12)):
        for k in range(J+1):
            m=d+N*k; co[m]=co.get(m,0)+cM*Fr(rows[d][k])*2**k/m
    ms=sorted(m for m in co if co[m]!=0)
    if not ms: continue
    m0=ms[0]; v0=v2(co[m0])
    # unique min for all t>=1: v(a_m)+m t > v0+m0 t  <=> v(a_m)-v0 > -(m-m0) t ; worst t=1
    ok=all(v2(co[m])-v0 > -(m-m0) for m in ms[1:])
    # also precision: terms beyond J truncated have valuation >= J+ (m)*1 roughly
    if ok: good.append((tr,m0,v0))
print('good triples', good[:10], len(good))
