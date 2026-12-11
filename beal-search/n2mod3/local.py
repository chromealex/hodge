import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
# p=2: x odd mod 2^11, w=2^k (k=1..12)
M=2**11; c2=collections.Counter()
for k in range(1,13):
  for x in range(1,M,2):
    w=2**k*(1+M*7)  # perturb: w = 2^k * unit≡1 mod 2^11
    E=pari.ellinit([0,0,0,-12*w*x,4*(4*w**3+x**3)])
    c2[(min(k,12),x%4,int(pari.elllocalred(E,2)[0]))]+=1
print(sorted(c2.items()))
# p=3: x mod 3^6 any, w unit mod 3^6
M=3**6; c3=collections.Counter(); bad=[]
for w in range(1,M):
  if w%3==0: continue
  for x in range(0,M,1):
    E=pari.ellinit([0,0,0,-12*w*x,4*(4*w**3+x**3)])
    e=int(pari.elllocalred(E,3)[0]); c3[e]+=1
print(c3)
