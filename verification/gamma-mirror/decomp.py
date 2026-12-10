"""Express the double-zero K-classes E_i (verification/strings/branes_check.py) in the 'Beilinson' basis
O_X(k) (spherical objects on the CY4 X=X_6, mirror to the LG vanishing cycles / Lefschetz thimbles of P^5)
plus O_pt (mirror: SYZ torus T).  Classes are compared by ch in Q[H]/H^5 (vertical K_num)."""
from sympy import Rational as R, symbols, Matrix, exp, series, nsimplify, linsolve, factorial
H = symbols('H')
def chvec(expr):
    s = series(expr, H, 0, 5).removeO()
    return [s.coeff(H, i) for i in range(5)]
B = {'O':[1,0,0,0,0],'D':[0,1,R(-1,2),R(1,6),R(-1,24)],'S':[0,0,1,-1,R(7,12)],'l':[0,0,0,R(1,6),R(1,6)],'pt':[0,0,0,0,R(1,6)]}
def ch_of(E): return [sum(E.get(k,0)*B[k][i] for k in B) for i in range(5)]
def chO(k): return chvec(exp(k*H))
pts = [('psi=5/3', {'O':3,'S':1,'l':6,'pt':-2}),
       ('w=-(3/4)^6', {'O':12,'D':-6,'S':1,'l':3,'pt':10}),
       ('w=-1/80^3', {'O':4,'D':-2,'S':7,'l':21,'pt':126})]
for name, E in pts:
    ch = ch_of(E)
    print(name, 'ch(E)=', ch)
    for lo in (-2, -1, 0):
        ks = list(range(lo, lo+5))
        M = Matrix([[chO(k)[i] for k in ks] for i in range(5)])
        a = M.solve(Matrix(ch))
        print('  basis O(%d..%d):' % (lo, lo+4), list(a))
    # 'symmetric' form: a(O(-1)+O(1)) + c O + d O(2)+... + b pt  try 4 slots O(-1),O,O(1),pt + O(2)
    for ks in ([-1,0,1], [-2,-1,0,1,2][:4], [0,1], [-1,0], [0]):
        M = Matrix([[chO(k)[i] for k in ks]+[R(1,6) if i==4 else 0] for i in range(5)])
        sol = linsolve((M, Matrix(ch)))
        if sol: print('  E = sum a_k O(k), k in %s, + b pt :' % ks, sol)
