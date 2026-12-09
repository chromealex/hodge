# Own check of MT2 (prime level) for 389a1: I_m * x_theta(m) == c * j_m * R_m (mod odd part of N=(m-1)/2), c constant.
import cypari2, sys
pari=cypari2.Pari(); pari.allocatemem(4*10**9); g=pari
g('E=ellinit([0,1,1,-2,0]); G=ellsaturation(E,ellrank(E)[4],100); [M,xp]=msfromell(E,1)')
print('gens',g('G'),'ellbsd/Sha check',g('ellanalyticrank(E)[1]'))
res=[]
for m in [int(x) for x in g('primes([7,700])')]:
    N=(m-1)//2
    oddN=N
    while oddN%2==0: oddN//=2
    if oddN==1 or 389%m==0: continue
    gg=int(g(f'znprimroot({m})'))
    # theta coefficients on (Z/m)^*/{+-1}: c_k for class of g^k
    lg={pow(gg,k,m):k for k in range(m-1)}
    c=[0]*N
    for a in range(1,m):
        val=g(f'mseval(M,xp,[oo,{a}/{m}])')
        c[lg[a]%N]+=int(val)
    s0=sum(c); s1=sum(k*c[k] for k in range(N))%N
    x2=sum((k*(k-1)//2)*c[k] for k in range(N))%N
    # kernel lattice of reduction A=E(Q) -> E(F_m)
    g(f'Em=ellinit(E,{m}); P1=G[1]*Mod(1,{m}); P2=G[2]*Mod(1,{m})')
    o1=int(g('ellorder(Em,P1)'))
    # smallest v>0 with v*P2 in <P1>, and u with u*P1 = -v*P2
    v0=None;u0=None
    for v in range(1,4*m):
        Q=g(f'ellmul(Em,P2,{v})')
        for u in range(o1):
            pass
        found=g(f'my(Q=ellneg(Em,ellmul(Em,P2,{v})),r=-1); for(u=0,{o1}-1, if(ellmul(Em,P1,u)==Q, r=u; break)); r')
        if int(found)>=0: v0=v;u0=int(found);break
    I=o1*v0; card=int(g('ellcard(Em)')); 
    if card%I: print('index issue',m); continue
    j=card//I
    # exact kernel points and tame height h=-b/a mod m (x=a/d^2,y=b/d^3)
    def h(k1,k2):
        Q=g(f'elladd(E,ellmul(E,G[1],{k1}),ellmul(E,G[2],{k2}))')
        x=Q[0]; y=Q[1]
        a=int(pari.numerator(x)); b=int(pari.numerator(y))
        return (-b*pow(a,-1,m))%m
    def L(k1,k2): return lg[h(k1,k2)]%N
    l1=L(o1,0); l2=L(u0,v0); l3=L(o1+u0,v0)
    R=(4*l1*l2-(l3-l1-l2)**2)%N
    lhs=(I*x2)%oddN; rhs=(j*R)%oddN
    res.append((m,oddN,s0,s1,lhs,rhs))
    print(m,'N',N,'theta in I^2:',s0==0 and s1==0,'I*x',lhs,'j*R',rhs,flush=True)
import math
# constant c with lhs == c*rhs mod oddN, consistency across m (where rhs invertible)
from functools import reduce
ratios=[]
for m,o,s0,s1,lhs,rhs in res:
    if math.gcd(rhs,o)==1: ratios.append((m,o,lhs*pow(rhs,-1,o)%o))
print('ratios lhs/rhs mod oddN:',ratios[:40])
