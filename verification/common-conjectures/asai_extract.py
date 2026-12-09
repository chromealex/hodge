"""Extract data of the conjectural Hilbert form pi over K=Q(sqrt19) from Euler factors of the Dwork
block V at psi=5/3 (z=psi^6=15625/729, HGM [2,3,6];[1^5]).
Hypothesis (CYCLE.md 2.1): V = chi(-2) + As(W)(-1), W = Galois rep of pi (weight 3, det N^3).
split p:  quartic roots = (alpha gamma)/p ...  -> a a' = p e1,  a^2+a'^2 = e2/p + 2p^3
inert p:  quadratic x^2 - (a_(p)/p) x + p^4."""
import cypari2, sys
P = cypari2.Pari(); P.allocatemem(400*10**6)
P('H=hgminit([2,3,6],[1,1,1,1,1]);z=15625/729')
PMAX = int(sys.argv[1]) if len(sys.argv) > 1 else 300
out = {}
for p in P(f'primes([7,{PMAX}])'):
    p = int(p)
    if p in (19,):  # bad: 3,5,7,19 divide numerators/denominators? check
        pass
    if 729 % p == 0 or 15625 % p == 0 or (15625-729) % p == 0:
        continue
    R = P(f'polrecip(hgmeulerfactor(H,z,{p}))')
    kr = int(P(f'kronecker(76,{p})'))
    if kr == 1:
        Q = None
        for r in (p**2, -p**2):
            if P(f'subst({R},x,{r})') == 0:
                Q = P(f'({R})/(x-({r}))'); lin = r; break
        e1 = -int(P(f'polcoef({Q},3)')); e2 = int(P(f'polcoef({Q},2)'))
        pr = e1*p; assert e2 % p == 0; s2 = e2//p + 2*p**3
        sp_, dp_ = s2 + 2*pr, s2 - 2*pr
        a = b = None
        if P(f'issquare({sp_})') and P(f'issquare({dp_})'):
            u = int(P(f'sqrtint({sp_})')); v = int(P(f'sqrtint({dp_})'))
            a, b = (u+v)//2, (u-v)//2
        out[p] = ('split', lin//p**2, a, b)
        print(p, 'split  lin=%+d' % (lin//p**2), ' a,a\' =', (a, b), ' (a+a\')^2=', sp_, '(a-a\')^2=', dp_, flush=True)
    else:
        F = P(f'factor({R})')
        quad = [F[0][i] for i in range(len(F[0])) if int(P(f'poldegree({F[0][i]})')) == 2]
        lins = [str(F[0][i]) + '^' + str(F[1][i]) for i in range(len(F[0])) if int(P(f'poldegree({F[0][i]})')) == 1]
        ap = -int(P(f'polcoef({quad[0]},1)'))*p if quad else None
        out[p] = ('inert', ap)
        print(p, 'inert  a_(p) =', ap, ' lin:', lins, flush=True)
