import sympy as sp, pickle
x,e=sp.symbols('x e')
def theta_to_D(unk,v):
    # returns list p[i] polynomials so that L = sum p_i(x) D^i
    # theta^i = sum_k S(i,k) x^k D^k (Stirling 2nd kind)
    from sympy.functions.combinatorial.numbers import stirling
    r=max(i for i,j in unk)
    p=[sp.Integer(0)]*(r+1)
    for k,(i,j) in enumerate(unk):
        if v[k]==0: continue
        for kk in range(i+1):
            p[kk]+=v[k]*x**j*stirling(i,kk)*x**kk
    return [sp.expand(q) for q in p]
def indicial(p,x0):
    u=sp.Symbol('u')
    q=[sp.Poly(sp.expand(pi.subs(x,x0+u)),u) for pi in p]
    def ordu(P):
        if P.is_zero: return 10**9
        return min(m[0] for m in P.monoms())
    m=min(ordu(q[i])-i for i in range(len(q)))
    ind=0
    for i in range(len(q)):
        if ordu(q[i])-i==m:
            ind+=q[i].coeff_monomial(u**ordu(q[i]))*sp.ff(e,i)
    return sp.factor(ind)
def apply(p,f):
    return sp.expand(sum(p[i]*sp.diff(f,x,i) for i in range(len(p))))
if __name__=='__main__':
    unk,v=pickle.load(open('L6.pkl','rb'))
    p=theta_to_D(unk,v); pickle.dump(p,open('L6D.pkl','wb'))
    for x0 in (0,1,-1): print(x0, indicial(p,x0))
def indicial_rat(c,x0):
    # c: list of rational coefficients (monic or not); multiply by common denominator
    den=sp.lcm([sp.denom(sp.together(ci)) for ci in c])
    p=[sp.expand(sp.cancel(ci*den)) for ci in c]
    return indicial(p,x0)
def indicial_inf(c):
    w=sp.Symbol('w')
    # substitute x=1/w: D_x = -w^2 D_w ; build operator in w by acting on f(w)
    f=sp.Function('f')
    F=f(w); terms=[F]
    t=F
    for k in range(len(c)-1):
        t=sp.expand(-w**2*sp.diff(t,w)); terms.append(t)
    ex=sp.expand(sum(c[k].subs(x,1/w)*terms[k] for k in range(len(c))))
    cw=[sp.cancel(ex.coeff(sp.diff(F,w,k))) if k>0 else None for k in range(len(c))]
    cw[0]=sp.cancel(ex.subs({sp.Derivative(F,(w,kk)):0 for kk in range(1,len(c))}).coeff(F))
    cw=[ci.subs(w,x) for ci in cw]
    return indicial_rat(cw,0)
