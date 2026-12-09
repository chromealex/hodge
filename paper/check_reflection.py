"""Checks for the reflection-quotient section of the merged paper.
(1) Dwork pencil and two-parameter sextic family: no persistent character is constant on a symmetric pair
    (so every persistent class is reached by twisted transpositions, Lemma R).
(2) Weighted Dwork pencil d=9: rank of W-coset projections of averages over torus conjugates of S3 x S3
    (permutations of the two triples) on the 72 persistent characters, modulo a prime p = 1 mod 18. Expected 72.
"""
import sys, itertools, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'verification'))
from persistence import persistent_characters
def isprime(n):
    if n<2: return False
    for q in [2,3,5,7,11,13,17,19,23,29,31,37]:
        if n%q==0: return n==q
    d=n-1;r=0
    while d%2==0: d//=2;r+=1
    for a in [2,3,5,7,11,13,17,19,23,29,31,37]:
        x=pow(a,d,n)
        if x in (1,n-1): continue
        for _ in range(r-1):
            x=x*x%n
            if x==n-1: break
        else: return False
    return True
def run(d,k):
    m=tuple([k-1]*3+[1]*3)
    P=sorted(persistent_characters(d,6,[m]))
    p=(1<<61)//(2*d)*(2*d)+1
    while not isprime(p): p+=2*d
    g=2
    while True:
        z=pow(g,(p-1)//d,p)
        if all(pow(z,d//q,p)!=1 for q in {3,5} if d%q==0): break
        g+=1
    idx={a:i for i,a in enumerate(P)}
    L=set();fr=[(0,)*6];L.add((0,)*6)
    while fr:
        x=fr.pop();y=tuple((u+v)%d for u,v in zip(x,m))
        if y not in L: L.add(y);fr.append(y)
    def key(a):
        return min(tuple((x+h)%d for x,h in zip(a,l)) for l in L)
    nd=sum(1 for a in P if len(set(a[:3]))==3 and len(set(a[3:]))==3)
    print('d',d,'|Pi|',len(P),'distinct on both triples',nd)
    def psign(q):
        s=1
        for i in range(3):
            for j in range(i+1,3):
                if q[i]>q[j]: s=-s
        return s
    def avg(vals,t):
        out={}
        for q in itertools.permutations(range(3)):
            e=0
            for mm in range(3): e+=(t[mm]-t[q[mm]])*vals[mm]
            b=[0]*3
            for mm in range(3): b[q[mm]]=vals[mm]
            b=tuple(b); out[b]=(out.get(b,0)+psign(q)*pow(z,e%d,p))%p
        return {b:v for b,v in out.items() if v}
    piv={}
    def add(v):
        v=dict(v)
        while v:
            q=min(v)
            if q not in piv:
                inv=pow(v[q],p-2,p); piv[q]={r:c*inv%p for r,c in v.items()}; return
            row,c=piv[q],v[q]
            for r,rc in row.items():
                v[r]=(v.get(r,0)-c*rc)%p
                if v[r]==0: del v[r]
    tw=list(itertools.product(range(d),repeat=2))
    for a in P:
        A1=[avg(a[:3],(0,)+w) for w in tw]; A2=[avg(a[3:],(0,)+w) for w in tw]
        for d1 in A1:
            for d2 in A2:
                byb={}
                for b1,c1 in d1.items():
                    for b2,c2 in d2.items():
                        b=b1+b2
                        if b in idx: byb.setdefault(key(b),{})[idx[b]]=c1*c2%p
                        else: byb.setdefault(key(b),{})['out']=1
                for part in byb.values():
                    if 'out' in part: continue
                    add(part)
    print('rank',len(piv))
if __name__ == '__main__':
    P = persistent_characters(6, 6, [(1,)*6])
    print('Dwork', len(P), 'constant characters', sum(1 for a in P if len(set(a)) == 1))
    P = persistent_characters(6, 6, [(0,0,0,0,3,3), (1,)*6])
    print('2-param', len(P), 'constant on {0..3} and on {4,5}', sum(1 for a in P if len(set(a[:4])) == 1 and a[4] == a[5]))
    run(9, 3)
