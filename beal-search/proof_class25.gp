\\ Stage 25: independent preliminary field arithmetic for the 3-isogeny.
\\ Run one target / field per process. Memory settings must be set at startup.
\\ beal_target=1,2,3; beal_part=1 (degree 28) or 2 (degree 56).
\\ beal_mode=0: exact field/local decomposition; 1: provisional BNF;
\\ 2: provisional BNF and unconditional quotient certification.
if(type(beal_target)!="t_INT",beal_target=2);
if(type(beal_part)!="t_INT",beal_part=2);
if(type(beal_mode)!="t_INT",beal_mode=0);
if(beal_target<1 || beal_target>3 || beal_part<1 || beal_part>2 || beal_mode<0 || beal_mode>2,error("invalid options"));
run25()={
  my(names=["864a1","864b1","864c1"],js=[-216,-13824,1536],j=js[beal_target],f,delta,T,P,A,N,B,r,S=[2,3,13],total=0,vv,deg=28*beal_part);
  print("TARGET ",names[beal_target]," FIELD_DEGREE ",deg);
  f=(y^2+3*y+9)*(y^4+3*y^3+5*y^2-4*y-4)^3-j*(y-1);
  delta=(y+2)^2+4;
  if(beal_part==1,T=polresultant(f,(x-y)^2+(x-y)+1,y),T=polresultant(f,x^4+5*delta*x^2+13*delta^2,y));
  if(poldegree(T)!=deg || pollead(T)!=1 || !polisirreducible(T),error("unexpected polynomial"));
  print("START_POLREDBEST");
  P=polredbest(T);
  if(poldegree(P)!=deg,error("reduced polynomial degree"));
  print("REDUCED_POLYNOMIAL ",P);
  print("START_NFINIT");
  N=nfinit(P);
  if(N.sign!=[0,deg/2],error("unexpected signature"));
  r=abs(N.disc);
  for(i=1,#S,while(r%S[i]==0,r=r/S[i]));
  if(r!=1,error("unexpected field discriminant support"));
  print("FIELD_DISCRIMINANT ",N.disc);
  for(i=1,#S,
    A=idealprimedec(N,S[i]);
    vv=vector(#A,k,[A[k].e,A[k].f]);
    if(sum(k=1,#A,A[k].e*A[k].f)!=deg,error("local degree sum"));
    print("PRIME ",S[i]," EF ",vv);
    total+=#A;
  );
  print("S_PRIME_COUNT ",total);
  if(beal_mode,
    print("START_BNFINIT");
    B=bnfinit(P,0);
    print("PROVISIONAL_CLASS_NUMBER ",B.no);
    print("PROVISIONAL_CLASS_CYCLIC_INVARIANTS ",B.cyc);
    r=sum(k=1,#B.cyc,(B.cyc[k]%3)==0);
    print("PROVISIONAL_CL3_DIMENSION ",r);
    if(beal_mode==2,
      print("START_QUOTIENT_CERTIFICATION");
      if(bnfcertify(B,1)!=1,error("quotient certification failed"));
      print("CLASS_GROUP_QUOTIENT_CERTIFIED 1");
      print("CERTIFIED_CL3_DIMENSION_UPPER ",r);
    );
  );
  print("FINISHED TARGET ",names[beal_target]," FIELD_DEGREE ",deg," MODE ",beal_mode);
};
run25();
