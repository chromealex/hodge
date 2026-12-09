"""Solve for the Euler factor 1 - t X + s X^2 at 19 (s=+-19^3) and root number w from the theta FE,
for N = 2^a * 19^2, given all other local data. a_n = b_{n'} h_j(t), n = 19^j n'."""
import sys, itertools
_ARGS = sys.argv[1:]; sys.argv = [sys.argv[0], '64']
exec(open('lfun_search2.py').read().split("if __name__")[0])
P('default(realbitprecision,64)')
def theta_parts(o, N, xs):
    o2 = dict(o); o2['bad'] = dict(o['bad']); o2['bad'][19] = [1]
    o2['L'] = min(PMAXDATA, 5*need(N))
    b = coeffs(o2)   # a_n with 19-factor removed (zero at 19 | n)
    L = len(b); parts = []
    for j in range(4):
        c = [0]*L
        m = 19**j
        for n1 in range(1, L//m + 1):
            if n1 % 19: c[n1*m - 1] = b[n1-1]
        v = P.vector(L, c)
        ld = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, 1]))
        parts.append([(P.lfuntheta(ld, x), P.lfuntheta(ld, 1/P(x))) for x in xs])
    return parts
def solve(o, N, s):
    xs = [P('1.1'), P('1.23'), P('1.37')]
    parts = theta_parts(o, N, xs)
    T = P('T')
    h = [P(1), T, T**2 - s, T**3 - 2*s*T]
    A = [sum(h[j]*parts[j][i][1] for j in range(4)) for i in range(3)]   # theta(1/x)
    B = [sum(h[j]*parts[j][i][0] for j in range(4)) * xs[i]**4 for i in range(3)]  # x^k theta(x)
    F1 = A[0]*B[1] - A[1]*B[0]; F2 = A[0]*B[2] - A[2]*B[0]
    out = []
    for r in P.polroots(F1):
        if abs(P.imag(r)) < 1e-3 and abs(P.real(r)) < 200:
            rr = P.real(r); val = abs(P.subst(F2, 'T', rr)) / (abs(P.subst(F1.deriv(), 'T', rr)) + 1e-30)
            w = P.subst(A[0], 'T', rr)/P.subst(B[0], 'T', rr)
            out.append((float(rr), float(val), float(P.real(w)), float(P.imag(w))))
    return out
if __name__ == '__main__':
    ds = [int(x) for x in _ARGS[0].split(',')]
    epss = {'1': lambda p: 1, '-1': lambda p: -1, '(3/p)': lambda p: leg(3, p), '-(3/p)': lambda p: -leg(3, p)}
    f3 = {4: [1, -4, 39, -108, 729], -4: [1, 4, 39, 108, 729], 0: [1]}
    for d in ds:
        kd = {p: kron(d, p) for p in U}
        for e, (b3, b5), a in itertools.product(epss, ((2, 0), (0, 2), (2, 2)), range(4, 13)):
            N = 2**a*361*3**b3*5**b5
            if N > 6*10**6: continue
            for u3 in ((0,) if b3 else (4, -4)):
                o = {'kd': kd, 'eps': epss[e], 'bad': {2: [1], 3: f3[u3], 5: [1] if b5 else [1, 0, 250, 0, 15625], 7: [1, 0, -245*epss[e](7), 0, 7**6], 19: [1]}}
                for s in (6859, -6859):
                    for (t, val, wr, wi) in solve(o, N, s):
                        if abs(t - round(t)) < 0.01 and abs(abs(wr) - 1) < 0.01 and abs(wi) < 0.01:
                            print('HIT d', d, 'eps', e, 'u3', u3, 'a', a, 'b3', b3, 'b5', b5, 's', s, 't', t, 'w', round(wr, 5), flush=True)
        print('done d', d, flush=True)
