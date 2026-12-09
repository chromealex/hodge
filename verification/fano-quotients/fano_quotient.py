"""Fourfold criterion: if some coordinate x_i enters every monomial of the family with exponent divisible by e>1
and e | a_i, the class a is invariant under mu_e acting on x_i; X/mu_e is a klt Fano fourfold (Hurwitz:
pi^* K = -(e-1) H), hence rationally connected, and HC for codim 2 holds on its resolution (Bloch-Srinivas / Conte-Murre)."""
import os, sys, pickle, collections
from math import gcd
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def ram(a, M):
    """ramification orders e_i of the maximal diagonal group fixing the class a (pseudo-reflections)."""
    out = []
    for i in range(6):
        g = 6
        for m in M:
            g = gcd(g, m[i])
        out.append(gcd(g, a[i]))
    return out

def fano4(a, M):
    return any(e > 1 for e in ram(a, M))

if __name__ == '__main__':
    from classify import verdict, nonfermat_blocks
    rows = pickle.load(open('/tmp/remaining.pkl', 'rb'))
    c = collections.Counter(); allP = collections.Counter()
    for M, P, R, B in rows:
        sz = tuple(sorted(len(b) for b in nonfermat_blocks(M)))
        for a in R:
            c[(sz, fano4(a, M))] += 1
        for a in P:
            allP[fano4(a, M)] += 1
    print(sorted(c.items()))
    print('over all persistent classes', allP)
