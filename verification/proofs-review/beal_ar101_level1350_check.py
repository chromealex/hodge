"""Own check of Beal AR101-RUN-01 newspace structure at level 1350 (weight 2, trivial character), and AR99 field discriminant."""
import cypari2; pari = cypari2.Pari(); pari.allocatemem(10**9, 4*10**9)
mf = pari.mfinit([1350, 2, 1], 0)
sp = pari.mfsplit(mf, 0, 1)
degs = [int(pari.poldegree(P)) for P in sp[1]]
print('S2new(1350): dim', pari.mfdim(mf), 'orbits', len(degs), 'degrees', sorted(degs))
P = pari('polcompositum(x^3-5, polsubcyclo(11,5))[1]')
print('disc F+ =', pari.nfdisc(P), ' claimed -439775555700494081513671875')
