import sys,cypari2,random
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("param.gp")'); pari('read("profiles.gp")')
# sanity: P (t0) profile at 2 and 3 equals locvec(zP)
t0=pari(sys.argv[5])
for p in (2,3):
    print("P check p=",p, pari('(t,p)->prof_p(t,p)')(t0,p), pari('(p)->my(r=[]);for(i=1,#PL,if(PL[i][1].p==p,r=concat(r,[locvec(zP,PL[i])])));r')(p))
