"""Own check of Beal AR100 prefix-jet certificate: for both row templates (t0=38,65) every weak composition
(m_0..m_10) of 8 gives 8 independent vectors {w_(b,n): n<m_b} in F_67^15. Jet coefficients M_(n,i,j) recomputed
as in beal_ar95_check.py (own code)."""
import sys
sys.argv = sys.argv[:1]
exec(open('beal_ar95_check.py').read().split('# (2) jet determinants')[1].split('for t0 in')[0])  # mul, powser, det
from fractions import Fraction
p = 67; N = 15; xs = [32, 45, 57]; es = [(1-4*x+2*x*x) % p for x in xs]; zeta = 64
assert pow(zeta, 11, p) == 1 and zeta != 1
def jets(t0):
    H0 = (t0**3+5) % p; iH = pow(H0, -1, p)
    base = [1, 3*t0*t0*iH % p, 3*t0*iH % p, iH] + [0]*(N-4)
    M = {}
    for i, x in enumerate(xs):
        v = (t0+x) % p; iv = pow(v, -1, p); lin = [1, iv] + [0]*(N-2)
        pref = 3*es[i]*x*pow(11*v*v, -1, p) % p
        for j in range(5):
            s = mul(powser(base, Fraction(j-10, 11)), powser(lin, Fraction(-2)-Fraction(3*(j-10), 11)))
            for n in range(N): M[(n, i, j)] = pref*s[n] % p
    return M
def reduce(vec, basis):
    v = vec[:]
    for piv, bv in basis:
        if v[piv]:
            f = v[piv]; v = [(a - f*b) % p for a, b in zip(v, bv)]
    return v
def add(basis, vec):
    v = reduce(vec, basis)
    piv = next((k for k in range(15) if v[k]), None)
    if piv is None: return None
    inv = pow(v[piv], -1, p); v = [a*inv % p for a in v]
    nb = []
    for q, bv in basis:  # keep reduced form
        if bv[piv]: f = bv[piv]; bv = [(a - f*b) % p for a, b in zip(bv, v)]
        nb.append((q, bv))
    return nb + [(piv, v)]
for t0 in (38, 65):
    M = jets(t0)
    W = [[[(M[(n, 0, j)] if blk == 0 else M[(n, 1, j)]*pow(zeta, (b*(j-10)) % 11, p) if blk == 1 else M[(n, 2, j)]*pow(zeta, (-b*(j-10)) % 11, p)) % p
           for blk in range(3) for j in range(5)] for n in range(8)] for b in range(11)]
    count = [0]; fail = [0]
    def dfs(b, left, basis):
        if b == 10:
            bs = basis
            for n in range(left):
                bs = add(bs, W[10][n])
                if bs is None: fail[0] += 1; return
            count[0] += 1; return
        bs = basis
        for m in range(0, left+1):
            if m > 0:
                bs = add(bs, W[b][m-1])
                if bs is None: fail[0] += 1 + 0; return
            dfs(b+1, left-m, bs)
    dfs(0, 8, [])
    print('t0', t0, 'compositions with rank 8:', count[0], 'dependent prefixes:', fail[0])
