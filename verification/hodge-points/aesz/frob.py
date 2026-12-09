"""p-адическая матрица Фробениуса CY-оператора 4-го порядка по самому оператору (идея Candelas–de la Ossa–van Straten).
L = Σ_j z^j P_j(θ), P_0(θ) = θ^4 (MUM в 0). Базис Фробениуса y(ε) = z^ε Σ c_n(ε) z^n, Y = E(z) z^N.
M(z) = E(z^p) C E(z)^{-1},  C = diag(p^3,p^2,p,1)(1 + a N^3),  a неизвестна (χ ζ_p(3)) -> находим из функционального уравнения.
Эйлеров множитель в t: det(1 - T M(t̂)), t̂ — тейхмюллеров представитель, M(z) аппроксимируем рядом * Δ(z)^m."""
from fractions import Fraction as Fr
import sys
R = 4
def eps_series(Ps, D):
    """c_n(ε) как список коэффициентов при ε^0..ε^3 (Fraction), n=0..D. Ps[j] — коэффициенты P_j(θ) (по степеням θ)."""
    def polyval_eps(P, n):  # P(n+ε) как ряд по ε до ε^3
        # P(x) = Σ a_k x^k ; разложение Тейлора в x=n
        out = [Fr(0)]*R
        for d in range(R):
            # d-я производная / d!
            s = Fr(0)
            for k, a in enumerate(P):
                if k >= d:
                    from math import comb
                    s += a*comb(k, d)*Fr(n)**(k-d)
            out[d] = s
        return out
    def mul(a, b):
        o = [Fr(0)]*R
        for i in range(R):
            if a[i]:
                for j in range(R-i): o[i+j] += a[i]*b[j]
        return o
    def inv(a):  # 1/a, a[0] != 0
        o = [Fr(0)]*R; o[0] = 1/a[0]
        for k in range(1, R): o[k] = -sum(a[j]*o[k-j] for j in range(1, k+1))/a[0]
        return o
    c = [[Fr(1), Fr(0), Fr(0), Fr(0)]]
    for n in range(1, D+1):
        s = [Fr(0)]*R
        for j in range(1, len(Ps)):
            if n-j < 0: break
            t = mul(polyval_eps(Ps[j], n-j), c[n-j])
            s = [s[i]+t[i] for i in range(R)]
        # P_0(n+ε) = (n+ε)^4
        c.append(mul([-x for x in s], inv(polyval_eps(Ps[0], n))))
    return c
def E_matrix(c):
    """E[i][k](z) = коэффициент при ε^k в (θ+ε)^i f(z,ε); возвращает E[i][k] как список коэффициентов ряда."""
    D = len(c)-1
    E = [[None]*R for _ in range(R)]
    for i in range(R):
        for k in range(R):
            ser = []
            for n in range(D+1):
                # (n+ε)^i * c_n(ε) коэффициент ε^k
                from math import comb
                s = Fr(0)
                for m in range(k+1):
                    if m <= i: s += comb(i, m)*Fr(n)**(i-m)*c[n][k-m]
                ser.append(s)
            E[i][k] = ser
    return E
