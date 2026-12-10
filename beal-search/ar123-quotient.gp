\\ Load after ar121-localization.gp.  Certify an upper bound, not a basis.
ar123_virtual(nf,C,F)={
 my(I=idealhnf(nf,1),S=concat(C[7],C[9]),v);
 for(i=1,matsize(F)[1],if(F[i,2]%2,I=idealmul(nf,I,idealhnf(nf,F[i,1]))));
 for(i=1,#S,v=idealval(nf,I,S[i])%2;if(v,I=idealdiv(nf,I,S[i])));
 ar121_assert(idealispower(nf,I,2),"candidate not a virtual squareclass");
 1
};
ar123_run(mode)={
 my(R=x^33-492*x^22+48*x^11-64,N=nfinit(R),C,B,data,V,A,r,c,upper);
 ar121_assert(N.disc==D33,"field");
 C=ar121_context(N);ar121_selftest(N,C);
 if(mode==0,
   B=bnfinit(R);
   c=sum(i=1,#B.cyc,B.cyc[i]%2==0);
   print("AR123_PROVISIONAL_ORDINARY_CYCLIC ",B.cyc);
   print("AR123_PROVISIONAL_ORDINARY_2_RANK ",c);
   writebin("ar123-class-provisional.gpbin",B);
   ar121_assert(bnfcertify(B,1)==1,"class quotient not certified");
   print("AR123_CERTIFIED_ORDINARY_2_RANK_UPPER ",c);
   print("AR123_QUOTIENT_COMPLETE");
 , 
   B=bnfinit(R,1);C=ar121_context(B.nf);
   data=ar121_globals(B,C);V=data[3];
   for(i=1,#V,ar123_virtual(B.nf,C,V[i]));
   A=Mat(vector(#V,i,ar121_factcol(B.nf,C,V[i])));
   ar121_assert(A==data[2],"matrix replay");
   r=ar121_rank(A);
   print("AR123_VERIFIED_VIRTUAL_COUNT ",#V);
   print("AR123_VERIFIED_LOCALIZATION_RANK_LOWER ",r);
   writebin("ar123-matrix.gpbin",[B.nf,V,A]);
   print("AR123_MATRIX_COMPLETE");
 );
};
