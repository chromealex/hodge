"""Задача 3, шаг 3 (точная арифметика): поляризация Q, эндоморфизм phi, phi^2."""
import sympy as sp, itertools
pairs = list(itertools.combinations(range(4), 2))
def asym(c):
    C = sp.zeros(4)
    for (i, j), x in zip(pairs, c): C[i, j] = x; C[j, i] = -x
    return C
k1 = asym([12, 6, -12, 0, 1, 0]); k2 = asym([10, 10, -11, 1, 0, 1])
# monodromy around x=1 in basis (e, M1 e, M1^2 e, M0 M1 e): rows = images (numerically verified integer coords)
M1 = sp.Matrix([[0, 1, 0, 0], [0, 0, 1, 0], [-1, 0, 0, 0], [3, 3, 0, -1]])
a, b = sp.symbols('a b')
C = a*k1 + b*k2
sol = sp.solve(list(M1.T*C*M1 - C), [a, b], dict=True)
print('M1-invariant forms:', sol)
Q = C.subs(sol[0]).subs({a: 1, b: 1}) if sol and sol[0] else None
Q = sp.simplify(C.subs(sol[0])); fs = Q.free_symbols
Q = Q.subs({s: 1 for s in fs}); print('Q =', Q, 'det', Q.det())
# general element c = a k1 + b k2, phi = Q^{-1} c
for (aa, bb) in [(1, 0), (0, 1)]:
    c = aa*k1 + bb*k2
    Phi = Q.inv()*c
    t = Phi.trace()/4
    P0 = Phi - t*sp.eye(4)
    print('c =', (aa, bb), ' trace/4 =', t, ' (phi - t)^2 =', sp.simplify(P0*P0))
    print('   char poly of phi - t:', sp.factor((P0).charpoly().as_expr()))
Phi = 3*Q.inv()*k1 - sp.eye(4)
print('phi = 3 Q^{-1} k1 - 1 =', Phi, ' phi^2 =', Phi*Phi)
print('phi self-adjoint wrt Q (Q phi antisym?):', (Q*Phi + (Q*Phi).T) == sp.zeros(4), ' Q phi =', Q*Phi)
print('phi commutes with M1?', Phi*M1 == M1*Phi)
M0 = sp.Matrix([[1, 0, 0, 0], [0, 0, 0, 1], [9, 1, 3, -3], [6, 0, 1, 0]])
print('Q invariant under M0:', M0.T*Q*M0 == Q, ' under M1:', M1.T*Q*M1 == Q)
if __name__ == '__main__':
    import pickle, mpmath as mp
    exec(open('rm_lll.py').read().split("r = [V[k]")[0].split("print(names)")[0])
    r = mp.matrix([V[k][0] for k in ['e', '1', '11', '01']])
    rp = mp.matrix([V[k][1] for k in ['e', '1', '11', '01']])
    P = mp.matrix(Phi.tolist())
    for name, A_ in (('Phi', P), ('Phi^T', P.T)):
        u = A_*r
        lam = u[0]/r[0]
        print(name, 'F^3 eigen-ratio:', mp.nstr(lam, 30), ' residual', mp.nstr(mp.norm(u - lam*r), 5), ' sqrt19 =', mp.nstr(mp.sqrt(19), 30))
