"""HEAT-040: exact norm-five base case of Jaswal Appendix A.
Uses SymPy over Q(i); no approximate theta or L-value computations.
"""
import sympy as s
from sympy.polys.domains import QQ

I = s.I
y = s.symbols("y")
K = QQ.algebraic_field(I)
c = (1 + 2*I)/5
H = s.Poly(y**4-(44+8*I)/125, y, domain=K)
assert H.is_irreducible

def R(v):
    return s.Poly(v, y, domain=K).rem(H)

def mul(a,b):
    return (a*b).rem(H)

def div(a,b):
    return mul(a,b.invert(H))

def sq(a):
    return mul(a,a)

def neg(P):
    return (P[0],-P[1]) if P else None

def add(P,Q):
    if P is None: return Q
    if Q is None: return P
    x,y0 = P
    u,v = Q
    if x == u and y0 == -v: return None
    m = div(3*sq(x)-R(1),2*y0) if x == u else div(v-y0,u-x)
    xx = sq(m)-x-u
    return xx,mul(m,x-xx)-y0

def times(P,k):
    r = None
    for _ in range(k):
        r = add(r,P)
    return r

P = (div(R(y*y),R(c-1)),R(y))
x,y0 = P
assert sq(x) == R(c)
assert sq(y0) == mul(x,sq(x)-R(1))
assert times(P,5) is None
assert times(P,2) == (-x,mul(R(-I),y0))
o = (R(-1),R(0))

def line(P,Q,T):
    x,y0 = P
    u,v = Q
    X,Y = T
    if x == u and y0 == -v:
        return X-x
    m = div(3*sq(x)-R(1),2*y0) if x == u else div(v-y0,u-x)
    z,_ = add(P,Q)
    return div(Y-y0-mul(m,X-x),X-z)

def miller5(P,T):
    P2 = add(P,P)
    P4 = add(P2,P2)
    assert add(P4,P) is None
    return mul(mul(sq(line(P,P,T)),line(P2,P2,T)),line(P4,P,T))

def tval(P):
    if P is None: return R(1)
    h = lambda x: sq(x)-R((1-2*I)/5)
    T = add(o,P)
    U = add(o,times(P,2))
    return mul(div(h(T[0]),h(o[0])),
               div(miller5(neg(P),o),miller5(neg(P),U)))

ts = [tval(times(P,k)) for k in range(5)]
w = mul(R(-s.Rational(1,2)+I),x)
a,b = R(-I/2)+w,R(-I/2)-w
assert ts == [R(1),a,b,b,a]
assert sq(w)==R(s.Rational(1,4)-I/2)
assert a+b==R(-I)
assert sq(a)+sq(b)==R(-I)
assert mul(a,b)==R(-s.Rational(1,2)+I/2)

lines = [(1,0),(0,1),(1,1),(1,4),(1,2),(1,3)]
alpha = -1+2*I
out=[]
for u in range(1,5):
    for v1,v2 in lines:
        val = sum((mul(ts[(u*k*v1)%5],ts[(u*k*v2)%5]) for k in range(5)), R(0))
        expected = alpha if (v1,v2) in [(1,2),(1,3)] else -alpha
        assert val == R(expected)
        out.append((u,(v1,v2),str(val.as_expr())))

# Separate check of norm-five normal-form quaternion signs, i=3 mod 5.
norm5 = [(1,2,0,0),(1,-2,0,0),(1,0,2,0),(1,0,-2,0),(1,0,0,2),(1,0,0,-2)]
for v1,v2 in lines:
    matches = []
    for a0,a1,a2,a3 in norm5:
        A,B,C,D = a0+3*a1,a2+3*a3,-a2+3*a3,a0-3*a1
        if (A*v1+B*v2)%5==0 and (C*v1+D*v2)%5==0:
            matches.append(-(-1)**(a2//2))
    assert len(matches)==1
    assert matches[0]==(1 if (v1,v2) in [(1,2),(1,3)] else -1)

print("PASS: irreducibility, CM kernel, normalized Miller values, 24 generator-line sums, 6 quaternion signs")
print("t-values:", [str(v.as_expr()) for v in ts])
for row in out[:6]: print(row)
