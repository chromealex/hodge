\\ Fast descended trace u_Q(p) of U_Q at split primes of K=Q(sqrt19) via ellap (fit_curves2.py formulas).
\\ u_Q(p) = chi_beta(P) * Tr(Frob_P | U_x), P=(p, sqrt19-s), beta=19+4 sqrt19; degenerate correction included.
H6=hgminit([1/6,5/6],[0,0]); H3=hgminit([1/3,2/3],[0,0]);
hg(H,v,p)=-polcoef(hgmeulerfactor(H,v,p),1);
T6(v,p)={my(iv=lift(Mod(v,p)^-1), j, tw); \\ PARI-HGM trace at parameter 1/v
  j=Mod(432,p)*iv^2/(iv-1); tw=kronecker(lift(iv*(iv-1)*(iv-2)),p);
  if(tw==0, return(hg(H6,iv,p)));
  ellap(ellinit(ellfromj(j)))*tw;}
T3(v,p)={my(iv=lift(Mod(v,p)^-1), j, tw);
  j=Mod(27,p)*iv*(iv+8)^3/(iv-1)^3; tw=kronecker(lift(Mod(iv,p)*(iv-1)*(iv+8)*(iv^2-20*iv-8)),p);
  if(tw==0, return(hg(H3,iv,p)));
  ellap(ellinit(ellfromj(j)))*tw;}
uQ(p)={my(s=lift(sqrt(Mod(19,p))), x=Mod(28*s-125,p)/Mod(28*s+125,p), A=vector(p-1), B=vector(p-1), S=0, y1, w, y2);
  for(v=2,p-1, A[v]=T6(v,p); B[v]=T3(v,p));
  for(t=2,p-1, y1=Mod(t,p)/(t-1); w=x/t; if(w==0||w==1,next); y2=w/(w-1);
    if(y1==0||y1==1||y2==0||y2==1,next); S+=A[lift(y1)]*B[lift(y2)]);
  (-S-(kronecker(-1,p)+kronecker(-3,p))*(p+1))*kronecker(19+4*s,p);}
\\ usage: run(PMIN,PMAX,"file") writes lines "p u"
run(a,b,f)=forprime(p=a,b, if(p>7 && kronecker(76,p)==1 && p!=19, write(f, p, " ", uQ(p))));
