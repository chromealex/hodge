"""Эйлеровы множители CY-оператора 4-го порядка по самому оператору (p-адический Фробениус).
Проверено на квинтике против PARI hgmeulerfactor (t_PARI = 1/(5^5 z)).
API: Op(pols) ; op.find_r() ; op.euler_all(p) -> {t: [c1,c2,c3,c4]} (1 + c1 T + ... )."""
import sympy as sp, sys as _sys
_sys.set_int_max_str_digits(0)
from fractions import Fraction as Fr
from frob import eps_series, E_matrix
from zetap import zetap3
import cypari2
pari = cypari2.Pari(); pari.allocatemem(int(__import__("os").environ.get("PARIMEM", 1500000000)))
X = sp.Symbol('X')
_Z3 = {}
def z3(p, N=None):
    N = N or max(4, int(30/ (p.bit_length())) )
    if (p, N) not in _Z3: _Z3[(p, N)] = zetap3(p, N)[0], N
    return _Z3[(p, N)]
class Op:
    def __init__(self, pols, name=''):
        self.name = name
        Ps = []
        for s in pols:
            P = sp.Poly(sp.sympify(s.replace('^', '**'), locals={'X': X}), X)
            c = [Fr(int(x)) for x in reversed(P.all_coeffs())]
            c += [Fr(0)]*(5-len(c))
            Ps.append(c)
        lead = Ps[0][4]
        self.Ps = [[x/lead for x in P] for P in Ps]
        assert self.Ps[0] == [0, 0, 0, 0, 1], 'P0 must be X^4'
        self.Delta = [P[4] for P in self.Ps]   # Δ(z) = Σ lc(P_j) z^j
        while self.Delta and self.Delta[-1] == 0: self.Delta.pop()
        self.k = len(self.Delta) - 1
        self.lead = lead
        self.badp = set()
        for P in self.Ps:
            for x in P:
                d = x.denominator
                q = 2
                while d > 1:
                    while d % q == 0: self.badp.add(q); d //= q
                    q += 1
        self.cache_D = -1
        self.r = None
    def series(self, D):
        if D > self.cache_D:
            self.c = eps_series(self.Ps, D); self.E = E_matrix(self.c); self.cache_D = D
    def setup(self, p, j, K=40):
        self.n0 = self.k*(j*p + 3*p)
        D = self.n0 + p + 25
        self.series(D)
        rows = []
        for i in range(4):
            rows.append(','.join('Ser([' + ','.join(f'{x.numerator}/{x.denominator}' if x.denominator != 1 else str(x.numerator) for x in self.E[i][k][:D+1]) + '],z,%d)' % (D+1) for k in range(4)))
        pari(f'p={p};K={K};D={D};m={j*p};n0={self.n0}')
        pari('E=[' + ';'.join(rows) + ']*(1+O(p^K))')
        pari('Ei=E^(-1); Ep=substpol(E,z,z^p)+O(z^(D+1)); N=matrix(4,4,i,j,j==i+1)')
        pari('M0=Ep*matdiagonal([p^3,p^2,p,1])*Ei; M3=Ep*matdiagonal([p^3,p^2,p,1])*N^3*Ei')
        dl = '+'.join(f'({x.numerator}/{x.denominator})*z^{n}' for n, x in enumerate(self.Delta) if x)
        pari(f'Dl={dl}; S0=M0*Dl^m; S3=M3*Dl^m')
    def tail(self, a):
        return int(pari(f'my(S=S0+({a})*S3); vecmin(vector(D-n0,n,vecmin(vector(16,q,my(e=S[(q-1)\\4+1,(q-1)%4+1]);valuation(polcoef(e,n+n0-1,z),p)))))'))
    def find_r(self, p=7, j=8, digits=5):
        self.setup(p, j)
        a = 0
        for k in range(digits):
            best = max(range(p), key=lambda d: self.tail(a + d*p**k)); a += best*p**k
        zz, N = z3(p, 9)
        mod = p**digits
        ratio = a*pow(zz, -1, mod) % mod
        # рациональная реконструкция
        r = pari(f'bestappr(Mod({ratio},{mod}))')
        self.r = Fr(str(r)); self.r_tail = self.tail(a)
        return self.r, self.r_tail
    def euler_all(self, p, j=None):
        j = j or (8 if p < 11 else (7 if p < 17 else 6))
        self.setup(p, j)
        # a из условия сверхсходимости: в хвосте ряда Δ^m (M0 + a M3) коэффициенты малы -> a = -c0/c3 по коэффициенту с мин. v(c3)
        pari('my(best=[10^9,0,0]); for(n=D-p-10,D-1, for(i=1,4,for(j=1,4, my(c3=polcoef(S3[i,j],n,z)); if(c3!=0, my(v=valuation(c3,p)); if(v<best[1], best=[v,polcoef(S0[i,j],n,z),c3])))));  a=-best[2]/best[3]')
        self.last_tail = self.tail('a')
        pari('S=S0+a*S3; S=apply(e->truncate(e)+O(z^n0),S); S=apply(e->truncate(e),S)')
        pari('teich(x)=my(y=x+O(p^14)); for(i=1,30,y=y^p); y')
        out = {}
        for t in range(1, p):
            dv = pari(f'subst(Dl,z,{t})')
            if dv == 0 or int(pari(f'valuation({dv},p)')) != 0: continue
            cp = pari(f'my(zt=teich({t}),Mz=subst(S,z,zt)/subst(Dl,z,zt)^m); charpoly(Mz)')
            P = self.last_tail - 2
            cs = []; ok = True
            for k, bound in [(3, 4*p**1.5+1), (2, 6*p**3+1), (1, 4*p**4.5+1)]:
                c = pari(f'polcoef({cp},{k})')
                if p**P < 2*bound and k != 1: ok = False
                x = int(pari(f'lift({c}+O(p^{P}))')) % p**P
                if x > p**P//2: x -= p**P
                cs.append(x)
            if not ok: out[t] = None; continue
            e1, e2, e3 = cs
            # знак ФУ: e3 = eps p^3 e1 (по модулю p^P)
            eps = 1 if (e3 - p**3*e1) % p**P == 0 else (-1 if (e3 + p**3*e1) % p**P == 0 else 0)
            out[t] = (e1, e2, eps*p**3*e1, p**6, eps)
        return out
