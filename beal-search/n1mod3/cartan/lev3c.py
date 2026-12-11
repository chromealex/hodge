import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(10**9)
c=collections.defaultdict(set)
for j in range(1,20):
  n=3*j+1
  for x in range(-1457,1458,2):
    if x%3==0: continue
    E=pari.ellinit([3*x,0,2**n,0,0]); T=pari.elltwist(E,-3)
    c[(x%3,n%6)].add((int(pari.elllocalred(E,3)[0]),int(pari.elllocalred(T,3)[0]),int(pari.elllocalred(T,2)[0])))
for k in sorted(c): print(k,c[k])
mf=pari.mfinit([162,2],0); print('162 newforms', [[int(a) for a in pari.mfcoefs(f,13)][1:] for f in pari.mfeigenbasis(mf)])
