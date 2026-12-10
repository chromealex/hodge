\\ Load ar121-localization.gp and ar128-prime-audit.gp first.
ar141_run(p)={
 my(R=x^33-492*x^22+48*x^11-64,B,N,V,m,k=1);
 ar121_assert(p==15540823||p==20789407,"selected prime");
 B=bnfinit(R,1);N=B.nf;
 ar121_assert(N.disc==D33,"field");
 V=idealprimedec(N,p);
 ar121_assert(#V==33&&sum(j=1,#V,V[j][3]==1&&V[j][4]==1)==33,"fully split primes");
 for(j=1,#V,
   m=ar128_primecheck(B,V[j]);
   ar121_assert(m%2==1,"odd principal power");
   k=max(k,m);
   print("AR141_VERIFIED_IDEAL ",[p,j,m])
 );
 print("AR141_ODD_PRIME_IDEALS_COMPLETE ",[p,#V,k]);
 print("AR141_COMPLETE ",p);
};
