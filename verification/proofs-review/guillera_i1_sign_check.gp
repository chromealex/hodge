\\ Own check of Guillera И1 (main 0355bdd): sign of the ±p^2 root of the HGM Euler factor at t = -80^3 vs chi_5(p),
\\ controls t=(5/3)^6, -(4/3)^6.  Also test quadratic twists sqrt(c t^a (1-t)^b) cannot make all three signs trivial.
H=hgminit([1/2,1/3,2/3,1/6,5/6]);
sg(t,p)={my(P=hgmeulerfactor(H,t,p)); if(poldegree(P)<5,return(0)); my(a=valuation(P,1-p^2*'x),b=valuation(P,1+p^2*'x)); if(a&&!b,1,if(b&&!a,-1,if(a&&b,2,0)))};
{for(i=1,3, t=[(5/3)^6,-(4/3)^6,-80^3][i]; ok=0; bad=0; und=0;
  forprime(p=7,400, if(t*(t-1)%p==0 || denominator(t)%p==0, next); s=sg(t,p); if(s==0||s==2, und++; next);
    e = if(i==3, kronecker(5,p), 1); if(s==e, ok++, bad++));
  print("t=",t," agree ",ok," disagree ",bad," undetermined ",und))}
