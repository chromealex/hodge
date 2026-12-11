import cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
PR=(5,7,13,17,19,23,29,31)
for s,N,idx in ((1,1728,[0,1,5,6,13,14,18,19]),(2,432,[0,5])):
    d=2**s
    mf=pari.mfinit([N,2],0); fs=pari.mfeigenbasis(mf); M=pari.mfcoefs(mf,60)
    target={i:[int(pari('(M,mf,f)->M*mftobasis(mf,f)')(M,mf,fs[i])[p]) for p in PR] for i in idx}
    found={}
    for A in range(-40,41):
        for Z in range(-40,41):
            if A==0 or Z==0: continue
            from math import gcd
            if gcd(A,Z)!=1: continue
            for tau in (1,-1):
                try: E=pari.ellinit([0,0,0,-3*d*A*Z,tau*d*(d*Z**3+A**3)])
                except Exception: continue
                if pari('(e)->e.disc')(E)==0: continue
                ap=[int(pari.ellap(E,p)) if (d*Z**3-A**3)%p and (d*Z**3+A**3)%p else None for p in PR]
                for i,t in target.items():
                    if i in found: continue
                    if all(a is None or a==b for a,b in zip(ap,t)) and sum(a is not None for a in ap)>=7:
                        Ec=pari.ellglobalred(E)
                        found[i]=(A,Z,tau,int(Ec[0]))
                        mE=pari.ellminimalmodel(E)
                        print("s=%d form %d <- Frey(A=%d,Z=%d,tau=%d) cond %s B^11=%d red2 %s red3 %s"%(s,i,A,Z,tau,Ec[0],d*Z**3-A**3,pari.elllocalred(E,2)[0:2],pari.elllocalred(E,3)[0:2]))
    print("s=%d unmatched forms:"%s,[i for i in idx if i not in found])
