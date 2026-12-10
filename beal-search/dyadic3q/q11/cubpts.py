import cypari2, sys, itertools
g=cypari2.Pari(); g.allocatemem(2*10**9)
n=int(sys.argv[1]); R=int(sys.argv[2]); lo=int(sys.argv[3]); hi=int(sys.argv[4])
g('chk(P)= my(nf=nfinit(P), c=lift(Mod(2-y^%d,P))); #nfroots(nf, x^3-c)' % n)
for a in range(lo,hi):
  for b,c in itertools.product(range(-R,R+1),repeat=2):
    P=g('y^3+%d*y^2+%d*y+%d'%(a,b,c))
    if not g.polisirreducible(P): continue
    if int(g('chk(%s)'%P))>0: print('cubic point: y root of',P,flush=True)
print('done',lo,hi,flush=True)
