import cypari2, sys
pari=cypari2.Pari(); pari.allocatemem(10**9)
n=int(sys.argv[1]); R=int(sys.argv[2])
for u in range(-R,R+1):
  for v in range(-R,R+1):
    P=pari('Y^2+%d*Y+%d'%(u,v))
    if not pari.polisirreducible(P): continue
    nf=pari.nfinit(pari('subst(%s,Y,y)'%P))
    c=pari('lift(Mod(2-y^%d, %s))'%(n, pari('subst(%s,Y,y)'%P)))
    r=pari.nfroots(nf, pari('x^3-(%s)'%c))
    if len(r)>0: print('quadratic point: y root of',P,' x=',r[0], flush=True)
