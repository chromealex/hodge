import cypari2,sys
pari=cypari2.Pari(); pari.allocatemem(2*10**9); pari('default(realprecision,60)')
pari('read("isog_pair60.gp")')
s,name,xp=sys.argv[1],sys.argv[2],sys.argv[3]
pari('X0=((s)->(s-1)/(s+1))(%s)'%s)
h=pari('scan2(X0,%s,0.3137+0.2718*I)'%xp)
hs=set((str(a[0]),int(a[1]),int(a[2])) for a in h)
if xp=='X0': hs={q for q in hs if not (q[1]==1 and q[2]==1 and q[0]=='direct')}
print(name,'x->',xp,sorted(hs),flush=True)
