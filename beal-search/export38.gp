\\ Stage 38: ordinary units and principal ideal cubes. NOT runtime-tested.
\\ Modes 0=preflight, 1=new BNF+save+export, 2=load saved BNF+export, 3=load BNF+certify only, 4=new class-only BNF+save+certify.
\\ Run mode 1 only in a fresh directory; writebin appends.
if(type(beal_mode)!="t_INT",beal_mode=0);
if(type(beal_certify)!="t_INT",beal_certify=0);
if(type(beal_target)!="t_INT",beal_target=2);
if(type(beal_alt)!="t_INT",beal_alt=0);
if(type(beal_units)!="t_INT",beal_units=1);
if(type(beal_ideals)!="t_INT",beal_ideals=0);
if((beal_units!=0 && beal_units!=1) || (beal_ideals!=0 && beal_ideals!=1),error("invalid export options"));
if(beal_mode<0 || beal_mode>4 || (beal_certify!=0 && beal_certify!=1) || beal_target<1 || beal_target>3 || (beal_alt!=0 && beal_alt!=1),error("invalid options"));

support38(B,U,cube)={
  my(D=Map(),A,H,key,pr,old,e,ks);
  if(type(U)!="t_MAT",error("expected compact factorization matrix"));
  for(j=1,matsize(U)[1],
    if(U[j,1]==0,error("zero compact factor"));
    e=U[j,2];if(type(e)!="t_INT",error("nonintegral exponent"));
    if(e==0,next);
    A=idealfactor(B,U[j,1]);
    if(idealhnf(B,idealfactorback(B,A))!=idealhnf(B,U[j,1]),error("incomplete principal ideal factorization"));
    for(k=1,matsize(A)[1],
      pr=A[k,1];if(!isprime(pr.p),error("uncertified rational prime"));
      H=idealhnf(B,pr);
      key=Str(H);old=if(mapisdefined(D,key),mapget(D,key),0);
      mapput(D,key,old+e*A[k,2]);
    );
  );
  ks=mapdomain(D);
  for(j=1,#ks,
    old=mapget(D,ks[j]);
    if(if(cube,old%3!=0,old!=0),error("compact product fails ordinary valuation condition"));
  );
  return(1);
};

run38()={
  my(f,delta,T,P,a,b,B,N,Q,S,SH,U,u,z,C,den,r,ck,disc,sg,sc,fn,units,rel,cyc,I,kinds,names=["864a1","864b1","864c1"],js=[-216,-13824,1536]);
  f=(y^2+3*y+9)*(y^4+3*y^3+5*y^2-4*y-4)^3-js[beal_target]*(y-1);
  sg=if(beal_alt,[4,26],[0,28]);
  disc=2^84*3^if(beal_alt,58,60)*13^if(beal_alt && beal_target!=1,56,54);
  sc=if(beal_target==1,if(beal_alt,3,2),4);
  fn=Str("bnf37-",names[beal_target],"-",beal_alt,".gpbin");
  print("MODEL ",names[beal_target]," ALT ",beal_alt);
  delta=(y+2)^2+4;
  T=polresultant(f,if(beal_alt,x^4+10*delta*x^2-27*delta^2,x^4+5*delta*x^2+13*delta^2),y);
  if(poldegree(T)!=56 || pollead(T)!=1 || !polisirreducible(T),error("unexpected original field"));
  if(beal_mode==2 || beal_mode==3,
    ck=read(fn);
    if(#ck!=5 || ck[1]!=T,error("checkpoint field mismatch"));
    P=ck[2];a=ck[3];b=ck[4];B=ck[5];
    if(B.pol!=P,error("checkpoint BNF polynomial mismatch"));
    N=B.nf;
  ,
    print("START_POLREDBEST_WITH_MAP");
    [P,a]=polredbest(T,1);b=modreverse(a);
    N=nfinit(P);
  );
  if(poldegree(P)!=56 || subst(T,x,a)!=0 || subst(P,x,b)!=0 || subst(lift(a),x,b)!=Mod(x,T) || subst(lift(b),x,a)!=Mod(x,P),error("invalid field isomorphism"));
  if(N.sign!=sg || N.disc!=disc || #nfcertify(N)!=0,error("unexpected or uncertified maximal order"));
  print("FIELD_AND_MAP_CERTIFIED 1");
  Q=idealprimedec(N,3);S=select(q->q.e*q.f<=4,Q);
  if(#S!=sc || sum(i=1,#S,S[i].e*S[i].f)!=8 || sum(i=1,#Q,Q[i].e*Q[i].f)!=56,error("wrong S-support"));
  print("SUPPORT_PRIME_COUNT ",#S);
  if(beal_mode==0,print("PREFLIGHT_DONE");return());
  if(beal_mode==1 || beal_mode==4,
    print("START_BNFINIT");setdebug("bnf",1);
    B=bnfinit(N,if(beal_mode==1,1,0),[0,0,0,0,0,1]);
    writebin(fn,[T,P,a,b,B]);
    print("BNF_CHECKPOINT_WRITTEN 1");
    if(B.pol!=P || B.disc!=disc || #nfcertify(B.nf)!=0,error("BNF order mismatch"));
  );
  print("PROVISIONAL_CLASS_NUMBER ",B.no);
  print("PROVISIONAL_CLASS_CYCLIC_INVARIANTS ",B.cyc);
  r=sum(i=1,#B.cyc,B.cyc[i]%3==0);
  print("PROVISIONAL_CL3_DIMENSION ",r);
  if(beal_mode==3 || beal_mode==4,
    print("START_QUOTIENT_CERTIFICATION");
    if(bnfcertify(B,1)!=1,error("quotient certification failed"));
    print("CERTIFIED_CL3_DIMENSION_UPPER ",r);
    print("STAGE38_DONE");return();
  );
  \\ Reconstruct primes in B's own integral basis before ideal arithmetic.
  Q=idealprimedec(B,3);S=select(q->q.e*q.f<=4,Q);
  if(#S!=sc || sum(i=1,#S,S[i].e*S[i].f)!=8,error("BNF support mismatch"));
  U=List();kinds=List();
  if(beal_units,
    units=bnfunits(B)[1];
    for(i=1,#units,
      if(!support38(B,units[i],0),error("ordinary unit check failed"));
      listput(U,units[i]);listput(kinds,0);
    );
  );
  if(beal_ideals,
    cyc=B.cyc;
    for(i=1,#cyc,
      if(cyc[i]%3!=0,next);
      I=idealpow(B,B.gen[i],cyc[i]);
      rel=bnfisprincipal(B,I,5);
      if(sum(k=1,#rel[1],rel[1][k]!=0)!=0,error("nonzero provisional ideal class"));
      if(type(rel[2])!="t_MAT",
        print("SKIPPED_IDEAL_CUBE ",i," missing compact generator");
      ,
        if(!support38(B,rel[2],1),error("principal ideal cube check failed"));
        listput(U,rel[2]);listput(kinds,1);
      );
    );
  );
  if(#U==0,error("no verified compact products"));
  print("BEAL32_POLY ",vector(57,i,polcoef(T,i-1)));
  print("BEAL32_BEGIN ",#U);
  for(i=1,#U,
    u=U[i];if(!support38(B,u,kinds[i]),error("ordinary valuation check failed"));
    print("ORDINARY_PRODUCT_KIND ",i," ",kinds[i]);
    print("BEAL32_UNIT ",[i,matsize(u)[1]]);
    for(j=1,matsize(u)[1],
      z=lift(subst(lift(nfbasistoalg(B,u[j,1])),x,b));
      if(z==0,error("mapped zero factor"));
      den=denominator(z);z=den*z;
      C=vector(56,k,polcoef(z,k-1));
      if(sum(k=1,56,type(C[k])!="t_INT"),error("nonintegral cleared coefficients"));
      print("BEAL32_FACTOR ",[u[j,2],C]);
    );
    print("BEAL32_SUPPORTED ",i);
  );
  print("BEAL32_DONE ",#U);
  if(beal_certify,
    print("START_QUOTIENT_CERTIFICATION");
    if(bnfcertify(B,1)!=1,error("quotient certification failed"));
    print("CERTIFIED_CL3_DIMENSION_UPPER ",r);
  );
  print("STAGE38_DONE");
};
run38();
