import cypari2, json, sys
P = cypari2.Pari(); P.allocatemem(400*10**6)
P('H=hgminit([2,3,6],[1,1,1,1,1]);z=15625/729')
PMAX = int(sys.argv[1]); out = {}
for p in map(int, P(f'primes([3,{PMAX}])')):
    if p == 19 or int(P(f'kronecker(76,{p})')) != -1: continue
    R = P(f'polrecip(hgmeulerfactor(H,z,{p}))')
    F = P(f'factor({R})')
    quad = [F[0][i] for i in range(len(F[0])) if int(P(f'poldegree({F[0][i]})')) == 2]
    if len(quad) != 1: print('odd', p, F); continue
    out[p] = -int(P(f'polcoef({quad[0]},1)'))*p
json.dump(out, open(f'inert_{PMAX}.json', 'w')); print(len(out), list(out.items())[:6])
