"""Тейлоровские коэффициенты периода класса v по psi в psi = 5/3: p(psi) = Q_v(psi)/psi = c * int_v Res(Omega/F).
Значения theta_w^d Q_v (d = 0..4) — тем же продолжением, что verify_point.py; дальше ряд из уравнения ПФ.
Выход: <v, eta_j> (с точностью до общего множителя) = p_j / 6^j, p_j — коэффициент при (psi - 5/3)^j."""
import sys, pickle
import mpmath as mp
DPS = int(sys.argv[1]) if len(sys.argv) > 1 else 45
NJ = int(sys.argv[2]) if len(sys.argv) > 2 else 16
src = open('../verify_point.py').read()
src = src.split("Q = [Yend")[0].replace("mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 30", "mp.mp.dps = %d" % DPS)
exec(src)
Y = [mp.fsum(v[j]*Yend[j][d] for j in range(5)) for d in range(5)]   # theta_w^d Q_v at w*
print('theta^d Q_v:', [mp.nstr(t, 20) for t in Y])
ws = (mp.mpf(3)/5)**6; psis = mp.mpf(5)/3
N = NJ + 8
# g(eps) = ws e^eps/(1 - ws e^eps)
ee = [mp.mpf(1)/mp.factorial(n) for n in range(N)]
num = [ws*t for t in ee]; den = [-ws*t for t in ee]; den[0] += 1
g = [mp.mpf(0)]*N
for n in range(N): g[n] = (num[n] - mp.fsum(den[k]*g[n-k] for k in range(1, n+1)))/den[0]
q = [Y[d]/mp.factorial(d) for d in range(5)]
def deriv_coef(q, d, n):  # coefficient of eps^n in Q^{(d)}
    return q[n+d]*mp.ff(n+d, d) if n+d < len(q) else None
for n in range(0, N-5):
    # coefficient of eps^n of Q^{(5)} = sum_k g_k * [sum_i E_i Q^{(5-i)}]_{n-k}
    s = 0
    for k in range(n+1):
        inner = mp.fsum(E[i]*deriv_coef(q, 5-i, n-k) for i in range(1, 6))
        s += g[k]*inner
    q.append(s/mp.ff(n+5, 5))
# compose: eps = -6 log(1 + h/psis), Q(h), p = Q/(psis + h)
M = len(q)
L = [mp.mpf(0)] + [-6*(-1)**(n+1)/(n*psis**n) for n in range(1, M)]
def mul(a, b): return [mp.fsum(a[i]*b[n-i] for i in range(n+1)) for n in range(min(len(a), len(b)))]
Qh = [mp.mpf(0)]*M; pw = [mp.mpf(1)] + [mp.mpf(0)]*(M-1)
for n in range(M):
    Qh = [x + q[n]*y for x, y in zip(Qh, pw)]
    pw = mul(pw, L)
inv = [(-1)**n/psis**(n+1) for n in range(M)]
p = mul(Qh, inv)
eta = [p[j]/mp.mpf(6)**j for j in range(NJ)]
scale = eta[2]
print('<v,eta_j>/<v,eta_2>:')
for j in range(NJ): print(j, mp.nstr(eta[j]/scale, 30))
pickle.dump([mp.nstr(t/scale, DPS) for t in eta], open('/Volumes/KINGSTON/Hodge/missing-lemma-results/v_eta.pkl', 'wb'))
