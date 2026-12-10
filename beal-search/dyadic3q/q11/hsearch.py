# search effective divisors on x^3+y^11=2 by y-polynomial h (deg d): need Res(h, y^11-2)*a^22 = cube, then x with x^3 = 2-y^11 mod h
import cypari2, itertools, sys
g=cypari2.Pari(); g.allocatemem(2*10**9)
d=int(sys.argv[1]); B=int(sys.argv[2]); part=int(sys.argv[3]); NPART=int(sys.argv[4]); A=int(sys.argv[5]) if len(sys.argv)>5 else 1
g('f=y^11-2;')
cnt=0; hits=0
for a in range(1,A+1):
 for co in itertools.product(range(-B,B+1),repeat=d):
  cnt+=1
  if cnt%NPART!=part: continue
  h=g('Pol(%s,y)'%str([a]+list(co)))
  R=g.polresultant(h,g('f'))*a**22
  if R==0: continue
  if not g.ispower(R,3): continue
  if not g.polisirreducible(h): continue
  nf=g.nfinit(g('%s/%d'%(h,a)) if a==1 else g.polredbest(h))
  hp=nf.nf_get_pol() if False else None
  # cube root of 2-y^11 in Q[y]/h
  r=g('my(P=%s, K=nfinit(P)); nfroots(K, x^3-lift(Mod(2-y^11,P)))'%( 'subst(%s,y,y)'%h if a==1 else 'polredabs(%s)'%h)) if a==1 else None
  if a!=1:
    r=g('my(P=%s, Q=polredabs(P,1), K=nfinit(Q[1]), c=subst(lift(Mod(2-y^11,P)),y,lift(Q[2]))); nfroots(K, x^3-lift(Mod(c,Q[1])))'%h)
  if r is not None and len(r)>0:
    hits+=1; print('DIVISOR', h, r[0], flush=True)
print('done d=%d B=%d part=%d cnt=%d hits=%d'%(d,B,part,cnt,hits), flush=True)
