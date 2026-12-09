"""High-precision independent check of the candidate Hodge class v in V(X_psi), psi = 5/3 (w = (3/5)^6, 6^6 z = w).
Periods Q_j of the rational cycles gamma_j are taken from the convergent series at psi_a = 0.8 e^{i pi/6} and
continued with mpmath's Taylor-series ODE solver along u = log w: first u: -6 log 0.8 - i pi -> -6 log(5/3) - i pi
(w negative real), then the arc Im u: -pi -> 0 at |w| = (3/5)^6. At the end we print v.Q and v.theta_w Q."""
import sys
import mpmath as mp
mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 30
v = [0, 1, -15, 6, 1]
Mq = 400
def bm(m):
    return mp.gamma(mp.mpf(m)/6)/(mp.gamma(m)*mp.gamma(1-mp.mpf(m)/6)**5)*mp.mpf(6)**m
B = [0] + [bm(m) if m % 6 else 0 for m in range(1, Mq+1)]
psia = mp.mpf('0.8')*mp.exp(1j*mp.pi/6)
def inner(j, d):
    s = 0
    ph = mp.exp(1j*mp.pi*(2*j+1)/6)
    for m in range(1, Mq+1):
        if B[m]: s += B[m]*(ph*psia)**m*mp.mpf(m)**d
    return s*(mp.mpf(-1)/6)**d
E = [mp.mpf(1)] + [mp.mpf(0)]*5
for k in range(1, 6):
    E = [E[0]] + [E[i] + E[i-1]*mp.mpf(k)/6 for i in range(1, 6)]
def make_f(u0, du):
    def f(s, Y):
        u = u0 + du*s; w = mp.exp(u)
        t5 = w/(1-w)*(E[1]*Y[4] + E[2]*Y[3] + E[3]*Y[2] + E[4]*Y[1] + E[5]*Y[0])
        return [du*Y[1], du*Y[2], du*Y[3], du*Y[4], du*t5]
    return f
ua = -6*mp.log(mp.mpf('0.8')) - 1j*mp.pi
ub = -6*mp.log(mp.mpf(5)/3) - 1j*mp.pi
uc = -6*mp.log(mp.mpf(5)/3)
Yend = []
for j in range(5):
    Y0 = [inner(j, d) for d in range(5)]
    s1 = mp.odefun(make_f(ua, ub-ua), 0, Y0)
    Y1 = s1(1)
    s2 = mp.odefun(make_f(ub, uc-ub), 0, Y1)
    Yend.append(s2(1))
    print('gamma_%d done' % j, flush=True)
Q = [Yend[j][0] for j in range(5)]; dQ = [Yend[j][1] for j in range(5)]
vQ = mp.fsum(v[j]*Q[j] for j in range(5)); vdQ = mp.fsum(v[j]*dQ[j] for j in range(5))
print('|Q|  scale:', mp.nstr(max(abs(x) for x in Q), 8), ' |dQ| scale:', mp.nstr(max(abs(x) for x in dQ), 8))
print('v.Q       =', mp.nstr(vQ, 12))
print('v.theta Q =', mp.nstr(vdQ, 12))
for d in range(2, 5):
    print('v.theta^%d Q =' % d, mp.nstr(mp.fsum(v[j]*Yend[j][d] for j in range(5)), 12))
