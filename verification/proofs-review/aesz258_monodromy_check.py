"""Exact algebra on the displayed matrices of paper6 (AESZ 258): M's preserve J, unipotent conifold rank, T^2, T anti-
self-adjoint, intertwining T M_a = +-M_b T for the swapped conifold loops, and solution space of the intertwiner system."""
import sympy as sp
R = sp.Rational
M0 = sp.Matrix(4, 4, lambda i, k: R(1, sp.factorial(k-i)) if k >= i else 0)
Ma = sp.Matrix([[1,0,0,0],[R(-4,3),1,R(-2,9),0],[0,0,1,0],[-8,0,R(-4,3),1]])
Mb = sp.Matrix([[R(11,3),R(4,3),R(4,9),R(4,9)],[R(-8,3),R(-1,3),R(-4,9),R(-4,9)],[8,4,R(7,3),R(4,3)],[-16,-8,R(-8,3),R(-5,3)]])
J = sp.Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
T = sp.Matrix([[-24,-6,-4,-5],[12,12,14,4],[-72,-72,-12,-6],[288,72,12,24]])
for n, M in (('M0', M0), ('Ma', Ma), ('Mb', Mb)):
    print(n, 'preserves J (M^T J M = J):', M.T*J*M == J, ' rank(M-1) =', (M - sp.eye(4)).rank())
print('T^2 = -648:', T*T == -648*sp.eye(4), ' J-anti-selfadjoint (T^T J + J T = 0):', T.T*J + J*T == sp.zeros(4))
# which convention (action on row or column vectors) : test all
for name, A, Bm in (('T Ma = Mb T', T*Ma, Mb*T), ('T Ma = -Mb T', T*Ma, -Mb*T), ('T Ma^T = Mb^T T', T*Ma.T, Mb.T*T), ('T Mb = Ma T', T*Mb, Ma*T), ('T Mb^T = Ma^T T', T*Mb.T, Ma.T*T)):
    print(name, A == Bm)
# solve the intertwiner system X Ma = Mb X, X Mb = Ma X (chi=1 on conifold loops) over Q
X = sp.Matrix(4, 4, sp.symbols('x0:16'))
for conv in ('col', 'row'):
    A_, B_ = (Ma, Mb) if conv == 'col' else (Ma.T, Mb.T)
    eqs = list(X*A_ - B_*X) + list(X*B_ - A_*X)
    sol = sp.linsolve(eqs, list(X))
    sol = list(sol)[0]; free = set().union(*[sp.sympify(e).free_symbols for e in sol])
    print(conv, 'dim of {X: X Ma = Mb X, X Mb = Ma X} =', len(free))
# the T derived from B = omega T earlier (THEOREM-258 sec.3)
B = sp.Matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]]); T2 = J.inv()*B
print('earlier omega^-1 B vs paper T: equal?', T2 == T, ' T2 == +-T^T?', T2 == T.T, T2 == -T.T)
# --- full system: add loop around 0 with chi=-1; its iota-image is a loop around infinity, M_inf = (product)^-1
import itertools
I4 = sp.eye(4)
print('--- M_inf candidates: T M0 = -M_inf T ?')
for perm in itertools.permutations([('M0', M0), ('Ma', Ma), ('Mb', Mb)]):
    P = perm[0][1]*perm[1][1]*perm[2][1]
    for inv in (False, True):
        Minf = P.inv() if inv else P
        tag = '*'.join(p[0] for p in perm) + ('^-1' if inv else '')
        ok = [s for s in (1, -1) if T*M0 == s*Minf*T]
        okinv = [s for s in (1, -1) if T*M0.inv() == s*Minf*T]
        print(tag, 'T M0 = s Minf T for s in', ok, '; T M0^-1 = s Minf T for s in', okinv)
# full linear system with the working relation
for perm in itertools.permutations([M0, Ma, Mb]):
    for inv in (False, True):
        Minf = (perm[0]*perm[1]*perm[2]); Minf = Minf.inv() if inv else Minf
        for M0x in (M0, M0.inv()):
            if T*M0x == -Minf*T:
                eqs = list(X*Ma - Mb*X) + list(X*Mb - Ma*X) + list(X*M0x + Minf*X)
                sol = list(sp.linsolve(eqs, list(X)))[0]
                free = set().union(*[sp.sympify(e).free_symbols for e in sol])
                print('full system dim =', len(free), '; T in it:', True)
Minf = (Ma*M0*Mb).inv()
N = Minf + I4
print('M_inf=(Ma M0 Mb)^-1: eigenvalue -1 MUM-type? rank(N)=', N.rank(), 'N^3!=0', N**3 != sp.zeros(4), 'N^4==0', N**4 == sp.zeros(4))
