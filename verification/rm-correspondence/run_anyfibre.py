import cypari2,sys,time
pari=cypari2.Pari(); pari.allocatemem(4*10**9); pari('default(realprecision,70)')
pari('read("anyfibre.gp")')
M=int(sys.argv[1])
pts={'5/3':'28*sqrt(19)/125','-(3/4)^6':'5*sqrt(193)/64','-1/80^3':'sqrt(1+1/512000)'}
for name,s in pts.items():
  for lab,scale in [('point','1'),('control','1013/1000')]:
    pari('X0=((s)->(s-1)/(s+1))(%s)*%s'%(s,scale)); t0=time.time(); out=set()
    for a in range(1,M+1):
      for b in range(1,M+1):
        for h in pari('common(X0,%d,%d,0.3137+0.2718*I,-1.21+0.33*I)'%(a,b)):
          xp=complex(pari('%s'%h[3])); x0=complex(pari('X0'))
          R=lambda u,v: abs(u-v)<1e-9*abs(v)
          tag='x0' if R(xp,x0) else ('1/x0' if R(xp,1/x0) else ('-x0' if R(xp,-x0) else ('-1/x0' if R(xp,-1/x0) else 'NEW %.12g%+.12gj'%(xp.real,xp.imag))))
          out.add((a,b,'cross' if int(h[2]) else 'direct',tag))
    out={o for o in out if not (o[0]==1 and o[1]==1 and o[2]=='direct' and o[3]=='x0')}
    print(name,lab,'a,b<=%d'%M,sorted(out),'%.0fs'%(time.time()-t0),flush=True)
