import cypari2,sys
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
H=int(sys.argv[1]); dmax=int(sys.argv[2])
pari('nf=nfinit(y^3-2); kap=Mod(1-2*y+y^2,y^3-2); bb=kap/4;')
r=pari('my(L=List()); for(d=1,%d, for(u=-%d,%d, for(v=-%d,%d, for(w=-%d,%d, if(gcd([u,v,w,d])!=1,next); my(U=Mod(u+v*y+w*y^2,y^3-2)/d, z=(U^11/bb-1)/3); if(z==0,next); my(n=norm(z)); if(issquare(n), if(#nfroots(nf,x^2-lift(z))>0, listput(L,[U,z]))))))); L'%(dmax,H,H,H,H,H,H))
print(r)
