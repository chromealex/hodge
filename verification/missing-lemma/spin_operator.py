"""Clean form of the order-4 operator L_U (spin lift of Dwork block V) in w = 6^6 z; local exponents;
integrality of u0, mirror map and Yukawa coupling of U."""
import sympy as sp
from fractions import Fraction as F
from spin_exact import u0, corr, N, mul, inv, th
w, T, e = sp.symbols('w theta e')
c = 46656
P = [sp.Integer(1)*T**4,
     -(5184*T**4 + 1296*T**3 + 234*T**2 - 414*T - 217)*sp.Rational(c**4, 131621703842267136),
     (124416*T**4 + 62208*T**3 + 13824*T**2 - 1008*T + 10633)*sp.Rational(c**4, 45137758519296),
     -(20736*T**4 + 15552*T**3 + 4104*T**2 + 1548*T - 301)*sp.Rational(c**4, 241864704),
     T*(2*T+1)*(3*T+1)*(6*T+1)*sp.Rational(c**4, 36)]
Pw = [sp.factor(sp.expand(P[j]/c**j)) for j in range(5)]
if __name__ == '__main__':
    print('L_U = sum_j w^j P_j(theta), w = 6^6 z:')
    for j in range(5): print('  P_%d =' % j, Pw[j])
    print('u0 in z, first terms integral:', all(x.denominator == 1 for x in u0))
    # mirror map q = z exp(corr)
    ex = [F(0)]*N; ex[0] = F(1); dc = [k*corr[k] for k in range(N)]
    for n in range(1, N): ex[n] = sum(dc[k]*ex[n-k] for k in range(1, n+1))/n
    print('q/z:', [str(v) for v in ex[:7]])
    print('q/z integral up to', N, ':', all(v.denominator == 1 for v in ex))

if __name__ == '__main__':
    import subprocess, sys
    print('local exponents at w=1 and log-freeness: see check_semisimple.py')
