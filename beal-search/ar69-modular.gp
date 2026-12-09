\\ AR69: joint cube-field unit and Frey trace sieve.
\\ Conditional on AR63/AR66 and AR67. Runtime not tested in this environment.
\\ Zero is a certificate of no compatible character. Positive values are not counts of solutions.
read("beal-search/ar68-hecke.gp");
ar69split(d,j,l) = {
  my(s=if(d==5,1,2),roots,eps,chars,S=List(),rows=List(),a,z,v,ok,w,tr);
  ar67assert(d==5||d==25,"bad coefficient");
  ar67assert(j==4||j==10,"bad unit class");
  ar67assert(isprime(l)&&l%33==1,"bad split prime");
  roots=select(x->(x^3-5)%l==0,vector(l,i,i-1));
  ar67assert(#roots==3,"cubic not fully split");
  eps=vector(3,i,Mod(1-4*roots[i]+2*roots[i]^2,l)^((l-1)/11));
  ar67assert(prod(i=1,3,eps[i])==1,"unit norm");
  chars=Set(vector(l-1,i,lift(Mod(i,l)^((l-1)/11))));
  ar67assert(#chars==11,"scalar characters");
  for(t=0,l,
    a=if(t==l,1,t);z=if(t==l,0,1);
    v=vector(3,i,Mod(z*roots[i]^s-a,l));
    ok=0;
    for(h=1,#chars,
      if(sum(i=1,3,v[i]==0 || chars[h]*v[i]^((l-1)/11)==eps[i]^j)==3,ok=1;break)
    );
    if(!ok,next);
    w=Mod(d*z^3-a^3,l);
    if(w==0,tr=l+1,tr=-sum(x=0,l-1,kronecker(x^3-3*d*a*z*x+d*(d*z^3+a^3),l)));
    listput(S,lift(Mod(tr,11)));listput(S,lift(Mod(-tr,11)));
    listput(rows,[t,tr])
  );
  S=Set(Vec(S));print("AR69_SPLIT_TRACE ",[l,d,j,Vec(rows),S]);
  return(S);
};
ar69filter(N,j,Ts,qs,sets) = {
  my(n=matsize(Ts[1])[1],G,K,H,kdim,best,m,weights);
  G=vector(#qs,i,ar68poly(Ts[i],sets[i]));
  if(sum(i=1,#G,gcd(denominator(G[i]),11)!=1)==0,
    K=matid(n);kdim=n;
    for(i=1,#G,
      H=matker(Mod(G[i],11)*Mod(K,11));
      kdim=matsize(H)[2];
      print("AR69_KERNEL ",[N,j,qs[i],kdim]);
      if(kdim==0,return([N,j,"kernel",0]));
      K=lift(Mod(K,11)*H)
    );
    return([N,j,"kernel",kdim])
  );
  \\ Rational-basis fallback: charpoly bound valid even at denominators divisible by 11.
  best=n;
  for(i=1,#G,m=ar68zero(G[i]);best=min(best,m);print("AR69_SINGLE ",[N,j,qs[i],m,best]);if(best==0,return([N,j,"charpoly",0])));
  for(t=0,10,
    weights=vector(#G,i,lift(Mod(t,11)^(i-1)));
    H=sum(i=1,#G,weights[i]*G[i]);
    m=ar68zero(H);best=min(best,m);
    print("AR69_COMBINATION ",[N,j,weights,m,best]);
    if(best==0,break)
  );
  return([N,j,"charpoly",best]);
};
ar69run(extra=0) = {
  my(qs=[67,199,7,13,17,19,23],sets4,sets10,a,b,mf,Ts,n,results=List(),r);
  if(extra,qs=concat(qs,[1123]));
  sets4=vector(#qs);sets10=vector(#qs);
  for(i=1,#qs,
    if(qs[i]==67||qs[i]==199||qs[i]==1123,
      a=ar69split(5,4,qs[i]);b=ar69split(25,4,qs[i]);ar67assert(a==b,"chart mismatch");sets4[i]=a;
      a=ar69split(5,10,qs[i]);b=ar69split(25,10,qs[i]);ar67assert(a==b,"chart mismatch");sets10[i]=a,
      a=ar67allowed(5,qs[i]);b=ar67allowed(25,qs[i]);ar67assert(a==b,"ordinary trace mismatch");sets4[i]=a;sets10[i]=a
    )
  );
  ar67assert(sets4[1]==[4,7]&&sets10[1]==[1,10],"67 regression");
  ar67assert(sets4[2]==[1,2,5,6,9,10]&&sets10[2]==[2,5,6,9],"199 regression");
  if(extra,ar67assert(sets4[#qs]==[2,3,4,5,6,7,8,9]&&sets10[#qs]==[0,3,4,5,6,7,8],"1123 regression"));
  forstep(N=1350,10800,9450,
    mf=mfinit([N,2],0);n=mfdim(mf);
    ar67assert(n==if(N==1350,26,152),"newspace dimension mismatch");
    print("AR69_LEVEL_START ",[N,n,qs]);
    Ts=mfheckemat(mf,qs);
    ar67assert(#Ts==#qs,"missing matrices");
    for(i=1,#Ts,
      ar67assert(matsize(Ts[i])==[n,n],"matrix shape");
      for(j=1,i-1,ar67assert(Ts[i]*Ts[j]==Ts[j]*Ts[i],"noncommuting operators"))
    );
    r=ar69filter(N,4,Ts,qs,sets4);if(N==10800,ar67assert(r[4]>0,"AR81: impossible zero: four persistent rational eigencharacters"));listput(results,r);print("AR69_CASE_COMPLETE ",r);
    r=ar69filter(N,10,Ts,qs,sets10);listput(results,r);print("AR69_CASE_COMPLETE ",r)
  );
  r=Vec(results);
  ar67assert(#r==4,"incomplete case accounting");
  print("AR69_COMPLETE ",r);
  if(sum(i=1,#r,r[i][4])==0,print("AR69_NO_COMPATIBLE_NEWFORM_CONDITIONAL"),print("AR69_NONZERO_TESTS_REMAIN"));
  return(r);
};
