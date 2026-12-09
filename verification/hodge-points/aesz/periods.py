"""Периоды AESZ-оператора: Фробениус в 0, аналитическое продолжение рядами Тейлора, рациональный базис (Γ-класс),
тест класса Ходжа в Λ²: вещественное ядро условий A(Π,θΠ)=A(Π,θ²Π)=0 (2-мерно, содержит ω) рационально?"""
import mpmath as mp, sys, re
from sympy import symbols, Poly, sympify
mp.mp.dps = int(sys.argv[4]) if len(sys.argv) > 4 else 60
X = symbols('X')
def load(num):
    for l in open('aesz_ops.txt'):
        a, nn, ps = l.strip().split('|')
        if a == str(num):
            ps = ps.strip('[]')
            # split top-level commas
            out, d, cur = [], 0, ''
            for ch in ps:
                if ch == ',' and d == 0: out.append(cur); cur = ''; continue
                d += (ch == '(') - (ch == ')'); cur += ch
            out.append(cur)
            P = [[mp.mpf(int(c)) for c in reversed(Poly(sympify(s), X).all_coeffs())] for s in out]
            lead = P[0][4]
            return [[c/lead for c in p] for p in P]
def frob(P, z0, N):
    """θ^i y_k (i,k=0..3) в z0>0 вещественном малом; y_k = коэф. при ε^k в Σ c_n(ε) z^{n+ε}."""
    R = 4
    def peval(p, n):  # p(n+ε) mod ε^4
        o = [mp.mpf(0)]*R
        for k, a in enumerate(p):
            for d in range(min(k, 3)+1): o[d] += a*mp.binomial(k, d)*mp.mpf(n)**(k-d)
        return o
    def mul(a, b): return [sum(a[i]*b[k-i] for i in range(k+1)) for k in range(R)]
    def inv(a):
        o = [0]*R; o[0] = 1/a[0]
        for k in range(1, R): o[k] = -sum(a[j]*o[k-j] for j in range(1, k+1))/a[0]
        return o
    c = [[mp.mpf(1), 0, 0, 0]]
    for n in range(1, N+1):
        s = [mp.mpf(0)]*R
        for j in range(1, len(P)):
            if n-j < 0: break
            t = mul(peval(P[j], n-j), c[n-j]); s = [s[i]+t[i] for i in range(R)]
        c.append(mul([-x for x in s], inv(peval(P[0], n))))
    L = mp.log(z0)
    # g_i(ε) = Σ (n+ε)^i c_n(ε) z0^n ; θ^i f = z^ε g_i
    T = [[mp.mpf(0)]*4 for _ in range(4)]
    zn = mp.mpf(1)
    for n in range(N+1):
        for i in range(4):
            pe = [mp.binomial(i, d)*mp.mpf(n)**(i-d) if d <= i else 0 for d in range(4)]
            g = mul(pe, c[n])
            for k in range(4): T[i][k] += g[k]*zn
        zn *= z0
    ze = [L**l/mp.factorial(l) for l in range(4)]  # z^ε
    return [[sum(ze[l]*T[i][k-l] for l in range(k+1)) for k in range(4)] for i in range(4)]
def stirling2(k, m):
    if k == m: return 1
    if m == 0 or m > k: return 0
    return m*stirling2(k-1, m)+stirling2(k-1, m-1)
def zform(P):
    """L = Σ_m q_m(z) D^m, q_m — список коэффициентов."""
    q = [[mp.mpf(0)]*(len(P)+4) for _ in range(4+1)]
    for j, p in enumerate(P):
        for k, a in enumerate(p):
            for m in range(k+1):
                s = stirling2(k, m)
                if s: q[m][j+m] += a*s
    return q
def shift(q, a):
    """q_m(a+h) коэффициенты по h."""
    out = []
    for qm in q:
        n = len(qm); r = [mp.mpc(0)]*n
        for i, c in enumerate(qm):
            if c == 0: continue
            for j in range(i+1): r[j] += c*mp.binomial(i, j)*a**(i-j)
        out.append(r)
    return out
def step(q, a, h, W, NT=None):
    """W: 4x4, W[d][s] = D^d y_s (a). Возвращает в a+h."""
    qs = shift(q, a); NT = NT or int(mp.mp.dps*3.5)+40
    Wn = [[None]*4 for _ in range(4)]
    for s in range(4):
        b = [W[d][s]/mp.factorial(d) for d in range(4)]
        for n in range(0, NT):
            # коэф. при h^n в L y = Σ_m Σ_j q_{m,j} h^j D^m y = 0 ; D^m y = Σ_k b_k k!/(k-m)! h^{k-m}
            acc = 0
            for m in range(5):
                for j, c in enumerate(qs[m]):
                    if c == 0: continue
                    k = n-j+m
                    if k < 0: continue
                    if m == 4 and j == 0: lead = c; continue
                    acc += c*b[k]*mp.ff(k, m)
            b.append(-acc/(lead*mp.ff(n+4, 4)))
        for d in range(4):
            Wn[d][s] = sum(b[k]*mp.ff(k, d)*h**(k-d) for k in range(d, len(b)))
    return Wn
def theta_to_D(T, z):
    """T[i][k]=θ^i y_k -> D^d y_k."""
    D = [[None]*4 for _ in range(4)]
    for k in range(4):
        t0, t1, t2, t3 = (T[i][k] for i in range(4))
        D[0][k] = t0; D[1][k] = t1/z; D[2][k] = (t2-t1)/z**2; D[3][k] = (t3-3*t2+2*t1)/z**3
    return D
def walk(q, path, W):
    for a, b in zip(path, path[1:]):
        W = step(q, mp.mpc(a), mp.mpc(b)-mp.mpc(a), W)
    return W
