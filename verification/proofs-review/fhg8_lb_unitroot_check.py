# Independent check of FHG-8 (L*B at z*=1/432): ordinarity pattern of the unit root.
# Holomorphic period of L*B: F(z)=sum C(2n,n)^2 u_{B,2n} z^n, u_B Zagier block (9,3,27).
# Dwork: unit-root a_p == F_{<p}(z*) mod p. Full CM by Q(zeta12) with Hodge numbers (1,1,1,1)
# predicts: ordinary (nonzero mod p) iff p totally split in Q(zeta12), i.e. p == 1 mod 12.
# Control: z=1/500 (no CM expected) -> nonzero for most p.
from sympy import primerange
def ublock(a,b,c,N,p):
    u=[1,b%p]
    for n in range(1,N-1):
        u.append(((a*n*n+a*n+b)*u[n]-c*n*n*u[n-1])*pow((n+1)**2,-1,p)%p)
    return u
def trunc(z_num,z_den,p):
    u=ublock(9,3,27,p,p); z=z_num*pow(z_den,-1,p)%p
    s=0; c=1; zn=1
    for n in range((p+1)//2):   # C(2n,n)=0 mod p for p/2<n<p
        if n>0: c=c*(2*n)*(2*n-1)*pow(n*n,-1,p)%p   
        s=(s+c*c*u[2*n]*zn)%p; zn=zn*z%p
    return s
bad=0; rows=[]
for p in primerange(5,1200):
    v=trunc(1,432,p); pred=(p%12==1)
    ok=((v!=0)==pred); bad+= (not ok); rows.append((p,v,pred,ok))
print("z*=1/432: primes",len(rows),"mismatches",bad)
print([r for r in rows if not r[3]][:10])
cnt=sum(1 for p in primerange(7,1200) if p%12!=1 and trunc(1,500,p)!=0)
print("control z=1/500: nonzero at p!=1 mod 12:",cnt,"of",sum(1 for p in primerange(7,1200) if p%12!=1))
