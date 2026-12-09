\\ AR58: two shallow scale certificates for a certified class-number-one field.
\\ Uses ar57prepare/ar57validate; do not invoke the internal scan directly.
read("beal-search/ar57-batch.gp");
ar58tame(A0,C0,p,r) = {
  my(no_p=(A0*C0)%p==0 || Mod(C0,p^2)^(p-1)!=1,
     no_r=(A0*C0)%r==0 || Mod(A0,r^2)^(r-1)!=1);
  return([no_p,no_r]);
};
ar58scan_internal(ctx,q) = {
  my(A0=ctx[2],C0=ctx[3],p=ctx[4],r=ctx[5],N=p*r,X=ctx[7],Y=ctx[8],bnf=ctx[9],nf=bnf.nf,bid,idx,cols=List(),fu=bnf.fu,M,rk,ker,z,w,sep,ok,rows=List(),u);
  ar56assert(isprime(q)&&q>max(p,r)&&q<=10000,"invalid q");
  ar56assert(gcd(q,A0*C0)==1&&gcd(nf.disc,q)==1,"ramified q or q divides cores");
  ar56assert(#bnf.cyc==0,"AR58 requires trivial certified class group");
  bid=idealstar(nf,q^2,1);
  idx=select(i->bid.cyc[i]%q==0,vector(#bid.cyc,i,i));
  ar56assert(#idx==N && #fu==(N-1)/2,"dimension mismatch");
  listput(cols,vector(N,i,0)~);
  for(i=1,#fu,listput(cols,ar56log(nf,bid,idx,q,fu[i])));
  M=Mat(Vec(cols)); rk=ar56rank(M,q);
  ar56assert(rk<=#fu,"unit rank bound");
  ker=matker(Mod(M~,q));
  ar56assert(matsize(ker)[1]==N&&matsize(ker)[2]==N-rk,"kernel dimension");
  print("AR58_CERT_HEADER ",[1,A0,C0,p,r,q,N,rk,apply(v->Vec(v),Vec(cols))]);
  for(side=1,2,
    if(side==1,u=1-N*q*Y/X,u=1-N*q*X/Y);
    z=ar56log(nf,bid,idx,q,u);
    ok=ar56rank(matconcat([M,Mat([z])]),q)>rk;
    w=[];
    if(ok,
      for(k=1,matsize(ker)[2],
        sep=ker[,k]~*Mod(z,q);
        if(sep!=0,w=Vec(lift(ker[,k]/sep));break);
      );
      ar56assert(#w==N,"missing separator");
      ar56assert(lift(Mod(w,q)*Mod(M,q))==vector(matsize(M)[2]),"bad separator kernel");
      ar56assert(Mod(w,q)*Mod(z,q)==1,"bad separator value");
    );
    print("AR58_CERT_ROW ",[side,ok,Vec(z),w]);
    listput(rows,ok);
  );
  print("AR58_CERT_FOOTER ",[q,Vec(rows)]);
  return(concat([q],Vec(rows)));
};
ar58batch(ctx,qs) = {
  my(tame,results=List(),res);
  ar56assert(type(qs)=="t_VEC"&&#qs>0&&#Set(qs)==#qs,"bad q list");
  ar57validate(ctx);
  ar56assert(#ctx[9].cyc==0,"AR58 requires trivial certified class group");
  tame=ar58tame(ctx[2],ctx[3],ctx[4],ctx[5]);
  print("AR58_TAME ",tame);
  print("AR58_BATCH_START ",[ctx[2],ctx[3],ctx[4],ctx[5],qs]);
  for(i=1,#qs,res=ar58scan_internal(ctx,qs[i]);listput(results,res));
  print("AR58_BATCH_COMPLETE ",Vec(results));
  return(Vec(results));
};
