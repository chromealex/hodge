import sys, itertools, cypari2
from sieve_pp import *
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
q=int(sys.argv[1]); LMAX=int(sys.argv[2])
pari('F=bnfinit(x^%d-2,1); FU=apply(u->lift(nfbasistoalg(F,u)), F.fu);'%q)
rk=int(pari('#FU'))
fu=[[int(pari('polcoef(FU[%d],%d)'%(i+1,j))) for j in range(q)] for i in range(rk)]
S=[s for s in range(1,3*q) if s%3 and s%q]
labels=list(itertools.product(range(q),*[range(3)]*rk))
alive={s:set(labels) for s in S}
# --- modulus 9, joint
M=9
C9=powers_set(q,M,3,3)            # cubes in Z[phi]/9  (3^q reps)
P9=powers_set(3,M,q,9)            # q-th powers in Z[theta]/9 (all 729)
eps=[(-1)%M,1,0]
epsp=[ppow(eps,e,3,M) for e in range(q)]
Up={}
for a in itertools.product(range(3),repeat=rk):
    u=[1]+[0]*(q-1)
    for ui,ai in zip(fu,a): u=pmul(u,ppow([c%M for c in ui],ai,q,M),q,M)
    Up[a]=u
# membership: z in unit*Set  <=> exists w in Set with z == unit*w ; precompute unit*Set sets
def unitorder(n,M):
    p=3 if M==9 else q
    fac=pari('factormod(x^%d-2,%d)'%(n,p)); o=1
    for i in range(int(pari('#%s[,1]'%fac))):
        d=int(pari('poldegree(%s[%d,1])'%(fac,i+1))); m=int(pari('%s[%d,2]'%(fac,i+1)))
        o*=(p**d-1)*p**(d*(m-1))
    return o*(M//p)**n
N3=unitorder(3,M); Nq=unitorder(q,M)
epsinv=[ppow(epsp[e],N3-1,3,M) for e in range(q)]
Uinv={a:ppow(Up[a],Nq-1,q,M) for a in Up}
for a in Up: assert pmul(Up[a],Uinv[a],q,M)==[1]+[0]*(q-1)
class Mem:
    def __init__(s,inv,Set,n): s.inv,s.S,s.n=inv,Set,n
    def __contains__(s,z): return tuple(pmul(s.inv,list(z),s.n,M)) in s.S
eP={e:Mem(epsinv[e],P9,3) for e in range(q)}
uC={a:Mem(Uinv[a],C9,q) for a in Up}
for s in S:
    pairs=[(x,y) for x in range(M) for y in range(M) if (x**3+y**q-2**s)%M==0]
    new=set()
    for lab in alive[s]:
        e=lab[0]; a=lab[1:]
        for x,y in pairs:
            zx=tpow(3,s,M); zx[0]=(zx[0]-x)%M
            zy=tpow(q,s,M); zy[0]=(zy[0]-y)%M
            if tuple(zx) in eP[e] and tuple(zy) in uC[a]:
                new.add(lab); break
    alive[s]=new
print('after 9:', {s:len(v) for s,v in alive.items()}, flush=True)
# --- modulus q^2, x side only
M=q*q
Pq=powers_set(3,M,q,q)
eps=[(-1)%M,1,0]
eP={e:{tuple(pmul(ppow(eps,e,3,M),list(w),3,M)) for w in Pq} for e in range(q)}
for s in S:
    xs=[x for x in range(M) if any((x**3+pow(y,q,M)-2**s)%M==0 for y in range(M))]
    okE=set()
    for e in range(q):
        for x in xs:
            zx=tpow(3,s,M); zx[0]=(zx[0]-x)%M
            if tuple(zx) in eP[e]: okE.add(e); break
    alive[s]={lab for lab in alive[s] if lab[0] in okE}
print('after q^2:', {s:len(v) for s,v in alive.items()}, flush=True)
import pickle; pickle.dump(alive, open('alive_q%d.pkl'%q,'wb'))
