\\ Load AR121 and AR128 before this driver.
ar130_run()={
 my(R=x^33-492*x^22+48*x^11-64,B=bnfinit(R,1),N=B.nf,ps=[241,769,1297,1429,1627],V,m,k);
 ar121_assert(N.disc==D33,"field");
 for(i=1,#ps,
   V=idealprimedec(N,ps[i]);
   ar121_assert(#V==18&&sum(j=1,#V,V[j][3]==1&&V[j][4]==1)==3&&sum(j=1,#V,V[j][3]==1&&V[j][4]==2)==15,"prime factors");
   k=1;
   for(j=1,#V,m=ar128_primecheck(B,V[j]);k=max(k,m));
   print("AR130_ODD_PRIME_IDEALS_COMPLETE ",[ps[i],#V,k])
 );
 print("AR130_ALL_COMPLETE");
};
