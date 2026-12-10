import sympy, json, sys
from fact import leg
pairs=[]
QPER=int(sys.argv[2]); PMAX=int(sys.argv[1]); QMAX=int(sys.argv[3])
for p in sympy.primerange(5,PMAX+1):
    if p==17: continue
    f=0; q=4*p+1
    while f<QPER and q<=QMAX:
        if sympy.isprime(q) and q!=17:
            N=q+1+sum(leg(x**3-1156*x,q) for x in range(q))
            if N%p: pairs.append([p,q]); f+=1
        q+=4*p
print(json.dumps(pairs))
