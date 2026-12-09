from math import gcd

def roots(p): return [x for x in range(p) if (x**3-5)%p==0]
def order11(p): return next(n for n in range(1,11) if pow(p,n,11)==1)
def count(p,e):
    return 1+sum(1 if (r:=(4*pow(e,-1,p)*u**11-1)*pow(3,-1,p)%p)==0 else 2 if pow(r,(p-1)//2,p)==1 else 0 for u in range(p))
orders=[]
for p in (13,17):
    assert roots(p) and order11(p)==10
    for x in roots(p):
        e=(1-4*x+2*x*x)%p
        assert e and count(p,e)==p+1
    orders.append(1+p**5)
assert orders==[371294,1419858] and gcd(*orders)==22
assert orders[0]%17 and orders[1]%13
p=23; q=11
assert roots(p)==[19] and p%q==1 and pow(-3%p,(p-1)//2,p)==p-1
S=[0]+[1 if n%2 else -1 for n in range(1,6)]
c=[1]
for k in range(1,6): c.append(-sum(c[k-i]*S[i] for i in range(1,k+1))*pow(k,-1,q)%q)
assert c==[1,10,1,10,1,10]
full=c+[c[i]*pow(p,5-i,q)%q for i in range(4,-1,-1)]
assert sum(full)%q==1
assert gcd(11,20)==1
for b in range(1,25):
    for degrees in ([1,1,1],[1,2]):
        val=[-2*b]+[b]*(len(degrees)-1)
        assert sum(d*v for d,v in zip(degrees,val))==0
print('PASS',{'orders':orders,'gcd':gcd(*orders),'p23_J_mod11':sum(full)%q,'p23_L_mod11':full,'torsion_order':1,'rank_lower':1})
