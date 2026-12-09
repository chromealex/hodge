import cypari2
pari=cypari2.Pari()
R=range(-40,41)
for a in R:
  for b in R:
    for c in R:
      F=pari('y^7+(%d*y^2+%d*y+%d)^3-2'%(a,b,c))
      if F==0: continue
      if pari.subst(F,'y',1)==0: continue
      fa=pari.factor(F)[0]
      if len(fa)>1:
        print((a,b,c), [str(f) for f in fa], flush=True)
