import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
D,s,N=map(int,sys.argv[1:4]); forms=[int(x) for x in sys.argv[4].split(',')]; tres=int(sys.argv[5])
d=D**s
mf=pari.mfinit([N,2],0); L=pari.mfeigenbasis(mf)
for i in forms:
    f=L[i]; c=pari.mfcoefs(f,11)
    a11=c[11]; print("form",i,"a11",a11, "a2..",[c[k] for k in (5,7,13) if k<=11])
# a_11 of Frey curves with t ≡ tres mod 11
vals=set()
for A in range(1,11):
    for Z in range(1,11):
        t = (-A*pow(Z,-1,11))%11 if s==1 else (-D*Z*pow(A,-1,11))%11
        if t!=tres%11: continue
        for tau in (1,-1):
            a4=(-3*d*A*Z)%11; a6=(tau*d*(d*Z**3+A**3))%11
            E=pari.ellinit([0,0,0,a4,a6],11)
            if pari('(e)->e.disc')(E)==0: continue
            vals.add(int(pari.ellap(E)))
print("a11(E) for t≡%d mod 11:"%tres, sorted(vals))
