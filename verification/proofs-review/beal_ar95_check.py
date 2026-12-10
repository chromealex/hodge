"""Own check of Beal AR95 (feature/beal-search): T: Tr(e^4 z^11)=0 over E=Q(5^(1/3)), e=1-4X+2X^2, reduced at 67.
(1) count projective F_67-points of sum_i e_i^4 z_i^11 = 0 (x_i roots of X^3=5 mod 67), their t-parameter;
(2) jet determinants of the 15x15 normalized Taylor matrices at t0=38,65 (columns as written in PROOF-AR95 §2)."""
from fractions import Fraction
p = 67
xs = sorted(x for x in range(p) if (x**3 - 5) % p == 0)
print('roots', xs)
es = [(1 - 4*x + 2*x*x) % p for x in xs]
w = [pow(e, 4, p) for e in es]
pts = []
reps = [(1, a, b) for a in range(p) for b in range(p)] + [(0, 1, a) for a in range(p)] + [(0, 0, 1)]
for z in reps:
    if sum(w[i]*pow(z[i], 11, p) for i in range(3)) % p == 0: pts.append(z)
print('points', len(pts), 'with zero coord', sum(1 for z in pts if 0 in z))
# t parameter: w_i = b x_i + c x_i^2 -> solve from two coords
from collections import Counter
tc = Counter()
for z in pts:
    W = [w[i]*pow(z[i], 11, p) % p for i in range(3)]
    # solve b x0 + c x0^2 = W0, b x1 + c x1^2 = W1
    x0, x1 = xs[0], xs[1]
    det = (x0*x1*x1 - x1*x0*x0) % p
    b = (W[0]*x1*x1 - W[1]*x0*x0) * pow(det, -1, p) % p
    c = (x0*W[1] - x1*W[0]) * pow(det, -1, p) % p
    assert (b*xs[2] + c*xs[2]**2 - W[2]) % p == 0
    tc['inf' if c == 0 else b*pow(c, -1, p) % p] += 1
print('t distribution', dict(tc))
# (2) jet determinants
N = 15
def mul(a, b): return [sum(a[i]*b[n-i] for i in range(n+1)) % p for n in range(N)]
def powser(f, alpha):  # f = 1 + O(h), alpha rational -> (f)^alpha mod p via binomial: exp(alpha log) avoided; use recurrence
    # g = f^alpha, f g' = alpha f' g ; with g0 = 1
    num, den = alpha.numerator, alpha.denominator
    al = num * pow(den, -1, p) % p
    g = [1] + [0]*(N-1)
    fp = [(k+1)*f[k+1] % p for k in range(N-1)] + [0]
    for n in range(1, N):
        # n g_n f0 = sum_{k} [alpha f'_k g_{n-1-k}] - sum_{k>=1} f_k (n-k) g_{n-k}
        s = sum(al*fp[k]*g[n-1-k] for k in range(n)) - sum(f[k]*(n-k)*g[n-k] for k in range(1, n+1))
        g[n] = s % p * pow(n*f[0], -1, p) % p
    return g
def det(Mx):
    M = [r[:] for r in Mx]; n = len(M); d = 1
    for c in range(n):
        piv = next((r for r in range(c, n) if M[r][c] % p), None)
        if piv is None: return 0
        if piv != c: M[c], M[piv] = M[piv], M[c]; d = -d
        d = d*M[c][c] % p; inv = pow(M[c][c], -1, p)
        for r in range(c+1, n):
            f = M[r][c]*inv % p
            M[r] = [(M[r][k]-f*M[c][k]) % p for k in range(n)]
    return d % p
for t0 in (38, 65):
    H0 = (t0**3 + 5) % p; iH = pow(H0, -1, p)
    base = [1, 3*t0*t0*iH % p, 3*t0*iH % p, iH] + [0]*(N-4)
    cols = []
    for i, x in enumerate(xs):
        v = (t0 + x) % p; iv = pow(v, -1, p)
        lin = [1, iv] + [0]*(N-2)
        pref = 3*es[i]*x*pow(11*v*v, -1, p) % p
        for j in range(5):
            s = mul(powser(base, Fraction(j-10, 11)), powser(lin, Fraction(-2, 1) - Fraction(3*(j-10), 11)))
            cols.append([pref*c % p for c in s])
    M = [[cols[c][r] for c in range(15)] for r in range(15)]
    print('t0', t0, 'det mod 67 =', det(M))
