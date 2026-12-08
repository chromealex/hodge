\\ Exact character computation for the fixed 51-digit specialization.
\\ Default: verify the field automorphism only. BSD_MODE=character starts
\\ the potentially extremely expensive fully certified class-group calculation.
main() = {
  my(D=251398945898609190730856497212413935039366774001970,
      primes=[2,3,5,7,13,8447,169691,1604179,1943561,5151919,5491301,9468639366181],
      PF,R,I,z,J,w,sig,sigpol,t,mode,nf,b,cyc,ids,n,A,j,k,v,C,cc,hist);
  for(j=1,#primes,if(!isprime(primes[j]),error("Nonprime factor")));
  if(prod(j=1,#primes,primes[j])!=13*D,error("Factorization mismatch"));
  PF=x^24+88*D^2*x^20+3760*D^4*x^16+14592*D^6*x^12+9984*D^8*x^8-26624*D^10*x^4+53248*D^12;
  R=x^12+44*D^2*x^8+112*D^4*x^4-192*D^6;
  I=-40*D^2*x^8-64*D^4*x^4-128*D^6;
  z=Mod(x,PF); J=-subst(R,x,z)/subst(I,x,z);
  if(J^2!=-1,error("CM element"));
  w=z^4/D^2;
  sig=-z*((432+144*J)+(168-72*J)*w+(3+J)*w^2)/256;
  sigpol=lift(sig);
  if(subst(PF,x,sig)!=0||subst(lift(J),x,sig)!=J,error("Not a K-automorphism"));
  t=z;
  for(j=1,12,t=subst(sigpol,x,t);
    if((t==z)!=(j==12),error("Wrong automorphism order"));
    if((t==-z)!=(j==6),error("Wrong involution"));
  );
  print("AUTOMORPHISM_CERTIFIED chi_sigma=2");
  mode=getenv("BSD_MODE");
  if(type(mode)!="t_STR",mode="prepare");
  if(mode=="prepare",return());
  if(mode!="character",error("Unknown BSD_MODE"));
  print("START_NFINIT");
  nf=nfinit([PF,primes]);
  if(abs(nf.disc)!=2^42*13^11*D^12||#nfcertify(nf)!=0,error("Maximal order not certified"));
  print("START_BNFINIT_FULL");
  b=bnfinit(nf,1);
  print("PROVISIONAL_CYC=",b.cyc);
  print("START_FULL_CERTIFY");
  if(bnfcertify(b)!=1,error("Full class group not certified"));
  print("CLASS_GROUP_CERTIFIED");
  nf=b.nf;
  if(nf.pol!=PF,error("Unexpected change of field generator"));
  cyc=b.cyc;
  ids=select(j->cyc[j]%13==0,vector(#cyc,j,j));
  n=#ids;
  if(n<1,error("Contradiction with known nonzero class"));
  A=matrix(n,n);
  for(j=1,n,
    v=bnfisprincipal(b,nfgaloisapply(nf,sigpol,b.gen[ids[j]]),0);
    if(#v!=#cyc,error("Bad class vector"));
    for(k=1,n,A[k,j]=v[ids[k]]%13);
  );
  C=Mod(A,13);
  if(C^12!=Mod(matid(n),13),error("Invalid action order"));
  cc=n-matrank(C-Mod(2*matid(n),13));
  hist=vector(12,j,n-matrank(C-Mod(2^(j-1)*matid(n),13)));
  if(vecsum(hist)!=n,error("Bad eigenspace decomposition"));
  for(j=1,12,if((j-1)%2==0&&hist[j]!=0,error("Contradiction with h_B=1")));
  if(cc<1||cc%2!=1,error("Contradiction with local certificate/parity"));
  print("CERTIFIED_CHARACTER_DIMENSIONS=",hist);
  print("CERTIFIED_TARGET_C=",cc);
  print("CERTIFIED_SHA13_DIMENSION=",cc-1);
  if(cc==1,print("SHA13_VANISHES_BY_CERTIFIED_CHARACTER"),print("SHA13_NONZERO_BY_CERTIFIED_CHARACTER"));
};
main();
quit;
