"""Own check of Collatz ladder rows (research/collatz f12f33b, CYCLES-AUDIT.md): row (r,B,M,B') claims every odd
x0 < 2^B has >= 2r runs in the first M bits of its parity vector (T(n)=n/2 or (3n+1)/2).
Mode 'brute': direct iteration for small B (tests own congruence). Mode 'enum': enumerate all parity vectors with
<= 2r-1 runs (starting with 1) and compute x0 mod 2^M by own backward recursion x_{j-1}+1 = 2^k 3^-k (2^l x_j + 1).
Mode 'slide' (r=2): for each K, sliding-window comparison of bits of P_K = (2/3)^K mod 2^M (numpy)."""
import sys, itertools, numpy as np
def runs_prefix(x, M):
    v = []; 
    for _ in range(M):
        b = x & 1; v.append(b); x = (3*x + 1)//2 if b else x//2
    return 1 + sum(1 for i in range(1, M) if v[i] != v[i-1])
def x0_from_runs(runs, M):
    """runs: list of run lengths, alternating starting with odd run; total = M. returns x0 mod 2^M."""
    mod = 1 << M; inv3 = pow(3, -1, mod)
    # backward: last block; x after all M steps arbitrary -> choose 0 contribution; but run boundaries must be exact:
    # forward-verified below instead. Build via the sum formula with partial sums.
    K = 0; S = 0; acc = 0; i = 0
    while i < len(runs):
        k = runs[i]; l = runs[i+1] if i+1 < len(runs) else 0
        K += k; Snew = S + l
        PK = pow(2, K, mod)*pow(inv3, K, mod) % mod
        acc = (acc + ((1 << S) - (1 << Snew))*PK) % mod
        S = Snew; i += 2
    return (acc - 1) % mod
def parity_runs_mod(x, M):
    v = []
    for _ in range(M):
        b = x & 1; v.append(b); x = (3*x + 1)//2 if b else x//2
    out = []; c = 1
    for i in range(1, M):
        if v[i] == v[i-1]: c += 1
        else: out.append(c); c = 1
    out.append(c); return out
def compositions(M, nparts):
    for cuts in itertools.combinations(range(1, M), nparts - 1):
        b = (0,) + cuts + (M,)
        yield [b[i+1]-b[i] for i in range(nparts)]
mode = sys.argv[1]
if mode == 'brute':
    r, B, M = map(int, sys.argv[2:5])
    bad = [x for x in range(1, 1 << B, 2) if runs_prefix(x, M) < 2*r]
    # cross-check own formula on random x
    import random
    for _ in range(2000):
        x = random.randrange(1, 1 << 40, 2); Mx = 60
        assert x0_from_runs(parity_runs_mod(x, Mx), Mx) == x % (1 << Mx)
    print('brute r=%d B=%d M=%d: #x0 with <2r runs = %d (formula self-test ok)' % (r, B, M, len(bad)))
elif mode == 'enum':
    r, B, M = map(int, sys.argv[2:5]); lim = 1 << B; found = 0; cnt = 0
    for nr in range(1, 2*r):
        for comp in compositions(M, nr):
            cnt += 1
            if x0_from_runs(comp, M) < lim: found += 1; print('SOLUTION', comp)
    print('enum r=%d B=%d M=%d: vectors %d, x0<2^B: %d' % (r, B, M, cnt, found))
elif mode == 'slide':
    r, B, M = map(int, sys.argv[2:5]); assert r == 2
    mod = 1 << M; m23 = 2*pow(3, -1, mod) % mod; P = 1; found = 0; W = M - B
    # x0+1 = (1-2^S) P_K mod 2^M, 1<=K, 1<=S<=M-K.  x0<2^B  <=>  (P_K - 2^S P_K) mod 2^M <= 2^B.
    # necessary: top W bits of P_K and of (2^S P_K mod 2^M) differ by 0 or 1 (borrow) -> candidate, then exact.
    nb = M + 64
    for K in range(1, M + 1):
        P = P*m23 % mod
        bits = np.unpackbits(np.frombuffer(P.to_bytes(nb//8 + 1, 'little'), dtype=np.uint8), bitorder='little')[:M].astype(np.int64)
        # window value of bits [a, a+W): top bits of 2^S P are bits [B-S, M-S) of P
        top = int(P >> B)
        # sliding windows of length W at start positions a = B-S for S=1..M-K (a from B-1 down to B-M+K, may be negative)
        # positions below 0 are zeros (shifted-in). Pad.
        pad = M
        bb = np.concatenate([np.zeros(pad, np.int64), bits])
        Smax = M - K
        if Smax < 1: continue
        starts = np.arange(B - 1, B - Smax - 1, -1) + pad  # S = 1..Smax
        # compute window values via polynomial rolling with python ints is slow; use float-free chunks of <=60 bits
        Wc = min(W, 60)
        # compare only the top Wc bits of the window (those at the high end): bits [a+W-Wc, a+W)
        idx = starts[:, None] + (W - Wc) + np.arange(Wc)[None, :]
        vals = (bb[idx] << np.arange(Wc)[None, :]).sum(1)
        t = top >> (W - Wc)
        dlt = (t - vals) % (1 << Wc)
        cand = np.nonzero((dlt == 0) | (dlt == 1))[0]
        for c in cand:
            S = int(c) + 1
            x1 = ((1 - (1 << S))*P) % mod
            if x1 - 1 < (1 << B): found += 1; print('SOLUTION K=%d S=%d' % (K, S))
    print('slide r=2 B=%d M=%d: solutions %d' % (B, M, found))
