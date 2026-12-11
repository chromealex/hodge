import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("paramD2.gp")')
# index of the 2-adic place
pari('i2=0; for(i=1,#PL, if(PL[i][1].p==2, i2=i));')
# Hilbert pairing on L_P^*/2 at the 2-adic place: basis elements realizing the sqc coordinates
pari('pr2=PL[i2][2][1]; Dd=PL[i2][3][1]; bid=Dd[1]; ev=Dd[2]; pi2=Dd[3];')
pari('Bel=List(); my(M=matrix(#locvec(1,PL[i2]),0)*Mod(1,2), n=poldegree(L.pol)); setrand(7); while(matrank(M)<#locvec(1,PL[i2]), my(z=nfbasistoalg(L, vectorv(n,k,random(7)-3))*pi2^random(2)); if(z==0,next); my(c=Mod(sqc(z,pr2,Dd),2)~); if(matrank(matconcat([M,c]))>matrank(M), M=matconcat([M,c]); listput(Bel,z))); Bel=Vec(Bel);')
pari('Bco=Mat(apply(z->Mod(sqc(z,pr2,Dd),2)~, Bel)); print("basis coords rank ", matrank(Bco), " of ", #Bel);')
pari('Hm=matrix(#Bel,#Bel,a,b, if(nfhilbert(L,Bel[a],Bel[b],pr2)==1,0,1)); print("Hilbert matrix rank ", matrank(Mod(Hm,2)));')
# change of basis: coordinates c of v -> pairing <v,w> = c(v)^T * Bco^-1^T * Hm * Bco^-1 * c(w)
pari('Bi=Bco^(-1); G2=Bi~*Mod(Hm,2)*Bi;')
pari('S=IMG[i2]; print("S dim ", matrank(S), "  S isotropic: ", S~*G2*S==0);')
pari('Sp=matker(S~*G2); print("S-perp dim ", matrank(Sp));')
for mode in ("none","perp"):
    if mode=="none": pari('QUO[i2]=matrix(0,#locvec(1,PL[i2]))*Mod(1,2);')
    else: pari('QUO[i2]=matker(Sp~)~;')
    pari('column2(z)=concat(column(z), [if(nfeltsign(L,z,1)<0,1,0)]~);')
    pari('TM = Mod(matconcat(apply(column2, gens)), 2); K2=matker(TM); print("%s: constraint rank ", matrank(TM), " kernel dim ", #K2);'%mode)
    pari('for(k=1,#K2, my(kv=prod(j=1,#gens, gens[j]^lift(K2[j,k]))); print("  elt ",k," 2-adic ", locvec(kv,PL[i2]), " in S: ", matrank(matconcat([S, Mod(locvec(kv,PL[i2]),2)~]))==matrank(S), " isotropic w/ S: ", S~*G2*Mod(locvec(kv,PL[i2]),2)~==0))')
