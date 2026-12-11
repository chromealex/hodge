"""Tate's algorithm (Silverman, Advanced Topics, IV.9) over Z_p with explicit absolute precision.
Every divisibility test either is decided by the known digits or raises Insufficient.
Hence: if the algorithm returns on a representative of a residue class (A,Z) mod p^M, the
answer (Kodaira type, conductor exponent, number of rescalings) is the same for EVERY (A,Z) in that class."""
class Insufficient(Exception): pass

class Zp:
    __slots__=('x','n','p')
    def __init__(s,x,n,p):
        s.p=p; s.n=n; s.x=(x % (p**n) if n<400 else x) if n>0 else 0
    def val(s):
        if s.n<=0: return 0 if False else s.n  # unknown: known zero up to n
        x=s.x; v=0
        if x==0: return s.n
        while x%s.p==0: x//=s.p; v+=1
        return v
    def exact_zero(s): return s.x==0
    def __add__(s,o):
        o=lift(o,s); return Zp(s.x+o.x,min(s.n,o.n),s.p)
    __radd__=__add__
    def __neg__(s): return Zp(-s.x,s.n,s.p)
    def __sub__(s,o): o=lift(o,s); return s+(-o)
    def __rsub__(s,o): return lift(o,s)-s
    def __mul__(s,o):
        o=lift(o,s)
        n=min(s.n+o.val(), o.n+s.val())
        return Zp(s.x*o.x,n,s.p)
    __rmul__=__mul__
    def divp(s,k):
        """divide by p^k; requires p^k | s (decided)"""
        if not s.divisible(k): raise ValueError("not divisible")
        return Zp(s.x//s.p**k, s.n-k, s.p)
    def divisible(s,k):
        if k<=0: return True
        if s.x % (s.p**min(k,s.n)) != 0: return False
        if k<=s.n: return True
        raise Insufficient()
    def res(s):
        if s.n<1: raise Insufficient()
        return s.x % s.p

def lift(o,ref):
    if isinstance(o,Zp): return o
    return Zp(o,10**4,ref.p)  # exact integer

def b_invariants(a1,a2,a3,a4,a6):
    b2=a1*a1+4*a2; b4=2*a4+a1*a3; b6=a3*a3+4*a6
    b8=a1*a1*a6+4*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4
    D=-b2*b2*b8-8*b4*b4*b4-27*b6*b6+9*b2*b4*b6
    return b2,b4,b6,b8,D

def transform(a,r,s,t):
    a1,a2,a3,a4,a6=a
    # x=x'+r, y=y'+s x'+t  (u=1)
    A1=a1+2*s; A2=a2-s*a1+3*r-s*s; A3=a3+r*a1+2*t
    A4=a4-s*a3+2*r*a2-(t+r*s)*a1+3*r*r-2*s*t
    A6=a6+r*a4+r*r*a2+r*r*r-t*a3-t*t-r*t*a1
    return [A1,A2,A3,A4,A6]

def vexact(z):
    """exact valuation; Insufficient if z known to be 0 mod p^n"""
    if z.x==0: raise Insufficient()
    return z.val()

def pol_roots_modp(coeffs,p):
    # coeffs: list of ints (residues), highest first
    return [r for r in range(p) if sum(c*r**(len(coeffs)-1-i) for i,c in enumerate(coeffs))%p==0]

def tate(a,p,maxloops=6):
    """returns (kodaira, f, nrescale) ; f = conductor exponent"""
    nres=0
    for _ in range(maxloops):
        b2,b4,b6,b8,D=b_invariants(*a)
        if not D.divisible(1): return ('I0',0,nres)
        # singular point mod p
        a1,a2,a3,a4,a6=[c.res() for c in a]
        sing=None
        for x in range(p):
            for y in range(p):
                F=(y*y+a1*x*y+a3*y-x**3-a2*x*x-a4*x-a6)%p
                Fx=(a1*y-3*x*x-2*a2*x-a4)%p
                Fy=(2*y+a1*x+a3)%p
                if F==0 and Fx==0 and Fy==0: sing=(x,y)
        assert sing is not None
        a=transform(a,sing[0],0,sing[1])
        b2,b4,b6,b8,D=b_invariants(*a)
        if not b2.divisible(1): return ('In',1,nres)
        class _V:
            def __sub__(self,k): return vexact(D)-k
            def __index__(self): return vexact(D)
        vD=_V()
        if not a[4].divisible(2): return ('II',vD-0,nres)
        if not b8.divisible(3): return ('III',vD-1,nres)
        if not b6.divisible(3): return ('IV',vD-2,nres)
        # step 6: p|a1,a2 ; p^2|a3,a4 ; p^3|a6
        found=None
        for s in range(p):
            for t in range(p*p):
                c=transform(a,0,s,p*t if True else t)
                if c[0].divisible(1) and c[1].divisible(1) and c[2].divisible(2) and c[3].divisible(2) and c[4].divisible(3):
                    found=c;break
            if found: break
        assert found is not None, "step6"
        a=found
        a21=a[1].divp(1); a42=a[3].divp(2); a63=a[4].divp(3)
        P=[1,a21.res(),a42.res(),a63.res()]
        A_,B_,C_=P[1],P[2],P[3]
        disc=(A_*A_*B_*B_-4*B_**3-4*A_**3*C_-27*C_*C_+18*A_*B_*C_)%p
        if disc!=0: return ('I0*',vD-4,nres)
        # multiple root
        mult=None
        for r in range(p):
            v0=(r**3+A_*r*r+B_*r+C_)%p; v1=(3*r*r+2*A_*r+B_)%p; v2=(3*r+A_)%p
            if v0==0 and v1==0:
                mult=(r, 3 if v2==0 else 2)
        assert mult is not None
        r0,m=mult
        if m==2:
            if p>2: return ('In*',2,nres)
            a=transform(a,p*r0,0,0)
            n=1
            while True:
                if n%2==1:
                    k=(n+3)//2
                    q1=a[2].divp(k).res(); q0=(-a[4].divp(n+3)).res()
                    if ((q1*q1-4*q0)%p!=0 if p!=2 else q1%2!=0):
                        return ('I%d*'%n,(2 if p>2 else vD-4-n),nres)
                    roots=pol_roots_modp([1,q1,-q0 % p],p) if False else [y for y in range(p) if (y*y+q1*y-((-q0)%p))%p==0]
                    # double root y0: Y^2+q1 Y + (-q0)... careful sign: Y^2 + a3,k Y - a6,n+3
                    roots=[y for y in range(p) if (y*y+q1*y+q0)%p==0]
                    assert roots
                    a=transform(a,0,0,p**k*roots[0])
                else:
                    k=(n+4)//2
                    c2=a[1].divp(1).res(); c1=a[3].divp(k).res(); c0=a[4].divp(n+3).res()
                    dist=(c1*c1-4*c2*c0)%p!=0 if p!=2 else c1%2!=0
                    if dist: return ('I%d*'%n,(2 if p>2 else vD-4-n),nres)
                    roots=[x for x in range(p) if (c2*x*x+c1*x+c0)%p==0]
                    assert roots
                    a=transform(a,p**((n+2)//2)*roots[0],0,0)
                n+=1
                if n>40: raise Insufficient()
        # triple root
        a=transform(a,p*r0,0,0)
        q1=a[2].divp(2).res(); q0=a[4].divp(4).res()
        dist=(q1*q1+4*q0)%p!=0 if p!=2 else q1%2!=0
        if dist: return ('IV*',vD-6,nres)
        roots=[y for y in range(p) if (y*y+q1*y-q0)%p==0]
        assert roots
        a=transform(a,0,0,p*p*roots[0])
        if not a[3].divisible(4): return ('III*',vD-7,nres)
        if not a[4].divisible(6): return ('II*',vD-8,nres)
        a=[a[0].divp(1),a[1].divp(2),a[2].divp(3),a[3].divp(4),a[4].divp(6)]
        nres+=1
    raise Insufficient()
