"""HZ-1 check: det(Frob_p | V) / p^10 = chi(p) * kron(d_F, p) for the Dwork/HGM block V
([2,3,6];[1^5]) at the three Guillera points, and this pins down the quadratic character among
ALL quadratic characters unramified outside the bad primes.  Run: python3 det_vprime.py [PMAX]"""
import sys, itertools, cypari2
P = cypari2.Pari(); P.allocatemem(400*10**6)
PMAX = int(sys.argv[1]) if len(sys.argv) > 1 else 400
pts = {'psi=5/3, z=(5/3)^6': ('15625/729', 76, 1),
       'w=-(3/4)^6':         ('-4096/729', 193, 1),
       'w=-1/80^3':          ('-512000', 129, 5)}
P('H=hgminit([2,3,6],[1,1,1,1,1])')
for name, (z, dF, chi) in pts.items():
    bad = {2, 3} | {abs(int(q)) for q in P(f'concat(factor(numerator({z}))[,1]~,concat(factor(denominator({z}))[,1]~,factor(numerator(1-({z})))[,1]~))')}
    data = {}
    for p in P(f'primes([5,{PMAX}])'):
        p = int(p)
        if p in bad: continue
        R = P(f'hgmeulerfactor(H,{z},{p})')
        assert int(P(f'poldegree({R})')) == 5
        detV = -int(P(f'polcoef({R},5)')) // p**10        # det(1-FT) has T^5-coef -det F
        assert abs(detV) == 1
        data[p] = detV * (int(P(f'kronecker({chi},{p})')) if chi != 1 else 1)   # = det V'
    ok = all(data[p] == int(P(f'kronecker({dF},{p})')) for p in data)
    # all quadratic characters kron(d,.) with d | +-prod(bad), d squarefree (d=1 trivial)
    S = sorted(bad - {1}); rivals = []
    for sgn in (1, -1):
        for e in itertools.product((0, 1), repeat=len(S)):
            d = sgn
            for q, k in zip(S, e): d *= q**k
            if all(int(P(f'kronecker({d},{p})')) == data[p] for p in data): rivals.append(d)
    print(f'{name}: bad={S}, {len(data)} primes, det V\' = kron({dF},.) : {ok}; '
          f'characters with conductor | bad matching all primes: {rivals}')
