import cypari2,sys,time
pari=cypari2.Pari(); pari.allocatemem(4*10**9); pari('default(realprecision,300)')
pari('read("isog_cusp.gp")')
AMAX=int(sys.argv[1]); which=sys.argv[2:] or None
pts={'5/3':'28*sqrt(19)/125','-(3/4)^6':'5*sqrt(193)/64','-1/80^3':'sqrt(1+1/512000)'}
for name,s in pts.items():
    if which and name not in which: continue
    for lab,scale in [('point','1'),('control','1013/1000')]:
        pari('X0=((s)->(s-1)/(s+1))(%s)*%s'%(s,scale))
        for tgt,xp in [('x->x','X0'),('x->1/x','1/X0'),('x->-x','-X0'),('x->-1/x','-1/X0')]:
            t0=time.time()
            h=list(pari('scan(X0,%s,0.3137+0.2718*I,%d)'%(xp,AMAX)))+list(pari('scanB(X0,%s,0.3137+0.2718*I,%d)'%(xp,AMAX)))
            hs=sorted(set((str(a[0]),int(a[1]),int(a[2])) for a in h))
            if tgt=='x->x': hs=[q for q in hs if q!=('direct',1,1)]
            print(name,lab,tgt,'AMAX',AMAX,'hits',hs[:20],'%.0fs'%(time.time()-t0),flush=True)
