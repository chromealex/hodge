"""Rigorous proof that L6 annihilates the Hadamard product y0 = sum a_n b_n x^n.
a_n = [t^n] F(1/6,5/6;1;t/(t-1)), b_n = [t^n] F(1/3,2/3;1;t/(t-1)).
Step 1: ODE for g(t)=F(a,1-a;1;t/(t-1)) (exact chain rule), -> recurrence for coefficients (exact).
Step 2: product recurrence via 4x4 transfer matrices; check L6-recurrence symbolically in n."""
import sympy as sp, pickle
t,n,u=sp.symbols('t n u')
def rec_for(a):
    # hypergeometric ODE for F(u): u(1-u)F'' + (1-2u)F' - a(1-a)F = 0 ; (c=1, a+b+1=2)
    G=sp.Function('G')
    U=t/(t-1)
    Fs=sp.Function('F')
    # F(U(t)) = G(t): F'(U)=G'/U', F''(U) = (G'' - F'(U) U'')/U'^2
    Up=sp.diff(U,t); Upp=sp.diff(U,t,2)
    g0,g1,g2=sp.symbols('g0 g1 g2')
    F1=g1/Up; F2=(g2-F1*Upp)/Up**2
    ode=sp.together(U*(1-U)*F2+(1-2*U)*F1-a*(1-a)*g0)
    num=sp.factor(sp.numer(ode))
    num=sp.expand(num)
    # polynomial ODE: sum p_k(t) g^{(k)}; convert to recurrence on coefficients a_n of g=sum a_n t^n
    p=[sp.Poly(num.coeff(v),t) for v in (g0,g1,g2)]
    # coefficient of t^m: sum_k sum_d p_k[d] * (m-d+k)!/(m-d)! a_{m-d+k}
    terms={}
    for k in range(3):
        for (d,),c in p[k].terms():
            shift=k-d   # index m+shift
            terms[shift]=terms.get(shift,0)+c*sp.rf(n+1-k+ (0),0)  # placeholder
    # do it properly with n = m index: coefficient of t^m
    m=sp.Symbol('m')
    rec={}
    for k in range(3):
        for (d,),c in p[k].terms():
            j=m-d+k   # index of a
            rec[k-d]=sp.expand(rec.get(k-d,0)+c*sp.ff(j,k))
    return rec, m
def seq(a,N):
    from fractions import Fraction as Fr
    from math import comb
    c=[Fr(1)]
    for k in range(N): c.append(c[-1]*(a+k)*(1-a+k)/((k+1)**2))
    out=[Fr(0)]*(N+1)
    for k in range(N+1):
        for nn in range(k,N+1):
            co=(1 if nn==0 else 0) if k==0 else comb(nn-1,k-1)
            out[nn]+=c[k]*(-1)**k*co
    return out
res={}
for a in (sp.Rational(1,6),sp.Rational(1,3)):
    rec,m=rec_for(a)
    print('a=',a,' recurrence (shift: coeff in m):',{s:sp.factor(v) for s,v in rec.items()})
    # numeric sanity
    from fractions import Fraction as Fr
    s=seq(Fr(a.p,a.q),40)
    for mm in range(3,30):
        tot=sum(v.subs(m,mm)*sp.Rational(s[mm+sh].numerator,s[mm+sh].denominator) for sh,v in rec.items() if 0<=mm+sh<len(s))
        assert tot==0,(a,mm,tot)
    res[a]=rec
print('recurrences verified numerically for m in 3..29 (they are proved by the ODE)')
pickle.dump((res,),open('recs.pkl','wb'))
