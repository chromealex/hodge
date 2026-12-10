from parse import *
from fractions import Fraction
import collections, sys
P=[101,103,107,109]
def ratrec(a,m):
    # rational reconstruction
    import math
    r0,r1=m,a%m; s0,s1=0,1; B=int(math.isqrt(m//2))
    while r1>B:
        q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0 or abs(s1)>B: return None
    return Fraction(r1,s1)
def crt(res):
    x,M=0,1
    for a,p in res:
        t=((a-x)*pow(M,-1,p))%p; x+=M*t; M*=p
    return x,M
def table(D,k=4):
    data={p:{r['typ']:r for r in parse(f'g13_D{D}_k{k}_p{p}.txt')} for p in P}
    common=set.intersection(*[set(d) for d in data.values()])
    out={}
    for t in common:
        rs=[data[p][t] for p in P]
        sp=[special(r,p) for r,p in zip(rs,P)]
        lab=all(sp)
        z=None
        if lab:
            x,M=crt([(r['c0']*pow(6,6,p)%p,p) for r,p in zip(rs,P)]); z=ratrec(x,M)
        out[t]=(rs[0]['f'],lab,z,sum(sp))
    return out
if __name__=='__main__':
    for D in (4,5,6):
        T=table(D); c=collections.Counter(str(v[2]) for v in T.values() if v[1])
        print(D,len(T),'special-all-primes',sum(v[1] for v in T.values()),'some',sum(0<v[3]<4 for v in T.values()),c.most_common())
