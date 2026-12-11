# Reviewer check of D3-1 step 4: conductor exponents of y^2=x^3-3dAZx+tau*d(dZ^3+A^3), d=3^s,
# for coprime A,Z with 3 not dividing A, via PARI's Tate algorithm (ellglobalred), random large samples
# plus all residue classes mod 3^5 lifted by random multiples of 3^5. Also 2-exponent by parity of B=dZ^3-A^3 (not 11th power,
# we only test local exponents which depend on A,Z through congruences).
import cypari2, random
pari=cypari2.Pari()
random.seed(7)
def f3(A,Z,s,tau):
    d=3**s; a4=-3*d*A*Z; a6=tau*d*(d*Z**3+A**3)
    if d*Z**3-A**3==0: return None
    E=pari.ellinit([a4,a6]); N=pari.ellglobalred(E)[0]
    return int(pari.valuation(N,3)), int(pari.valuation(N,2))
bad=0; cnt=0; ex3=set()
for s in (1,2):
  for tau in (1,-1):
    for A0 in range(243):
      if A0%3==0: continue
      for Z0 in range(0,243,1):
        A=A0+243*random.randint(-10**6,10**6); Z=Z0+243*random.randint(-10**6,10**6)
        if Z==0 or pari.gcd(A,Z)!=1: continue
        r=f3(A,Z,s,tau)
        if r is None: continue
        cnt+=1; ex3.add(r[0])
        if r[0]!=5: bad+=1
print("tested",cnt,"curves; exponents at 3 seen:",ex3,"; exceptions:",bad)
# exponent at 2: B even -> 1 (any tau); B odd -> 4 for some tau
from collections import Counter
c_even=Counter(); c_odd=Counter()
for _ in range(20000):
    s=random.choice((1,2)); A=random.randint(-10**8,10**8); Z=random.randint(-10**8,10**8)
    if A%3==0 or Z==0 or pari.gcd(A,Z)!=1: continue
    d=3**s; Bp=(d*Z**3-A**3)%2
    e=[f3(A,Z,s,t)[1] for t in (1,-1)]
    if Bp==0: c_even[tuple(e)]+=1
    else: c_odd[min(e)]+=1
print("B even: (v2 N for tau=+1,-1) counts", dict(c_even)); print("B odd: min over tau of v2 N counts", dict(c_odd))
