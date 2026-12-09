import cypari2, itertools, sys
pari=cypari2.Pari()
n=int(sys.argv[1]); A=int(sys.argv[2]); B=int(sys.argv[3])
seen=set()
for a in range(-A,A+1):
  for b,c,d in itertools.product(range(-B,B+1),repeat=3):
    F=pari('y^%d+(%d*y^3+%d*y^2+%d*y+%d)^3-2'%(n,a,b,c,d))
    if F==0 or pari.subst(F,'y',1)==0: continue
    fa=pari.factor(F)[0]
    if len(fa)>1:
        key=tuple(sorted(str(f) for f in fa))
        if key in seen: continue
        seen.add(key); print((a,b,c,d),[str(f) for f in fa],flush=True)
