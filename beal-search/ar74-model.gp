\\ AR74: exact rectangle hyperelliptic model generator. GP runtime untested here.
\\ Input nu coefficients in basis X^i Y^j, index 1+i+p*j.
\\ Does not certify compatibility, virtual units, or rational points.
ar74assert(ok,msg)={if(!ok,error(msg));};
ar74extend(pol,vals,other)={
  my(comps=polcompositum(pol,other,1),rec,pnew,newvals,red,ch);
  ar74assert(#comps==1,"unexpected compositum count");
  rec=comps[1];pnew=rec[1];
  newvals=concat(vector(#vals,i,subst(lift(vals[i]),x,rec[2])),[rec[3]]);
  red=polredbest(pnew,1);ch=red[2];
  newvals=vector(#newvals,i,subst(lift(newvals[i]),x,ch));
  return([red[1],newvals]);
};
ar74eval(nu,p,r,X,Y)=sum(i=0,p-1,sum(j=0,r-1,nu[1+i+p*j]*X^i*Y^j));
ar74vec(u,n)=vector(n,i,polcoef(lift(u),i-1))~;
ar74desc(u,B,theta,n)={
  my(v=matinverseimage(B,ar74vec(u,n)),pol);
  ar74assert(#v==matsize(B)[2],"coefficient not in descended field");
  pol=Polrev(Vec(v));
  ar74assert(subst(pol,x,theta)==u,"subfield embedding reconstruction");
  return(pol);
};
ar74model(A0,C0,p,r,q,nu)={
  my(N=p*r,n=N*(p-1)*(r-1),f=n/4,ctx,pol,X,Y,P,Q,up,um,mu,delta,S,d,m,theta,Fpol,B,E,O,H1,H2,coeffs,ef,of,hf1,hf2,df);
  ar74assert(A0>1&&C0>1&&gcd(A0,C0)==1,"invalid cores");
  ar74assert(isprime(p)&&isprime(r)&&isprime(q)&&min([p,r,q])>2&&p!=r&&p!=q&&r!=q,"invalid signature");
  ar74assert(gcd(q,A0*C0)==1,"q divides cores");
  ar74assert(polisirreducible(x^p-C0)&&polisirreducible(x^r-A0),"reducible radical");
  ar74assert(#nu==N&&sum(i=1,N,nu[i]!=0)>0,"bad representative");
  pol=x^p-C0;
  ctx=ar74extend(pol,[Mod(x,pol)],x^r-A0);
  ctx=ar74extend(ctx[1],ctx[2],polcyclo(p));
  ctx=ar74extend(ctx[1],ctx[2],polcyclo(r));
  pol=ctx[1];X=ctx[2][1];Y=ctx[2][2];P=ctx[2][3];Q=ctx[2][4];
  ar74assert(poldegree(pol)==n&&X^p==C0&&Y^r==A0&&P^p==1&&Q^r==1&&P!=1&&Q!=1,"embedding identities");
  up=ar74eval(nu,p,r,X*P,Y*Q)*ar74eval(nu,p,r,X/P,Y/Q);
  um=ar74eval(nu,p,r,X*P,Y/Q)*ar74eval(nu,p,r,X/P,Y*Q);
  ar74assert(up!=0&&um!=0,"zero conjugate");
  mu=up/um;
  delta=(P-1/P)*(Q-1/Q);S=(P+1/P)*(Q+1/Q);
  ar74assert(delta!=0&&mu+1!=0,"Cayley chart");
  d=delta^2;m=(mu-1)/(delta*(mu+1));
  ar74assert(mu==(1+delta*m)/(1-delta*m),"Cayley reconstruction");
  theta=X+Y+P+1/P+Q+1/Q;
  Fpol=minpoly(theta);
  ar74assert(poldegree(Fpol)==f&&subst(Fpol,x,theta)==0,"subfield generator degree");
  B=Mat(vector(f,i,ar74vec(theta^(i-1),n)));
  ar74assert(matrank(B)==f,"subfield basis rank");
  E=vector(q+1,i,my(k=i-1);binomial(q,k)*if(k%2,m*d^((k+1)/2),d^(k/2)));
  O=vector(q+1,i,my(k=i-1);binomial(q,k)*if(k%2,d^((k-1)/2),m*d^(k/2)));
  H1=vector(q+1,i,E[i]+(S-4)*O[i]);
  H2=vector(q+1,i,E[i]+(S+4)*O[i]);
  coeffs=vector(2*q+1,k,sum(i=max(1,k-q),min(q+1,k),H1[i]*H2[k+1-i]));
  df=2*q;while(df>=0&&coeffs[df+1]==0,df--);
  ar74assert(df==2*q||df==2*q-1,"hyperelliptic degree");
  ef=vector(q+1,i,ar74desc(E[i],B,theta,n));
  of=vector(q+1,i,ar74desc(O[i],B,theta,n));
  hf1=vector(q+1,i,ar74desc(H1[i],B,theta,n));
  hf2=vector(q+1,i,ar74desc(H2[i],B,theta,n));
  coeffs=vector(df+1,i,ar74desc(coeffs[i],B,theta,n));
  print("AR74_FIELD ",[Fpol,f]);
  print("AR74_E ",ef);print("AR74_O ",of);
  print("AR74_FACTORS ",[hf1,hf2]);
  print("AR74_HYPERELLIPTIC_COEFFICIENTS_ASCENDING ",coeffs);
  print("AR74_COMPLETE_MODEL_ONLY ",[p,r,q,q-1,f,df]);
  return([Fpol,coeffs,ef,of,ar74desc(S,B,theta,n)]);
};
ar74demo()={
  my(nu=vector(15));
  nu[1]=1;nu[2]=1;nu[4]=1;
  print("AR74_SYNTHETIC_REPRESENTATIVE_ONLY: nu=1+X+Y");
  return(ar74model(2,3,3,5,11,nu));
};
