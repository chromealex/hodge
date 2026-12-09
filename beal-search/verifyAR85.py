from fractions import Fraction as Q
from itertools import product, permutations

# Exact Q[X]/(X^3-5)
class E:
    def __init__(self,a=0,b=0,c=0): self.v=(Q(a),Q(b),Q(c))
    def __add__(self,o):
        if not isinstance(o,E): o=E(o)
        return E(*(a+b for a,b in zip(self.v,o.v)))
    __radd__=__add__
    def __neg__(self): return E(*(-a for a in self.v))
    def __sub__(self,o): return self+-o if isinstance(o,E) else self+(-E(o))
    def __mul__(self,o):
        if not isinstance(o,E): o=E(o)
        a=[Q(0)]*3
        for i,j in product(range(3),repeat=2): a[(i+j)%3]+=self.v[i]*o.v[j]*5**((i+j)//3)
        return E(*a)
    __rmul__=__mul__
    def norm(self):
        a,b,c=self.v; return a**3+5*b**3+25*c**3-15*a*b*c
    def inv(self):
        a,b,c=self.v; n=self.norm(); assert n
        return E((a*a-5*b*c)/n,(5*c*c-a*b)/n,(b*b-a*c)/n)
    def __truediv__(self,o): return self*(o if isinstance(o,E) else E(o)).inv()
    def __pow__(self,n):
        if n<0:return self.inv()**(-n)
        r=E(1);a=self
        while n:
            if n&1:r=r*a
            a=a*a;n//=2
        return r
    def __eq__(self,o): return self.v==(o.v if isinstance(o,E) else E(o).v)
    def __repr__(self):return str(self.v)

x=E(0,1); eps=E(1,-4,2)
assert eps.norm()==1 and (x-2)**3==-3*eps
z=x**2/(x-2)
assert z==E(-Q(10,3),-Q(5,3),-Q(4,3))
W=eps**4*z**11
assert W.v[0]==0
_,b,c=W.v
U=E(z.norm())/(eps*z**3)
Y=(b*x-c*x*x)/W
assert U==1 and Y==-(x+2)/(x-2)
assert U.norm()==1 and 1+3*Y**2==4*eps.inv()*U**11
z2=x*x/(x-2)
assert z2==z
p=11
V=[(a,b,(-a-b)%p) for a,b in product(range(p),repeat=2)]
def line(v):return frozenset(tuple(t*a%p for a in v) for t in range(p))
lines={line(v) for v in V if any(v)}
assert len(lines)==12
S=list(permutations(range(3)))
def act(v,s):return tuple(v[i] for i in s)
assert not any(all(frozenset(act(v,s) for v in L)==L for s in S) for L in lines)
for s in S:
    assert all(act(v,s)==v for v in V)==(s==(0,1,2))
fixed_lines=[L for L in lines if any(any(v) and len(set(v))==2 for v in L)]
assert len(fixed_lines)==3
free_lines=[L for L in lines if L not in fixed_lines]
assert len(free_lines)==9
assert line((0,1,10)) in free_lines
assert (88//11+2)//2==5
print('PASS: cubic witness, norm, quotient identity, 12 diagonal lines (3 branched, 9 free), S3 irreducibility and faithful action')
