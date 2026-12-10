import cypari2, itertools, sys
g=cypari2.Pari(); g.allocatemem(10**9)
B=int(sys.argv[1]); seen=set()
for den in range(1,8):
 for co in itertools.product(range(-B,B+1),repeat=3):
  if g.gcd(g.gcd(den,co[0]),g.gcd(co[1],co[2]))!=1: continue
  F=g('%d^11*(x^3-2)+(%d*x^2+%d*x+%d)^11'%((den,)+co))
  if F==0: continue
  fa=g.factor(F)[0]
  if len(fa)>1:
    key=tuple(sorted(str(f) for f in fa))
    if key in seen: continue
    seen.add(key); print(den,co,[int(g.poldegree(f)) for f in fa],[str(f) for f in fa][:2],flush=True)
print('done')
