from sympy import *
x3,y,z,s0,s1,lam,q0,q1,w=symbols('x3 y z s0 s1 lam q0 q1 w')
x0,x1,x2=symbols('x0 x1 x2')
U=x0*x1*x2;V=x3*y*z;W=w*x3*(y**2+z**2)
A1=x0**2+x1**2+x2**2;B1=x0**4+x1**4+x2**4-x0**2*x1**2-x1**2*x2**2-x0**2*x2**2
A2=x3**2+q0*(y**2+z**2)+q1*y*z
A3=U-lam*V-W;B3=3*U+(s1+3*lam)*V+3*W
F=x0**6+x1**6+x2**6+x3**6+y**6+z**6+s0*y**3*z**3+s1*U*V
R=expand(F-A1*B1-A3*B3)
q,r=div(Poly(R,x3),Poly(A2,x3))
co=Poly(r.as_expr(),x3,y,z,x0,x1,x2).coeffs()
print("all coeffs",len(co))
E=list({factor(c) for c in co}); print("distinct",len(E))
# independent rank: Jacobian of all coeffs wrt params at point
pt={q0:1,q1:0,w:0,lam:I,s0:0,s1:0}
J=Matrix(co).jacobian([q0,q1,w,lam]).subs(pt)
print("vals",[simplify(c.subs(pt)) for c in co])
print("rank",J.rank())
Jd=Matrix(E).jacobian([q0,q1,w,lam]).subs(pt); print("det distinct",simplify(Jd.det()) if Jd.shape[0]==4 else Jd.shape)
