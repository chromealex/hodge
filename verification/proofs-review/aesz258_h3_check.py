"""paper6 sec.5-6 (main d8b55e8): (a) sigma^2=(1/z,1/w) has NO fixed points on smooth E_mu (fixed points of P1xP1 are
(+-1,+-1), on E_mu only for mu=+-1/4) -> translation, +1 on H^1 (not -1).
(b) H^3 of the fibre product is NOT rank 4: Gysin classes H^1(E_s0) x [component] from reducible fibres opposite
smooth fibres give a subspace whose intersection form = (affine Cartan of I_a) (x) (cup on H^1(E)): rank 2(a-1).
(c) consistency: h11 >= 19 + sum (a-1)(b-1) (Schoen), chi = 48 -> h21 >= 7, i.e. dim H^3 >= 16 = 4 + 12."""
import sympy as sp
mu, z, w = sp.symbols('mu z w')
E = z*w - mu*(z**2+1)*(w**2+1)
print('(a) fixed points of (1/z,1/w) on E_mu:', [(a, b, sp.solve(E.subs({z: a, w: b}), mu)) for a in (1, -1) for b in (1, -1)])
def affine_cartan(a):
    if a == 2: return sp.Matrix([[-2, 2], [2, -2]])
    M = sp.zeros(a, a)
    for i in range(a): M[i, i] = -2; M[i, (i+1) % a] = 1; M[(i+1) % a, i] = 1
    return M
cup = sp.Matrix([[0, 1], [-1, 0]])
fib = {'S1 I2 at s=1/4': 2, 'S1 I2 at s=-1/4': 2, 'S2 I2 at s=8t': 2, 'S2 I4 at s=4t': 4}
tot = 0
for k, a in fib.items():
    r = sp.kronecker_product(affine_cartan(a), cup).rank(); tot += r
    print('(b)', k, ' Gysin pairing rank =', r)
print('    extra H^3 from non-coincident reducible fibres:', tot, ' -> dim H^3 >=', 4 + tot)
h11 = 19 + (4-1)*(2-1) + (4-1)*(4-1)
print('(c) h11 >= 19+3+9 =', h11, '; chi=48 => h21 = h11-24 >=', h11 - 24, '; dim H^3 = 2+2h21 >=', 2 + 2*(h11-24))
