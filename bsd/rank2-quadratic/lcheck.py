import cypari2,sys
pari=cypari2.Pari(); pari.allocatemem(4*10**9); pari.set_real_precision(30)
first={}
for line in open('DATA/allbsd.0-9999'):
    f=line.split()
    if int(f[0])>=5000: break
    if f[2]=='1': first[f[0]+f[1]]=f
for A,B,D in [l.split()[:3] for l in sys.stdin]:
    D=int(D); fa=first[A]; fb=first[B]
    K=pari.nfinit(pari(f"t^2-({D})")); EK=pari.ellinit(pari(fa[3]),K)
    NK=pari.idealnorm(K,pari.ellglobalred(EK)[0])
    L2=pari.lfun(pari.lfuncreate(EK),1,2)/2
    print(A,B,D,"N(cond_K)=",NK,"L''/2=",L2,"L'L'=",pari(fa[8])*pari(fb[8]),flush=True)
