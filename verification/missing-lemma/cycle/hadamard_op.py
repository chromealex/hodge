"""Оператор Пикара–Фукса для адамарова произведения F = f_{1/6} * f_{1/3} (АвСЗ), f_a(x) = 1/(1-x) 2F1(a,1-a;1;-x/(1-x)).
Находим рекуррентное соотношение для c_n = a_n(1/6) a_n(1/3) и переводим в оператор sum_j x^j P_j(theta)."""
from fractions import Fraction as Fr
from math import comb
import sympy as sp
def a_seq(a, N):
    g = [Fr(1)]
    for k in range(1, N): g.append(g[-1]*(a+k-1)*(1-a+k-1)/(k*k))
    # f_a = 1/(1-x) g(-x/(1-x)) = sum_k g_k (-1)^k x^k (1-x)^{-k-1}
    return [sum(comb(n, k)*(-1)**k*g[k] for k in range(n+1)) for n in range(N)]
def coeffs(N=80):
    A, B = a_seq(Fr(1, 6), N), a_seq(Fr(1, 3), N)
    return [x*y for x, y in zip(A, B)]
def find_op(J=4, D=4, N=80):
    c = coeffs(N)
    n = sp.Symbol('n'); unk = []
    rows = []
    for nn in range(J, N):
        row = []
        for j in range(J+1):
            for d in range(D+1):
                row.append(sp.Rational(c[nn-j].numerator, c[nn-j].denominator)*nn**d)
        rows.append(row)
    M = sp.Matrix(rows)
    ns = M.nullspace()
    return ns
if __name__ == '__main__':
    th = sp.Symbol('theta'); n = sp.Symbol('n')
    for J in range(2, 6):
        ns = find_op(J, 4, 70)
        print('J =', J, 'nullity', len(ns))
        if ns:
            v = ns[0]; v = v/ max(abs(x) for x in v)
            den = sp.ilcm(*[sp.fraction(x)[1] for x in v]); v = v*den
            P = []
            for j in range(J+1):
                Qj = sum(v[j*5+d]*n**d for d in range(5))   # Q_j(n) = P_j(n-j)
                P.append(sp.factor(sp.expand(Qj.subs(n, th+j))))
            for j, p in enumerate(P): print('  P_%d(theta) =' % j, p)
            break

def operator():
    th = sp.Symbol('theta'); n = sp.Symbol('n'); x = sp.Symbol('x')
    J, D = 6, 4
    v = find_op(J, D, 110)[0]
    den = sp.ilcm(*[sp.fraction(t)[1] for t in v]); v = v*den
    g = sp.igcd(*[t for t in v if t != 0]); v = v/g
    P = [sp.expand(sum(v[j*(D+1)+d]*n**d for d in range(D+1)).subs(n, th+j)) for j in range(J+1)]
    return P
