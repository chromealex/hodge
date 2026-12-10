\\ Load AR121, AR123, AR124 first.
ar125_from_candidates(nf,C,V)={
 my(H=ar124_context(nf,C),A,M,B,Q,R,K,F);
 ar121_assert(#V>0,"nonempty candidate list");
 for(i=1,#V,ar123_virtual(nf,C,V[i]));
 A=Mat(vector(#V,i,ar124_fact(nf,C,H,V[i])));
 M=Mat(vector(#V,i,ar121_factcol(nf,C,V[i])));
 B=Mat(vector(#V,i,concat(A[,i],M[,i])));
 Q=ar121_rank(A);R=ar121_rank(M);
 ar121_assert(Q<=23&&R<=22&&ar121_rank(B)==Q,"local quotient rank bounds");
 K=lift(matker(ar121_mod2(A[1..42,])));
 if(matsize(K)[2]>0,
   F=lift(ar121_mod2(A[43..48,]*K));
   for(j=1,matsize(F)[2],
     ar121_assert((F[1,j]+F[2,j]+F[3,j])%2==0&&F[4,j]==0&&F[6,j]==0,"principal ideal character relations")
   );
   ar121_assert(ar121_rank(F)<=3,"S span cap")
 );
 print("AR125_LOCAL_IMAGE_RANK_LOWER ",Q);
 print("AR125_CONSTRAINT_RANK_LOWER ",R);
 print("AR125_LOCAL_SELMER_DIMENSION_UPPER ",23-R);
 print("AR125_LOCAL_SELMER_DIMENSION_LOWER ",Q-R);
 if(Q==23,print("AR125_FULL_LOCAL_IMAGE_CERTIFIED"));
 if(R==22,print("AR125_KNOWN_POINT_LINE_CERTIFIED"));
 print("AR125_LOCAL_IMAGE_COMPLETE");
 [Q,R]
};
ar125_selftest()={
 my(N=nfinit(x^33-492*x^22+48*x^11-64),C=ar121_context(N),X=C[2],ep=C[3],ro=C[1],l=-4-X+2*X^2,a,V,r);
 ar124_selftest();
 a=[-1,ep,X-2,l,11/l,3*(ro^2/ep-1)];
 V=vector(#a,i,Mat([a[i],1]));
 r=ar125_from_candidates(N,C,V);
 ar121_assert(r==[6,5],"explicit local ranks");
 print("AR125_SELFTEST_COMPLETE");
};
ar125_replay(path)={
 my(D=read(path),nf=D[1],V=D[2],C=ar121_context(nf),r);
 ar121_assert(nf.disc==D33,"matrix artifact field");
 r=ar125_from_candidates(nf,C,V);
 ar121_assert(r[2]==ar121_rank(D[3]),"AR123 rank replay");
 r
};
