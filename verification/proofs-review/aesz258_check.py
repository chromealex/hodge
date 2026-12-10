"""Own checks of THEOREM-258 (hodge-points/aesz, main 8f806c0):
(1) exact self-duality of AESZ 258 under y -> z^(-1/2) y(c/z), c = 2^-18 (sympy, own transformation of theta);
(2) the numbers of sec.3: B symmetric, T = omega^-1 B, T^2 = -648, T antisymmetric for omega, T not scalar;
(3) monodromy irreducibility via the operator: L irreducible would follow from exponents; here we only test that the
    Riemann scheme data at the fixed point 1/512 is regular (leading coefficient nonzero)."""
import sympy as sp
z, th, w = sp.symbols('z theta w')
P0 = th**4
P1 = -2**4*(16*th**4+224*th**3+156*th**2+44*th+5)
P2 = -2**14*(48*th**4+48*th**3-120*th**2-66*th-11)
P3 = -2**22*(16*th**4-192*th**3-156*th**2-48*th-5)
P4 = 2**32*(2*th+1)**4
P = [P0, P1, P2, P3, P4]
# L = sum z^j P_j(theta). Under z = c/w, theta_z = -theta_w; y(z) = z^(-1/2) u(w): theta_z (z^{-1/2} u) = z^{-1/2}(theta_z - 1/2) u
# so L(z^{-1/2}u) = z^{-1/2} sum_j z^j P_j(-theta_w - 1/2) u = z^{-1/2} sum_j c^j w^{-j} P_j(-theta_w-1/2) u.
c = sp.Rational(1, 2**18)
Q = [sp.expand(c**j*P[j].subs(th, -th-sp.Rational(1, 2))) for j in range(5)]   # coefficient of w^{-j}
# multiply by w^4: sum_j w^{4-j} Q_j ; compare with L in w (coefficient of w^k should be prop. to P_k)
R = [Q[4-k] for k in range(5)]
ratio = sp.simplify(R[0]/P[0])
print('self-dual:', all(sp.simplify(R[k] - ratio*P[k]) == 0 for k in range(5)), ' factor', ratio)
lead = sp.expand(sum(z**j*sp.expand(P[j]).coeff(th, 4) for j in range(5)))
print('leading coeff factored:', sp.factor(lead), ' at 1/512:', lead.subs(z, sp.Rational(1, 512)))
om = sp.Matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
B = sp.Matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]])
T = om.inv()*B
print('B symmetric', B == B.T, ' T^2 =', (T*T) == -648*sp.eye(4), ' omega(Tx,y)=-omega(x,Ty):', (T.T*om + om*T) == sp.zeros(4), ' charpoly', sp.factor(T.charpoly().as_expr()))
