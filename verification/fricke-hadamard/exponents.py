# Local exponents of the z-operators L*X at all singular points (Frobenius indicial equations), Fuchs check.
import sympy as sp
from guessop import seq, guess
th,z,x,r=sp.symbols('theta z x r')
def op(X):
    a=seq(X,80); v=guess(a,4)[0]; return [sum(v[j*5+d]*th**d for d in range(5)) for j in range(5)]
def to_D(P):
    # L = sum z^j P_j(theta) -> sum_k c_k(z) D^k  ; theta^n in terms of z^k D^k via Stirling
    D=sp.Function('y')
    y=sp.Function('y')(z)
    expr=0
    for j,p in enumerate(P):
        pol=sp.Poly(p,th)
        for (n,),c in pol.terms():
            t=y
            for _ in range(n): t=z*sp.diff(t,z)
            expr+=c*z**j*t
    expr=sp.expand(expr)
    return [sp.factor(expr.coeff(sp.Derivative(y,(z,k))) if k>0 else expr.subs({sp.Derivative(y,(z,kk)):0 for kk in range(1,5)}).coeff(y)) for k in range(5)]
def exps_at(c,z0):
    # indicial eq at z0 for sum c_k D^k : substitute y=(z-z0)^r, lowest order
    w=sp.symbols('w')
    cs=[sp.expand(ck.subs(z,z0+w)) for ck in c]
    # order of vanishing
    ords=[sp.Poly(ck,w).monoms()[-1][0] if ck!=0 else 99 for ck in cs]
    m=min(ords[k]-k for k in range(5))
    ind=sum(sp.Poly(cs[k],w).coeff_monomial(w**(m+k))*sp.ff(r,k) for k in range(5) if ords[k]-k==m)
    return sp.factor(ind), [s for s in sp.solve(ind,r)]
for X in 'ABCDEF':
    P=op(X); c=to_D(P); lc=sp.factor(c[4])
    roots=[rt for rt in sp.roots(sp.Poly(lc,z)).keys() if rt!=0]
    print('==',X,'lc',lc)
    tot=0
    for rt in roots:
        ind,ex=exps_at(c,rt); print('  z=',rt,' exps',ex); 
    # infinity: from top coefficient P_4(theta) with theta -> -theta
    print('  inf exps', sp.solve(P[4].subs(th,-r),r))
