"""Grid FE test: L(U_Q (x) chi_d, s), conductor 2^a * 19^2 (3,5 good after twist), inert sign conventions."""
import sys, itertools
sys.argv = [sys.argv[0], '2900', '28']
exec(open('lfun_test.py').read().split("if __name__ == '__main__':")[0])
def kron(d, n): return int(P(f'kronecker({d},{n})'))
res = []
epss = {}
for s0 in (1, -1):
    for name, f in (('1', lambda p: 1), ('(3/p)', lambda p: leg(3, p)), ('(-1/p)', lambda p: leg(-1, p)), ('(-3/p)', lambda p: leg(-3, p))):
        epss[('-' if s0 < 0 else '') + name] = (lambda s0, f: lambda p: s0*f(p))(s0, f)
ds = sorted({s*m for s in (1, -1) for m in (1, 2, 3, 5, 6, 10, 15, 30, 19, 38, 57, 95, 114, 190, 285, 570)})
kr = {d: {p: kron(d, p) for p in set(primes) | set(split)} for d in ds}
orig_split = dict(split)
for d in ds:
    for p in orig_split: split[p] = orig_split[p]*kr[d][p]
    for e in epss:
        for u3s in (4, -4):
            opt = {'eps': epss[e], 'u3': u3s*kr[d][3] if kr[d][3] else None, 'good5': kr[d][5] != 0, 'a19': None}
            for a in range(0, 11):
                N = 2**a * 361 * (1 if opt['u3'] else 9) * (1 if opt['good5'] else 25)
                need = int(P(f'lfuncost(lfuncreate([n->1,0,[-1,0,0,1],4,{N},1]),[2])')[0])
                if need > LMAX: continue
                r, w = test(opt, N)
                res.append((r, d, e, u3s, a, str(w)))
                if r <= -7: print('CAND', res[-1], flush=True)
res.sort(key=lambda t: t[0])
for r in res[:20]: print(r)
print('tested', len(res))
