import cypari2,sys
pari=cypari2.Pari(); pari.allocatemem(2*10**9); pari('default(realprecision,60)')
pari('read("isog_pair.gp")')
pts={'5/3':'28*sqrt(19)/125','-(3/4)^6':'5*sqrt(193)/64','-1/80^3':'sqrt(1+1/512000)'}
for name,s in pts.items():
    for lab,scale in [('point',1),('control',1.013)]:
        pari('X0=((s)->(s-1)/(s+1))(%s)*%s'%(s,scale))
        for tgt,xp in [('x->1/x','1/X0'),('x->x','X0'),('x->-x','-X0'),('x->-1/x','-1/X0')]:
            h=pari('scan2(X0,%s,0.3137+0.2718*I)'%xp)
            hs=set((str(a[0]),int(a[1]),int(a[2])) for a in h)
            if tgt=='x->x': hs={q for q in hs if not (q[1]==1 and q[2]==1 and q[0]=='direct')}
            print(name,lab,tgt,sorted(hs)[:12],flush=True)
