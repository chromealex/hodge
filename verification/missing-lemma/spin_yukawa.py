"""Yukawa coupling of U: K = dT/dt = theta(T)/theta(t), with T = V-mirror coordinate, t = U-mirror coordinate.
q-expand (q = z exp(corr)) and extract Gopakumar-Vafa-type numbers n_d: K = K0 + sum_d n_d d^3 q^d/(1-q^d)."""
from fractions import Fraction as F
from spin_exact import A, h1, corr, mul, inv, th, N
ig = inv(A); r1 = mul(h1, ig)
thT = th(r1); thT[0] += 1          # theta T = 1 + theta(h1/g0)
tht = th(corr); tht[0] += 1
K = mul(thT, inv(tht))             # series in z
# reversion: z as series in q, q = z * exp(corr)
ex = [F(0)]*N; ex[0] = F(1); dc = [k*corr[k] for k in range(N)]
for n in range(1, N): ex[n] = sum(dc[k]*ex[n-k] for k in range(1, n+1))/n
# q = sum_{n>=1} ex[n-1] z^n ; invert: z = sum b_n q^n
qz = [F(0)] + ex[:N-1]
def compose(f, g):  # f(g(q)), g[0]=0
    res = [F(0)]*N; pw = [F(1)] + [F(0)]*(N-1)
    for k in range(N):
        if f[k]:
            for i in range(N): res[i] += f[k]*pw[i]
        pw = mul(pw, g)
    return res
b = [F(0), F(1)] + [F(0)]*(N-2)
for it in range(N):
    comp = compose(qz, b)
    err = [comp[i] - (1 if i == 1 else 0) for i in range(N)]
    if all(x == 0 for x in err): break
    b = [b[i] - err[i] for i in range(N)]
Kq = compose(K, b)
print('K(q) =', [str(x) for x in Kq[:8]])
n = {}
M = 25
for d in range(1, M):
    s = Kq[d] - sum(n[e]*e**3 for e in n if d % e == 0)
    n[d] = s/d**3
print('n_d:', [str(n[d]) for d in range(1, M)])
print('all integral:', all(n[d].denominator == 1 for d in n))
