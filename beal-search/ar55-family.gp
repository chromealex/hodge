\\ AR55: certified fixed-core family certificate. Load then call ar55(A0,C0,p,r,q).
\\ Never label an exclusion before full bnfcertify. This file is not yet GP-runtime tested.
ar55assert(ok,msg) = {if(!ok,error(msg));};
ar55log(nf,bid,idx,q,u) = {
  my(v=ideallog(nf,u,bid));
  return(vector(#idx,i,lift(Mod(v[idx[i]],q)))~);
};
ar55rank(M,q) = matrank(Mod(M,q));
ar55(A0,C0,p,r,q) = {
  my(N=p*r, comps, P, X, Y, red, change, bnf, nf, bid, idx, cols=List(), fu, cyc, gens, I, J, beta, result, gen, M, rk, t, f, gamma, z, excluded=0, survived=0, skipped=0, rowrank);
  ar55assert(A0>1 && C0>1 && gcd(A0,C0)==1,"invalid cores");
  ar55assert(isprime(p)&&isprime(r)&&isprime(q)&&p!=r&&p>2&&r>2&&q>max(p,r),"invalid signature");
  ar55assert(gcd(q,A0*C0)==1,"q divides cores");
  ar55assert(polisirreducible(x^p-C0)&&polisirreducible(x^r-A0),"reducible radical");
  comps=polcompositum(x^p-C0,x^r-A0,1);
  ar55assert(#comps==1,"unexpected compositum count");
  P=comps[1][1]; X=comps[1][2]; Y=comps[1][3];
  ar55assert(poldegree(P)==N,"wrong degree");
  red=polredbest(P,1); change=red[2];
  X=subst(lift(X),x,change); Y=subst(lift(Y),x,change); P=red[1];
  ar55assert(X^p==C0 && Y^r==A0,"embedding check failed");
  print("AR55_BNF_START ",[A0,C0,p,r,q], " POL=",P);
  bnf=bnfinit(P,1);
  ar55assert(bnfcertify(bnf)==1,"BNF not fully certified");
  nf=bnf.nf;
  ar55assert(nf.sign[1]==1 && nf.sign[2]==(N-1)/2,"signature mismatch");
  ar55assert(gcd(nf.disc,q)==1,"q ramified");
  print("AR55_BNF_CERTIFIED ",bnf.cyc);
  bid=idealstar(nf,q^2,1);
  idx=select(i->bid.cyc[i]%q==0,vector(#bid.cyc,i,i));
  ar55assert(#idx==N,"wrong local target dimension");
  listput(cols,vector(N,i,0)~);
  fu=bnf.fu; ar55assert(#fu==(N-1)/2,"unit count mismatch");
  for(i=1,#fu,
    listput(cols,ar55log(nf,bid,idx,q,fu[i]));
  );
  cyc=bnf.cyc; gens=bnf.gen;
  for(i=1,#cyc,
    if(cyc[i]%q==0,
      I=idealpow(nf,gens[i],cyc[i]/q);
      beta=idealcoprime(nf,I,idealhnf(nf,q));
      J=idealmul(nf,I,beta);
      ar55assert(gcd(idealnorm(nf,J),q)==1,"class lift not coprime");
      I=idealpow(nf,J,q);
      result=bnfisprincipal(bnf,I,3);
      ar55assert(vecsum(apply(abs,result[1]))==0,"q-class power not principal");
      gen=result[2];
      ar55assert(#gen>0,"missing class-lift generator");
      ar55assert(idealhnf(nf,gen)==I,"principal generator mismatch");
      listput(cols,ar55log(nf,bid,idx,q,gen));
    );
  );
  M=Mat(Vec(cols)); rk=ar55rank(M,q);
  ar55assert(rk<=#fu+#select(n->n%q==0,cyc),"virtual image rank bound");
  print("AR55_IMAGE_RANK ",rk," TARGET ",N);
  for(u=1,q-1,
    if((C0^r-A0^p*u^N)%q==0, skipped+=q; next);
    for(j=0,q-1,
      t=u+q*j;
      f=C0^r-A0^p*t^N;
      gamma=(X-t*Y)^N*f/((X^r-A0*t^r)^p*(C0-t^p*Y^p)^r);
      z=ar55log(nf,bid,idx,q,gamma);
      rowrank=ar55rank(matconcat([M,Mat([z])]),q);
      if(rowrank>rk,
        excluded++; print("AR55_EXCLUDED_RATIO ",t," MOD ",q^2),
        survived++; print("AR55_NOT_EXCLUDED ",t," MOD ",q^2)
      );
    );
  );
  ar55assert(excluded+survived+skipped==q*(q-1),"row count mismatch");
  print("AR55_COMPLETE ",[excluded,survived,skipped,rk,N]);
  return([excluded,survived,skipped,rk,N]);
};
