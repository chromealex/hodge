import cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
f=pari('x^3-12*x+20'); print(pari.factor(f), pari.nfdisc(f))
C=pari.polcompositum('t^4-3', pari.subst(f,'x','t'))
for pol in C:
    pol=pari.polredbest(pol); print('deg',pari.poldegree(pol))
    K=pari.nfinit(pol)
    for P in pari.idealprimedec(K,3):
        print(' prime e=',P[2],'f=',P[3])
        for x in [1,4,-2,0,3,-1,5,2,-3,6,8,-7]:
            E=pari.ellinit([0,0,0,-12*x,4*(4+x**3)],K); r=pari.elllocalred(E,P)
            print('   x',x,x%3,'kod',r[1],'f',r[0])
        break
