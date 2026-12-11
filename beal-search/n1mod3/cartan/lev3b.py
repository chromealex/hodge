import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(10**9)
c=collections.defaultdict(set)
for j in range(1,20):
  n=3*j+1
  for x in range(-1457,1458,2):
    E=pari.ellinit([3*x,0,2**n,0,0])
    c[(x%9,n%18)].add(int(pari.elllocalred(E,3)[0]))
for k in sorted(c): print(k,c[k])
