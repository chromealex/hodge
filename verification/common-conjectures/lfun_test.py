"""Functional-equation test for L(U_Q,s), U_Q = Ind_K^Q(pi (x) chi_beta), degree 4, weight 3 (k=4).
Euler factors: split p: 1 - u X + (aa'+2p^3) X^2 - u p^3 X^3 + p^6 X^4 (u from U-trace, sign descended);
inert p: 1 - eps(p) a_(p) X^2 + p^6 X^4.  Unknown: 2-part, sign at 3, p=5, a_19, eps-convention, conductor."""
import cypari2, json, re, sys, itertools
P = cypari2.Pari(); P.allocatemem(800*10**6)
P('default(realbitprecision,%d)' % int(sys.argv[2]) if len(sys.argv) > 2 else 'default(realbitprecision,24)')
LMAX = int(sys.argv[1]) if len(sys.argv) > 1 else 2500
split = {}
for line in open('u_descent_3000.log'):
    m = re.match(r'(\d+) u1,u2 = (-?\d+) (-?\d+) .*descended (-?\d+) (-?\d+) OK', line)
    if m: split[int(m.group(1))] = int(m.group(4))
aa = {}
for k, v in json.load(open('u_split_3000.json')).items(): aa[int(k)] = v[1]
inert = {int(k): v for k, v in json.load(open('inert_3000.json')).items()} if len(sys.argv) < 4 else {}
P('H=hgminit([2,3,6],[1,1,1,1,1]);z=15625/729')
def aa_of(p):
    if p in aa: return aa[p]
    R = P(f'polrecip(hgmeulerfactor(H,z,{p}))')
    for r in (p**2, -p**2):
        if P(f'subst({R},x,{r})') == 0: Q = P(f'({R})/(x-({r}))'); break
    aa[p] = -int(P(f'polcoef({Q},3)'))*p; return aa[p]
def leg(a, p): a %= p; return 0 if a == 0 else (1 if pow(a, (p-1)//2, p) == 1 else -1)
primes = [int(p) for p in P(f'primes([2,{LMAX}])')]
for p in primes:
    if p in split: aa_of(p)
def euler(p, opt):
    if p == 2: return [1]
    if p == 3: return [1] if opt['u3'] is None else [1, -opt['u3'], -15+54, -opt['u3']*27, 729]
    if p == 5: return [1] if not opt['good5'] else [1, 0, 250, 0, 15625]
    if p == 19: return [1] if opt['a19'] is None else [1, -opt['a19'], 6859]
    if leg(76, p) == 1:
        u = split[p]; return [1, -u, aa[p] + 2*p**3, -u*p**3, p**6]
    a = inert[p] * opt['eps'](p)
    return [1, 0, -a, 0, p**6]
def coeffs(opt):
    a = [0]*(LMAX+1); a[1] = 1
    # multiplicative build via power series per prime
    for p in primes:
        E = euler(p, opt)
        # inverse power series of E up to p^k <= LMAX
        K = 0; q = 1
        while q*p <= LMAX: q *= p; K += 1
        inv = [1] + [0]*K
        for k in range(1, K+1):
            inv[k] = -sum(E[j]*inv[k-j] for j in range(1, min(k, len(E)-1)+1))
        pk = [p**k for k in range(K+1)]
        for n in range(LMAX//p, 0, -1):
            if n % p == 0 or a[n] == 0: continue
            for k in range(1, K+1):
                if n*pk[k] > LMAX: break
                a[n*pk[k]] += a[n]*inv[k]
    return a[1:]
def test(opt, N):
    a = coeffs(opt)
    P.set_real_precision  # noop
    v = P.vector(len(a), a)
    L = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, 0]))
    try:
        rr = P.lfunrootres(L)
        w = rr[2]
        L2 = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, w]))
        return float(P.lfuncheckfeq(L2)), w
    except Exception as e:
        return 0, str(e)[:60]
if __name__ == '__main__':
    epss = {'1': lambda p: 1, '(3/p)': lambda p: leg(3, p), '(-1/p)': lambda p: leg(-1, p), '(-3/p)': lambda p: leg(-3, p)}
    best = []
    for N2 in range(0, 16):
        for e, u3, g5 in itertools.product(epss, (4, -4, None), (True, False)):
            opt = {'eps': epss[e], 'u3': u3, 'good5': g5, 'a19': None}
            N = 2**N2 * 361 * (1 if u3 else 9) * (1 if g5 else 25)
            need = int(P(f'lfuncost(lfuncreate([n->1,0,[-1,0,0,1],4,{N},1]),[2])')[0])
            if need > LMAX: continue
            r, w = test(opt, N)
            best.append((r, N2, e, u3, g5, str(w)))
    best.sort(key=lambda t: t[0])
    for b in best[:25]: print(b)
    print('tested', len(best))
