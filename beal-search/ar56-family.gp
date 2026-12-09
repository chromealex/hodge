\\ AR56: certified fixed-core family certificate. Load then call ar56(A0,C0,p,r,q).
\\ Never label an exclusion before full bnfcertify. AR56 export path not GP-runtime tested.
ar56assert(ok,msg) = {if(!ok,error(msg));};
ar56log(nf,bid,idx,q,u) = {
  my(v=ideallog(nf,u,bid));
  return(vector(#idx,i,lift(Mod(v[idx[i]],q)))~);
};
ar56rank(M,q) = matrank(Mod(M,q));
ar56(A0,C0,p,r,q) = {
  my(N=p*r, comps, P, X, Y, red, change, bnf, nf, bid, idx, cols=List(), fu, cyc, gens, I, J, beta, result, gen, M, rk, t, f, gamma, z, excluded=0, survived=0, skipped=0, rowrank, ker, w, sep, qclass);
  ar56assert(A0>1 && C0>1 && gcd(A0,C0)==1,"invalid cores");
  ar56assert(isprime(p)&&isprime(r)&&isprime(q)&&p!=r&&p>2&&r>2&&q>max(p,r),"invalid signature");
  ar56assert(gcd(q,A0*C0)==1,"q divides cores");
  ar56assert(polisirreducible(x^p-C0)&&polisirreducible(x^r-A0),"reducible radical");
  comps=polcompositum(x^p-C0,x^r-A0,1);
  ar56assert(#comps==1,"unexpected compositum count");
  P=comps[1][1]; X=comps[1][2]; Y=comps[1][3];
  ar56assert(poldegree(P)==N,"wrong degree");
  red=polredbest(P,1); change=red[2];
  X=subst(lift(X),x,change); Y=subst(lift(Y),x,change); P=red[1];
  ar56assert(X^p==C0 && Y^r==A0,"embedding check failed");
  print("AR56_BNF_START ",[A0,C0,p,r,q], " POL=",P);
  bnf=bnfinit(P,1);
  ar56assert(bnfcertify(bnf)==1,"BNF not fully certified");
  nf=bnf.nf;
  ar56assert(nf.sign[1]==1 && nf.sign[2]==(N-1)/2,"signature mismatch");
  ar56assert(gcd(nf.disc,q)==1,"q ramified");
  print("AR56_BNF_CERTIFIED ",bnf.cyc);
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
  ar56assert(matsize(ker)[1]==N && matsize(ker)[2]==N-rk,"left kernel dimension");
  ar56assert(Mod(M~,q)*ker==matrix(matsize(M)[2],N-rk),"left kernel failure");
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
        ar56assert(Mod(w,q)*Mod(M,q)==vector(matsize(M)[2]),"functional does not annihilate image");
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
