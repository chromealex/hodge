import json
from fractions import Fraction
from math import comb
def parse_op(s):
    v=[Fraction(x) for x in s.split()]; v[0]=int(v[0]); v[1]=int(v[1])
    order,deg=v[0],v[1]; c=v[2:]
    assert len(c)==(deg+1)*(order+1)
    P=[c[j*(order+1):(j+1)*(order+1)] for j in range(deg+1)]
    return order,P
def ev(poly,n): 
    r=0
    for k in reversed(poly): r=r*n+k
    return r
def series(opstr,N):
    order,P=parse_op(opstr)
    a=[Fraction(1)]
    for n in range(1,N):
        s=Fraction(0)
        for j in range(1,len(P)):
            if n-j>=0: s+=ev(P[j],n-j)*a[n-j]
        d=ev(P[0],n)
        if d==0: return None
        a.append(-s/d)
    return a
def load_ops():
    return json.load(open('/home/user/hodge/verification/pi2-search/cydb_ops.json'))
if __name__=='__main__':
    ops=load_ops(); bad=0; nonint=[]
    for o in ops:
        a=series(o['operator'],40)
        if a is None: bad+=1; continue
        if any(x.denominator!=1 for x in a): nonint.append((o['new_number'],max(x.denominator for x in a)))
        sol=[Fraction(x) for x in (o['sol'] or '').split()]
        if sol and a[:3]!=sol[:3]: print('mismatch',o['new_number'],a[:4],sol[:4])
    print('bad',bad,'nonint',len(nonint),nonint[:20])
