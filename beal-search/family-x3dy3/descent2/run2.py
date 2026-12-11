import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("param.gp")')
print(pari('for(k=1,#K, my(kv=prod(j=1,#gens, gens[j]^lift(K[j,k]))); print("Sel basis ",k,": ", vector(#PL,i,[PL[i][1].p,PL[i][1].f,locvec(kv,PL[i])])))'))
print(pari('for(i=1,#PL, print("place ",PL[i][1].p," f=",PL[i][1].f," L-primes [e,f]=",apply(q->[q.e,q.f],PL[i][2]), " local image basis=", IMG[i]))'))
