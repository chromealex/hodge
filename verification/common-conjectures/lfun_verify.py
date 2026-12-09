import sys
bits = int(sys.argv[1]); cands = [(-15, '1', 1), (2, '-(-3/p)', 8), (6, '-(-1/p)', 6), (-10, '(-3/p)', 4)]
sys.argv = [sys.argv[0], '2900', str(bits)]
exec(open('lfun_grid.py').read().split('res = []')[0])
P('default(realbitprecision,%d)' % bits)
epss = {}
for s0 in (1, -1):
    for name, f in (('1', lambda p: 1), ('(3/p)', lambda p: leg(3, p)), ('(-1/p)', lambda p: leg(-1, p)), ('(-3/p)', lambda p: leg(-3, p))):
        epss[('-' if s0 < 0 else '') + name] = (lambda s0, f: lambda p: s0*f(p))(s0, f)
orig = dict(split)
for d, e, a in cands:
    k = {p: kron(d, p) for p in set(primes) | set(orig)}
    for p in orig: split[p] = orig[p]*k[p]
    opt = {'eps': epss[e], 'u3': 4*k[3] if k[3] else None, 'good5': k[5] != 0, 'a19': None}
    N = 2**a*361*(1 if opt['u3'] else 9)*(1 if opt['good5'] else 25)
    need = int(P(f'lfuncost(lfuncreate([n->1,0,[-1,0,0,1],4,{N},1]),[2])')[0])
    for u3 in ((4*k[3], -4*k[3]) if k[3] else (None,)):
        opt['u3'] = u3
        r, w = test(opt, N)
        print(bits, 'd', d, e, 'N', N, '=2^%d' % a, 'u3', u3, 'need', need, 'feq', r, 'w', w, flush=True)
