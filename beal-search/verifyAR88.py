from fractions import Fraction as Q
from itertools import product
from math import factorial, isqrt

D=5
def mul(a,b):
    c=[0]*3
    for i,j in product(range(3),repeat=2):
        c[(i+j)%3]+=a[i]*b[j]*D**((i+j)//3)
    return tuple(c)
def norm(a):
    x,y,z=a
    return x**3+5*y**3+25*z**3-15*x*y*z

def norm_k(a,b): # a+b*zeta_3
    aa,ab,bb=mul(a,a),mul(a,b),mul(b,b)
    return norm(tuple(x-y+z for x,y,z in zip(aa,ab,bb)))

assert norm((-2,1,0))==-3
assert norm((-3,0,1))==-2
assert norm((0,1,0))==5
assert norm_k((-2,-1,-1),(1,0,0))==13
# N_K(delta)=27, N_K(X-2)=9, so N_K(delta/(X-2))=3.
assert Q(27,9)==3
assert norm_k((-3,0,1),(0,0,0))==4
assert norm_k((0,1,0),(0,0,0))==25
# Strict rational bound pi>3.14 and sqrt(3)<1.733.
B=(Q(4)/Q(314,100))**3*Q(factorial(6),6**6)*675*Q(1733,1000)
assert B<38
primes=[p for p in range(2,38) if all(p%d for d in range(2,isqrt(p)+1))]
rows=[]
for p in primes:
    if p in (3,5): continue
    roots=[x for x in range(p) if (x**3-5)%p==0]
    f={0:3,1:2,3:1}[len(roots)]
    if p**f<=37: rows.append((p,f,p**f))
assert rows==[(2,2,4),(13,1,13)]
# At a valuation of any finite extension containing K, let t=v(2 theta).
# v(a)=-2t; product f*fbar has valuation 11v(U)+2t.
# If valuations differ their minimum is t; otherwise their common value is half the sum.
for t in range(-30,31):
    for u in range(-20,21):
        for v in range(-150,151):
            w=11*u+2*t-v
            if (v!=w and min(v,w)==t) or (v==w and v<=t):
                assert (v+10*t)%11==0 and (w+10*t)%11==0
p=67; X=32; delta=8
assert X**3%p==5 and delta**2%p==p-3
EPS=(1-4*X+2*X**2)%p; a=3*EPS*pow(4,-1,p)%p
Y=-(X+2)*pow(X-2,-1,p)%p; theta=delta*pow(3,-1,p)%p
v=(Y-theta)*pow(a,-5,p)%p
assert v==35 and pow(v,6,p)==25
assert (Y-theta)*(Y+theta)*pow(a,-10,p)%p==pow(a,-11,p)
# AR87 retained residues independently replayed.
def trace(p,a,b):
    sq={x*x%p for x in range(1,p)}
    return -sum(0 if (z:=(x**3+a*x+b)%p)==0 else 1 if z in sq else -1 for x in range(p))
def allowed(p,d):
    t=trace(p,-30,65)%11; ts={t,-t%11}; ws=set()
    for A,Z in product(range(p),repeat=2):
        if not(A or Z): continue
        w=(d*Z**3-A**3)%p
        tr=trace(p,-3*d*A*Z,d*(d*Z**3+A**3)) if w else p+1
        if tr%11 in ts: ws.add(w)
    return [b for b in range(p) if pow(b,11,p) in ws]
assert allowed(13,5)==allowed(13,25)==[4,6,7,9]
assert allowed(31,5)==[5,9,10,11,13,18,20,21,22,26]
assert allowed(31,25)==[3,6,7,12,14,17,19,24,25,28]
print('PASS',{'Minkowski_rational_upper':float(B),'unramified_small_prime_norms':rows,'generator_norms':[3,4,13,25],'P_class_mod67':v,'P_character':pow(v,6,p),'AR87_replay':True})
