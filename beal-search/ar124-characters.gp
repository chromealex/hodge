\\ Load ar121-localization.gp and ar123-quotient.gp first.
ar124_context(nf,C)={
 my(X=C[2],out=vector(2),bid,d,a,L);
 for(i=1,2,
   d=C[6][i][1][4];bid=C[6][i][2];
   a=ar121_log(nf,bid,1+4*if(d==1,1,X));
   ar121_assert(ar121_rank(Mat(a))==1,"unramified dyadic generator");
   L=lift(matker(ar121_mod2(Mat(a)~)))~;
   ar121_assert(matsize(L)==[11*d,11*d+1]&&ar121_rank(L)==11*d,"unramified annihilator");
   ar121_assert(ar121_rank(Mat(L*a))==0,"terminal kernel");
   out[i]=L
 );out
};
ar124_atom(nf,C,H,a)={
 my(out=List(),chars=List(),z,b,w);
 for(i=1,2,
   z=ar121_unit(nf,C[6][i][1],C[1],a);
   b=ar121_log(nf,C[6][i][2],z[2]);
   listput(out,z[1]);
   w=lift(ar121_mod2(H[i]*b));
   for(j=1,#w,listput(out,w[j]));
 );
 for(i=1,3,
   z=ar121_odd(nf,C[7][i],C[5],C[8][i],a);
   listput(out,z[1]);listput(chars,z[2]);
 );
 for(i=1,3,
   z=ar121_odd(nf,C[9][i],C[11][i],C[10][i],a);
   listput(out,z[1]);listput(chars,z[2]);
 );
 listput(out,if(nfeltnorm(nf,a)<0,1,0));
 ar121_assert(#out==42&&#chars==6,"unramified profile dimensions");
 concat(Vec(out),Vec(chars))~
};
ar124_fact(nf,C,H,F)={
 my(v=vectorv(48));
 for(i=1,matsize(F)[1],if(F[i,2]%2,v+=ar124_atom(nf,C,H,F[i,1])));
 v%2
};
ar124_from_candidates(nf,C,V)={
 my(H=ar124_context(nf,C),A,M,U,F,K,T,r);
 for(i=1,#V,ar123_virtual(nf,C,V[i]));
 A=Mat(vector(#V,i,ar124_fact(nf,C,H,V[i])));
 U=A[1..42,];F=A[43..48,];
 K=lift(matker(ar121_mod2(U)));
 if(matsize(K)[2]==0,r=0,T=matrix(6,0),
   ar121_assert(ar121_rank(U*K)==0,"kernel replay");
   T=lift(ar121_mod2(F*K));r=ar121_rank(T)
 );
 M=Mat(vector(#V,i,ar121_factcol(nf,C,V[i])));
 print("AR124_VERIFIED_CANDIDATES ",#V);
 print("AR124_UNRAMIFIED_COEFFICIENT_NULLITY ",matsize(K)[2]);
 print("AR124_S_FROBENIUS_MATRIX ",T);
 print("AR124_CERTIFIED_S_SPAN_LOWER ",r);
 print("AR124_VERIFIED_LOCALIZATION_RANK_LOWER ",ar121_rank(M));
 print("AR124_CHARACTER_COMPLETE");
 [r,ar121_rank(M),T]
};
ar124_selftest()={
 my(N=nfinit(x^33-492*x^22+48*x^11-64),C=ar121_context(N),X=C[2],ep=C[3],ro=C[1],l=-4-X+2*X^2,a,V,H,A);
 ar121_selftest(N,C);
 H=ar124_context(N,C);
 a=[-1,ep,X-2,l,11/l,3*(ro^2/ep-1)];
 V=vector(#a,i,Mat([a[i],1]));
 for(i=1,#V,ar123_virtual(N,C,V[i]));
 A=Mat(vector(#a,i,ar124_atom(N,C,H,a[i])));
 ar121_assert(ar121_rank(A[1..42,])==6,"explicit unramified test");
 print("AR124_BASE_UNRAMIFIED_RANK 6");
 print("AR124_SELFTEST_COMPLETE");
};
ar124_replay(path)={
 my(D=read(path),nf=D[1],V=D[2],C=ar121_context(nf),r);
 ar121_assert(nf.disc==D33,"matrix artifact field");
 r=ar124_from_candidates(nf,C,V);
 ar121_assert(r[2]==ar121_rank(D[3]),"AR123 rank replay");
 r
};
