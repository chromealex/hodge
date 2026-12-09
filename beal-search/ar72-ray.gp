\\ AR72: fixed-core singular ray obstruction. GP runtime not tested here.
ar72assert(ok,msg)={if(!ok,error(msg));};
ar72profile(N,q)={
  my(H=vector(N),v=vector(N),w=vector(N,i,if(i==1,0,q-1)));
  for(i=1,q-1,H[i%N+1]=lift(Mod(H[i%N+1],q)+1/Mod(i,q)));
  for(k=1,N-1,v[k+1]=lift(Mod(v[k]-H[(q*k)%N+1],q)));
  ar72assert((v[N]-H[1])%q==0,"profile cycle");
  for(k=1,N-1,ar72assert(v[k+1]==v[N-k+1],"profile inversion"));
  return([v,w]);
};
ar72rayvec(bnr,nf,z,m,q)={
  my(I=idealhnf(nf,z),v,idx);
  ar72assert(gcd(idealnorm(nf,I),m)==1,"noncoprime principal lift");
  v=bnrisprincipal(bnr,I,0);
  ar72assert(#v==#bnr.cyc,"ray coordinate dimension");
  idx=select(i->bnr.cyc[i]%q==0,vector(#bnr.cyc,i,i));
  return(vector(#idx,i,lift(Mod(v[idx[i]],q))));
};
ar72(A0,C0,p,r,q,withCore=1)={
  my(N=p*r,rx,ry,comps,P,X,Y,red,ch,bnf,nf,m0,m,bnr,profiles,z0,z1,t0,u0,u1,g0,g1,good,rows=List(),allEmpty=1,coef,cc);
  ar72assert(A0>1&&C0>1&&gcd(A0,C0)==1,"invalid cores");
  ar72assert(isprime(p)&&isprime(r)&&isprime(q)&&min([p,r,q])>2&&p!=r&&p!=q&&r!=q&&q<=1000,"invalid signature or implementation limit");
  ar72assert(gcd(A0*C0,q)==1,"q divides cores");
  ar72assert(withCore==0||withCore==1,"modulus selector");
  ar72assert(polisirreducible(x^p-C0)&&polisirreducible(x^r-A0),"reducible radical");
  rx=select(u->Mod(u,q)^p==Mod(C0,q),vector(q-1,i,i));
  ry=select(u->Mod(u,q)^r==Mod(A0,q),vector(q-1,i,i));
  print("AR72_ROOTS ",[A0,C0,p,r,q,rx,ry]);
  if(#rx==0||#ry==0,print("AR72_COMPLETE_NO_LOCAL_ROOT");return([]));
  profiles=ar72profile(N,q);
  comps=polcompositum(x^p-C0,x^r-A0,1);
  ar72assert(#comps==1,"compositum count");
  P=comps[1][1];X=comps[1][2];Y=comps[1][3];
  red=polredbest(P,1);ch=red[2];
  X=subst(lift(X),x,ch);Y=subst(lift(Y),x,ch);P=red[1];
  ar72assert(poldegree(P)==N&&X^p==C0&&Y^r==A0,"embedding identities");
  print("AR72_BNF_START ",P);
  bnf=bnfinit(P,1);
  ar72assert(bnfcertify(bnf)==1,"BNF not certified");
  nf=bnf.nf;
  ar72assert(gcd(nf.disc,q)==1,"q ramified");
  print("AR72_BNF_CERTIFIED ",bnf.cyc);
  m0=if(withCore,A0*C0,1);m=q^2*m0;
  bnr=bnrinit(bnf,m,1);
  print("AR72_RAY_GROUP ",[m,bnr.cyc]);
  cc=m0*lift(1/Mod(m0,q));
  for(i=1,#rx,for(j=1,#ry,
    coef=lift(Mod(rx[i],q)/Mod(ry[j]*C0,q));
    t0=coef*X^(p-1)*Y;
    z0=sum(k=1,N,profiles[1][k]*t0^(k-1));
    z1=sum(k=1,N,profiles[2][k]*t0^(k-1));
    u0=1-q*cc*z0;u1=1-q*cc*z1;
    g0=ar72rayvec(bnr,nf,u0,m,q);
    g1=ar72rayvec(bnr,nf,u1,m,q);
    good=select(a->sum(k=1,#g0,(g0[k]+a*g1[k])%q!=0)==0,vector(q,i,i-1));
    if(#good,allEmpty=0);
    listput(rows,[rx[i],ry[j],g0,g1,good]);
    print("AR72_PAIR ",[rx[i],ry[j],g0,g1,good])
  ));
  ar72assert(#rows==#rx*#ry,"incomplete root pairs");
  print("AR72_COMPLETE ",[#rows,allEmpty,withCore]);
  if(allEmpty,print("AR72_EXCLUDED_SINGULAR_UNDER_HYPOTHESES"),print("AR72_COMPATIBLE_PROFILES_REMAIN"));
  return(Vec(rows));
};
