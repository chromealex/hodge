# Companion to fhg9_lb_hecke_own_check.py: scan ALL 24 infinity types n_e e+n_h h+n_g g+n_c c with
# (n_e,n_h,n_g,n_c) a permutation of (3,2,1,0) and all F-valued eps mod 6; match Dwork unit root mod p.
import cypari2, itertools
from math import gcd
from sympy import primerange
pari=cypari2.Pari(); pari.allocatemem(10**9)
pari('K=bnfinit(y^4-y^2+1,1); B=idealstar(K,6,2); U=concat([K.tu[2]],K.fu)')
pari('sg(a,k)=Mod(subst(lift(nfbasistoalg(K,a)),y,y^k),K.pol)')
cyc=[int(x) for x in pari('B.cyc')]; nU=int(pari('#U'))
def unitroot(p):
    a,b,c=9,3,27; u=[1,b%p]
    for n in range(1,p-1): u.append(((a*n*n+a*n+b)*u[n]-c*n*n*u[n-1])*pow((n+1)**2,-1,p)%p)
    z=pow(432,-1,p); s=0; C=1; zn=1
    for n in range((p+1)//2):
        if n: C=C*(2*n)*(2*n-1)*pow(n*n,-1,p)%p
        s=(s+C*C*u[2*n]*zn)%p; zn=zn*z%p
    return s
P=[p for p in primerange(13,700) if p%12==1]; UR={p:unitroot(p) for p in P}
G={}
for p in P:
    pari(f'D=idealprimedec(K,{p})'); G[p]=[pari(f'bnfisprincipal(K,D[{j}])[2]') for j in range(1,5)]
ranges=[[m for m in range(12) if cyc[j]%(12//gcd(12,m))==0] for j in range(3)]
hits=[]
for n in itertools.permutations((3,2,1,0)):   # exponents on e(y->y), h(y->y^7), g(y->y^5), c(y->y^11)
    pari(f'phi(a)=sg(a,1)^{n[0]}*sg(a,7)^{n[1]}*sg(a,5)^{n[2]}*sg(a,11)^{n[3]}')
    pari('chiv(a,m)=my(L=ideallog(K,a,B)); Mod(y,K.pol)^(sum(j=1,#m,m[j]*L[j]))*phi(a)')
    for m in itertools.product(*ranges):
        if any(pari(f'lift(chiv(nfalgtobasis(K,U[{j}]),{list(m)}))!=1') for j in range(1,nU+1)): continue
        ok=True
        for p in P:
            t=pari('lift('+'+'.join(f'chiv({a},{list(m)})' for a in G[p])+')')
            if int(pari(f'poldegree({t})'))>0 or (int(t)-UR[p])%p: ok=False;break
        if ok: hits.append((n,m))
print('primes',len(P),'hits (infinity type (e,h,g,c), eps):',hits)
