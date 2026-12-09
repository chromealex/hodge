# Independent check of F65 sec.1-2: actual matrix (poly rows + correction rows z^x w^y binom), 7-adic val of gcd of maximal minors.
import cypari2, sys
from math import comb, factorial
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
def gbin(x,s):
    num=1
    for i in range(s): num*=(x-i)
    return num//factorial(s)
L=int(sys.argv[1]); k=int(sys.argv[2]); tt,u1,u2=map(int,sys.argv[3:6])
Q=L**k
z=1+tt*Q**2+L**(2*k+1)*3   # higher digits arbitrary
w1=1+u1*Q+L**(k+1)*5; w2=1+u2*Q+L**(k+1)*2
for v in [(0,1),(2,1),(0,-1),(-2,1)]:
    V=set()
    for y1 in range(9):
        for y2 in range(9-y1):
            for x in range(-40,41):
                if 0<=4*x+v[0]*y1+v[1]*y2<8: V.add((x,y1,y2))
    S=sorted(V|{(x+1,a,b) for (x,a,b) in V})
    xmin=min(c[0] for c in S)
    rows=[[gbin(c[0],s)*comb(c[1],i)*comb(c[2],j)*z**(c[0]-xmin) for c in S] for s in range(3) for i in range(6) for j in range(6) if 2*s+i+j<6]
    for b in range(3):
        for cc in range(3-b):
            rows.append([z**(c[0]-xmin)*z**(c[0]-xmin)//z**(c[0]-xmin)*0 + z**(c[0]-xmin)* (z**(c[0]-xmin)) // (z**(c[0]-xmin)) * w1**c[1]*w2**c[2]*comb(c[1],b)*comb(c[2],cc) for c in S])
    # poly rows were multiplied by column unit z^(x-xmin); correction rows: z^x * column unit z^(-xmin)... make consistent:
    # columns scaled by z^(-xmin)*z^(x-xmin)?? -> rebuild cleanly below
    rows=[[gbin(c[0],s)*comb(c[1],i)*comb(c[2],j) for c in S] for s in range(3) for i in range(6) for j in range(6) if 2*s+i+j<6]
    corr=[[z**(c[0]-xmin)*w1**c[1]*w2**c[2]*comb(c[1],b)*comb(c[2],cc) for c in S] for b in range(3) for cc in range(3-b)]
    # correction row = z^xmin * (z^x...) : common unit scalar z^xmin dropped (L-adic unit).
    M=pari.matrix(40,len(S),[e for r in rows+corr for e in r])
    snf=pari.matsnf(pari.mattranspose(M))
    vals=sorted(int(pari.valuation(d,L)) for d in snf if int(d)!=0)
    print(v,'rank',len(vals),'L-adic Smith vals',vals,'sum',sum(vals))
