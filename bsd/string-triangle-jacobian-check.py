# Exact symbolic identities, not an existence test for a correspondence.
import sympy as S
import json
X,Y,Z,d = S.symbols('X Y Z d')
a,b,c,e,f,g,h,i = S.symbols('a b c e f g h i')
J=lambda forms:S.Matrix(forms).jacobian([X,Y,Z]).det()
Q=a*X*Y+b*X*Z+c*Y*Z+e*Z**2
R=f*X*Y+g*X*Z+h*Y*Z+i*Z**2
assert S.rem(S.expand(J([Q,R,Z**2])),Z**2,Z)==0
assert S.expand(J([Z*X,Z*Y,X*Y+d*Z**2])-2*Z*(d*Z**2-X*Y))==0
l,m,n=S.symbols('l m n')
assert S.expand(S.hessian(l*Z*X+m*Z*Y+n*X*Y,(X,Y,Z)).det()-2*l*m*n)==0
# Log-Jacobian: Euler's relation makes the third column 2*(A,B,C) at Z=1.
A,B,C,Ax,Bx,Cx,Ay,By,Cy=S.symbols('A B C Ax Bx Cx Ay By Cy')
L=(Ax/A-Cx/C)*(By/B-Ay/A)-(Ay/A-Cy/C)*(Bx/B-Ax/A)
D=S.Matrix([[Ax,Ay,2*A],[Bx,By,2*B],[Cx,Cy,2*C]]).det()
assert S.cancel(2*A*B*C*L-D)==0
print(json.dumps({'status':'PASS_EXACT_TRIANGLE_JACOBIAN','symbolic_identities':4,'scope':'polynomial and differential identities only'}))
