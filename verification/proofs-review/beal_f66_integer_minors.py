# Independent check of Beal F66: integer leading matrix, gcd of maximal minors via Smith form (PARI).
import cypari2
from math import comb
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def gbin(x,s):  # generalized binomial binom(x,s), integer x, s>=0
    num=1
    for i in range(s): num*= (x-i)
    from math import factorial
    return num//factorial(s)
for v in [(0,1),(2,1),(0,-1),(-2,1)]:
    V=set()
    for y1 in range(9):
        for y2 in range(9-y1):
            for x in range(-40,41):
                if 0<=4*x+v[0]*y1+v[1]*y2<8: V.add((x,y1,y2))
    S=sorted(V|{(x+1,a,b) for (x,a,b) in V})
    polyidx=[(s,i,j) for s in range(3) for i in range(6) for j in range(6) if 2*s+i+j<6]
    A=lambda s,i,j,col: gbin(col[0],s)*comb(col[1],i)*comb(col[2],j)
    rows=[[A(s,i,j,c) for c in S] for (s,i,j) in polyidx]
    for b in range(3):
        for c in range(3-b):
            g=6-b-c; row=[0]*len(S)
            for s in range(4):
                for i in range(7):
                    j=g-2*s-i
                    if j<0: continue
                    coef=comb(b+i,b)*comb(c+j,c)
                    for k,col in enumerate(S): row[k]+=coef*A(s,b+i,c+j,col)
            rows.append(row)
    M=pari.matrix(len(rows),len(S),[e for r in rows for e in r])
    snf=pari.matsnf(pari.mattranspose(M))
    nz=[int(d) for d in snf if int(d)!=0]
    from functools import reduce
    prod=reduce(lambda a,b:a*b,nz,1)
    print(v,'cols',len(S),'rows',len(rows),'rank',len(nz),'gcd maximal minors',prod, pari.factor(prod) if prod>1 else '')
