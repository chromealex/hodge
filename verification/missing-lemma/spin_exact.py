"""Exact (Fraction) version of spin_lift2: series u0 of the spin lift U of Dwork block V, its order-4 ODE."""
from fractions import Fraction as F
from math import factorial
import sympy as sp
N = 45
H1 = [F(0)]; H2 = [F(0)]
for i in range(1, 6*N+1):
    H1.append(H1[-1] + F(1, i)); H2.append(H2[-1] + F(1, i*i))
A = [F(factorial(6*n), factorial(n)**6) for n in range(N)]
D1 = [6*(H1[6*n]-H1[n]) for n in range(N)]
D2 = [-36*H2[6*n] + 6*H2[n] for n in range(N)]
h1 = [A[n]*D1[n] for n in range(N)]
h2 = [A[n]*(D1[n]**2 + D2[n])/2 for n in range(N)]
def mul(a, b):
    c = [F(0)]*N
    for i, x in enumerate(a):
        if x:
            for j in range(N-i): c[i+j] += x*b[j]
    return c
def inv(a):
    b = [F(0)]*N; b[0] = 1/a[0]
    for n in range(1, N): b[n] = -sum(a[k]*b[n-k] for k in range(1, n+1))/a[0]
    return b
def th(a): return [k*a[k] for k in range(N)]
def sqrt1(a):
    b = [F(0)]*N; b[0] = F(1)
    for n in range(1, N): b[n] = (a[n] - sum(b[k]*b[n-k] for k in range(1, n)))/2
    return b
ig = inv(A); r1 = mul(h1, ig); r2 = mul(h2, ig)
num = [x+y for x, y in zip(r1, th(r2))]
den = th(r1); den[0] += 1
corr = mul(num, inv(den))
thetat = th(corr); thetat[0] += 1
u0 = sqrt1(mul(A, inv(thetat)))
if __name__ == '__main__':
    print('u0:', [str(x) for x in u0[:8]])
    print('denominators:', [u0[n].denominator for n in range(20)])
    # q-coordinate of U: q = z exp(corr)
    # ODE order 4 degree 4
    r, D = 4, 4
    z, T = sp.symbols('z theta')
    cols = []; names = []
    for i in range(r+1):
        for j in range(D+1):
            cols.append([ (n-j)**i*u0[n-j] if n >= j else F(0) for n in range(N)]); names.append((i, j))
    M = sp.Matrix([[sp.Rational(cols[c][n].numerator, cols[c][n].denominator) for c in range(len(cols))] for n in range(N)])
    ns = M.nullspace()
    print('nullity', len(ns))
    v = ns[0]; v = v / v[[k for k in range(len(v)) if v[k] != 0][-1]]
    L = sum(v[c]*z**names[c][1]*T**names[c][0] for c in range(len(cols)))
    L = sp.factor(sp.expand(L))
    print('L =', L)
    P = sp.Poly(sp.expand(L), z)
    for j in range(D+1):
        print('z^%d :' % j, sp.factor(P.coeff_monomial(z**j)))
    lead = sp.factor(sp.Poly(sp.expand(L), T).coeff_monomial(T**4))
    print('leading coeff in theta^4:', lead)
