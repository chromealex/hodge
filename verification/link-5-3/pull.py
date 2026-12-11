import sympy as sp, pickle
from ore import x, e, indicial
X=sp.Symbol('X')
Xf=-4*x/(1-x)**2
# operator in theta_X acting on g: build by applying to generic function
g=sp.Function('g')
# represent operator in x: theta_X = (X/X') d/dx
fac=sp.cancel(Xf/sp.diff(Xf,x))
def thX(expr): return sp.expand(fac*sp.diff(expr,x))
G=g(x)
t=G; T=[G]
for k in range(5): t=thX(t); T.append(t)
# theta^5 - X prod (theta + j/6): expand prod as polynomial in theta
th=sp.Symbol('th')
prod=sp.Poly(sp.expand(sp.prod([th+sp.Rational(j,6) for j in range(1,6)])),th)
expr=T[5]-Xf*sum(prod.coeff_monomial(th**k)*T[k] for k in range(6))
expr=sp.expand(expr)
coef=[sp.cancel(expr.coeff(sp.diff(G,x,k)) if k>0 else expr.subs({sp.Derivative(G,(x,kk)):0 for kk in range(1,6)}).coeff(G)) for k in range(6)]
lead=coef[5]
pb=[sp.factor(sp.cancel(c/lead)) for c in coef]
pickle.dump(pb,open('PullD.pkl','wb'))
E=pickle.load(open('ExtD.pkl','rb'))
for x0 in (0,1,-1):
    print(x0,'pull',indicial([sp.numer(sp.together(c*sp.denom(sp.together(pb[0]))*0+c)) for c in pb],x0) if False else '')
