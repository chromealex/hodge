\\ AR57: certified BNF reuse; AR56-compatible linear certificate blocks.
\\ Use ar57batch only, not the internal single-q worker.
read("beal-search/ar56-family.gp");
ar57prepare(A0,C0,p,r) = {
  my(N=p*r, comps, P, X, Y, red, change, bnf);
  ar56assert(A0>1 && C0>1 && gcd(A0,C0)==1,"invalid cores");
  ar56assert(isprime(p)&&isprime(r)&&p!=r&&p>2&&r>2,"invalid radical degrees");
  ar56assert(polisirreducible(x^p-C0)&&polisirreducible(x^r-A0),"reducible radical");
  comps=polcompositum(x^p-C0,x^r-A0,1);
  ar56assert(#comps==1,"unexpected compositum count");
  P=comps[1][1]; X=comps[1][2]; Y=comps[1][3];
  ar56assert(poldegree(P)==N,"wrong degree");
  red=polredbest(P,1); change=red[2];
  X=subst(lift(X),x,change); Y=subst(lift(Y),x,change); P=red[1];
  ar56assert(X^p==C0 && Y^r==A0,"embedding check failed");
  print("AR57_BNF_START ",[A0,C0,p,r]," POL=",P);
  bnf=bnfinit(P,1);
  return([1,A0,C0,p,r,P,X,Y,bnf]);
};
ar57validate(ctx) = {
  ar56assert(type(ctx)=="t_VEC" && #ctx==9 && ctx[1]==1,"bad cache schema");
  my(A0=ctx[2],C0=ctx[3],p=ctx[4],r=ctx[5],P=ctx[6],X=ctx[7],Y=ctx[8],bnf=ctx[9],N=p*r,nf=bnf.nf);
  ar56assert(A0>1 && C0>1 && gcd(A0,C0)==1,"invalid cores");
  ar56assert(isprime(p)&&isprime(r)&&p!=r&&p>2&&r>2,"invalid radical degrees");
  ar56assert(poldegree(P)==N && polisirreducible(P) && nf.pol==P,"wrong cached field");
  ar56assert(polisirreducible(x^p-C0)&&polisirreducible(x^r-A0),"reducible radical");
  ar56assert(X^p==C0 && Y^r==A0 && X==Mod(lift(X),P) && Y==Mod(lift(Y),P),"cached radical mismatch");
  ar56assert(nf.sign[1]==1 && nf.sign[2]==(N-1)/2,"signature mismatch");
  ar56assert(#bnf.fu==(N-1)/2,"unit count mismatch");
  ar56assert(bnfcertify(bnf)==1,"BNF not fully certified");
  print("AR57_BNF_CERTIFIED ",bnf.cyc);
  return(1);
};
ar57scan_internal(ctx,q) = {
  my(A0=ctx[2], C0=ctx[3], p=ctx[4], r=ctx[5], N=p*r, X=ctx[7],Y=ctx[8],bnf=ctx[9],nf=bnf.nf,bid,idx,cols=List(),fu,cyc,gens,I,J,beta,result,gen,M,rk,t,f,gamma,z,excluded=0,survived=0,skipped=0,rowrank,ker,w,sep,qclass);
  ar56assert(isprime(q)&&q>max(p,r)&&q<=10000,"invalid q");
  ar56assert(gcd(q,A0*C0)==1 && gcd(nf.disc,q)==1,"q ramified or divides cores");
  print("AR57_Q_START ",q);
  bid=idealstar(nf,q^2,1);
  idx=select(i->bid.cyc[i]%q==0,vector(#bid.cyc,i,i));
  ar56assert(#idx==N,"wrong local target dimension");
  listput(cols,vector(N,i,0)~);
  fu=bnf.fu; ar56assert(#fu==(N-1)/2,"unit count mismatch");
  for(i=1,#fu,
    listput(cols,ar56log(nf,bid,idx,q,fu[i]));
  );
  cyc=bnf.cyc; gens=bnf.gen;
  for(i=1,#cyc,
    if(cyc[i]%q==0,
      I=idealpow(nf,gens[i],cyc[i]/q);
      beta=idealcoprime(nf,I,idealhnf(nf,q));
      J=idealmul(nf,I,beta);
      ar56assert(gcd(idealnorm(nf,J),q)==1,"class lift not coprime");
      I=idealpow(nf,J,q);
      result=bnfisprincipal(bnf,I,3);
      ar56assert(vecsum(apply(abs,result[1]))==0,"q-class power not principal");
      gen=result[2];
      ar56assert(#gen>0,"missing class-lift generator");
      ar56assert(idealhnf(nf,gen)==I,"principal generator mismatch");
      listput(cols,ar56log(nf,bid,idx,q,gen));
    );
  );
  M=Mat(Vec(cols)); rk=ar56rank(M,q);
  ar56assert(rk<=#fu+#select(n->n%q==0,cyc),"virtual image rank bound");
  print("AR56_IMAGE_RANK ",rk," TARGET ",N);
  qclass=#select(n->n%q==0,cyc);
  ker=matker(Mod(M~,q));
  if(rk<N,
    ar56assert(matsize(ker)[1]==N && matsize(ker)[2]==N-rk,"left kernel dimension");
    ar56assert(lift(Mod(M~,q)*ker)==matrix(matsize(M)[2],N-rk),"left kernel failure"),
    ar56assert(matsize(ker)[2]==0,"unexpected full-rank kernel")
  );
  print("AR56_CERT_HEADER ",[1,A0,C0,p,r,q,N,rk,qclass,apply(v->Vec(v),Vec(cols))]);
  for(u=1,q-1,
    if((C0^r-A0^p*u^N)%q==0, skipped+=q; next);
    for(j=0,q-1,
      t=u+q*j;
      f=C0^r-A0^p*t^N;
      gamma=(X-t*Y)^N*f/((X^r-A0*t^r)^p*(C0-t^p*Y^p)^r);
      z=ar56log(nf,bid,idx,q,gamma);
      rowrank=ar56rank(matconcat([M,Mat([z])]),q);
      if(rowrank>rk,
        w=[];
        for(k=1,matsize(ker)[2],
          sep=ker[,k]~*Mod(z,q);
          if(sep!=0,w=Vec(lift(ker[,k]/sep));break);
        );
        ar56assert(#w==N,"missing separating functional");
        ar56assert(lift(Mod(w,q)*Mod(M,q))==vector(matsize(M)[2]),"functional does not annihilate image");
        ar56assert(Mod(w,q)*Mod(z,q)==1,"functional does not separate");
        excluded++; print("AR56_CERT_ROW ",[t,1,Vec(z),w]),
        survived++; print("AR56_CERT_ROW ",[t,0,Vec(z),[]])
      );
    );
  );
  ar56assert(excluded+survived+skipped==q*(q-1),"row count mismatch");
  print("AR56_CERT_FOOTER ",[excluded,survived,skipped,rk,N]);
  print("AR56_COMPLETE ",[excluded,survived,skipped,rk,N]);
  return([excluded,survived,skipped,rk,N]);
};

ar57batch(ctx,qs,cachepath) = {
  my(A0=ctx[2],C0=ctx[3],p=ctx[4],r=ctx[5],results=List(),row);
  ar56assert(type(qs)=="t_VEC" && #qs>0 && #Set(qs)==#qs,"empty or duplicate q list");
  for(i=1,#qs,
    ar56assert(isprime(qs[i]) && qs[i]>max(p,r) && qs[i]<=10000 && gcd(qs[i],A0*C0)==1,"invalid batch q");
  );
  ar57validate(ctx);
  if(cachepath!="",writebin(cachepath,ctx);print("AR57_CACHE_SAVED ",cachepath));
  print("AR57_BATCH_START ",[A0,C0,p,r,qs]);
  for(i=1,#qs,
    row=ar57scan_internal(ctx,qs[i]);
    listput(results,concat([qs[i]],row));
  );
  print("AR57_BATCH_COMPLETE ",Vec(results));
  return(Vec(results));
};
