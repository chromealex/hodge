import pickle, sympy as sp
p=(1<<61)-1
x=sp.Symbol('x')
a_,b_,c_,deg,r=pickle.load(open('Rp.pkl','rb'))
v=r[0]
def ratrec(a):
    a%=p
    r0,r1=p,a; s0,s1=0,1
    while r1*r1*2>p:
        q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1*s1*2>p: return None
    return sp.Rational(r1,s1)
den=x**a_*(1-x)**b_*(1+x)**c_
R=[]
ok=True
for i in range(5):
    cs=v[i*(deg+1):(i+1)*(deg+1)]
    q=[ratrec(c) for c in cs]
    if None in q: ok=False; print('fail',i); continue
    R.append(sp.factor(sum(q[k]*x**k for k in range(deg+1))/den))
for i,ri in enumerate(R): print('r%d ='%i, ri)
pickle.dump(R,open('Rexact.pkl','wb'))
