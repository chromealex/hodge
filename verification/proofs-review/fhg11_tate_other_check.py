# Independent checks of FHG-11 (Tate for X^xX^ at z*=1/(16 c_X), X=A,C,D,F).  Own code; reads only FIELDS.txt numbers.
import cypari2, itertools, sys
from sympy import primerange
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
BL={'A':(7,2,-8),'C':(10,3,9),'D':(11,3,-1),'F':(17,6,72)}
def ublock(X,N,p):
    a,b,c=BL[X]; u=[1,b%p]
    for n in range(1,N-1): u.append(((a*n*n+a*n+b)*u[n]-c*n*n*u[n-1])*pow((n+1)**2,-1,p)%p)
    return u
def hasse(X,p):   # H_X(r) = sum_{n<p} u_n r^n mod p, centred
    u=ublock(X,p,p)
    def H(r):
        s=sum(u[n]*pow(r,n,p) for n in range(p))%p
        return s if s<=p//2 else s-p
    return H
def unitroot(X,p):
    c=BL[X][2]; z=pow(16*c%p,-1,p); u=ublock(X,p,p); s=0; C=1; zn=1
    for n in range((p+1)//2):
        if n: C=C*(2*n)*(2*n-1)*pow(n*n,-1,p)%p
        s=(s+C*C*u[2*n]*zn)%p; zn=zn*z%p
    return s
# ---- models (paper): Tate normal forms
pari('ai6(c)=[1-c,-(c+c^2),-(c+c^2),0,0]'); pari('ai5(c)=[1-c,-c,-c,0,0]')
CMAP={'A':'ai6(-r/(r+1))','C':'ai6(-r)','F':'ai6(8*r-1)','D':'ai5(-r)'}
print('(1) model check: a_p(E_X(r)) = d_p * H_X(r) for ALL good r in F_p, p in 37..61 (|a|<2sqrt p<p/2: exact)')
for X in 'ACDF':
    res=[]
    for p in primerange(37,62):
        a,b,c=BL[X]
        if (a*a-4*c)%p==0 or c%p==0: continue
        H=hasse(X,p); signs=set(); bad=0
        for r in range(1,p):
            try:
                E=pari(f'my(r=Mod({r},{p})); ellinit({CMAP[X]})')
            except cypari2.PariError: continue
            if len(E)==0: continue
            ap=int(pari.ellap(E)); h=H(r)
            if h==0 and ap==0: continue
            if ap==h: signs.add(1)
            elif ap==-h: signs.add(-1)
            else: bad+=1
        res.append((p,sorted(signs),bad))
    # identify constant twist: sign pattern vs kronecker
    pats={d:all((len(s)==1 and s[0]==int(pari.kronecker(d,p))) for p,s,b in res) for d in (1,-1,2,-2,3,-3,6,-6)}
    print('  ',X,res,' twist d with sign=(d/p):',[d for d,v in pats.items() if v])
# ---- singular fibres of the models vs block cusps {0,inf,roots of 1-a s+c s^2}
print('(1b) discriminant of model in r (factored):')
for X in 'ACDF':
    print('  ',X, pari(f'factor(ellinit({CMAP[X].replace("r","rr")}).disc)'), ' block cusp poly 1-a s+c s^2 =',pari(f'1-{BL[X][0]}*s+{BL[X][1-1+2]}*s^2'))
# ---- own F_{p^2} trace on the r-line; Legendre lambda=16 z*/r^2; stalks r=0,inf: (1+q) each (split over F_{p^2})
pari('nodal(ai,q,FF)=my(c=1); for(i=1,#FF, my(x0=FF[i], A=ai[1]*x0+ai[3], B=x0^3+ai[2]*x0^2+ai[4]*x0+ai[5], d=A^2+4*B); c+=if(d==0,1,if(issquare(d),2,0))); q+1-c')
pari('aE(ai,q,FF)=my(E=ellinit(ai)); if(E==[], nodal(ai,q,FF), ellap(E))')
def trq(X,p,f):
    c=BL[X][2]
    return int(pari(f'''my(g=ffgen({p}^{f},'w),o=g^0,q={p}^{f},z=1/(16*{c})*o,gen=ffprimroot(g),FF=vector(q),w=o,tot=0);
      FF[1]=0*o; FF[2]=o; for(i=3,q,w*=gen;FF[i]=w);
      for(i=2,q, my(r=FF[i]); my(ai=iferr({CMAP[X]},E,0)); my(aX=if(ai==0, 1, aE(ai,q,FF))); tot+=aE([0,-(1+16*z/r^2),0,16*z/r^2,0],q,FF)*aX);
      -tot-2*(1+q)'''))
# (pole of the c-substitution: A at r=-1, c=oo, multiplicative I_2 fibre defined over F_p -> split over F_{p^2}: a=1)
# ---- table data
T={}; cur=None
for l in open('/home/user/hodge/verification/fricke-hadamard/tate/FIELDS.txt'):
    if l.startswith('=='): cur=l.split()[1]; continue
    if '|' in l:
        x=[s.strip() for s in l.split('|')]; T.setdefault(cur,[]).append((int(x[0]),int(x[1]),int(x[2])))
print('(2) own F_{p^2} traces vs table c_p (a2 = a1^2 - 2 c_p), smallest two primes per X; and unit-root congruences for all rows')
for X in 'ACDF':
    out=[]
    for k,(p,a1,e2) in enumerate(T[X]):
        u=unitroot(X,p)
        ur1=((a1-u)%p==0) or ((a1+u)%p==0)      # sign up to twist
        ur2=((a1*a1-2*e2-u*u)%p==0)
        own=None
        if k<2 or X in 'FA':
            try: own=(trq(X,p,2)==a1*a1-2*e2)
            except cypari2.PariError as e: own='pole'
        out.append((p,ur1,ur2,own))
    print('  ',X,out)
print('(3) fields: irreducible, |roots|=p^1.5, no root ratio a root of unity, pairwise non-isomorphic')
for X in 'ACDF':
    fl=[]; ok=True
    for p,a1,e2 in T[X]:
        P=pari(f'x^4-({a1})*x^3+({e2})*x^2-{p**3}*({a1})*x+{p**6}')
        irr=bool(pari.polisirreducible(P)); wb=all(abs(abs(complex(r))-p**1.5)<1e-8*p**1.5 for r in pari.polroots(P))
        R=pari(f'polresultant(subst({P},x,x*t),{P},x)')
        cyc=[f for f in pari.factor(R)[0] if pari.poliscyclo(f)]
        ok&= irr and wb and len(cyc)==1
        fl.append(pari.polredabs(P))
    noniso=all(not pari.nfisisom(a,b) for a,b in itertools.combinations(fl,2))
    print('  ',X,'rows',len(fl),'irr/Weil/no-cyclo all:',ok,' pairwise non-isomorphic:',noniso)
