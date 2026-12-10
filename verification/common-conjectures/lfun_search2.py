"""Stage-2 FE search for L(U_Q (x) chi_d, s), deg 4, wt 3 (k=4), Gamma_C(s)Gamma_C(s-1).
Good p>7: split u from u_split_3000.json + u_fast*.txt (times kron(d,p)); inert: 1 - eps(p) a_(p) X^2 + p^6 X^4.
Local factors at 2,3,5,7,19 are free options (3: u3=+-4, aa'=-15 from V; 5: (1+125X^2)^2 from V; 7: inert a=245).
lfuncheckfeq returns log2(error): pass ~ -(bits-4)."""
import cypari2, json, glob, sys, itertools, time
P = cypari2.Pari(); P.allocatemem(2*10**9)
BITS = int(sys.argv[1]) if len(sys.argv) > 1 else 32
P(f'default(realbitprecision,{BITS})')
U = {int(k): v[0] for k, v in json.load(open('u_split_3000.json')).items()}
AA = {int(k): v[1] for k, v in json.load(open('u_split_3000.json')).items()}
for f in glob.glob('u_split_40000.txt'):
    for line in open(f):
        p, u = map(int, line.split()); U.setdefault(p, u)
INERT = {int(k): v for k, v in json.load(open('inert_3000.json')).items()}
PMAXDATA = max(U)
for _p in [int(x) for x in P(f'primes([11,{PMAXDATA}])')]:
    if _p != 19 and pow(19, (_p-1)//2, _p) == 1 and _p not in U:
        PMAXDATA = _p - 1; break
def leg(a, p): a %= p; return 0 if a == 0 else (1 if pow(a, (p-1)//2, p) == 1 else -1)
def kron(d, n): return int(P(f'kronecker({d},{n})'))
primes_all = [int(p) for p in P(f'primes([2,{PMAXDATA}])')]
def euler(p, o):
    if p in o['bad']: return o['bad'][p]
    if leg(76, p) == 1:
        u = U[p]*o['kd'][p]
        if p*p > o['L']: return [1, -u]
        return [1, -u, AA[p] + 2*p**3, -u*p**3, p**6]
    if p*p > o['L']: return [1]
    return [1, 0, -INERT[p]*o['eps'](p), 0, p**6]
def coeffs(o):
    L = o['L']; a = [0]*(L+1); a[1] = 1
    for p in primes_all:
        if p > L: break
        E = euler(p, o)
        K = 0; q = 1
        while q*p <= L: q *= p; K += 1
        inv = [1] + [0]*K
        for k in range(1, K+1):
            inv[k] = -sum(E[j]*inv[k-j] for j in range(1, min(k, len(E)-1)+1))
        for n in range(L//p, 0, -1):
            if n % p == 0 or a[n] == 0: continue
            m = n
            for k in range(1, K+1):
                m *= p
                if m > L: break
                a[m] += a[n]*inv[k]
    return a[1:]
costcache = {}
def need(N):
    if N not in costcache:
        costcache[N] = int(P(f'lfuncost(lfuncreate([n->1,0,[-1,0,0,1],4,{N},1]),[2])')[0])
    return costcache[N]
def test(o, N):
    o['L'] = need(N)
    v = P.vector(o['L'], coeffs(o))
    try:
        L0 = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, 0]))
        w = P.lfunrootres(L0)[2]
        L1 = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, w]))
        return int(P.lfuncheckfeq(L1)), str(w)
    except Exception as e:
        return 0, 'ERR ' + str(e)[:40]
if __name__ == '__main__':
    ds = [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [3, -3, 6, -6, 1, -1, 2, -2]
    epss = {}
    for s0 in (1, -1):
        for nm, f in (('1', lambda p: 1), ('(3/p)', lambda p: leg(3, p)), ('(-1/p)', lambda p: leg(-1, p)), ('(-3/p)', lambda p: leg(-3, p))):
            epss[('-' if s0 < 0 else '') + nm] = (lambda s0, f: lambda p: s0*f(p))(s0, f)
    f2lo = [[1, -c, 8] for c in range(-5, 6)] + [[1, -c, -8] for c in range(-5, 6)]
    f2hi = [[1], [1, 2], [1, -2], [1, 4], [1, -4]]
    f19b = {3: [[1, 19], [1, -19], [1, 361], [1, -361]], 4: [[1], [1, 19], [1, -19], [1, 361], [1, -361]]}
    EPS = sys.argv[3].split(',') if len(sys.argv) > 3 else ['1', '-(3/p)', '-1', '(3/p)']
    f3 = {4: [1, -4, 39, -108, 729], -4: [1, 4, 39, 108, 729]}
    f5 = [1, 0, 250, 0, 15625]; f7 = [1, 0, -245, 0, 7**6]
    LIM = PMAXDATA
    best = []; t0 = time.time(); n = 0
    for d in ds:
        kd = {p: kron(d, p) for p in U}
        for e, u3, a, b in itertools.product(EPS, (4, -4), range(4, 15), (3, 4)):
            N = 2**a*19**b
            if need(N) > LIM: continue
            for g2 in (f2lo if a == 4 else f2hi):
                for g19 in f19b[b]:
                    o = {'kd': kd, 'eps': epss[e], 'bad': {2: g2, 3: f3[u3], 5: f5, 7: [1, 0, -245*epss[e](7), 0, 7**6], 19: g19}}
                    r, w = test(o, N); n += 1
                    if r < -(BITS//2):
                        print('PASS?', r, 'd', d, 'eps', e, 'u3', u3, 'N=2^%d*19^%d' % (a, b), N, 'f2', g2, 'f19', g19, 'w', w, flush=True)
                    best.append((r, d, e, u3, a, b, str(g2), str(g19)))
        best.sort(key=lambda t: t[0]); best = best[:30]
        print('done d', d, 'tests', n, 'time', int(time.time()-t0), 'best', best[:3], flush=True)
