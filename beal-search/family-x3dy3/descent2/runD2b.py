import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("paramD2b.gp")')
pari('for(k=1,#K, my(kv=prod(j=1,#gens, gens[j]^lift(K[j,k]))); print("Sel basis ",k,": ", vector(#PL,i,[PL[i][1].p,PL[i][1].f,locvec(kv,PL[i])])))')
pari('print("Cl_S(L) cyc: ", suL[5])')
