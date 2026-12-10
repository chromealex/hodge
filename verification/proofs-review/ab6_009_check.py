"""Own check of AB6-009 step (1) identity and step (3): every Hodge line in H^2_alpha (x) H^1_beta (x) H^1_gamma,
alpha in the orbit n*(a,b,c,d) (n in (Z/m)^*), beta, gamma Fermat-curve characters (3 nonzero entries, sum 0 mod m),
is decomposable a la Shioda-Katsura into two Hodge lines on products of two Fermat curves.
Hodge line: for all u in (Z/m)^*: sum over the 10 entries <u x/m> = 5.
Decomposable: exists a pair split {i,j}|{k,l} of alpha with s=a_i+a_j != 0 and an assignment of beta,gamma such that
(a_i,a_j,-s)+beta and (a_k,a_l,s)+gamma are both Hodge (6 entries, sum <u x/m> = 3 for all u)."""
import itertools, sympy
from math import gcd
fam = {5: [(1,1,1,2)], 8: [(1,1,1,5),(1,1,2,4),(1,2,2,3)], 10: [(1,1,2,6),(1,1,3,5),(1,2,2,5),(1,2,3,4)],
       12: [(1,1,1,9),(1,1,2,8),(1,1,3,7),(1,1,4,6),(1,2,3,6),(1,2,4,5),(1,3,4,4),(1,3,10,10),(2,3,3,4)]}
e1, e2, e0, t = sympy.symbols('e1 e2 e0 t')
U = [(t-1)*e2, -t*(e2-e1+e0), e2-t*e1+t**2*e0, -t*(t-1)*e0]
print('sum U = 0:', sympy.expand(sum(U)) == 0)
for m, fs in fam.items():
    units = [u for u in range(1, m) if gcd(u, m) == 1]
    def hodge(v, target): return all(sum((u*x) % m for x in v) == target*m for u in units)
    curves = [c for c in itertools.product(range(1, m), repeat=3) if sum(c) % m == 0]
    for f in fs:
        assert sum(f) % m == 0
        alphas = {tuple((n*x) % m for x in f) for n in units}
        tot = dec = 0
        for al in alphas:
            for be in curves:
                for ga in curves:
                    if not hodge(al+be+ga, 5): continue
                    tot += 1
                    ok = False
                    for (i, j) in [(0,1),(0,2),(0,3)]:
                        k, l = [x for x in range(4) if x not in (i, j)]
                        s = (al[i]+al[j]) % m
                        if s == 0: continue
                        A1 = (al[i], al[j], (-s) % m); A2 = (al[k], al[l], s)
                        if (hodge(A1+be, 3) and hodge(A2+ga, 3)) or (hodge(A1+ga, 3) and hodge(A2+be, 3)): ok = True; break
                    dec += ok
        print(m, f, 'Hodge lines', tot, 'decomposable', dec)
