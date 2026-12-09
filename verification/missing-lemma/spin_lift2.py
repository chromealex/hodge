"""Spin lift of Dwork block V, corrected: U's mirror coordinate t is recovered from V by
   t = d(g2/g0)/dT,  T = g1/g0   (special geometry: V-periods/g0 = (1, F'', tF''-F', ...)),
   then u0 = sqrt(g0 / theta t).  All mod p (p = 2^61-1)."""
import sys
from spin_modp import p, iv, mul, inv, powser2, rank_test
N = int(sys.argv[1]) if len(sys.argv) > 1 else 200
fact = [1]*(6*N+1)
for i in range(1, 6*N+1): fact[i] = fact[i-1]*i % p
H1 = [0]*(6*N+1); H2 = [0]*(6*N+1)
for i in range(1, 6*N+1):
    H1[i] = (H1[i-1] + iv(i)) % p; H2[i] = (H2[i-1] + iv(i*i)) % p
A = [fact[6*n]*iv(pow(fact[n], 6, p)) % p for n in range(N)]
D1 = [6*(H1[6*n]-H1[n]) % p for n in range(N)]
D2 = [(-36*H2[6*n] + 6*H2[n]) % p for n in range(N)]
h1 = [A[n]*D1[n] % p for n in range(N)]
h2 = [A[n]*(D1[n]*D1[n] + D2[n]) % p * iv(2) % p for n in range(N)]
def th(a): return [k*a[k] % p for k in range(len(a))]
def add(a, b): return [(x+y) % p for x, y in zip(a, b)]
ig = inv(A[:N]) if len(A) == N else None
import spin_modp
spin_modp.N = N
ig = inv(A)
r1 = mul(h1, ig); r2 = mul(h2, ig)
num = add(r1, th(r2))
den = th(r1); den[0] = (den[0] + 1) % p
corr = mul(num, inv(den))            # t = log z + corr
thetat = th(corr); thetat[0] = (thetat[0] + 1) % p
u0 = powser2(mul(A, inv(thetat)), 1, 2)
if __name__ == '__main__':
    lin = [1, (-46656) % p] + [0]*(N-2)
    for k in range(4):
        y = mul(u0, powser2(lin, k, 4)) if k else u0
        found = False
        for r in range(1, 7):
            for D in range(1, 40):
                if (r+1)*(D+1) + 8 > N: break
                nl = rank_test(y, r, D, N)
                if nl:
                    print('twist k=%d: order %d degree %d nullity %d' % (k, r, D, nl), flush=True); found = True; break
            if found: break
        if not found: print('twist k=%d: nothing' % k, flush=True)
