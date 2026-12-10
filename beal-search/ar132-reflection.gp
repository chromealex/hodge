\\ AR132: small independent check, optional degree-66 upper certificate.
ar132_assert(b,m)=if(!b,error(m));
ar132_run(mode=0)={
 my(P=if(mode,x^33-492*x^22+48*x^11-64,x^3-5),V=polcompositum(P,x^2+11),R,B,c);
 ar132_assert(#V==1,"unique compositum");
 R=polredbest(V[1]);
 ar132_assert(poldegree(R)==if(mode,66,6),"compositum degree");
 B=bnfinit(R);
 print("AR132_FIELD_DISC ",B.disc);print("AR132_FIELD_SIGNATURE ",B.sign);
 if(!mode,ar132_assert(B.disc==-606436875&&B.sign==[0,3],"degree-six discriminant and signature"));
 c=sum(i=1,#B.cyc,B.cyc[i]%2==0);
 print("AR132_PROVISIONAL_ORDINARY_2_RANK ",c);
 ar132_assert(bnfcertify(B,1)==1,"class quotient not certified");
 print("AR132_CERTIFIED_ORDINARY_2_RANK_UPPER ",c);
 if(mode,
   if(c<=1,print("AR132_DEG66_S_RANK_ZERO_BY_EVENNESS")),
   ar132_assert(c==0,"small field parity");
   print("AR132_DEG6_ODD_CLASS_CERTIFIED")
 );
 print("AR132_COMPLETE ",mode);
};
