import cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
D=2
surv={(1,1):[4,7,12,15],(1,7):[5,6,13,14],(1,8):[0,1,5,6,13,14,18,19],(2,8):[0,5],(1,10):None,(2,10):None}
discs={1:[9,90,120],7:[1,86],8:[63,119],10:[29,64,104]}
cache={}
for (s,j),idx in surv.items():
    N=1728 if s==1 else 432; d=D**s
    if N not in cache:
        mf=pari.mfinit([N,2],0); fs=pari.mfeigenbasis(mf); M=pari.mfcoefs(mf,11); fl=pari.mffields(mf)
        cache[N]=(mf,fs,M,fl)
    mf,fs,M,fl=cache[N]
    if idx is None: idx=[i for i in range(len(fs))]   # all forms (CM survivors) - report a_11
    af={}
    for i in idx:
        a=pari('(M,mf,f)->M*mftobasis(mf,f)')(M,mf,fs[i])[11]
        af[i]=a
    print("s=%d j=%d"%(s,j))
    for tr121 in discs[j]:
        tres=tr121%11; tr=set()
        for a in range(11):
            for z in range(11):
                if (a,z)==(0,0) or (d*z**3-a**3)%11==0: continue
                if s==1: 
                    if z%11==0: continue
                    t=(-a*pow(z,-1,11))%11
                else:
                    if a%11==0: continue
                    t=(-2*z*pow(a,-1,11))%11
                if t!=tres: continue
                ap=int(pari.ellap(pari.ellinit([0,0,0,-3*d*a*z,d*(d*z**3+a**3)],11)))
                tr|={ap%11,(-ap)%11}
        ok=[]
        for i,a in af.items():
            if pari.poldegree(fl[i])==1:
                if int(a)%11 in tr: ok.append(i)
            else:
                nf=pari.nfinit(fl[i]); v=1
                for b in tr: v=v*(pari.lift(a)-b)
                if any(pari.idealval(nf,v,P)>0 for P in pari.idealprimedec(nf,11)) if v!=0 else True: ok.append((i,'deg%d'%pari.poldegree(fl[i])))
        print("  disc t≡%d (mod 11: %d): allowed a_11 %s ; forms passing: %s"%(tr121,tres,sorted(tr),ok if len(ok)<12 else '%d forms'%len(ok)))
