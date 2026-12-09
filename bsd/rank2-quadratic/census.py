import cypari2, sys, time
pari=cypari2.Pari(); pari.allocatemem(2*10**9); pari.set_real_precision(38)
pari('read("bsdk.gp")')
bsd={}; first={}
for line in open('DATA/allbsd.0-9999'):
    f=line.split(); N=int(f[0])
    if N>=5000: break
    key=f[3]; bsd[key]=f
    if f[2]=='1': first[f[0]+f[1]]=f
gens={}
for line in open('DATA/allgens.0-9999'):
    f=line.split(); N=int(f[0])
    if N>=5000: break
    gens[f[3]]=f[6:]   # after torsion list: f[5] is torsion orders list; gens follow; careful
def parsegens(f):
    # format: N c i ainvs r [torsorders] P1 ... Pr T1...
    r=int(f[4]); pts=f[6:6+r]
    out=[]
    for p in pts:
        x,y,z=[int(v) for v in p.strip('[]').split(':')]
        out.append(pari(f"[{x}/{z},{y}/{z}]"))
    return out
G={}
for line in open('DATA/allgens.0-9999'):
    f=line.split()
    if int(f[0])>=5000: break
    G[f[3]]=f
pairs=[l.split() for l in open(sys.argv[1])]
lo,hi=int(sys.argv[2]),int(sys.argv[3])
for A,B,D in pairs[lo:hi]:
    D=int(D); t0=time.time()
    try:
        fa=first[A]; E=pari.ellinit(fa[3])
        F=pari.ellinit(pari.ellminimalmodel(pari.ellinit(pari.elltwist(E,D)))[:5])
        fkey=str(F[:5]).replace(' ','')
        fb=bsd[fkey]; assert fb[0]+fb[1]==B or fb[0]+fb[1]==A, (fb[0]+fb[1],B)
        P=parsegens(G[fa[3]])[0]; Qf=parsegens(G[fkey])[0]
        K=pari.nfinit(pari(f"t^2-({D})"))
        pari('K')
        EK=pari.ellinit(E[:5],K)
        Q=pari('twpt')(E,F,D,Qf,K)
        assert pari.ellisoncurve(EK,Q)
        S=pari('sat2')(EK,[P,Q])
        R=pari('regK')(EK,S[0]); c=pari.ellbsd(EK)
        L=pari(fa[8])*pari(fb[8])
        sha=L/(c*R); shr=round(float(sha))
        err=abs(float(sha)-shr)
        tors=int(S[2][0]); tam=int(pari.ellglobalred(EK)[2])
        print(A,B,D,fa[10],fb[10],shr,"%.1e"%err,int(S[1]),tors,tam,"%.1f"%(time.time()-t0),flush=True)
    except Exception as e:
        print(A,B,D,"ERROR",repr(e)[:200],flush=True)
