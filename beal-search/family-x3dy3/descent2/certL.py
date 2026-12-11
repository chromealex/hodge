import cypari2,sys
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
pari('DD=2; kap=Mod((y-1)^2,y^3-2); aa=12/kap; c0=lift(3*aa^10); nfE=nfinit(y^3-2); rnf=rnfinit(nfE,x^11-c0); P2=polredbest(rnf.polabs);')
print("poly",pari('P2'),flush=True)
pari('Lb=bnfinit(P2,1); print("cyc ",Lb.cyc, " disc ", factor(abs(nfinit(P2).disc)));')
print("CERT",pari('bnfcertify(Lb)'),flush=True)
