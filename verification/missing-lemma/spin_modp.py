"""Mod-p series helpers (mul, inv, powser2, rank_test) used by spin_lift2.py. Its __main__ is the FIRST, WRONG attempt
(it used the V-mirror map in place of the U-mirror map; kept only as a negative control: no ODE found)."""
import sys
p = 2**61-1
N = int(sys.argv[1]) if len(sys.argv) > 1 else 300
iv = lambda x: pow(x % p, p-2, p)
fact = [1]*(6*N+1)
for i in range(1, 6*N+1): fact[i] = fact[i-1]*i % p
Hs = [0]*(6*N+1)
for i in range(1, 6*N+1): Hs[i] = (Hs[i-1] + iv(i)) % p
A = [fact[6*n]*iv(pow(fact[n], 6, p)) % p for n in range(N)]
B = [A[n]*(6*(Hs[6*n]-Hs[n])) % p for n in range(N)]
def mul(a, b):
    c = [0]*N
    for i, x in enumerate(a):
        if x:
            for j in range(N-i): c[i+j] = (c[i+j] + x*b[j]) % p
    return c
def inv(a):
    b = [0]*N; b[0] = iv(a[0])
    for n in range(1, N):
        b[n] = -sum(a[k]*b[n-k] for k in range(1, n+1))*b[0] % p
    return b
def powser(a, e_num, e_den):  # a[0]=1, a^(e) via a y' = e a' y
    y = [0]*N; y[0] = 1
    e = e_num*iv(e_den) % p
    da = [k*a[k] % p for k in range(N)]
    for n in range(1, N):
        # sum_k a_k (n-k) y_{n-k} = e sum_k k a_k y_{n-k}
        s = sum(a[k]*((n-k)*y[n-k]) - e*k*a[k]*y[n-k] for k in range(1, n+1)) % p
        y[n] = (e*0 - s) * iv(n) % p  # a_0 n y_n + s = 0  (e*n a_0 y_n term? see below)
    return y
def powser2(a, e_num, e_den):
    # y = a^e, a[0]=1 : n y_n = sum_{k=1}^n (e*k - (n-k)) a_k y_{n-k}
    y = [0]*N; y[0] = 1
    e = e_num*iv(e_den) % p
    for n in range(1, N):
        s = sum((e*k - (n-k))*a[k] % p * y[n-k] for k in range(1, n+1)) % p
        y[n] = s*iv(n) % p
    return y
g = mul(B, inv(A))
thetat = [1] + [k*g[k] % p for k in range(1, N)]
ratio = mul(A, inv(thetat))
u0 = powser2(ratio, 1, 2)
def rank_test(y, r, D, M):
    cols = []
    for i in range(r+1):
        for j in range(D+1):
            cols.append([(pow(n-j, i, p)*y[n-j] % p) if n >= j else 0 for n in range(M)])
    ncol = len(cols)
    rows = [[cols[c][n] for c in range(ncol)] for n in range(M)]
    rank = 0
    for c in range(ncol):
        piv = next((r_ for r_ in range(rank, M) if rows[r_][c]), None)
        if piv is None: continue
        rows[rank], rows[piv] = rows[piv], rows[rank]
        ivv = iv(rows[rank][c]); rows[rank] = [x*ivv % p for x in rows[rank]]
        for r_ in range(M):
            if r_ != rank and rows[r_][c]:
                f = rows[r_][c]; rows[r_] = [(x - f*yv) % p for x, yv in zip(rows[r_], rows[rank])]
        rank += 1
    return ncol - rank
if __name__ == '__main__':
    lin = [1, (-46656) % p] + [0]*(N-2)
    for k in range(4):
        y = mul(u0, powser2(lin, k, 4))
        found = False
        for r in range(1, 9):
            for D in range(1, 60):
                if (r+1)*(D+1) + 8 > N: break
                nl = rank_test(y, r, D, N)
                if nl:
                    print('twist k=%d: order %d degree %d nullity %d' % (k, r, D, nl)); found = True; break
            if found: break
        if not found: print('twist k=%d: nothing up to bounds' % k)
