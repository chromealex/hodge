"""Structure of the unitary group of V_{z*}: T (T^2=-648) acts on V_Q=Q^4 (coordinates of hodge_aesz.py),
omega = J. h(u,u) = omega(u,Su)=u^T Bm u/18 with S=T/18 (Bm = J T).  Bm is NEGATIVE DEFINITE, so U(h) is compact
at infinity. We compute su(h)(Q) and its commutant B' in End_Q(V) (a definite quaternion algebra containing K)."""
from sympy import Matrix, symbols, zeros, eye, Rational, factorint
import cypari2; pari = cypari2.Pari()
J = Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
Bm = Matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]])
T = J.inv()*Bm; S = T/18
assert S*S == -2*eye(4)
print('eigenvalues of Bm (numerical):', [round(float(x),4) for x in Bm.eigenvals(multiple=True)])
xs = symbols('x0:16'); Y = Matrix(4,4,xs)
# su(h): Y commutes with S, preserves omega (Y^T J + J Y = 0), and K-trace zero (tr Y = 0, tr SY = 0)
eqs = list(Y*S - S*Y) + list(Y.T*J + J*Y) + [Y.trace(), (S*Y).trace()]
A = Matrix([[e.coeff(x) for x in xs] for e in eqs]); ns = A.nullspace()
print('dim su(h) =', len(ns))
gens = [Matrix(4,4,list(v)) for v in ns]
eqs2 = []
for G in gens: eqs2 += list(Y*G - G*Y)
A2 = Matrix([[e.coeff(x) for x in xs] for e in eqs2]); ns2 = A2.nullspace()
print('dim commutant B\' =', len(ns2))
Bq = [Matrix(4,4,list(v)) for v in ns2]
# find j in B' anticommuting with S
eqs3 = []
cs = symbols('c0:%d' % len(Bq)); X = sum((c*b for c, b in zip(cs, Bq)), zeros(4,4))
E = X*S + S*X
A3 = Matrix([[e.coeff(c) for c in cs] for e in list(E)]); ns3 = A3.nullspace()
jm = sum((ns3[0][i]*Bq[i] for i in range(len(Bq))), zeros(4,4))
j2 = jm*jm; beta = j2[0,0]
print('j^2 =', beta, 'scalar:', j2 == beta*eye(4))
print("B' = (-2, %s)_Q ; Hilbert symbols:" % beta)
for p in [0, 2, 3, 5, 7, 11, 13]:
    print('  p=%s' % (p if p else 'inf'), int(pari.hilbert(-2, int(beta*beta.q**2) if beta.q != 1 else int(beta), p)))
