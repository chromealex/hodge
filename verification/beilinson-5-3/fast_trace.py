"""Descended trace u_Q(p) of U_Q at split p of K=Q(sqrt19), same formula as ../common-conjectures/fast_u.gp,
but each family of elliptic traces is computed for all parameters at once by one FFT correlation.
a(E_c), E_c: y^2 = x^3 - 3c x + 2c (j = 1728 c/(c-1)); ellfromj(j) = twist of E_c by (j-1728)."""
import sys, numpy as np, cypari2
P = cypari2.Pari(); P.allocatemem(2*10**9, silent=True) if False else None
P.default('parisizemax', 2*10**9)
H6 = P('hgminit([1/6,5/6],[0,0])'); H3 = P('hgminit([1/3,2/3],[0,0])')

def powmod(a, e, p):
    a = a % p; r = np.ones_like(a)
    while e:
        if e & 1: r = r * a % p
        a = a * a % p; e >>= 1
    return r

def tables(p):
    x = np.arange(p, dtype=np.int64)
    chi = powmod(x, (p-1)//2, p); chi[chi == p-1] = -1
    inv = powmod(x, p-2, p)
    return chi, inv

def ec_traces(p, chi, inv):
    """aE[c] = a_p(E_c) for all c in F_p (garbage at c=0,1)."""
    x = np.arange(p, dtype=np.int64)
    den = (2 - 3*x) % p
    ok = den != 0
    g = (x**3 % p) * inv[den] % p
    F = np.zeros(p); np.add.at(F, g[ok], chi[den[ok]])
    R = np.fft.irfft(np.conj(np.fft.rfft(F)) * np.fft.rfft(chi.astype(float)), n=p)  # R[c]=sum_u F[u] chi[u+c]
    R = np.rint(R).astype(np.int64)
    x0 = 2 * inv[3] % p
    return -chi[(8*inv[27 % p]) % p] - R

def hg(H, v, p):
    return -int(P.polcoef(P.hgmeulerfactor(H, v, p), 1))

def fam(p, chi, inv, aE, kind):
    v = np.arange(p, dtype=np.int64); iv = inv
    if kind == 6:
        j = 432 * (iv*iv % p) % p * inv[(iv-1) % p] % p
        tw = chi[iv * ((iv-1) % p) % p * ((iv-2) % p) % p]
    else:
        num = iv * powmod(iv+8, 3, p) % p * 27 % p
        j = num * inv[powmod((iv-1) % p, 3, p)] % p
        tw = chi[iv * ((iv-1) % p) % p * ((iv+8) % p) % p * ((iv*iv - 20*iv - 8) % p) % p]
    jm = (j - 1728) % p
    c = j * inv[jm] % p
    A = aE[c] * chi[jm] * tw
    for vv in np.nonzero(tw[2:] == 0)[0] + 2:
            A[vv] = hg(H6 if kind == 6 else H3, int(iv[vv]), p)
    A[0] = A[1] = 0
    return A

def uQ(p):
    chi, inv = tables(p)
    aE = ec_traces(p, chi, inv)
    A = fam(p, chi, inv, aE, 6); B = fam(p, chi, inv, aE, 3)
    s = int(P.lift(P.sqrt(P.Mod(19, p))))
    x = (28*s - 125) % p * pow((28*s + 125) % p, p-2, p) % p
    t = np.arange(2, p, dtype=np.int64)
    y1 = t * inv[t-1] % p
    w = x * inv[t] % p
    m = (w != 0) & (w != 1)
    t, y1, w = t[m], y1[m], w[m]
    y2 = w * inv[(w-1) % p] % p
    m = (y1 > 1) & (y2 > 1)
    S = int(np.sum(A[y1[m]] * B[y2[m]]))
    kr = lambda a: int(P.kronecker(a, p))
    return (-S - (kr(-1) + kr(-3)) * (p+1)) * kr(19 + 4*s)

if __name__ == '__main__':
    a, b, f = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    k = int(sys.argv[4]) if len(sys.argv) > 4 else 1; r = int(sys.argv[5]) if len(sys.argv) > 5 else 0
    ps = [int(q) for q in P.primes([a, b]) if int(q) > 7 and int(q) != 19 and int(P.kronecker(76, q)) == 1]
    with open(f, 'a') as fh:
        for i, q in enumerate(ps):
            if i % k == r: fh.write(f"{q} {uQ(q)}\n"); fh.flush()
