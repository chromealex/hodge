# Check roles b and c of paper2: D - C^2 is divisible by the conic A1 under the stated parameter relations.
from sympy import symbols, expand, rem, Poly, simplify, together, factor, sqrt
x0,x4,x5,s0,s1,al,ga,k0,k3,e,b,l,rho=symbols('x0 x4 x5 s0 s1 al ga k0 k3 e b l rho')
W=x0*x4*x5
G=x0**6+x4**6+s0*x4**3*x5**3+x5**6
D=s1**2*W**2-12*G
# role b
A1=x0**2+al*x4**2+ga*x5**2
C2=-12*(k0*x5**3+k3*x4**3)**2
r=rem(Poly(expand(D-C2),x0),Poly(A1,x0)).as_expr()
r=expand(r.subs({s1**2:36*al*ga}).subs({s0:2*k0*k3}).subs({k3**2:1-al**3,k0**2:1-ga**3}))
print('role b remainder:',simplify(r))
# role c
A1=e*x0**2+x4**2+x5**2+b*x4*x5
C=l*(x0**2-rho*x4*x5)*x0
r=rem(Poly(expand(D-C**2),x4),Poly(A1,x4)).as_expr()
r=r.subs({s0:b**3-3*b, rho:-3*b*e**2/(2*(e**3-1))}).subs(l**2,12*(e**3-1))
r=r.subs(s1**2, 9*e*((4-b**2)*e**3-4+4*b**2)/(e**3-1))
print('role c remainder:',simplify(together(expand(r))))
