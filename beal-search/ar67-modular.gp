\\ AR67: exact newform congruence sieve. Runtime not yet tested on GP.
\\ Run ar67run() from the repository root. No bnfinit is needed.
ar67assert(x,m) = {if(!x,error(m));};
ar67allowed(d,l) = {
  my(P=Set(vector(l,i,lift(Mod(i-1,l)^11))), S=List(), w,a4,a6,tr);
  ar67assert(isprime(l)&&gcd(l,330)==1,"invalid trace prime");
  for(a=0,l-1,for(z=0,l-1,
    if(a==0&&z==0,next);
    w=lift(Mod(d*z^3-a^3,l));
    if(!setsearch(P,w),next);
    if(w==0,
      listput(S,lift(Mod(l+1,11)));listput(S,lift(Mod(-l-1,11))),
      a4=-3*d*a*z; a6=d*(d*z^3+a^3);
      tr=-sum(x=0,l-1,kronecker(x^3+a4*x+a6,l));
      listput(S,lift(Mod(tr,11)));listput(S,lift(Mod(-tr,11)))
    );
  ));
  return(Set(Vec(S)));
};
ar67minpolyok(ap,S) = {
  my(P=minpoly(ap));
  ar67assert(pollead(P)==1&&denominator(P)==1,"nonintegral eigenvalue");
  return(sum(k=1,#S,subst(P,variable(P),S[k])%11==0)>0);
};
ar67level(N,qs,sets) = {
  my(mf,forms,ds,dim0,expected,coefs,P,nf,pr,mp,ok,ap,rr,deg,pass,remaining=List(),killed=0,common=0,live,why);
  ar67assert(N==1350||N==10800,"invalid level");
  expected=if(N==1350,26,152);
  print("AR67_LEVEL_START ",N);
  mf=mfinit([N,2],0);
  dim0=mfdim(mf);
  ar67assert(dim0==expected,"newspace dimension mismatch");
  forms=mfeigenbasis(mf);
  ds=vector(#forms,i,poldegree(mfparams(forms[i])[4]));
  ar67assert(vecsum(ds)==dim0,"incomplete eigenbasis");
  print("AR67_NEWSPACE ",[N,dim0,#forms,ds]);
  for(i=1,#forms,
    P=mfparams(forms[i])[4];deg=ds[i];
    ar67assert(deg>=1&&polisirreducible(P),"invalid eigenfield");
    coefs=mfcoefs(forms[i],vecmax(qs));
    ar67assert(coefs[2]==1,"unnormalized form");
    pass=1;why=0;
    for(k=1,#qs,
      if(!ar67minpolyok(coefs[qs[k]+1],sets[k]),pass=0;why=qs[k];break)
    );
    if(!pass,killed++;print("AR67_KILLED_MINPOLY ",[N,i,deg,why]);next);
    print("AR67_MINPOLY_SURVIVOR ",[N,i,deg,P]);
    if(deg==1,
      for(k=1,#qs,
        ap=coefs[qs[k]+1];if(type(ap)=="t_POLMOD",ap=lift(ap));
        ar67assert(type(ap)=="t_INT","nonintegral rational coefficient");
        ar67assert(setsearch(sets[k],lift(Mod(ap,11))),"rational filter mismatch")
      );
      listput(remaining,[N,i,deg,1]); print("AR67_SURVIVOR ",[N,i,deg,1]);next
    );
    ar67assert(pollead(P)==1&&denominator(P)==1,"nonintegral eigenfield polynomial");
    nf=nfinit(P);
    ar67assert(nf.pol==P,"unexpected field change");
    pr=idealprimedec(nf,11);
    ar67assert(#pr>0,"missing primes over11");
    live=List();
    for(j=1,#pr,
      mp=nfmodprinit(nf,pr[j]);ok=1;why=0;
      for(k=1,#qs,
        ap=coefs[qs[k]+1];
        if(type(ap)=="t_POLMOD",ar67assert(component(ap,1)==P,"coefficient field mismatch"));
        rr=nfmodpr(nf,ap,mp);
        if(!sum(t=1,#sets[k],rr==nfmodpr(nf,sets[k][t],mp)),ok=0;why=qs[k];break)
      );
      if(ok,listput(live,j),print("AR67_PRIME_KILLED ",[N,i,j,why]))
    );
    if(#live==0,common++;print("AR67_KILLED_COMMON_PRIME ",[N,i,deg]),
      listput(remaining,[N,i,deg,Vec(live)]);print("AR67_SURVIVOR ",[N,i,deg,Vec(live)]))
  );
  ar67assert(killed+common+#remaining==#forms,"orbit accounting mismatch");
  print("AR67_LEVEL_COMPLETE ",[N,#forms,killed,common,#remaining]);
  return(Vec(remaining));
};
ar67run() = {
  my(qs=[7,13,17,19,23,29,31,37,41,43],sets,ss5,ss25,res1,res2);
  ss5=vector(#qs,k,ar67allowed(5,qs[k]));ss25=vector(#qs,k,ar67allowed(25,qs[k]));
  ar67assert(ss5==ss25,"trace set mismatch");
  ar67assert(ss5[1]==[1,3,5,6,8,10]&&ss5[2]==[2,3,5,6,8,9],"trace regression");
  for(k=1,#qs,print("AR67_TRACE_SET ",[qs[k],ss5[k]]));
  sets=ss5;
  res1=ar67level(1350,qs,sets);res2=ar67level(10800,qs,sets);
  print("AR67_COMPLETE ",[#res1,#res2]);
  if(#res1+#res2==0,print("AR67_NO_COMPATIBLE_NEWFORM"),print("AR67_SURVIVORS_REMAIN"));
  return([res1,res2]);
};
