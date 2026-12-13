default(realprecision,40);
mf=mfinit([60,3,-15],0); f=mfeigenbasis(mf)[1]; Ls=lfunmf(mf,f); c=mfcoefs(f,3); emb=mfembed(f,c);
k=0; for(j=1,#emb, if(abs(emb[j][4]-(sqrt(5)-2*I))<1e-20, k=j));
ks=0; for(j=1,#emb, if(abs(emb[j][4]-(-sqrt(5)+2*I))<1e-20, ks=j));
print("emb ",k," sigma-emb ",ks);
cc=mfcoefs(f,200); E=mfembed(f,cc);
ok=1; forprime(p=7,200, if(60%p, print1(p,":",round(E[ks][p+1]/E[k][p+1])," ")));print();
print("f^sigma = f x chi_-3 away from 60: ",ok);
L=lfun(Ls[k],2); Ls2=lfun(Ls[ks],2); print("L=",L); print("Lsig/L=",Ls2/L, " expected ",(sqrt(5)-1)*(4+3*I)/10);
quit
