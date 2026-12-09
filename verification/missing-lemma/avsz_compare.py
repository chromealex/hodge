"""Compare our u0 (spin lift of Dwork V) with Almkvist-van Straten-Zudilin Thm 2 (40):
   Fe(w) = 2/(1-w+sqrt(1-w)) * F(-w/2 / (1 - w/2 + sqrt(1-w))),  F = Hadamard(f_{1/6}, f_{1/3}),
   f_a(x) = 1/(1-x) 2F1(a,1-a;1;-x/(1-x)).  Variable w = 6^6 z (AvSZ (18) normalisation)."""
from fractions import Fraction as Fr
import spin_exact as se
N = 40
def mul(a, b):
    c = [Fr(0)]*N
    for i, x in enumerate(a):
        if x:
            for j in range(N-i): c[i+j] += x*b[j]
    return c
def inv(a):
    b = [Fr(0)]*N; b[0] = 1/a[0]
    for n in range(1, N): b[n] = -sum(a[k]*b[n-k] for k in range(1, n+1))/a[0]
    return b
def power(a, e):  # a[0]=1
    y = [Fr(0)]*N; y[0] = Fr(1)
    for n in range(1, N): y[n] = sum((e*k-(n-k))*a[k]*y[n-k] for k in range(1, n+1))/n
    return y
def compose(f, g):  # g[0]=0
    res = [Fr(0)]*N; pw = [Fr(1)]+[Fr(0)]*(N-1)
    for k in range(N):
        if f[k]: res = [r+f[k]*p for r, p in zip(res, pw)]
        pw = mul(pw, g)
    return res
def f_a(a):
    # 2F1(a,1-a;1;y) series
    h = [Fr(1)]
    for n in range(1, N): h.append(h[-1]*(a+n-1)*(1-a+n-1)/(n*n))
    x1 = [Fr(1), Fr(-1)] + [Fr(0)]*(N-2)  # 1-x
    y = mul([Fr(0), Fr(-1)]+[Fr(0)]*(N-2), inv(x1))
    return mul(inv(x1), compose(h, y))
fa, fb = f_a(Fr(1, 6)), f_a(Fr(1, 3))
F = [x*y for x, y in zip(fa, fb)]
one_minus_w = [Fr(1), Fr(-1)] + [Fr(0)]*(N-2)
s = power(one_minus_w, Fr(1, 2))
den1 = [x+y for x, y in zip(one_minus_w, s)]
arg = mul([Fr(0), Fr(-1, 2)]+[Fr(0)]*(N-2), inv([x+y for x, y in zip([Fr(1), Fr(-1, 2)]+[Fr(0)]*(N-2), s)]))
Fe = mul([2*x for x in inv(den1)], compose(F, arg))
# our u0 in w: u0_z[n] / 6^(6n)
u0 = [se.u0[n]/Fr(46656)**n for n in range(N)]
print('Fe:', [str(x) for x in Fe[:6]])
print('u0:', [str(x) for x in u0[:6]])
r = mul(u0, inv(Fe))
print('u0/Fe:', [str(x) for x in r[:8]])
for k in range(1, 13):
    for a in range(-24, 25):
        t = mul(power(r, Fr(k)), power(one_minus_w, Fr(a, 4)))
        if all(x == 0 for x in t[1:]):
            print('(u0/Fe)^%d * (1-w)^(%d/4) = 1' % (k, a))
