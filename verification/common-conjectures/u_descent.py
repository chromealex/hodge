"""Trace of U_x at both primes over split p, with degenerate-fibre correction -((-1/p)+(-3/p))(p+1),
twisted by chi_beta (beta in K), checked against |a+a'| from V. Output: descended u_Q(p)."""
import cypari2, sys, json
P = cypari2.Pari(); P.allocatemem(400*10**6)
P('H=hgminit([2,3,6],[1,1,1,1,1]);z=15625/729;H6=hgminit([1/6,5/6],[0,0]);H3=hgminit([1/3,2/3],[0,0])')
def leg(a, p): a %= p; return 0 if a == 0 else (1 if pow(a, (p-1)//2, p) == 1 else -1)
def ref_abs(p):
    R = P(f'polrecip(hgmeulerfactor(H,z,{p}))')
    for r in (p**2, -p**2):
        if P(f'subst({R},x,{r})') == 0: Q = P(f'({R})/(x-({r}))'); break
    e1 = -int(P(f'polcoef({Q},3)')); e2 = int(P(f'polcoef({Q},2)'))
    s2 = e2//p + 2*p**3 + 2*e1*p
    return int(P(f'sqrtint({s2})')), bool(P(f'issquare({s2})')), e1*p
def tables(p):
    T6, T3 = {}, {}
    for v in range(2, p):
        iv = pow(v, -1, p)
        T6[v] = -int(P(f'polcoef(hgmeulerfactor(H6,{iv},{p}),1)'))
        T3[v] = -int(P(f'polcoef(hgmeulerfactor(H3,{iv},{p}),1)'))
    return T6, T3
def u_raw(p, s, T6, T3):
    x = (28*s - 125)*pow(28*s + 125, -1, p) % p
    S = 0
    for t in range(2, p):
        y1 = t*pow(t-1, -1, p) % p
        w = x*pow(t, -1, p) % p
        if w in (0, 1): continue
        y2 = w*pow(w-1, -1, p) % p
        if y1 in (0, 1) or y2 in (0, 1): continue
        S += T6[y1]*T3[y2]
    return -S - (leg(-1, p) + leg(-3, p))*(p+1)
if __name__ == '__main__':
    PMAX = int(sys.argv[1]); out = {}
    bad = 0
    for p in map(int, P(f'primes([7,{PMAX}])')):
        if 729 % p == 0 or 15625 % p == 0 or 14896 % p == 0 or leg(19, p) != 1: continue
        s = int(P(f'lift(sqrt(Mod(19,{p})))'))
        T6, T3 = tables(p)
        u1, u2 = u_raw(p, s, T6, T3), u_raw(p, p - s, T6, T3)
        r, ok, aa = ref_abs(p)
        b1, b2 = leg(19 + 4*s, p), leg(19 - 4*s, p)
        q1, q2 = u1*b1, u2*b2
        good = ok and abs(u1) == r and abs(u2) == r and q1 == q2
        bad += (not good)
        out[p] = [q1, aa]
        print(p, 'u1,u2 =', u1, u2, ' |ref| =', r, ' descended', q1, q2, 'OK' if good else 'MISMATCH', flush=True)
    json.dump(out, open(f'u_split_{PMAX}.json', 'w'))
    print('mismatches:', bad)
