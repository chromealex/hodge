"""Подтверждение кандидатов AESZ на дополнительных простых: python3 confirm_aesz.py OPS CANDFILE P0 P1 OUT"""
import sys, os, multiprocessing as mp
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
OPS, CF, P0, P1, OUT = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
from fractions import Fraction as Fr
def work(item):
    aesz, pol, zs = item
    from engine import Op, pari
    from scan_aesz import lam2_count
    from sympy import primerange
    op = Op([x.strip() for x in pol.strip('[]').split(',')], aesz)
    res = {z: [] for z in zs}
    for p in primerange(P0, P1+1):
        if p in op.badp or op.lead.numerator % p == 0: continue
        try: E = op.euler_all(p)
        except Exception as e: continue
        for z in zs:
            q = Fr(z)
            if q.numerator % p == 0 or q.denominator % p == 0: continue
            t = q.numerator*pow(q.denominator, -1, p) % p
            v = E.get(t)
            if v is None or v[4] == 0: continue
            fac = int(pari(f'my(F=factor(x^4+({v[0]})*x^3+({v[1]})*x^2+({v[2]})*x+{v[3]})); if(#F[,1]==1 && F[1,2]==1, 1, 2)'))
            res[z].append((p, fac, lam2_count(v, p), v[0], v[1]))
    return aesz, res
if __name__ == '__main__':
    ops = {l.split('|')[0]: l.strip().split('|')[2] for l in open(OPS)}
    C = {}
    for l in open(CF):
        if l.startswith('#') or not l.strip(): continue
        a, kind, z = l.split()[:3]; C.setdefault(a, set()).add(z)
    items = [(a, ops[a], sorted(zs)) for a, zs in C.items()]
    with mp.Pool(int(os.environ.get('NPROC', 2)), maxtasksperchild=1) as P, open(OUT, 'a') as f:
        for aesz, res in P.imap_unordered(work, items):
            for z, L in res.items():
                ns = sum(1 for x in L if x[1] >= 2); nl = sum(1 for x in L if x[2] >= 8)
                f.write(f'{aesz} {z} split {ns}/{len(L)} lam {nl}/{len(L)} {L}\n'); f.flush()
            print(aesz, flush=True)
