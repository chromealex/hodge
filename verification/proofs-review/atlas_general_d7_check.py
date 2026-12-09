import itertools, numpy as np, sys
d=int(sys.argv[1]); n=6; mid=(n//2)*d   # middle type: sum = (n/2)*d  (fourfold, n=6 -> 3d)
A=[a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0]
mids=[a for a in A if sum(a)==mid]
def span(gens):
    L={tuple([0]*n)}; 
    frontier=list(L)
    while frontier:
        new=[]
        for x in frontier:
            for g in gens:
                y=tuple((xi+gi)%d for xi,gi in zip(x,g))
                if y not in L: L.add(y); new.append(y)
        frontier=new
    return L
def P(L):
    Ls=list(L); out=[]
    for a in mids:
        ok=True
        for l in Ls:
            b=tuple((ai+li)%d for ai,li in zip(a,l))
            if 0 in b: continue
            if sum(b)!=mid: ok=False;break
        if ok: out.append(a)
    return out
mon=[m for m in itertools.product(range(d-1),repeat=n) if sum(m)==d]
def T1(Pl): return [m for m in mon if all(any(a[i]+m[i]>=d for i in range(n)) for a in Pl)]
gens=[]
for (i,j) in [(0,1),(2,3),(4,5)]:
    for k in range(2,d-1):
        m=[0]*n; m[i]=k; m[j]=d-k; gens.append(tuple(m))
L=span(gens); Pl=P(L); print("d",d,"|L|",len(L),"|P(L)|",len(Pl))
T=T1(Pl); print("|T1|",len(T), "T1 subset of gens-span:", all(t in L for t in T), "extra:",[t for t in T if t not in L][:5])
L2=span(T); print("|c(L)|",len(L2),"|P(c(L))|",len(P(L2)))
from math import gcd
units=[u for u in range(1,d) if gcd(u,d)==1]
def Pgal(L):
    Q=set(P(L)); return [a for a in Q if all(tuple(u*x%d for x in a) in Q for u in units)]
m=tuple([2,d-2,0,0,0,0]); L1=span([m]); P1=Pgal(L1); T=T1(P1)
print("single monomial",m,"|L|",len(L1),"|Pgal|",len(P1),"|T1|",len(T),T)
L2=span(T); print("closed:",L2==L1 or set(L2)==set(L1),"|Pgal(c)|",len(Pgal(L2)))
Pg=Pgal(L); Tg=T1(Pg); print("pairs-L: |Pgal|",len(Pg),"|T1|",len(Tg),"outside L:",[t for t in Tg if t not in L][:4])
print("sample Pgal:",Pg[:5])
