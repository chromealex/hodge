# Independent checks of FHG-10 (Livne over F=Q(zeta12) for L*B at z*=1/432).  Own code; reads only tr_*.txt data.
import cypari2, glob, itertools, sys
from sympy import primerange, Matrix
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
D='/home/user/hodge/verification/fricke-hadamard/livne/'
pari('K=bnfinit(y^4-y^2+1,1)')
# ---------- (1) Kummer: O_S^*/squares, S={2,3}, own generators via bnfsunit; Frobenius classes of degree-1 primes p=1 mod 12
pari('S=concat(idealprimedec(K,2),idealprimedec(K,3)); SU=bnfsunit(K,S)')
print('#S', pari('#S'), 'h', pari('K.no'), 'tu', pari('K.tu[1]'), '#fu', pari('#K.fu'), '#S-units', pari('#SU[1]'))
gens=['K.tu[2]']+[f'K.fu[{i}]' for i in range(1,int(pari('#K.fu'))+1)]+[f'SU[1][{i}]' for i in range(1,int(pari('#SU[1]'))+1)]
# check independence mod squares: no nontrivial product is a square in K
ind=True
for ex in itertools.product([0,1],repeat=len(gens)):
    if not any(ex): continue
    el='*'.join(f'({g})^{e}' for g,e in zip(gens,ex) if e)
    if int(pari(f'#nfroots(K, x^2-nfbasistoalg(K,{el}))'))>0: ind=False
print('generators independent mod squares:',ind,' rank',len(gens))
def leg(p,P,g):
    v=pari(f'my(pr=nfmodprinit(K,{P})); nfmodpr(K,{g},pr)')
    m=int(pari(f'lift({v})')) if True else 0
    return 0 if pow(m%p,(p-1)//2,p)==1 else 1
primes=[13,37,61,73,97,193,313,337,409,433]
cls={}
for p in primes:
    for j in range(1,5):
        P=f'idealprimedec(K,{p})[{j}]'
        cls.setdefault(tuple(leg(p,P,g) for g in gens),[]).append((p,j))
nz=[v for v in cls if any(v)]
print('(1) classes hit by the 40 P:',len(cls),' nonzero:',len(nz),'of 15')
# non-cubic test (Livne/Dieulefait criterion): T non-cubic iff no nonzero homogeneous cubic vanishes on T;
# homogeneous cubics on F_2^4 = span of monomials x_i x_j x_k with i<=j<=k reduced (x^2=x): x_i, x_ix_j, x_ix_jx_k (deg<=3, no constant) restricted - compute rank
mons=[m for r in (1,2,3) for m in itertools.combinations(range(4),r)]
rows=[[int(all(v[i] for i in m)) for m in mons] for v in cls]
rk=Matrix(rows).rank(iszerofunc=lambda x: x%2==0) if False else None
# rank over F_2 by elimination
def rank2(R):
    R=[r[:] for r in R]; rk=0; ncol=len(R[0])
    for c in range(ncol):
        piv=next((i for i in range(rk,len(R)) if R[i][c]),None)
        if piv is None: continue
        R[rk],R[piv]=R[piv],R[rk]
        for i in range(len(R)):
            if i!=rk and R[i][c]: R[i]=[(a+b)%2 for a,b in zip(R[i],R[rk])]
        rk+=1
    return rk
print('    rank of evaluation of the',len(mons),'cubic-type monomials on T:',rank2(rows),'(non-cubic iff =',len(mons),')')
# ---------- (2) 2-division fields of E_B(+-sqrt3/9) over F, own Weierstrass model of the Hesse-type cubic
pari('F=nfinit(a^4-a^2+1); s3=2*a-a^3')   # a=zeta12: sqrt3 = 2a - a^3
for sg in (1,-1):
    pari(f'r0=Mod({sg}*s3/9,F.pol); k=(1-3*r0)/r0; E0=ellinit(ellfromeqn(x^2*y+x*y^2+1+k*x*y))')
    pari('d2=4*x^3+lift(E0.b2)*x^2+2*lift(E0.b4)*x+lift(E0.b6)')
    print('(2) r0=',sg,'sqrt3/9: degrees of 2-division factors over F:',pari('apply(z->poldegree(z),nffactor(F,d2)[,1]~)'))
# ---------- (3) torsion of coker(gamma-1) for tensor monodromy at s=0, oo, +-1/4, B-I1 points (Q stalks)
def J(n): return Matrix([[1,n],[0,1]])
from sympy.matrices.normalforms import smith_normal_form
from sympy import ZZ, eye, kronecker_product as kp
for name,A,Bm in [('s=0  (L I4 x B I1)',J(4),J(1)),('s=0 inv',J(4),J(1).inv()),('s=oo (L I4 x B I9)',J(4),J(9)),('s=oo inv',J(4),J(9).inv()),
                  ('s=+-1/4 (L I2 x smooth)',J(2),eye(2)),('B I1 point',eye(2),J(1))]:
    M=kp(A,Bm)-eye(4)
    snf=smith_normal_form(M,domain=ZZ)
    d=[snf[i,i] for i in range(4)]
    print('(3)',name,' SNF diag of gamma-1:',d)
# ---------- (4) a_p from tr files vs own Dwork unit root mod p (links trV model to the operator's holomorphic period)
def unitroot(p):
    a,b,c=9,3,27; u=[1,b%p]
    for n in range(1,p-1): u.append(((a*n*n+a*n+b)*u[n]-c*n*n*u[n-1])*pow((n+1)**2,-1,p)%p)
    z=pow(432,-1,p); s=0; C=1; zn=1
    for n in range((p+1)//2):
        if n: C=C*(2*n)*(2*n-1)*pow(n*n,-1,p)%p
        s=(s+C*C*u[2*n]*zn)%p; zn=zn*z%p
    return s
tr={}
for f in glob.glob(D+'tr_*.txt'):
    for l in open(f):
        a=l.split()
        if len(a)==4: tr[(int(a[0]),int(a[1]))]=int(a[3])
print('(4) a_p == unit root mod p:',[(p,(tr[(p,1)]-unitroot(p))%p==0) for p in primes])
# ---------- (5) own comparison of W^- (roots with v_P in {0,2}) with chi(cP)+chi(hP), own chi (eps=(3,2,0) refit in fhg9)
pari('B6=idealstar(K,6,2)')
pari('sg(a,k)=Mod(subst(lift(nfbasistoalg(K,a)),y,y^k),K.pol)')
pari('chiv(a)=my(L=ideallog(K,a,B6)); Mod(y,K.pol)^(3*L[1]+2*L[2])*sg(a,1)^3*sg(a,7)^2*sg(a,5)')
pari('chiP(P)=chiv(bnfisprincipal(K,P)[2])')
# Galois: y->y^k ; c: k=11 ; h (fixes sqrt-3=2y^2-1, i=y^3 -> -i): k=7 ; g (fixes i): k=5
pari('aut(k)=Mod(y^k,K.pol)')
ok=0; tot=0
for p in primes:
    a1=tr[(p,1)]; a2=tr[(p,2)]; e2=(a1*a1-a2)//2
    pari(f'Q=x^4-({a1})*x^3+({e2})*x^2-({a1})*{p}^3*x+{p}^6; R=nfroots(K,Q); DD=idealprimedec(K,{p})')
    assert int(pari('#R'))==4
    for j in range(1,5):
        pari(f'P=DD[{j}]; cP=nfgaloisapply(K,lift(aut(11)),P); hP=nfgaloisapply(K,lift(aut(7)),P)')
        vals=[int(pari(f'idealval(K,R[{k}],P)')) for k in range(1,5)]
        Wm=[k for k in range(1,5) if vals[k-1] in (0,2)]
        good = sorted(vals)==[0,1,2,3] and bool(pari(f'R[{Wm[0]}]+R[{Wm[1]}]==lift(chiP(cP)+chiP(hP))')) and bool(pari(f'R[{Wm[0]}]*R[{Wm[1]}]==lift(chiP(cP)*chiP(hP))'))
        ok+=good; tot+=1
print('(5) W^- = {chi(cP),chi(hP)} exactly:',ok,'of',tot)
