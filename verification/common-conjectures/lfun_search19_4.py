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
for f in glob.glob('u_split_40000.txt')+glob.glob('u_fast_*.txt'):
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
    ds = [int(x) for x in sys.argv[2].split(',')]; AR = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(4, 13)
    epss = {'1': lambda p: 1, '-1': lambda p: -1, '(3/p)': lambda p: leg(3, p), '-(3/p)': lambda p: -leg(3, p)}
    f2lo = [[1, -c, sg] for c in range(-5, 6) for sg in (8, -8)]
    f2hi = [[1], [1, 2], [1, -2], [1, 4], [1, -4]]
    f3 = {4: [1, -4, 39, -108, 729], -4: [1, 4, 39, 108, 729]}
    LIM = PMAXDATA; n = 0; best = []
    print('LIM', LIM, flush=True)
    for d in ds:
        kd = {p: kron(d, p) for p in U}
        for e, u3, a in itertools.product(epss, (4, -4), AR):
            N = 2**a*19**4
            if need(N) > LIM: continue
            for g2 in (f2lo if a == 4 else f2hi):
                o = {'kd': kd, 'eps': epss[e], 'bad': {2: g2, 3: f3[u3], 5: [1, 0, 250, 0, 15625], 7: [1, 0, -245*epss[e](7), 0, 7**6], 19: [1]}}
                r, w = test(o, N); n += 1
                best.append((r, d, e, u3, a, str(g2), w))
                if r < -(BITS*2)//3: print('PASS?', best[-1], flush=True)
        best.sort(key=lambda t: t[0]); best = best[:10]
        print('done d', d, 'n', n, best[:3], flush=True)
