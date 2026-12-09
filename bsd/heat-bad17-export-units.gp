\\ Usage in an existing GP session holding B=bnfinit(...) and the original polynomial P:
\\ read("bsd/heat-bad17-export-units.gp"); bad17export(B,P,"bad17-units.json")
\\ Choose a NEW filename. This does not call bnfcertify.
\\ If the bnf has no accessible unit data, do not interpret an error as a certificate.
bad17vec(f,n) = Str(vector(n,j,Str(polcoef(f,j-1))));
bad17rat(f,n) = {
  my(a=lift(f),d=denominator(a));
  Str("{\"a\":",bad17vec(d*a,n),",\"d\":\"",d,"\"}")
};
bad17export(B,P,file) = {
  my(Q=B.pol,n=poldegree(Q),A,U,V,Z,R="",W="");
  if(n!=32,error("wrong degree"));
  default(realprecision,100);
  A=if(Q==P,x,nfisincl(P,Q,1));
  if(A==0,error("no field isomorphism"));
  if(subst(P,x,Mod(A,Q))!=0,error("incorrect field map"));
  U=B.fu;
  if(U==0,
    V=bnfunits(B)[1];
    if(#V!=16,error("unexpected number of compact units"));
    U=vector(15,j,nfbasistoalg(B,nffactorback(B,V[j])));
  );
  if(#U!=15,error("need 15 independent candidate units"));
  for(j=1,15,
    if(type(U[j])=="t_COL",U[j]=nfbasistoalg(B,U[j]));
    if(j>1,W=Str(W,","));
    W=Str(W,bad17rat(U[j],n));
  );
  Z=polroots(Q);
  for(j=1,#Z,
    if(imag(Z[j])>0,
      if(#R,R=Str(R,","));
      R=Str(R,"[\"",real(Z[j]),"\",\"",imag(Z[j]),"\"]");
    );
  );
  write(file,Str("{\"q\":",bad17vec(Q,n+1),",\"image\":",bad17rat(A,n),
        ",\"radius\":\"1e-40\",\"roots\":[",R,"],\"units\":[",W,"]}"));
  print("EXPORTED ",file);
};
