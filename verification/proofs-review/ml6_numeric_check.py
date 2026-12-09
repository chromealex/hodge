"""ML-6 numeric check with own code and a DIFFERENT continuation path.
Basis: project's Q_j (Mellin-Barnes, phases zeta12^(2j+1)) at psi_a = 0.8 e^{i pi/6}; continuation in u = log w,
w = psi^-6, through the UPPER half w-plane (project used the lower one), then: SVD kernel of {Q, theta Q} at
w = (3/5)^6 and PSLQ for an integer vector. Expected: a rational vector (MUM-monodromy image of v)."""
import mpmath as mp, sys
mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 30
Mq = 400
B = [0] + [(mp.gamma(mp.mpf(m)/6)/(mp.gamma(m)*mp.gamma(1-mp.mpf(m)/6)**5)*mp.mpf(6)**m if m % 6 else 0) for m in range(1, Mq+1)]
psia = mp.mpf('0.8')*mp.exp(1j*mp.pi/6)
def Y0(j):
    ph = mp.exp(1j*mp.pi*(2*j+1)/6)
    return [mp.fsum(B[m]*(ph*psia)**m*mp.mpf(m)**d for m in range(1, Mq+1) if B[m])*(mp.mpf(-1)/6)**d for d in range(5)]
# theta_w^5 Y = w/(1-w) * sum_k e_k theta^(5-k) Y,  prod (theta + k/6) = sum e_k theta^(5-k); derive e_k myself
e = [mp.mpf(1)]
for k in range(1, 6):
    e = [ (e[i] if i < len(e) else 0) + (e[i-1]*mp.mpf(k)/6 if i >= 1 else 0) for i in range(len(e)+1)]
# equation: theta^5 Y - w prod(theta+k/6) Y = 0  ->  (1-w) theta^5 Y = w sum_{i>=1} e_i theta^(5-i) Y
def rhs(u0, du):
    def f(s, Y):
        w = mp.exp(u0 + du*s)
        t5 = w/(1-w)*mp.fsum(e[i]*Y[5-i] for i in range(1, 6))
        return [du*Y[1], du*Y[2], du*Y[3], du*Y[4], du*t5]
    return f
ua = -6*mp.log(mp.mpf('0.8')) - 1j*mp.pi          # w = -0.8^-6 (arg -pi)
ua2 = ua + 2j*mp.pi                                 # same point, arg +pi
ub = -6*mp.log(mp.mpf(5)/3) + 1j*mp.pi             # radial in upper sheet
uc = -6*mp.log(mp.mpf(5)/3)
Ys = []
for j in range(5):
    Y = Y0(j)
    for (a, b) in [(ua2, ub), (ub, uc)]:
        Y = mp.odefun(rhs(a, b-a), 0, Y)(1)
    Ys.append(Y)
Q = [Y[0] for Y in Ys]; T = [Y[1] for Y in Ys]
M = mp.matrix([[mp.re(x) for x in Q], [mp.im(x) for x in Q], [mp.re(x) for x in T], [mp.im(x) for x in T],
               [0]*5])
U, S, V = mp.svd_r(M)
print('singular values:', [mp.nstr(x, 5) for x in S])
k = [V[4, j] for j in range(5)]
piv = max(range(5), key=lambda j: abs(k[j])); k = [x/k[piv] for x in k]
print('kernel:', [mp.nstr(x, 20) for x in k])
rel = mp.pslq(k + [mp.mpf(1)], maxcoeff=10**4, maxsteps=10**6, tol=mp.mpf(10)**(-mp.mp.dps+8))
print('pslq (kernel coords vs 1):', rel)
# also: does project's v satisfy the conditions on THIS path? (it should not, unless MUM-monodromy fixes it)
v = [0, 1, -15, 6, 1]
print('project v on this path: |v.Q| =', mp.nstr(abs(mp.fsum(a*b for a, b in zip(v, Q))), 5))
# residual of integer vector from rounding
for den in range(1, 200):
    c = [mp.nint(x*den) for x in k]
    if max(abs(x*den - y) for x, y in zip(k, c)) < mp.mpf(10)**(-mp.mp.dps+10):
        print('rational kernel vector:', [int(x) for x in c], ' denominator', den)
        r1 = abs(mp.fsum(a*b for a, b in zip(c, Q))); r2 = abs(mp.fsum(a*b for a, b in zip(c, T)))
        print(' |c.Q| =', mp.nstr(r1, 5), ' |c.thetaQ| =', mp.nstr(r2, 5), ' scale', mp.nstr(max(abs(x) for x in Q), 5))
        break
else:
    print('no small-denominator rational kernel vector')
