import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("param.gp")')
print("Q:", pari('my(rows=apply(g->my(v=[]);for(i=1,#PL,v=concat(v,locvec(g,PL[i]))); v=concat(v,[if(sign(nfeltembed(L,g,1))<0,1,0)]); v, gens)); matrank(Mod(Mat(apply(r->r~,rows)),2))'), "of", pari('#gens'))
