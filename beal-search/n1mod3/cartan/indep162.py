# Independent re-check of the joint (3,3,q)+(q,q,3) sieve, n=3j+1 (non-split Cartan wall). Written from scratch.
import cypari2, math, sys
pari=cypari2.Pari(); pari.allocatemem(10**9)
LMAX=int(sys.argv[1]) if len(sys.argv)>1 else 150
mf=pari.mfinit([162,2],0); forms=pari.mfeigenbasis(mf)
co54=[[int(c) for c in pari.mfcoefs(f,LMAX)] for f in forms]
ECM=pari.ellinit([0,0,0,-1080,-13662])
def tr(a,l):
    try: E=pari.ellinit(a)
    except Exception: return None
    if int(E[11])%l==0: return None
    return int(pari.ellap(E,l))
primes=[l for l in range(5,LMAX+1) if pari.isprime(l)]
G=0
for k,c54 in enumerate(co54):
  Gk=0
  for l in primes:
    acm=int(pari.ellap(ECM,l)); a54=c54[l]
    W=sorted({pow(2,e,l) for e in range(l)})
    B=l
    for w in W:
      for x in range(l):
        a1=tr([0,0,0,-6*w*x,2*(2*w**3+x**3)],l)
        a2=tr([3*x,0,2*w**3,0,0],l)
        if (x**3-2*w**3)%l==0:   # l | y: both multiplicative
          assert a1 is None and a2 is None
          t1=(l+1)**2-acm**2; t2=(l+1)**2-a54**2
        else:
          assert a1 is not None and a2 is not None
          t1=a1-acm; t2=a2-a54
        B*=math.gcd(t1,t2) if (t1,t2)!=(0,0) else 0
    Gk=math.gcd(Gk,B)
  print('form162 #%d: gcd_l B_l ='%k, pari.factor(Gk) if Gk else 0)
