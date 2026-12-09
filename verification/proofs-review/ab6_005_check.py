# Independent check of AB6-005: C_{-1}: y^5=x(x^2-1) ~ y^10=u(u-1)^2, D: y^5=x(1-x)^3.
from math import gcd
from itertools import combinations
def chars(m,g): return sorted({tuple(k*x%m for x in g) for k in range(1,m) if all(k*x%m for x in g)})
def t10(a,m): return int(sum(a)==m)          # 1 -> (1,0)
def scale(u,a,m): return tuple(u*x%m for x in a)
def genus_ok(m,g,gen): assert len(chars(m,g))==2*gen
def run(m,cg,dg,gC,gD):
    genus_ok(m,cg,gC); genus_ok(m,dg,gD)
    U=[u for u in range(1,m) if gcd(u,m)==1]
    C=[(k,tuple(k*x%m for x in cg)) for k in range(1,m) if all(k*x%m for x in cg)]
    D=chars(m,dg)
    # Hodge numbers of C per Z/5 eigenspace
    eig={}
    for k,a in C: eig.setdefault(k%5,[]).append(a)
    sig={j:sum(t10(a,m) for a in v) for j,v in eig.items()}
    lines=[]
    for j,v in eig.items():
        assert len(v)==2
        for b1,b2 in combinations(D,2):
            ch=[tuple(-x%m for x in v[0]),tuple(-x%m for x in v[1]),b1,b2]
            if all(sum(t10(scale(u,a,m),m) for a in ch)==2 for u in U): lines.append(ch)
    ph=lambda a,b: all(t10(scale(u,a,m),m)+t10(scale(u,b,m),m)==1 for u in U)
    dec=[any(ph(*p) and ph(*q) for p,q in [((c[0],c[1]),(c[2],c[3])),((c[0],c[2]),(c[1],c[3])),((c[0],c[3]),(c[1],c[2]))]) for c in lines]
    # rational dimension = number of Hodge lines (each line's u-orbit stays inside the set)
    return sig,len(lines),sum(dec)
print('t=-1 F10', run(10,(1,2,7),(2,6,2),4,2))
print('t=zeta6 F15', run(15,(10,9,11),(3,9,3),4,2))
