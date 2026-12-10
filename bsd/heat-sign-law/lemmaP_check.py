"""HEAT-053 Lemma P numerical check (exact identity, checked to ~1e-30).
For q != l primes = 1 mod 4 (both != 17), b_q,b_l roots of -1, B_Q the HEAT-051 choice for conductor 17ql,
P_a := sum_{k = +-a mod q, l does not divide k} (17/k) e(k^2 tau_Q)  (projection of the conductor-ql theta to G_q)
Claim:  P_a = (17/l) * ( psi34(lambda_l) * theta_{u a}(tau_q) - theta_{a/l}(tau_q) ),
with psi34(lambda_l) = (34/l) alpha_{lambda_l}, u = gamma_1 mod q. Usage: python3 lemmaP_check.py"""
import sys, os, mpmath as mp
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'heat-theta-derivative'))
from fact import leg, sqrtm1, sqrtm1_mod_p2
mp.mp.dps = 40
def Bfor(rs):
    M = 1; B = 0
    for r, x in rs:
        rr = sqrtm1_mod_p2(r, x); m2 = r*r
        if M == 1: B, M = rr, m2; continue
        B = (B*m2*pow(m2, -1, M) + rr*M*pow(M, -1, m2)) % (M*m2); M *= m2
    if B % 2: B += M
    return B + M
def raw(Mlev, B, key):
    K = int(Mlev*mp.sqrt(50*mp.log(10)/mp.pi)) + 3
    x = mp.exp(2j*mp.pi*mp.mpc(B, 1)/(2*Mlev*Mlev)); out = {}
    t = mp.mpc(1); st = x; x2 = x*x
    for k in range(1, K+1):
        t *= st; st *= x2
        s = leg(k, 17)
        if s:
            kk = key(k)
            if kk is not None: out[kk] = out.get(kk, 0) + s*t
    return out
def alpha(l, b):
    R = int(l**.5) + 1
    for u in range(-R, R+1):
        for v in range(-R, R+1):
            if u*u+v*v == l and (u+b*v) % l == 0 and v % 2 == 0 and (u+v) % 4 == 1: return mp.mpc(u, v)
def check(q, l, flip=False):
    bq = sqrtm1(q); bl = sqrtm1(l); bl = l-bl if flip else bl
    Bq = Bfor([(17, 4), (q, bq)]); BQ = Bfor([(17, 4), (q, bq), (l, bl)])
    assert (BQ-Bq) % (2*(17*q)**2) == 0
    t = raw(17*q, Bq, lambda k: k % q); th = {a: 2*(t.get(a, 0)+t.get(q-a, 0)) for a in range(1, q)}
    t = raw(17*q*l, BQ, lambda k: (k % q) if k % l else None); P = {a: 2*(t.get(a, 0)+t.get(q-a, 0)) for a in range(1, q)}
    psi = leg(34, l)*alpha(l, bl); li = pow(l, -1, q); e = leg(l, 17)
    best = None
    for u in range(1, q):
        err = max(abs(P[a] - e*(psi*th[(u*a) % q] - th[(a*li) % q])) for a in range(1, q))
        if best is None or err < best[1]: best = (u, err)
    scale = max(abs(v) for v in th.values())
    return best[0], float(best[1]/scale)
if __name__ == '__main__':
    tot = bad = 0
    for q in [13, 29, 37, 41, 53, 61]:
        for l in [5, 13, 29, 37, 41]:
            if l == q: continue
            for fl in (False, True):
                u, err = check(q, l, fl); tot += 1; ok = err < 1e-25; bad += (not ok)
                print(q, l, int(fl), 'u=', u, 'relerr=%.1e' % err, 'OK' if ok else 'FAIL', flush=True)
    print('total', tot, 'fail', bad)
