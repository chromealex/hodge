\\ Load ar121-localization.gp first. Conditional generation audit, not an unconditional bound.
ar128_factideal(N,F)={
 my(I=idealhnf(N,1));
 ar121_assert(type(F)=="t_MAT"&&matsize(F)[2]==2,"compact generator format");
 for(i=1,matsize(F)[1],if(F[i,2],
   I=idealmul(N,I,idealpow(N,idealhnf(N,F[i,1]),F[i,2]))
 ));
 idealhnf(N,I)
};
ar128_primecheck(B,P)={
 my(N=B.nf,cy=B.cyc,c=bnfisprincipal(B,P,0),m=1,J,F);
 ar121_assert(#c==#cy,"provisional class vector dimension");
 for(i=1,#cy,m=lcm(m,cy[i]/gcd(cy[i],c[i])));
 ar121_assert(m%2==1,"odd principal power not found");
 J=idealhnf(N,idealpow(N,P,m));
 F=ar121_principal(B,J);
 ar121_assert(ar128_factideal(N,F)==J,"exact principal ideal equality");
 m
};
ar128_run(lo=2,hi=67)={
 my(R=x^33-492*x^22+48*x^11-64,B=bnfinit(R,1),N=B.nf,V,count=0,skipped=0,np=0,m,maxm=1,bound=113179);
 ar121_assert(2<=lo&&lo<=hi&&hi<=bound&&N.disc==D33,"field and range");
 forprime(p=lo,hi,
   np++;
   if(p==3||p==11,skipped+=#idealprimedec(N,p);next);
   V=idealprimedec(N,p);
   for(j=1,#V,
     if(p^V[j][4]>bound,next);
     m=ar128_primecheck(B,V[j]);
     count++;maxm=max(m,maxm);
     if(count%100==0,print("AR128_PROGRESS ",[lo,hi,p,count]))
   )
 );
 print("AR128_RANGE ",[lo,hi]);
 print("AR128_RATIONAL_PRIME_COUNT ",np);
 print("AR128_VERIFIED_IDEALS ",count);
 print("AR128_S_PRIMES_SKIPPED ",skipped);
 print("AR128_MAX_ODD_POWER ",maxm);
 print("AR128_RANGE_COMPLETE ",[lo,hi]);
};
