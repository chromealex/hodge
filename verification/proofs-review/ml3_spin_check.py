"""Independent check of ML-3 (spin lift of Dwork V-block). Own Frobenius basis (eps-expansion),
own recipe u0^2 = g0/theta(t), t = d(g2/g0)/dT; checks L_U u0 = O(z^N), integrality, exponents."""
from fractions import Fraction as F
import sys, sympy as sp
N = int(sys.argv[1]) if len(sys.argv) > 1 else 50
# A(n,eps) = prod_{j=1..n} prod_{i=0..5}(6j+6e-i)/(j+e)^6 as series in e to order 2
def smul(a, b): return [a[0]*b[0], a[0]*b[1]+a[1]*b[0], a[0]*b[2]+a[1]*b[1]+a[2]*b[0]]
def sinv(a): i0 = 1/a[0]; return [i0, -a[1]*i0*i0, (a[1]*a[1]*i0 - a[2])*i0*i0]
g = [[F(1), F(0), F(0)]]
for j in range(1, N):
    num = [F(1), F(0), F(0)]
    for i in range(6): num = smul(num, [F(6*j-i), F(6), F(0)])
    den = [F(1), F(0), F(0)]
    for _ in range(6): den = smul(den, [F(j), F(1), F(0)])
    g.append(smul(g[-1], smul(num, sinv(den))))
g0 = [c[0] for c in g]; h1 = [c[1] for c in g]; h2 = [c[2] for c in g]   # g2 = g0 L^2/2 + h1 L + h2
def mul(a, b): return [sum(a[i]*b[n-i] for i in range(n+1)) for n in range(N)]
def inv(a):
    r = [F(0)]*N; r[0] = 1/a[0]
    for n in range(1, N): r[n] = -sum(a[i]*r[n-i] for i in range(1, n+1))/a[0]
    return r
def th(a): return [n*a[n] for n in range(N)]
ig = inv(g0); r1 = mul(h1, ig); r2 = mul(h2, ig)
thT = th(r1); thT[0] += 1
# theta(g2/g0) = L*thT + r1 + theta(r2);  t = theta(g2/g0)/thT = L + corr
corr = mul([r1[n] + n*r2[n] for n in range(N)], inv(thT))
tht = th(corr); tht[0] += 1
u2 = mul(g0, inv(tht))
# sqrt
u0 = [F(0)]*N; u0[0] = F(1)
for n in range(1, N): u0[n] = (u2[n] - sum(u0[i]*u0[n-i] for i in range(1, n)))/2
print('u0:', [str(x) for x in u0[:5]], 'integral:', all(x.denominator == 1 for x in u0))
ex = [F(0)]*N; ex[0] = F(1); dc = [k*corr[k] for k in range(N)]
for n in range(1, N): ex[n] = sum(dc[k]*ex[n-k] for k in range(1, n+1))/n
print('q/z:', [str(x) for x in ex[:4]], 'integral:', all(x.denominator == 1 for x in ex))
# L_U in w = 6^6 z, theta same
T = sp.symbols('T')
P = [T**4,
     -sp.Rational(1, 1296)*(5184*T**4+1296*T**3+234*T**2-414*T-217),
     sp.Rational(1, 20736)*(124416*T**4+62208*T**3+13824*T**2-1008*T+10633),
     -sp.Rational(1, 5184)*(20736*T**4+15552*T**3+4104*T**2+1548*T-301),
     sp.Rational(1, 36)*T*(2*T+1)*(3*T+1)*(6*T+1)]
W = 6**6
res = []
for n in range(N):
    s = F(0)
    for k in range(5):
        if n-k >= 0:
            v = sp.Rational(P[k].subs(T, n-k)) * W**k
            s += F(int(v.p), int(v.q)) * u0[n-k]
    res.append(s)
print('L_U u0 = 0 up to z^%d:' % (N-1), all(x == 0 for x in res))
# exponents: convert to D_w form and compute indicial eqs at w=1 and infinity
w, x = sp.symbols('w x')
# operator sum_k w^k P_k(theta): leading coeff check
lead = sp.factor(sum(sp.Poly(P[k], T).coeff_monomial(T**4)*w**k for k in range(5)))
print('leading coeff:', lead)
# indicial at infinity: w^4 P4(theta) dominates -> theta -> -theta' ; roots of P4(-e)
print('exp at inf:', sp.solve(P[4].subs(T, -T), T))
# at w=1: act on (w-1)^r * (1+O) : compute lowest-order term of L((w-1)^r) as w->1
r = sp.symbols('r')
y = (w-1)**r
def theta(f): return sp.simplify(w*sp.diff(f, w))
Ly = 0; th_pows = [y]
for _ in range(4): th_pows.append(sp.expand(w*sp.diff(th_pows[-1], w)))
for k in range(5):
    pk = sp.Poly(P[k], T)
    term = sum(pk.coeff_monomial(T**m)*th_pows[m] for m in range(5))
    Ly += w**k*term
Ly = sp.simplify(Ly/(w-1)**(r-4))
ind = sp.factor(sp.simplify(Ly.subs(w, 1)))
print('indicial at 1:', ind)
# --- local analysis at w=1: operator in s=w-1, D=d/ds ; theta = (1+s) D
s, Dsym = sp.symbols('s D')
# represent operator acting on s^(r+m): use generic computation of L(s^a) = sum_j c_j(a) s^(a-4+j)
a = sp.symbols('a')
ya = s**a
ths = [ya]
for _ in range(4): ths.append(sp.expand((1+s)*sp.diff(ths[-1], s)))
La = 0
for k in range(5):
    pk = sp.Poly(P[k], T)
    La += (1+s)**k*sum(pk.coeff_monomial(T**m)*ths[m] for m in range(5))
La = sp.expand(sp.simplify(La/s**a))   # Laurent poly in s with coeffs poly in a
c = {j: sp.factor(La.coeff(s, j)) for j in range(-4, 6)}
lowest = min(j for j in c if c[j] != 0)
print('lowest power', lowest, 'indicial at 1:', c[lowest], sp.solve(c[lowest], a))
# Frobenius recursion: try series solution s^e * sum b_m s^m for e in exponents, check solvability
exps = sp.solve(c[lowest], a)
for e in exps:
    b = {0: sp.Integer(1)}; ok = True
    for m in range(1, 12):
        rhs = -sum(b[m-j]*c[lowest+j].subs(a, e+m-j) for j in range(1, m+1) if (lowest+j) in c)
        lhs = c[lowest].subs(a, e+m)
        if lhs == 0:
            if sp.simplify(rhs) != 0: ok = False; print('  exponent', e, 'log at m=', m); break
            b[m] = sp.Integer(0)
        else: b[m] = sp.simplify(rhs/lhs)
    print('  exponent', e, 'power-series solution to order 11:', ok)
# --- second solution y1 = u0*(log z + corr) must also be killed: L(u0 corr) + L'(u0) = 0, L' = d/dtheta
def applyL(f, Ps):
    out = []
    for n in range(N):
        s_ = F(0)
        for k in range(5):
            if n-k >= 0:
                v = sp.Rational(Ps[k].subs(T, n-k))*W**k
                s_ += F(int(v.p), int(v.q))*f[n-k]
        out.append(s_)
    return out
Pd = [sp.diff(p, T) for p in P]
r1_ = applyL(mul(u0, corr), P); r2_ = applyL(u0, Pd)
print('L(u0*t) = 0 up to z^%d:' % (N-1), all(r1_[n] + r2_[n] == 0 for n in range(N)))
# --- own instanton numbers: K = thetaT/theta t in q, K = 1 + sum n_d d^3 q^d/(1-q^d)
K = mul(thT, inv(tht))
qz = [F(0)] + ex[:N-1]
# z(q) by Lagrange-free iteration
def compose(f, gg):
    res = [F(0)]*N; pw = [F(1)] + [F(0)]*(N-1)
    for k in range(N):
        if f[k]:
            for i in range(N): res[i] += f[k]*pw[i]
        pw = mul(pw, gg)
    return res
zq = [F(0), F(1)] + [F(0)]*(N-2)
for n in range(2, N):  # fix coefficient n
    cmp_ = compose(qz, zq); zq[n] -= cmp_[n]
assert compose(qz, zq)[:N] == [F(0), F(1)] + [F(0)]*(N-2)
Kq = compose(K, zq); nd = {}
for d in range(1, N):
    rest = Kq[d] - sum(nd[e]*e**3 for e in nd if d % e == 0)
    nd[d] = rest/d**3
print('K0 =', Kq[0], ' n_1..4 =', [str(nd[d]) for d in range(1, 5)], ' integral up to d=%d:' % (N-1), all(v.denominator == 1 for v in nd.values()))
