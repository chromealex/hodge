from math import gcd

def trace(p,a,b):
    squares={x*x%p for x in range(1,p)}
    return -sum(0 if (v:=(x**3+a*x+b)%p)==0 else 1 if v in squares else -1 for x in range(p))

def allowed(p,d):
    t=trace(p,-30,65)%11
    traces={t,-t%11}
    ws=set()
    for A in range(p):
        for Z in range(p):
            if not (A or Z): continue
            w=(d*Z**3-A**3)%p
            if w:
                if trace(p,-3*d*A*Z,d*(d*Z**3+A**3))%11 in traces: ws.add(w)
            elif (p+1)%11 in traces: ws.add(0)
    return [b for b in range(p) if pow(b,11,p) in ws]

assert trace(13,-30,65)==-6 and trace(31,-30,65)==-9
for d in (5,25):
    assert allowed(13,d)==[4,6,7,9]
assert allowed(31,5)==[5,9,10,11,13,18,20,21,22,26]
assert allowed(31,25)==[3,6,7,12,14,17,19,24,25,28]
assert set(allowed(13,5)).isdisjoint({i**3%13 for i in range(13)})
for d in (5,25):
    assert set(allowed(31,d)).isdisjoint({i**3%31 for i in range(31)})

p=67; X=32; delta=8
assert X**3%p==5 and delta**2%p==p-3 and p%11==1
assert len([i for i in range(p) if i**3%p==5])==3
assert len([i for i in range(1,p) if pow(i,11,p)==1])==11
eps=(1-4*X+2*X**2)%p
a=3*eps*pow(4,-1,p)%p
Y=-(X+2)*pow(X-2,-1,p)%p
assert eps*(1+3*Y**2)*pow(4,-1,p)%p==1
th=delta*pow(3,-1,p)%p
v=(Y-th)*pow(pow(a,5,p),-1,p)%p
assert v==35 and pow(v,6,p)==25
assert ((Y-th)*(Y+th)*pow(a,-10,p))%p==pow(a,-11,p)
for p in (13,17):
    assert next(i for i in range(1,11) if pow(p,i,11)==1)==10
assert gcd(13**5+1,17**5+1)==22
s=[0]+[1 if n%2 else -1 for n in range(1,6)]
c=[1]
for k in range(1,6): c.append(-sum(c[k-i]*s[i] for i in range(1,k+1))*pow(k,-1,11)%11)
assert c==[1,10,1,10,1,10]
assert sum(c+c[-2::-1])%11==1
print('PASS',{'B_mod13':allowed(13,5),'B_mod31_s1':allowed(31,5),'B_mod31_s2':allowed(31,25),'phi_class_mod67':v,'eleventh_power_character':pow(v,6,67),'AR86_replay':True})
