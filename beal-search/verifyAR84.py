from collections import Counter
from fractions import Fraction
from itertools import permutations, product
from math import lcm

q = 11
sq = {x*x % q for x in range(1, q)}
mat = Counter()
for a,b,c,d in product(range(q), repeat=4):
    D,T = (a*d-b*c)%q, (a+d)%q
    if not D:
        continue
    mat[D,'all'] += 1
    mat[D,'zero'] += T == 0
    mat[D,'cartan'] += (T*T-4*D)%q not in sq|{0} or (b==c==0 and a==d)
    mat[D,'eigen'] += (1-T+D)%q==0 or (1+T+D)%q==0
V = [(a,b,(-a-b)%q) for a,b in product(range(q), repeat=2)]
perms = list(permutations(range(3)))
def act(v,s,D):
    return tuple(D*v[s[i]]%q for i in range(3))
def order(s,D):
    p=tuple(range(3)); x=1
    for n in range(1,61):
        p=tuple(p[s[i]] for i in range(3)); x=x*D%q
        if p==tuple(range(3)) and x==1:
            return n
    raise AssertionError('order')
counts=Counter()
for D in range(1,q):
    for s in perms:
        fixed=[i for i in range(3) if s[i]==i]
        # identity and 3-cycle are even; transposition is odd.
        ac=mat[D,'zero' if len(fixed)==1 else 'cartan']
        b=mat[D,'eigen'] if fixed else 0
        counts['den']+=mat[D,'all']*len(V)
        counts['oldAC']+=ac*len(V); counts['oldB']+=b*len(V)
        n=order(s,D); acpass=bpass=0
        for v in V:
            w=v; h=[0,0,0]
            for _ in range(n):
                h=[(h[i]+w[i])%q for i in range(3)]; w=act(w,s,D)
            acpass+=not any(h)
            bpass+=any(h[(i+1)%3]==h[(i+2)%3] for i in fixed)
        if len(fixed)==3 and D==1:
            assert (acpass,bpass)==(1,31)
        elif len(fixed)==1 and D in (1,10):
            assert (acpass,bpass)==(11,11 if D==10 else 121)
        else:
            assert acpass==121 and bpass==(121 if fixed else 0)
        counts['newAC']+=ac*acpass; counts['newB']+=b*bpass
assert counts['den']==13200*6*121
out={k:str(Fraction(counts[k],counts['den'])) for k in ('oldAC','oldB','newAC','newB')}
assert out=={'oldAC':'727/2640','oldB':'113/900','newAC':'27699/106480','newB':'2351/19800'}
print('PASS',dict(counts),out)
