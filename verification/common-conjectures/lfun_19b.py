import sys; BITS=int(sys.argv[1])
bits = BITS
sys.argv = [sys.argv[0], '3000', '40']
exec(open('lfun_grid.py').read().split('res = []')[0])
P('default(realbitprecision,%d)' % bits)
eul0 = euler
f19 = None
def euler(p, opt):
    if p == 19: return f19
    return eul0(p, opt)
epss = {'1': lambda p: 1, '-(-3/p)': lambda p: -leg(-3, p)}
orig = dict(split)
for d, e, a, u3s in ((-15, '1', 1, None),):
    k = {p: kron(d, p) for p in set(primes) | set(orig)}
    for p in orig: split[p] = orig[p]*k[p]
    opt = {'eps': epss[e], 'u3': u3s, 'good5': k[5] != 0, 'a19': None}
    N = 2**a*361*(1 if opt['u3'] else 9)*(1 if opt['good5'] else 25)
    res = []
    opts19 = [[1]] + [[1, s*19**j] for s in (1, -1) for j in range(0, 4)] + [[1, -t, sg*6859] for sg in (1, -1) for t in range(-165, 166)]
    for f in opts19:
        f19 = f
        r, w = test(opt, N)
        res.append((r, f))
    res.sort(key=lambda t: t[0]); print('need', P(f'lfuncost(lfuncreate([n->1,0,[-1,0,0,1],4,{N},1]),[2])'))
    print('d', d, 'N', N, res[:6], flush=True)
