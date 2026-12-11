"""Residual images of W mod lambda for small lambda | l (l split in K: residue F_l, sqrt19 -> s).
Test: (i) fraction of irreducible char polys; (ii) 'trace 0 on whole det-coset' patterns (dihedral)."""
import json
d = json.load(open('aP.json'))
def sq(l):
    return [s for s in range(l) if (s*s - 19) % l == 0]
for l in (5, 7, 11, 13, 17, 23):
    for s in sq(l) or [None]:
        if s is None: print(l, 'inert/ramified: skip'); break
        irr = tot = zero = 0
        for kind, rr, p, (x, y), NP in d:
            if p == l: continue
            t = (x + y*s) % l; dt = pow(NP, 3, l)
            tot += 1; zero += (t == 0)
            if all((z*z - t*z + dt) % l for z in range(l)): irr += 1
        print(f'l={l} sqrt19->{s}: irreducible charpolys {irr}/{tot}, trace0 {zero}/{tot}')
