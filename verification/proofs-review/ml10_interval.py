"""EXACT count of S1 cap T for (i0,i5)=(0,2), r=1/10 (and all 30 choices).  Along the line log|f| = s*k (k from the
kernel of the 4x5 exponent system; log(10r)=0 so no offset), put q = exp(s/den): all |f_j|^2 are powers of q, so
Y1 = (Im t)^2, Y2 = (Im tau)^2, P = (x1-x2)^2+Y1+Y2-|t-tau|^2 and h = P^2 - 4 Y1 Y2 are Laurent polynomials in q.
Points of S1 cap T <-> q>0 with Y1>=0, Y2>=0, h(q)=0 (branch sign(P)); each gives a conjugate pair (t,tau).
Root counting by sympy's exact real-root isolation (no floating point)."""
import sympy as sp, itertools
from ml10_S1_check import E
q = sp.symbols('q', positive=True)
def count(I):
    k = sp.Matrix(E[I].tolist()).nullspace()[0]
    den = sp.ilcm(*[sp.fraction(x)[1] for x in k]); k = [int(x*den) for x in k]
    e2 = [q**(2*kj) for kj in k]                      # |f_j|^2
    x1 = (e2[0] - e2[1] + 1)/2; Y1 = e2[0] - x1**2
    x2 = (e2[3] - e2[4] + 1)/2; Y2 = e2[3] - x2**2
    P = (x1-x2)**2 + Y1 + Y2 - e2[2]
    m = 4*max(abs(x) for x in k) + 4
    H = sp.Poly(sp.expand((P**2 - 4*Y1*Y2)*q**(2*m)), q)
    pY1 = sp.Poly(sp.expand(Y1*q**(2*m)), q); pY2 = sp.Poly(sp.expand(Y2*q**(2*m)), q)
    rts = [r for r in H.real_roots() if r > 0]
    pts = []
    for r in sorted(set(rts)):
        y1, y2 = pY1.eval(r), pY2.eval(r)
        if sp.sign(sp.N(y1, 50)) >= 0 and sp.sign(sp.N(y2, 50)) >= 0:
            Pv = sp.N(P.subs(q, r), 50); pts.append((sp.N(r, 20), int(sp.sign(Pv)), sp.N(y1, 5), sp.N(y2, 5)))
    mult = sp.degree(sp.gcd(H, H.diff(q)))
    return k, pts, mult
if __name__ == '__main__':
    for i0, i5 in itertools.permutations(range(6), 2):
        I = [i for i in range(6) if i not in (i0, i5)]
        k, pts, mult = count(I)
        print((i0, i5), 'k*den', k, 'points (q, branch, Y1, Y2):', pts, 'deg gcd(H,H\')', mult, flush=True)
