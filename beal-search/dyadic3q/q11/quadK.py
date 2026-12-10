import cypari2, sys
g=cypari2.Pari(); g.allocatemem(10**9)
n=int(sys.argv[1]); R=int(sys.argv[2])
for u in range(-R,R+1):
  for v in range(-R,R+1):
    P=g('Y^2+%d*Y+%d'%(u,v))
    if not g.polisirreducible(P): continue
    Py=g('subst(%s,Y,y)'%P); nf=g.nfinit(Py)
    c=g('lift(Mod(2-y^%d, %s))'%(n, Py))
    r=g.nfroots(nf, g('x^3-(%s)'%c))
    if len(r)>0: print('quadratic point: y root of',P,' x=',r, flush=True)
print('done',flush=True)
