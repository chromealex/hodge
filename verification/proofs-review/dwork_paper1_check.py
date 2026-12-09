# Independent check of paper/dwork-hodge.tex: Prop identities, Lemma dets (t=0), Lemma count, Prop support.
from sympy import symbols, expand, Matrix, Poly, rem, I, sqrt, factor
from itertools import permutations, product
x=symbols('x0:6'); t=symbols('t')
def Q(u,v,w): return u**2+v**2+w**2-u*v-v*w-w*u
def Dl(u,v,w): return (u-v)*(u-w)*(v-w)
Ft=sum(xi**6 for xi in x)-6*t*x[0]*x[1]*x[2]*x[3]*x[4]*x[5]
lam,al,r,eps=symbols('lam al r eps')
fams={}
U=x[0]*x[1]*x[2]; V=x[3]*x[4]*x[5]
fams['I']=([x[0]**2+x[1]**2+x[2]**2, Q(x[0]**2,x[1]**2,x[2]**2), x[3]**2+x[4]**2+x[5]**2, Q(x[3]**2,x[4]**2,x[5]**2), U-lam*V, 3*(U-(2*t-lam)*V)], lam, lam**2-2*t*lam+1)
kap=-t*al; p=x[2]**3+x[3]**3; q=x[4]**3+x[5]**3
fams['II']=([x[0]-al*x[1], sum(x[0]**(5-j)*(al*x[1])**j for j in range(6))-6*t*x[1]*x[2]*x[3]*x[4]*x[5], p+I*q, p-I*q, x[2]*x[3]+x[4]*x[5]+kap*x[1]**2, -2*Q(x[2]*x[3],x[4]*x[5],kap*x[1]**2)], al, al**6-2*t**3*al**3+1)
X,Y,Z,a,b,c=x; Uc=X*Y*Z; Vc=a*b*c; pc=Y**3+Z**3
fams['C']=([X**2-r*Y*Z, X**4+r*X**2*Y*Z+(r**2-3*t**2)*Y**2*Z**2, a**2+b**2+c**2, a**4+b**4+c**4-a**2*b**2-a**2*c**2-b**2*c**2, pc+eps*(Vc-t*Uc), pc-eps*(Vc-t*Uc)], r, r**3-3*t**2*r-2)
def reduce_par(e,par,mp,extra=None):
    e=expand(e)
    e=rem(Poly(e,par),Poly(mp,par)).as_expr()
    if extra is not None: e=expand(e.subs(eps**2,-3)).subs(eps**3,-3*eps)
    return expand(e)
for name,(L,par,mp) in fams.items():
    s=L[0]*L[1]+L[2]*L[3]+L[4]*L[5]
    d=reduce_par(Ft-s,par,mp)
    d=expand(d.subs(eps**2,-3))
    print('identity',name, d==0)
claims={'I':864*lam*Dl(x[0]**2,x[1]**2,x[2]**2)*Dl(x[3]**2,x[4]**2,x[5]**2),
 'II':648*I*al*(x[2]-x[3])*(x[4]-x[5])*(x[2]*x[3]-x[4]*x[5])*(x[2]**2+x[2]*x[3]+x[3]**2)*(x[4]**2+x[4]*x[5]+x[5]**2)*sum(x[0]**(4-j)*(al*x[1])**j for j in range(5)),
 'C':-432*eps*r*X*(Y-Z)*(X**2+r*Y*Z)*(Y**2+Y*Z+Z**2)*Dl(a**2,b**2,c**2)}
def trunc(e):
    P=Poly(expand(e),*x); return sum(cf*__import__('sympy').prod([x[i]**m[i] for i in range(6)]) for m,cf in P.terms() if max(m)<=4)
supports={}
for name,(L,par,mp) in fams.items():
    L0=[expand(f.subs(t,0)) for f in L]
    J=Matrix([[f.diff(v) for v in x] for f in L0])
    D=J.det(method='berkowitz')
    mp0=mp.subs(t,0)
    Dt=trunc(D); Ct=trunc(claims[name])
    diff=reduce_par(Dt-Ct,par,mp0); diff=expand(diff.subs(eps**2,-3)); diff=expand(diff.subs(eps**3,-3*eps))
    print('det',name,'matches claim mod Jacobian ideal:',diff==0)
    mons=set(m for m,cf in Poly(expand(Ct),*x).terms())
    chars=set()
    for m in mons:
        aa=tuple(e+1 for e in m); assert sum(aa)==18
        for s in permutations(range(6)): chars.add(tuple(aa[s[i]] for i in range(6)))
    supports[name]=chars
# Pi from scratch
A=[a_ for a_ in product(range(1,6),repeat=6) if sum(a_)%6==0]
blocks={}
for a_ in A:
    key=min(tuple((v+k)%6 for v in a_) for k in range(6))
    blocks.setdefault(key,[]).append(a_)
pure=[b_ for b_ in blocks.values() if all(sum(v)==18 for v in b_)]
Pi=set(v for b_ in pure for v in b_)
print('|A|',len(A),'#blocks',len(blocks),'pure',len(pure),'|Pi|',len(Pi),'sizes',{k:sum(1 for b_ in pure if len(b_)==k) for k in (1,2,3)})
sI,sII,sC=supports['I'],supports['II'],supports['C']
print('support sizes',len(sI),len(sII),len(sC),'disjoint',not(sI&sII or sI&sC or sII&sC),'union==Pi',(sI|sII|sC)==Pi)
# coefficients nonzero on every branch at t=0
from sympy import nroots, N
for name,(L,par,mp) in fams.items():
    P=Poly(expand(claims[name]),*x)
    roots=nroots(Poly(mp.subs(t,0),par))
    bad=0
    for m,cf in P.terms():
        if max(m)>4: continue
        for rt in roots:
            val=complex(N(cf.subs({par:rt,eps:sqrt(-3)})))
            if abs(val)<1e-9: bad+=1
    print('zero coefficients on some branch',name,bad)
