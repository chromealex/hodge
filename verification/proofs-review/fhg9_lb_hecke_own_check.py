# Independent check of FHG-9: fit the finite part eps of chi (infinity type 3e+2h+g on F=Q(zeta12))
# from scratch over ALL characters of (O_F/6)^*, using only the Dwork unit root mod p
# (a_p == F_{<p/2}(z*) mod p, z*=1/432, L*B), not the branch's Euler factors/Hasse traces.
import cypari2, itertools
from sympy import primerange
pari=cypari2.Pari(); pari.allocatemem(10**9)
pari('K=bnfinit(y^4-y^2+1,1); B=idealstar(K,6,2); cyc=B.cyc')
# y=zeta12: i=y^3, sqrt-3=2y^2-1. h fixes sqrt-3: y->y^7 ; g fixes i: y->y^5
pari('sg(a,k)=Mod(subst(lift(nfbasistoalg(K,a)),y,y^k),K.pol)')
pari('phi(a)=my(A=nfbasistoalg(K,a)); A^3*sg(a,7)^2*sg(a,5)')
cyc=[int(x) for x in pari('cyc')]
pari('chiv(a,m)=my(L=ideallog(K,a,B)); Mod(y,K.pol)^(sum(j=1,#m,m[j]*L[j]))*phi(a)')
print('cyc (O/6)^*:',cyc)
def unitroot(p):
    a,b,c=9,3,27; u=[1,b%p]
    for n in range(1,p-1):
        u.append(((a*n*n+a*n+b)*u[n]-c*n*n*u[n-1])*pow((n+1)**2,-1,p)%p)
    z=pow(432,-1,p); s=0; C=1; zn=1
    for n in range((p+1)//2):
        if n: C=C*(2*n)*(2*n-1)*pow(n*n,-1,p)%p
        s=(s+C*C*u[2*n]*zn)%p; zn=zn*z%p
    return s
# units: torsion + fundamental
pari('U=concat([K.tu[2]],K.fu)')
nU=int(pari('#U'))
# eps(a)=zeta12^(sum k_j L_j * 12/cyc_j)
def eps_expr(k):
    return '+'.join(f'({k[j]})*L[{j+1}]' for j in range(len(cyc)))
cands=[]
from math import gcd
# eps(gen_j)=zeta12^m_j, order of zeta12^m must divide cyc_j (F-valued eps)
ranges=[[m for m in range(12) if cyc[j]%(12//gcd(12,m))==0] for j in range(len(cyc))]
for k in itertools.product(*ranges):
    e=eps_expr(k); ok=True
    for j in range(1,nU+1):
        v=pari(f'my(a=nfalgtobasis(K,U[{j}]),L=ideallog(K,a,B)); Mod(y,K.pol)^({e})*phi(a)')
        if pari(f'lift({v})!=1'): ok=False;break
    if ok: cands.append(k)
print('eps compatible with units:',len(cands))
P=[p for p in primerange(13,1500) if p%12==1]
gens={}
for p in P:
    pari(f'D=idealprimedec(K,{p})')
    gens[p]=[pari(f'bnfisprincipal(K,D[{j}])[2]') for j in range(1,5)]
UR={p:unitroot(p) for p in P}
surv=[]
for k in cands:
    e=eps_expr(k); good=True
    for p in P:
        tr=pari('0')
        for a in gens[p]:
            tr=pari(f'{tr}+chiv({a},{list(k)})')
        t=pari(f'lift({tr})')
        if int(pari(f'poldegree({t})'))>0: good=False;break
        if (int(t)-UR[p])%p: good=False;break
    if good: surv.append(k)
print('primes p=1 mod 12 used:',len(P),'(13..1499)')
print('surviving eps (eps(gen_j)=zeta12^m_j on idealstar(K,6,2) generators):',surv)
# diagnostics: ratio pred/unitroot mod p for each unit-compatible eps
for k in cands:
    e=eps_expr(k); rat=[]
    for p in P[:12]:
        tr=pari('0')
        for a in gens[p]:
            tr=pari(f'{tr}+chiv({a},{list(k)})')
        t=pari(f'lift({tr})')
        if int(pari(f'poldegree({t})'))>0: rat.append('irr'); continue
        r=int(t)*pow(UR[p],-1,p)%p; rat.append(r if r<p//2 else r-p)
    print(k,rat)
