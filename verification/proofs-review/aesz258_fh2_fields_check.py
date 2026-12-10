"""Own PARI check of FH-2 (iv),(v) and Cor 2.2 from the integers (a_p, c2) of EULER-258.txt."""
import cypari2; pari = cypari2.Pari()
tab = {17: (-108, 6086), 41: (84, -69290), 73: (132, -438730), 89: (-540, 1236566), 97: (-140, -865434)}
fl = {}
for p, (a, c) in tab.items():
    P = pari(f'x^4-({a})*x^3+({c})*x^2-{p}^3*({a})*x+{p}^6')
    irr = pari.polisirreducible(P)
    weil = max(abs(abs(r) - p**1.5) for r in pari.polroots(P))
    R = pari(f'polresultant({P}, subst({P},x,x*y), x)')
    cyc = [str(f) for f in pari.factor(R)[0] if pari.poliscyclo(f)]
    K = pari.polredabs(P); fl[p] = K
    spl = pari(f'nffactor(nfinit(y^2+2), subst({P},x,x))')[0]
    print(p, 'irr', irr, 'weil dev %.1e' % weil, 'cyclo factors of ratio poly', cyc, 'field', K, 'disc', pari.nfdisc(K), 'over Q(sqrt-2):', len(spl), 'factors')
ps = list(fl)
print('pairwise isomorphic:', [(p, q) for i, p in enumerate(ps) for q in ps[i+1:] if pari.nfisisom(fl[p], fl[q])])
# does each quartic field contain Q(sqrt-2)?
print('contains Q(sqrt-2):', {p: bool(pari.nfsubfields(fl[p], 2) and any(pari.nfisisom(s[0], pari('x^2+2')) for s in pari.nfsubfields(fl[p], 2))) for p in ps})
