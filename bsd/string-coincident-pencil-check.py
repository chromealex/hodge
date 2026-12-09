// Run: python3 bsd/string-coincident-pencil-check.py (requires SymPy)
import sympy as S
import json
x,y,t,z=S.symbols('x y t z')
d=2*t/(t+1)
s=y*(y-1)/((y-t)*(x-d))
v=(2*s-1)/(s+1)
u=(1-d)*x/(x-d)
g=lambda u:u*(u-1)*(u+1)
m=lambda x:x*(x-1)*(x-t)
C=4*t*(t-1)/(t+1)**3
checks=[
    g(v)*g(1-v)-(3*v*(v-1)/(s+1))**2*s,
    g(u)-C*m(x)/(x-d)**3,
    s-m(y)/((y-t)**2*(x-d)),
    v+(2-s)/(s+1)-1
]
assert all(S.factor(expr)==0 for expr in checks)
q=y*(y-z)-(y-2*z)*(x-S.Rational(4,3)*z)
det=S.hessian(q,(x,y,z)).det()
assert det==-4
print(json.dumps({"status":"PASS_EXACT_DEGENERATE_IDENTITY","symbolic_identities":len(checks),"hessian_determinant_witness":int(det),"dominant":False,"scope":"exact identities and nonsingular pencil witness only"}))
