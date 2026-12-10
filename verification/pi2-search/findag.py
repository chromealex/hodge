import json
from math import comb as C
from fractions import Fraction as F
from seqs import load_ops, series
O=load_ops(); M={m['id']:m for m in json.load(open('inputs/meta.json'))}
AG={
 'A*alpha':(lambda n: C(2*n,n)*sum(C(n,i)**2*C(2*i,i)*C(2*n-2*i,n-i) for i in range(n+1)), F(-1,2**8),[5,26,40]),
 'B*eps':(lambda n: C(3*n,n)*sum(C(n,i)**2*C(2*i,n)**2 for i in range(n+1)), F(1,2**7*3**3),[46,399,1071]),
 'A*beta':(lambda n: C(2*n,n)*sum(C(2*i,i)**2*C(2*n-2*i,n-i)**2 for i in range(n+1)), F(1,2**10),[1,12,36]),
 'B*beta':(lambda n: F(C(3*n,n)*C(2*n,n),C(2*n,n))*sum(C(2*i,i)**2*C(2*n-2*i,n-i)**2 for i in range(n+1)), F(1,2**9),[-6,-15,25]),
 'A*theta':(lambda n: C(2*n,n)*sum(16**(n-i)*C(2*i,i)**3*C(2*n-2*i,n-i) for i in range(n+1)), F(-1,2**13),[1,7,18]),
 'A*delta':(lambda n: C(2*n,n)*sum((-1)**i*3**(n-3*i)*F(C(3*i,i)*C(2*i,i))*C(n,3*i)*C(n+i,i) for i in range(n//3+1)), F(-1,3**6),[68,416,803]),
}
# B*beta per AG: (3n)!/n!^3 * sum -> a_n = (3n)!/n!^3/C(2n,n)?? keep as listed
for name,(f,z,v) in AG.items():
    t=[f(n) for n in range(6)]
    found=[]
    for o in O:
        a=series(o['operator'],6)
        if a[1]==0 or t[1]==0: continue
        s=t[1]/a[1]
        if all(a[n]*s**n==t[n] for n in range(6)):
            found.append((o['new_number'],o['aesz'],s, (z*s), M.get(o['new_number'],{}).get('r')))
    print(name, t[:4], found)
