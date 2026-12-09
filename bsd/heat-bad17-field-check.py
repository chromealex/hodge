import sympy as s
x,y=s.symbols('x y'); I=s.I; A=-1156
K=s.QQ.algebraic_field(I)
U=(x*x-A)**2; V=4*x*(x*x+A)
F=s.Poly((U*U-A*V*V)**2+4*x*U*V*(U*U+A*V*V),x,domain=K)
fac=F.factor_list()[1]
assert len(fac)==2 and all(f.degree()==8 and e==1 for f,e in fac)
selected=None
for f,e in fac:
    def red(h): return s.Poly(h,x,domain=K).rem(f)
    def div(a,b): return (red(a)*red(b).invert(f)).rem(f)
    X2=div(U,V)
    R2=div((3*x*x+A)*(x-X2.as_expr()),2*(x**3+A*x))-red(1)
    X4=div((X2.as_expr()**2-A)**2,4*X2.as_expr()*(X2.as_expr()**2+A));R4=(R2*(div((3*X2.as_expr()**2+A)*(X2.as_expr()-X4.as_expr()),2*(X2.as_expr()**3+A*X2.as_expr()))-red(1))).rem(f)
    assert X4==red(-x) and R4.as_expr() in [-I,I]
    if R4.as_expr()==-I: selected=f
assert selected is not None
fx=s.Poly(s.expand(selected.as_expr().subs(x,2*x)/256),x,domain=K)
fy=s.Poly(s.resultant(fx.as_expr(),y*y-(2*x**3-578*x),x),y,domain=K)
P=s.Poly(s.expand(fy.as_expr()*s.conjugate(fy.as_expr()).subs(s.conjugate(y),y)),y,domain=s.ZZ)
assert P.degree()==32 and P.is_monic and P.is_irreducible
assert P.as_expr()==y**32+40164914816*y**28+389793743143812844544*y**24-337097979109141938133392719872*y**20+97996066910912497106024728762971979776*y**16-836882422329638719459193274758875665047486464*y**12+2493423186961220721170764846670371823739053396721664*y**8+2086593255782495878014789937829877188339145893236959084544*y**4+100730577372769286495595150289748741790124258798147466506715267072
print('PASS: selected kernel, degree-32 irreducible polynomial')
print(P.as_expr())
