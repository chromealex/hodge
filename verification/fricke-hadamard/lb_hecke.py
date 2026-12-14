"""L*B at z*=1/432: Euler factors of V vs Ind_{F}^{Q} chi, F=Q(zeta12)=Q[y]/(y^4-y^2+1),
chi((pi)) = eps(pi) * pi^3 * h(pi)^2 * g(pi)   (h fixes sqrt-3, g fixes i), eps: (O/6)^* -> mu_12.
eps fitted on the operator-Frobenius Euler factors p<=71 (lb_euler_9002_432.txt): unique solution mod 6.
Here: compare predicted traces with the Hasse-polynomial traces (desc.py) for p < PMAX."""
import sys, cypari2
from desc import run
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('K=bnfinit(y^4-y^2+1,1); G=nfgaloisconj(K); h=G[1];g=G[4]; B=idealstar(K,6,2)')
pari('phi(a)=my(A=nfbasistoalg(K,a));A^3*Mod(subst(lift(A),y,h),K.pol)^2*Mod(subst(lift(A),y,g),K.pol)')
KK=[3,2,0]  # eps on generators of (O/6)^*, exponent of zeta12 = y
pari(f'eps(a)=my(L=ideallog(K,a,B)); Mod(y,K.pol)^(({KK[0]})*L[1]+({KK[1]})*L[2]+({KK[2]})*L[3])')
def chi_trace(p):
    pari(f'D=idealprimedec(K,{p})'); tr=0
    for j in range(1,int(pari('#D'))+1):
        if int(pari(f'D[{j}].f'))!=1: return 0
        pari(f'pi=bnfisprincipal(K,D[{j}])[2]')
        tr+=int(pari('trace(eps(pi)*phi(pi))'))//4   # chi value is rational? no: take sum below
    return None
def chi_vals(p):
    pari(f'D=idealprimedec(K,{p})')
    out=[]
    for j in range(1,int(pari('#D'))+1):
        pari(f'pi=bnfisprincipal(K,D[{j}])[2]; v=eps(pi)*phi(pi)')
        out.append((int(pari(f'D[{j}].f')), pari('v')))
    return out
PMAX=int(sys.argv[1]) if len(sys.argv)>1 else 300
res=run('B',PMAX,verbose=False)
bad=0; n=0
for p,cands,good in res:
    if p in (2,3): continue
    vals=chi_vals(p)
    if all(f==1 for f,_ in vals):
        pred=int(pari('lift(' + '+'.join(str(v) for _,v in vals) + ')'))
    else: pred=0
    ok = len(cands)==1 and cands[0]==pred
    n+=1; bad+= (not ok)
    if not ok or p%12==1: print(p, p%12, 'desc',cands,'chi',pred, 'OK' if ok else 'MISMATCH')
print('primes',n,'mismatches',bad)
