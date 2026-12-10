import cypari2, itertools, sys
g=cypari2.Pari(); g.allocatemem(10**9)
n=int(sys.argv[1]); B=int(sys.argv[2]); den=int(sys.argv[3]); part=int(sys.argv[4]); np_=int(sys.argv[5])
seen=set(); cnt=0
for co in itertools.product(range(-B,B+1),repeat=5):
  cnt+=1
  if cnt%np_!=part: continue
  F=g('%d^3*(y^%d-2)+(%d*y^4+%d*y^3+%d*y^2+%d*y+%d)^3'%(den,n)+'' if False else '%d^3*(y^%d-2)+(%d*y^4+%d*y^3+%d*y^2+%d*y+%d)^3'%((den,n)+co))
  if F==0: continue
  fa=g.factor(F)[0]
  if len(fa)>1:
    degs=sorted(int(g.poldegree(f)) for f in fa)
    if degs==[1, max(degs)] and g.subst(F,'y',1)==0: continue
    key=tuple(sorted(str(f) for f in fa))
    if key in seen: continue
    seen.add(key); print(co,den,degs,[str(f) for f in fa],flush=True)
print('done',flush=True)
