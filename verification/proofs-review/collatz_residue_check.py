import math, sys
D = 0.3256; l3 = math.log2(3)
blocks = open(sys.argv[1]).read().split('L ')[1:]
for b in blocks:
    lines = b.strip().split('\n'); L = int(lines[0]); H = {}
    for ln in lines[1:]:
        t = ln.split(); H[t[0]] = list(map(int, t[1:]))
    tot = sum(H['h13'])
    for p, key in ((13, 'h13'), (31, 'h31'), (106, 'h106')):
        h = H[key]; occ = {i for i in range(p) if h[i]}
        tv = 0.5*sum(abs(x/tot - 1/p) for x in h)
        R = set()
        for K in H['K']:
            lo, hi = L + K*l3, L + 1 + K*l3 + D
            for E in range(math.ceil(lo), math.floor(hi)+1): R.add((K+E) % p)
        print('L=%d p=%d occurring=%d missing=%d |R_L|=%d occ subset R: %s  TV=%.1f%%  min=%.2f%% max=%.2f%%' % (
            L, p, len(occ), p-len(occ), len(R), occ <= R, 100*tv, 100*min(h)/tot, 100*max(h)/tot))
