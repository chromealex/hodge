"""Отбор рациональных z для операторов AESZ по таблицам scan_aesz.py.
python3 filter_aesz.py TABDIR NB NP HS OUT
spl: множитель приводим над Z на ВСЕХ хороших p (≥6 хороших) — аттрактор/расщепление;
lam: лишняя пара корней ±p^3 в Λ² (≥8 упорядоченных) на ≥45% хороших p и ≥5 — класс Ходжа в Λ²₀U (тип 1/π²)."""
import sys, os, json, glob, math, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
TD, NB, NP, HS, OUT = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
os.environ.setdefault('SPRIMES', '2,3,5,7')
# генератор точек как в filter.py
def ratset():
    S = set()
    for k in [2, 3, 4, 5, 6, 8, 10, 12]:
        for a in range(1, NP+1):
            for b in range(1, NP+1):
                if math.gcd(a, b) == 1 and a*b > 1: S.add((a**k, b**k)); S.add((-a**k, b**k))
    E = [int(x) for x in os.environ['SPRIMES'].split(',')]
    def rec(i, n, d):
        if i == len(E):
            if (n, d) != (1, 1): S.add((n, d)); S.add((-n, d))
            else: S.add((-1, 1))
            return
        q = E[i]; e = 0
        while n*q**e <= HS: rec(i+1, n*q**e, d); e += 1
        e = 1
        while d*q**e <= HS: rec(i+1, n, d*q**e); e += 1
    rec(0, 1, 1); return S
A = []; B = []
for b in range(1, NB+1):
    a = np.arange(-NB, NB+1); a = a[np.gcd(a, b) == 1]; A.append(a); B.append(np.full(len(a), b))
A = np.concatenate(A); B = np.concatenate(B)
keep = A != 0; A = A[keep]; B = B[keep]
bx = set(zip(A.tolist(), B.tolist()))
extra = [x for x in sorted(ratset()) if x not in bx and x[0] != 0]
XA = [x[0] for x in extra]; XB = [x[1] for x in extra]
nbox = len(A)
print('points', nbox+len(extra), flush=True)
res = {}
cache = {}
def resid(p):
    if p not in cache:
        a = np.concatenate([A % p, np.array([x % p for x in XA], dtype=np.int64)])
        b = np.concatenate([B % p, np.array([x % p for x in XB], dtype=np.int64)])
        binv = np.array([pow(int(x), -1, p) if x else 0 for x in range(p)], dtype=np.int64)
        cache[p] = (np.where(b == 0, -1, (a*binv[b]) % p))
    return cache[p]
def zstr(j): return f'{A[j]}/{B[j]}' if j < nbox else f'{XA[j-nbox]}/{XB[j-nbox]}'
with open(OUT, 'w') as f:
    for fn in sorted(glob.glob(f'{TD}/aesz_*.json'), key=lambda s: int(s.split('_')[-1].split('.')[0])):
        d = json.load(open(fn)); aesz = d['aesz']
        n = nbox + len(extra)
        g = np.zeros(n, np.int32); ls = np.zeros(n, np.int32); ss = np.zeros(n, np.int32)
        used = []
        for p, v in d['primes'].items():
            if 'E' not in v: continue
            p = int(p); used.append(p)
            spl = np.full(p, -1, np.int8); lam = np.full(p, -1, np.int8)
            for t, e in v['E'].items():
                if e == 'x': continue
                spl[int(t)] = 1 if e[3] >= 2 else 0; lam[int(t)] = 1 if e[4] >= 8 else 0
            t = resid(p); ok = t >= 0
            sv = np.where(ok, spl[np.where(ok, t, 0)], -1); lv = np.where(ok, lam[np.where(ok, t, 0)], -1)
            good = sv >= 0
            g += good; ss += (sv == 1); ls += (lv == 1)
        selS = np.where((g >= 6) & (ss == g))[0]
        selL = np.where((g >= 6) & (ls >= 5) & (ls >= 0.45*g))[0]
        f.write(f'# AESZ {aesz} ({d["nn"]}) primes {sorted(used)} split-cand {len(selS)} lam-cand {len(selL)}\n')
        for j in selS: f.write(f'{aesz} spl {zstr(j)} {ss[j]}/{g[j]}\n')
        for j in selL: f.write(f'{aesz} lam {zstr(j)} {ls[j]}/{g[j]}\n')
        f.flush(); print(aesz, len(selS), len(selL), flush=True)
