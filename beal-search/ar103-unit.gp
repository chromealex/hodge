\\ AR103 revision 2: primitive element W=X*zeta11, no basis-map inversion.
ar103()={
 my(P=sum(k=0,10,5^k*x^(30-3*k)),p=98473,z=43855,xs=[47697,69744,79505],b,U,f,u,cp,vals,L,H,idx,logs,den);
 if(poldegree(P)!=30||!polisirreducible(P),error("Wrong field"));
 if(#Set(concat(vector(3,k,vector(10,j,lift(Mod(xs[k],p)*Mod(z,p)^j)))))!=30,error("Non-distinct embeddings"));
 for(k=1,3,for(j=1,10,if(subst(P,x,Mod(xs[k],p)*Mod(z,p)^j)!=0,error("Wrong residue embedding"))));
 print("AR103_START_BNF ",P);
 b=bnfinit(P,1);
 if(b.disc!=-675^10*11^27,error("Wrong discriminant"));
 U=b.fu;print("AR103_UNITS ",#U);
 logs=vector(11,i,lift(Mod(z,p)^(i-1)));
 for(i=1,#U,
  u=if(type(U[i])=="t_COL",nfbasistoalg(b.nf,U[i]),U[i]);
  f=lift(u);
  cp=charpoly(Mod(f,P));
  if(denominator(cp)!=1||abs(polcoeff(cp,0))!=1||poldegree(cp)!=30,error("Not an integral unit"));
  den=denominator(f);print("AR103_DEN ",[i,den]);
  if(den%p==0,error("Denominator divisible by split prime"));
  L=vector(3);
  for(k=1,3,
    for(j=1,10,
      vals=lift(subst(f,x,Mod(xs[k],p)*Mod(z,p)^j)^((p-1)/11));
      idx=0;for(m=1,11,if(logs[m]==vals,idx=m;break));
      if(!idx,error("Invalid unit residue"));
      L[k]+=j*(idx-1)
    )
  );
  L=vector(3,k,L[k]%11);
  H=vector(3,k,(L[k%3+1]-L[(k+1)%3+1])%11);
  print("AR103_CANDIDATE ",[i,L,H]);
  if(H!=[0,0,0],
   if(sum(k=1,3,H[k])%11!=0,error("Trace mismatch"));
   print("AR103_WITNESS_POLY ",f);
   print("AR103_WITNESS_CHARPOLY ",cp);
   print("AR103_WITNESS_LOGS ",[L,H]);
   print("AR103_COMPLETE");return()
  )
 );
 print("AR103_NO_WITNESS");
};
ar103();
