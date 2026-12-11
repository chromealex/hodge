# Trace at l=11 itself (Frey curve good at 11 since 11∤B for j=8): a_11(f) ≡ ±a_11(E_{A,Z}) mod 11,
# restricted to the residue class of t mod 11 (s=1: t=-A/Z ; s=2: t=-2Z/A).
import cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
D=2
for s,N,idx in ((1,1728,[0,1,5,6,13,14,18,19]),(2,432,[0,5])):
    d=D**s
    mf=pari.mfinit([N,2],0); fs=pari.mfeigenbasis(mf); M=pari.mfcoefs(mf,11)
    af={i:int(pari('(M,mf,f)->M*mftobasis(mf,f)')(M,mf,fs[i])[11]) for i in idx}
    print("s=%d N=%d a_11 of j=8 survivors:"%(s,N),af)
    for tres in (8,9):   # t ≡ 63 -> 8, t ≡ 119 -> 9 (P's disc)
        tr=set()
        for a in range(11):
            for z in range(11):
                if (a,z)==(0,0): continue
                t = (-a*pow(z,-1,11))%11 if s==1 and z%11 else ((-2*z*pow(a,-1,11))%11 if s==2 and a%11 else None)
                if t!=tres: continue
                if (d*z**3-a**3)%11==0: continue
                ap=int(pari.ellap(pari.ellinit([0,0,0,-3*d*a*z,d*(d*z**3+a**3)],11)))
                tr|={ap%11,(-ap)%11}
        print("  t≡%d mod 11: allowed a_11(E) mod 11 = %s ; surviving forms:"%(tres,sorted(tr)),[i for i in idx if af[i]%11 in tr])
