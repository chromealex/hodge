\\ AR103: find an explicit odd-weight unit witness; no complete unit basis needed.
ar103()={
 my(T,red,P,rev,b,U,f,cp,p=98473,z=43855,xs=[47697,69744,79505],logs,vals,L,H);
 T=polresultant(y^3-5,subst(polcyclo(11),x,x-y),y);
 if(poldegree(T)!=30||!polisirreducible(T),error("Wrong primitive field"));
 red=polredbest(T,1);P=red[1];rev=modreverse(red[2]);
 if(subst(P,x,rev)!=0,error("Bad inverse primitive map"));
 print("AR103_START_BNF ",P);
 b=bnfinit(P,1);
 if(b.disc!=-675^10*11^27,error("Wrong field discriminant"));
 U=b.fu;
 print("AR103_UNITS ",#U);
 logs=vector(11,i,lift(Mod(z,p)^(i-1)));
 for(i=1,#U,
  f=subst(lift(U[i]),x,rev);
  cp=charpoly(f);
  if(denominator(cp)!=1||abs(polcoeff(cp,0))!=1||poldegree(cp)!=30,error("Not an integral unit"));
  f=lift(f);
  if(denominator(f)%p==0,next);
  L=vector(3);
  for(k=1,3,
    for(j=1,10,
      vals=lift(subst(f,x,Mod(xs[k],p)+Mod(z,p)^j)^((p-1)/11));
      my(idx=0);for(m=1,11,if(logs[m]==vals,idx=m;break));
      if(!idx,error("Invalid unit residue"));
      L[k]+=j*(idx-1)
    )
  );
  L=lift(Mod(L,11));H=vector(3,k,lift(Mod(L[k%3+1]-L[(k+1)%3+1],11)));
  print("AR103_CANDIDATE ",[i,L,H]);
  if(H!=[0,0,0],
   if(H[1]+H[2]+H[3]!=11 && (H[1]+H[2]+H[3])%11!=0,error("Trace mismatch"));
   print("AR103_WITNESS_POLY ",f);
   print("AR103_WITNESS_CHARPOLY ",cp);
   print("AR103_WITNESS_LOGS ",[L,H]);
   print("AR103_COMPLETE");return()
  )
 );
 print("AR103_NO_WITNESS");
};
ar103();
