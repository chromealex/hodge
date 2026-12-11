import cypari2, random
pari=cypari2.Pari()
from collections import Counter
for D,p in ((2,2),(3,3),(5,5)):
  for s in (1,2):
    d=D**s; c=Counter()
    for _ in range(400):
        A=random.randrange(-10**6,10**6)
        while A%p==0 or A==0: A=random.randrange(-10**6,10**6)
        Z=p*random.randrange(1,10**5)*random.choice([1,-1])
        for tau in (1,-1):
            e=pari.ellinit([0,0,0,-3*d*A*Z,tau*d*(d*Z**3+A**3)])
            lr=pari.elllocalred(e,p)
            c[(tau,int(lr[0]))]+=1
    print("D",D,"s",s,"p",p,"(p|Z) tau,f:",dict(c))
