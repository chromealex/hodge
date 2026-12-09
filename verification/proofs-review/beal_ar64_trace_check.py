# AR64: trace-zero plane in F_343 and eleventh roots; images on C=F11/S3 (own code), plus the
# Newton-sum tangent claim at Q0 (e2 = 2 e1^2 + ... on T11(e1,e2,1)=0) and evaluation vectors.
import itertools, sympy as sp
p = 7
# F_343 = F7[t]/(t^3+t-1) (different model from AR64's t^3-3: independence check)
def mul(a, b):
    c = [0]*5
    for i in range(3):
        for j in range(3): c[i+j] += a[i]*b[j]
    return ((c[0]+c[3]) % p, (c[1]-c[3]+c[4]) % p, (c[2]-c[4]) % p)
def pw(a, n):
    r = (1, 0, 0)
    for _ in range(n): r = mul(r, a)
    return r
def add(*xs): return tuple(sum(x[i] for x in xs) % p for i in range(3))
def frob(a): return pw(a, 7)
def tr(a): return add(a, frob(a), frob(frob(a)))
els = [e for e in itertools.product(range(7), repeat=3) if e != (0, 0, 0)]
def proj(a):  # canonical rep of a*F7^*
    return min(tuple((c*s) % p for c in a) for s in range(1, 7))
zeros = {proj(z) for z in els if tr(pw(z, 11))[0] == 0 and tr(pw(z, 11)) == (0, 0, 0)}
print('projective classes z with Tr(z^11)=0:', len(zeros))
def inv(a):
    return pw(a, 341)
def classify(z):
    tri = [z, frob(z), frob(frob(z))]
    E1 = add(*tri); E2 = add(mul(tri[0], tri[1]), mul(tri[1], tri[2]), mul(tri[2], tri[0])); E3 = mul(mul(tri[0], tri[1]), tri[2])
    assert all(x[1] == 0 and x[2] == 0 for x in (E1, E2, E3))
    e1, e2, e3 = E1[0], E2[0], E3[0]
    if e1:
        i = pow(e1, -1, p); return ('P', (e2*i*i) % p, (e3*i**3) % p)
    if e2 == 0: return ('Q0',)
    return ('e1=0, j=e2^3/e3^2', (e2**3 * pow(e3*e3, -1, p)) % p)
from collections import Counter
print(Counter(classify(z) for z in zeros))
# Newton sum p11 in e1,e2,e3
e1, e2, e3 = sp.symbols('e1 e2 e3')
U, V, W = sp.symbols('U V W')
pk = {}
# Newton: p_k = e1 p_{k-1} - e2 p_{k-2} + e3 p_{k-3}
pk[0] = 3; pk[1] = e1; pk[2] = e1**2 - 2*e2
for k in range(3, 12): pk[k] = sp.expand(e1*pk[k-1] - e2*pk[k-2] + e3*pk[k-3])
p11 = sp.Poly(pk[11].subs(e3, 1), e1, e2)
low = {m: c for m, c in p11.terms() if m[0] + 2*m[1] <= 2}
print('p11(e1,e2,1) low-order terms (weight<=2):', low)
print('p11 at e1=0:', sp.factor(pk[11].subs(e1, 0)))
